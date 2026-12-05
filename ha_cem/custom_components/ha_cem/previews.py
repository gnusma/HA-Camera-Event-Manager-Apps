"""Daily, power-aware camera identification stills and batch progress."""

import asyncio
import logging
from base64 import b64decode, b64encode
from collections.abc import Iterator
from datetime import UTC, datetime, timedelta
from typing import TYPE_CHECKING
from zoneinfo import ZoneInfo

import probatio as vol
from homeassistant.core import callback
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store

from .capture import MAX_PREVIEW_CAMERAS, PreviewStill
from .const import APP_LOGGER
from .discovery import snapshot
from .repository import RequestError
from .schema import REF

if TYPE_CHECKING:
    from .runtime import Runtime

_LOGGER = logging.getLogger(APP_LOGGER)
_MAX_JPEG = 64 * 1024
_KEEP = timedelta(days=7)


class CameraPreviews:
    def __init__(self, runtime: "Runtime") -> None:
        self.runtime = runtime
        self.hass = runtime.hass
        self.adapters = runtime.events.adapters
        self.store = Store(
            self.hass, 1, "ha_cem.preview_cache", private=True, atomic_writes=True
        )
        self.last_day = ""
        self.finished_at: str | None = None
        self.task: asyncio.Task | None = None
        self.startup: asyncio.TimerHandle | None = None
        self.unsubscribe = None
        self.closed = False
        self.failed = False
        self.total = self.completed = self.ready = self.revision = 0

    async def load(self) -> None:
        data = await self.store.async_load() or {}
        if not isinstance(data, dict):
            return
        self.last_day = data.get("day", "")
        self.finished_at = data.get("finished_at")
        counts = data.get("counts")
        if (
            isinstance(counts, list)
            and len(counts) == 3
            and all(type(value) is int for value in counts)
            and 0 <= counts[2] <= counts[1] <= counts[0] <= MAX_PREVIEW_CAMERAS
        ):
            self.total, self.completed, self.ready = counts
            self.failed = self.completed < self.total
        cutoff = datetime.now(UTC) - _KEEP
        stills = data.get("stills", [])
        if not isinstance(stills, list):
            return
        for item in stills[:MAX_PREVIEW_CAMERAS]:
            try:
                camera = REF(item["camera"])
                stamp = datetime.fromisoformat(item["captured_at"])
                encoded = item["jpeg"]
                if stamp < cutoff or len(encoded) > _MAX_JPEG * 4 // 3 + 4:
                    continue
                jpeg = b64decode(encoded, validate=True)
                if jpeg.startswith(b"\xff\xd8") and len(jpeg) <= _MAX_JPEG:
                    key = (camera["id"], camera["entity_id"])
                    self.adapters.previews[key] = PreviewStill(jpeg, stamp.isoformat())
            except (KeyError, TypeError, ValueError, vol.Invalid):
                continue

    async def save(self) -> None:
        cutoff = datetime.now(UTC) - _KEEP
        await self.store.async_save(
            {
                "day": self.last_day,
                "finished_at": self.finished_at,
                "counts": [self.total, self.completed, self.ready],
                "stills": [
                    {
                        "camera": {"id": key, "entity_id": entity},
                        "jpeg": b64encode(still.jpeg).decode("ascii"),
                        "captured_at": still.captured_at,
                    }
                    for (key, entity), still in self.adapters.previews.items()
                    if len(still.jpeg) <= _MAX_JPEG
                    and datetime.fromisoformat(still.captured_at) >= cutoff
                ],
            }
        )

    def day(self) -> str:
        return datetime.now(ZoneInfo(self.hass.config.time_zone)).date().isoformat()

    @callback
    def start(self) -> None:
        self.startup = self.hass.loop.call_later(5, self.begin)
        self.unsubscribe = async_track_time_interval(
            self.hass, self.tick, timedelta(minutes=5)
        )

    @callback
    def tick(self, _now: datetime) -> None:
        self.begin()

    @callback
    def begin(self, *, force: bool = False) -> None:
        if self.closed or (self.task and not self.task.done()):
            return
        day = self.day()
        if not force and day == self.last_day:
            return
        cameras = [
            {"id": row["id"], "entity_id": row["entity_id"]}
            for row in snapshot(self.hass)["entities"]
            if row["domain"] == "camera" and not row["disabled"]
        ][:MAX_PREVIEW_CAMERAS]
        if not cameras:
            return
        self.total, self.completed, self.ready = len(cameras), 0, 0
        self.failed = False
        self.task = self.hass.async_create_background_task(
            self.run(cameras, day), "ha_cem daily camera thumbnails"
        )

    async def close(self) -> None:
        self.closed = True
        if self.startup:
            self.startup.cancel()
        if self.unsubscribe:
            self.unsubscribe()
        if self.task and not self.task.done():
            self.task.cancel()
            await asyncio.gather(self.task, return_exceptions=True)

    def status(self) -> dict:
        return {
            "schema_version": 1,
            "running": bool(self.task and not self.task.done()),
            "failed": self.failed,
            "total": self.total,
            "completed": self.completed,
            "ready": self.ready,
            "finished_at": self.finished_at,
            "revision": self.revision,
        }

    def camera_configs(self) -> Iterator[dict]:
        data = self.runtime.repository.data
        for kind in ("drafts", "rules"):
            for record in data[kind].values():
                yield from record["profile"]["cameras"]
        for record in data["library"].values():
            if record["kind"] == "camera":
                yield record["value"]

    def local_mains(self, camera: dict) -> bool:
        return camera in self.runtime.repository.data["preview_cameras"] or any(
            camera in (item["ref"], item["capture"])
            and item["power"] == "mains"
            and item["connection"] in {"local_direct", "local_hub"}
            for item in self.camera_configs()
        )

    async def check_policy(self, key: str) -> None:
        if any(
            pause["channel"] == "capture"
            and (pause["scope"], pause["scope_id"]) in {("global", ""), ("camera", key)}
            for pause in await self.runtime.events.pauses.active()
        ):
            raise RequestError("preview_capture_paused", 409)
        if any(
            key in (camera["ref"]["id"], camera["capture"]["id"], camera["live"]["id"])
            and (
                camera["power"] in {"battery", "solar"}
                or camera["connection"] in {"cloud", "hybrid"}
            )
            for camera in self.camera_configs()
        ):
            raise RequestError("preview_power_policy", 422)

    async def current(self, camera: dict) -> PreviewStill | None:
        key = (camera["id"], camera["entity_id"])
        record = self.adapters.previews.get(key)
        if (
            record
            and datetime.fromisoformat(record.captured_at) >= datetime.now(UTC) - _KEEP
        ):
            return record
        result = await self.runtime.events.store.latest_camera_thumbnail(camera["id"])
        return PreviewStill(*result, source="archive") if result else None

    async def run(self, cameras: list[dict], day: str) -> None:
        try:
            # Claim the day before contacting hardware so a restart cannot repeat it.
            self.last_day = day
            await self.save()
            for camera in cameras:
                if await self.update(camera):
                    self.ready += 1
                self.completed += 1
            self.finished_at = datetime.now(UTC).isoformat()
            await self.save()
            _LOGGER.info(
                "Camera thumbnail batch ready=%d total=%d", self.ready, self.total
            )
        except Exception as error:
            self.failed = True
            _LOGGER.warning(
                "Camera thumbnail batch failed error=%s", type(error).__name__
            )
        finally:
            self.revision += 1

    async def update(self, camera: dict) -> bool:
        if self.local_mains(camera):
            try:
                await self.check_policy(camera["id"])
                if self.local_mains(camera):
                    jpeg = await self.adapters.preview(camera)
                    self.adapters.remember_preview(
                        (camera["id"], camera["entity_id"]), jpeg
                    )
                    await asyncio.sleep(1)
                    return True
            except (RequestError, TimeoutError, ValueError) as error:
                _LOGGER.debug(
                    "Camera thumbnail still skipped error=%s", type(error).__name__
                )
        try:
            return await self.current(camera) is not None
        except RequestError:
            return False
