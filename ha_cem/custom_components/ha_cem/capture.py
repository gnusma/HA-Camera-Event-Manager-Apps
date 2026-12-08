"""Event-time camera snapshots through approved capture adapters."""

import asyncio
from collections import OrderedDict
from collections.abc import Awaitable, Callable
from dataclasses import dataclass
from datetime import UTC, datetime
from pathlib import Path
from time import time
from uuid import uuid4

from homeassistant.components.camera import async_get_image, get_camera_from_entity_id
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er

from .const import APP_GATEWAY
from .event_store import EventStore, jpeg_bytes, jpeg_thumbnail
from .health_db import take_request
from .http_snapshot import allowed_http_capture, fetch_snapshot
from .repository import DraftRepository, RequestError


def resolve_entity(
    hass: HomeAssistant, ref: dict, domain: str, *, require_available: bool = True
) -> str:
    gateway = hass.data.get(APP_GATEWAY)
    if gateway is not None and ref["id"].startswith("registry:"):
        row = gateway.entities.get(ref["id"])
        if not row or row["disabled"] or row["domain"] != domain:
            raise RequestError("entity_unavailable", 422)
        entity_id = row["entity_id"]
    elif ref["id"].startswith("registry:"):
        entry = er.async_get(hass).async_get(ref["id"].removeprefix("registry:"))
        if not entry or entry.disabled_by or entry.domain != domain:
            raise RequestError("entity_unavailable", 422)
        entity_id = entry.entity_id
    elif ref["id"] == f"state:{ref['entity_id']}" and ref["entity_id"].startswith(
        f"{domain}."
    ):
        entity_id = ref["entity_id"]
    else:
        raise RequestError("entity_unavailable", 422)
    state = hass.states.get(entity_id)
    if not state or (require_available and state.state in {"unavailable", "unknown"}):
        raise RequestError("entity_unavailable", 422)
    return entity_id


def frame_schedule(camera: dict, config: dict, *, test: bool = False) -> list[int]:
    if config["method"] == "unsupported" or camera["power"] == "unknown":
        return []
    if camera["power"] in {"battery", "solar"}:
        return [0] if camera["wake_allowed"] else []
    if test:
        return [0]
    return config["offsets"][: camera["frame_override"] or config["frames"]]


def request_limit(selection: dict) -> int:
    if limit := selection.get("request_budget"):
        return limit
    if selection["power"] in {"battery", "solar"}:
        return 3
    return 12 if selection["connection"] in {"cloud", "hybrid", "unknown"} else 0


MAX_PREVIEW_CAMERAS = 200


@dataclass(frozen=True, slots=True)
class PreviewStill:
    jpeg: bytes
    captured_at: str
    source: str = "camera"


class CaptureAdapters:
    def __init__(
        self, hass: HomeAssistant, store: EventStore, repository: DraftRepository
    ) -> None:
        self.hass = hass
        self.store = store
        self.repository = repository
        self.workers = asyncio.Semaphore(4)
        self.camera_locks = [asyncio.Lock() for _ in range(64)]
        self.preview_lock = asyncio.Lock()
        self.http_probe_lock = asyncio.Lock()
        self.previews: OrderedDict[tuple[str, str], PreviewStill] = OrderedDict()
        self.limits: dict[str, int] = {}

    def configure(self, rules: list[dict]) -> None:
        self.limits = {}
        for rule in rules:
            if rule["mode"] != "operate":
                continue
            for selection in rule["profile"]["cameras"]:
                key = selection["capture"]["id"]
                if limit := request_limit(selection):
                    self.limits[key] = min(self.limits.get(key, limit), limit)

    async def take_budget(self, key: str, selection: dict) -> None:
        requested = request_limit(selection)
        shared = self.limits.get(key, 0)
        limit = min(requested, shared) if requested and shared else requested or shared
        await self.store.run(take_request, key, int(time() // 60), limit)

    def preview_reference(self, ref: dict, *, require_available: bool = True) -> str:
        entity_id = resolve_entity(
            self.hass, ref, "camera", require_available=require_available
        )
        gateway = self.hass.data.get(APP_GATEWAY)
        entry = None if gateway else er.async_get(self.hass).async_get(entity_id)
        if gateway is not None and ref["id"] not in gateway.entities:
            raise RequestError("preview_reference_changed", 422)
        if entity_id != ref["entity_id"] or (
            entry and ref["id"] != f"registry:{entry.id}"
        ):
            raise RequestError("preview_reference_changed", 422)
        return entity_id

    def remember_preview(self, key: tuple[str, str], jpeg: bytes) -> PreviewStill:
        record = PreviewStill(jpeg, datetime.now(UTC).isoformat())
        self.previews[key] = record
        self.previews.move_to_end(key)
        if len(self.previews) > MAX_PREVIEW_CAMERAS:
            self.previews.popitem(last=False)
        return record

    async def preview(self, ref: dict) -> bytes:
        """Request one still from an explicitly confirmed local mains camera."""
        entity_id = self.preview_reference(ref)
        if self.hass.states.get(entity_id).state == "off":
            raise RequestError("native_still_unavailable", 422)
        if self.preview_lock.locked():
            raise RequestError("preview_busy", 409)
        key = ref["id"]
        async with (
            asyncio.timeout(8),
            self.preview_lock,
            self.camera_locks[hash(key) % len(self.camera_locks)],
            self.workers,
        ):
            if gateway := self.hass.data.get(APP_GATEWAY):
                await self.store.run(
                    take_request, key, int(time() // 60), self.limits.get(key, 0)
                )
                return await gateway.preview(ref)
            try:
                camera = get_camera_from_entity_id(self.hass, entity_id)
            except HomeAssistantError:
                raise RequestError("native_still_unavailable", 422) from None
            if camera.use_stream_for_stills or not camera.is_on:
                raise RequestError("native_still_unavailable", 422)
            await self.store.run(
                take_request, key, int(time() // 60), self.limits.get(key, 0)
            )
            try:
                data = await camera.async_camera_image(width=240, height=160)
            except TimeoutError:
                raise
            except Exception:
                raise RequestError("native_still_unavailable", 422) from None
            if not data:
                raise RequestError("native_still_unavailable", 422)
            return await self.hass.async_add_executor_job(jpeg_thumbnail, data)

    def _output(self, event_id: str) -> Path:
        target = self.store.path(event_id, uuid4().hex)
        self.store._directory(target.parent)
        return target.with_suffix(".script.jpg")

    async def native_still(
        self, selection: dict, config: dict, entity_id: str
    ) -> bytes:
        if gateway := self.hass.data.get(APP_GATEWAY):
            return await gateway.capture(selection, config)
        if (
            selection["power"] in {"battery", "solar"}
            and get_camera_from_entity_id(self.hass, entity_id).use_stream_for_stills
        ):
            raise RequestError("battery_stream_not_allowed", 422)
        return (
            await async_get_image(self.hass, entity_id, timeout=config["timeout"])
        ).content

    async def rtsp_still(
        self,
        selection: dict,
        deadline: int,
        admit: Callable[[], Awaitable[None]],
    ) -> bytes:
        """Use the operator-confirmed RTSP camera through Home Assistant."""
        entity_id = resolve_entity(self.hass, selection["capture"], "camera")
        config = {"method": "native", "timeout": deadline, "frames": 1, "offsets": [0]}
        try:
            async with asyncio.timeout(deadline):
                # The first image request can precede the stream's first keyframe.
                for delay in (0, 1, 2, 2):
                    if delay:
                        await asyncio.sleep(delay)
                    await admit()
                    try:
                        return await self.native_still(selection, config, entity_id)
                    except HomeAssistantError:
                        continue
                    except RequestError as error:
                        if error.code != "core_request_failed":
                            raise RequestError(
                                "rtsp_snapshot_unavailable", 422
                            ) from None
        except TimeoutError:
            raise RequestError("rtsp_snapshot_timeout", 408) from None
        raise RequestError("rtsp_snapshot_unavailable", 422)

    async def capture_frame(
        self, event_id: str, selection: dict, config: dict
    ) -> tuple[bytes, str]:
        http_snapshot = config["method"] == "http_snapshot"
        source = resolve_entity(
            self.hass,
            selection["capture"],
            "camera",
            require_available=not http_snapshot,
        )
        if not frame_schedule(selection, config):
            raise RequestError("power_policy", 422)
        key = selection["capture"]["id"]
        async with self.camera_locks[hash(key) % len(self.camera_locks)], self.workers:
            if http_snapshot:
                if not allowed_http_capture(selection):
                    raise RequestError("power_policy", 422)
                saved = self.repository.data["http_snapshots"].get(key)
                if not saved:
                    raise RequestError("http_source_missing", 422)
                protocol = saved.get("protocol", "http")
                if protocol != "rtsp":
                    await self.take_budget(key, selection)
                    timeout = config["timeout"]
                    if protocol == "http_rtsp":
                        timeout = max(1, timeout // 2)
                    try:
                        jpeg = await fetch_snapshot(
                            saved["target"], saved["recorder_frame"], timeout
                        )
                        if protocol == "http_rtsp":
                            await self.hass.async_add_executor_job(jpeg_bytes, jpeg)
                    except RequestError:
                        if protocol == "http":
                            raise
                    else:
                        return jpeg, "http_snapshot"

                async def admit() -> None:
                    await self.take_budget(key, selection)

                jpeg = await self.rtsp_still(selection, config["timeout"], admit)
                return jpeg, "ha_rtsp"
            if config["method"] == "native":
                await self.take_budget(key, selection)
                return await self.native_still(selection, config, source), "native"
            if gateway := self.hass.data.get(APP_GATEWAY):
                await self.take_budget(key, selection)
                return await gateway.capture(selection, config), config["method"]
            if config["method"] != "existing_script" or len(config["script"]) != 1:
                raise RequestError("unsupported_adapter", 422)
            script = resolve_entity(self.hass, config["script"][0], "script").split(
                ".", 1
            )[1]
            if not self.hass.services.has_service("script", script):
                raise RequestError("script_unavailable", 422)
            await self.take_budget(key, selection)
            target = await self.hass.async_add_executor_job(self._output, event_id)
            data = {config["script_filename_field"]: str(target)}
            if config["script_camera_field"]:
                data[config["script_camera_field"]] = source
            try:
                await self.hass.services.async_call(
                    "script", script, data, blocking=True
                )
                jpeg = await self.hass.async_add_executor_job(
                    self.store.read_file, target
                )
                return jpeg, "existing_script"
            finally:
                await self.hass.async_add_executor_job(target.unlink, True)
