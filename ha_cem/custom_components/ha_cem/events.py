"""M3 event admission and bounded capture-to-delivery pipeline."""

import asyncio
import logging
from copy import deepcopy
from typing import Any
from uuid import uuid4

from homeassistant.core import HomeAssistant

from .capture import CaptureAdapters, frame_schedule, resolve_entity
from .const import APP_LOGGER
from .event_store import EventStore
from .notify import Notifier
from .pauses import Pauses, eligible_cameras, utc_now
from .repository import RequestError

MAX_JOBS = 8
MAX_EVENT_CAMERAS = 16
MAX_EVENT_FRAMES = 64
_LOGGER = logging.getLogger(__name__)
_APP_LOG = logging.getLogger(APP_LOGGER)


class EventEngine:
    def __init__(self, hass: HomeAssistant, runtime) -> None:
        self.hass = hass
        self.runtime = runtime
        self.store = EventStore(hass)
        self.pauses = Pauses(self.store, lambda: runtime.changed(None))
        self.adapters = CaptureAdapters(hass, self.store, runtime.repository)
        self.notifier = Notifier(hass, self.store, self.pauses)
        self.jobs: set[asyncio.Task] = set()
        self.active_single_runs: set[str] = set()
        self.ready_after: dict[tuple[str, int], float] = {}
        self.closed = False

    async def open(self) -> None:
        await self.store.open()
        await self.pauses.reschedule()

    def _allowed(self, rule_id: str, revision: int) -> bool:
        if self.closed or not self.runtime.active:
            return False
        if not rule_id:
            return True
        rule = self.runtime.repository.data["rules"].get(rule_id)
        return bool(rule and rule["mode"] == "operate" and rule["revision"] == revision)

    def admit(self, match: dict) -> None:
        key, revision = match["rule_id"], match["revision"]
        if not self._allowed(key, revision) or len(self.jobs) >= MAX_JOBS:
            return
        profile = self.runtime.repository.data["rules"][key]["profile"]
        identity = (key, revision)
        single_run = profile["conditions"]["cooldown_mode"] == "completion"
        if single_run:
            tick = self.hass.loop.time()
            self.ready_after = {
                rule: ready
                for rule, ready in self.ready_after.items()
                if ready > tick and self._allowed(*rule)
            }
            if key in self.active_single_runs or identity in self.ready_after:
                return
            self.active_single_runs.add(key)
        try:
            self.enqueue(
                profile,
                match["camera_ids"],
                match["sources"],
                key,
                revision,
                created_at=match["timestamp"],
            )
        except RequestError:
            # A profile with a stale camera reference never dispatches blindly.
            if single_run:
                self.active_single_runs.discard(key)
            return

    def _payload(
        self,
        profile: dict,
        selected: list[str],
        sources: list[dict],
        rule_id: str,
        revision: int,
        created_at: str,
        test: bool,
        profile_test: bool = False,
    ) -> tuple[dict, list[tuple]]:
        planned = []
        cameras = []
        for camera in profile["cameras"]:
            key = camera["ref"]["id"]
            if key not in selected:
                continue
            capture = profile["capture"]
            schedule = frame_schedule(camera, capture, test=test and not profile_test)
            # The stored entity and label describe the event as it occurred.
            try:
                entity = resolve_entity(self.hass, camera["ref"], "camera")
            except RequestError:
                entity = camera["ref"]["entity_id"]
            try:
                live = resolve_entity(self.hass, camera["live"], "camera")
            except RequestError:
                live = camera["live"]["entity_id"]
            state = self.hass.states.get(entity)
            name = state.name if state else entity
            cameras.append(
                {
                    "id": key,
                    "name": name[:255],
                    "entity_id": entity,
                    "live_entity": live,
                    "requested": len(schedule),
                    "power": camera["power"],
                    "errors": [],
                }
            )
            planned.append((camera, schedule))
        if (
            not cameras
            or len(cameras) > MAX_EVENT_CAMERAS
            or sum(len(s) for _, s in planned) > MAX_EVENT_FRAMES
        ):
            raise RequestError("capture_plan_limit", 422)
        event = {
            "id": uuid4().hex,
            "rule_id": rule_id,
            "rule_revision": revision,
            "created_at": created_at,
            "name": profile["name"] or "Camera event",
            "label": sources[0]["label"]
            if sources
            else (
                "Profile test"
                if profile_test
                else "Test snapshot"
                if test
                else "Detection"
            ),
            "site": profile["site"],
            "group": profile["group"],
            "cameras": cameras,
            "sources": sources,
            "primary_camera_id": profile["primary_camera_id"],
            "image_policy": profile["capture"]["image"],
            "storage": {
                key: profile["storage"][key]
                for key in ("root_id", "retention_days", "quota_mb")
            },
            "test": test,
        }
        return event, planned

    def enqueue(
        self,
        profile: dict,
        selected: list[str],
        sources: list[dict],
        rule_id: str = "",
        revision: int = 0,
        *,
        created_at: str = "",
        test: bool = False,
        profile_test: bool = False,
    ) -> str:
        if self.closed or len(self.jobs) >= MAX_JOBS:
            raise RequestError("capture_busy", 503)
        event, planned = self._payload(
            profile,
            selected,
            sources,
            rule_id,
            revision,
            created_at or utc_now(),
            test or profile_test,
            profile_test,
        )
        task = self.hass.async_create_task(
            self._capture(
                event, deepcopy(profile), planned, self.hass.loop.time(), profile_test
            ),
            name="ha_cem capture event",
        )
        self.jobs.add(task)
        task.add_done_callback(self.jobs.discard)
        _APP_LOG.debug(
            "Capture queued event=%s cameras=%d test=%s active_jobs=%d",
            event["id"][:8],
            len(planned),
            event["test"],
            len(self.jobs),
        )
        return event["id"]

    async def _capture(
        self,
        event: dict,
        profile: dict,
        planned: list,
        start: float,
        profile_test: bool,
    ) -> None:
        key, revision = event["rule_id"], event["rule_revision"]
        event_id = event["id"]
        config = profile["capture"]
        progressed = False

        def enabled() -> bool:
            if profile_test:
                draft = self.runtime.repository.data["drafts"].get(key)
                return bool(
                    self._allowed("", 0) and draft and draft["revision"] == revision
                )
            return self._allowed(key, revision)

        async def capture_camera(
            camera_number: int, selection: dict, offsets: list[int], summary: dict
        ) -> None:
            nonlocal progressed
            if not offsets:
                summary["errors"].append("capture_not_verified_under_power_policy")
                _APP_LOG.debug(
                    "Capture skipped event=%s camera=%d reason=power_policy",
                    event_id[:8],
                    camera_number,
                )
                return
            battery = selection["power"] in {"battery", "solar"}
            for sequence, offset in enumerate(offsets, 1):
                await asyncio.sleep(max(0, start + offset - self.hass.loop.time()))
                if not enabled():
                    summary["errors"].append("rule_changed")
                    return
                camera_id = summary["id"]
                if camera_id not in eligible_cameras(
                    event, await self.pauses.active(), "capture"
                ):
                    summary["errors"].append("capture_paused")
                    _APP_LOG.debug(
                        "Capture skipped event=%s camera=%d reason=paused",
                        event_id[:8],
                        camera_number,
                    )
                    return
                failure = "capture_failed"
                for retry in range(1 if battery else config["retries"] + 1):
                    if retry:
                        await asyncio.sleep(0.5 * retry)
                        if not enabled() or camera_id not in eligible_cameras(
                            event, await self.pauses.active(), "capture"
                        ):
                            failure = "capture_paused_or_changed"
                            break
                    try:
                        _APP_LOG.debug(
                            "Capture attempt event=%s camera=%d frame=%d "
                            "retry=%d adapter=%s",
                            event_id[:8],
                            camera_number,
                            sequence,
                            retry,
                            config["method"],
                        )
                        async with asyncio.timeout(config["timeout"]):
                            data, adapter = await self.adapters.capture_frame(
                                event_id, selection, config
                            )
                        frame = {
                            "id": uuid4().hex,
                            "event_id": event_id,
                            "camera_id": camera_id,
                            "sequence": sequence,
                            "captured_at": utc_now(),
                            "adapter": adapter,
                        }
                        await self.store.save_frame(frame, data)
                    except RequestError as error:
                        failure = error.code
                        _APP_LOG.debug(
                            "Capture rejected event=%s camera=%d frame=%d code=%s",
                            event_id[:8],
                            camera_number,
                            sequence,
                            failure,
                        )
                        if failure in {
                            "request_budget",
                            "battery_stream_not_allowed",
                            "http_source_missing",
                            "http_snapshot_auth_failed",
                            "power_policy",
                        }:
                            break
                    except Exception as error:
                        _APP_LOG.debug(
                            "Capture failed event=%s camera=%d frame=%d error=%s",
                            event_id[:8],
                            camera_number,
                            sequence,
                            type(error).__name__,
                        )
                        failure = "capture_failed"
                    else:
                        _APP_LOG.debug(
                            "Frame saved event=%s camera=%d frame=%d bytes=%d",
                            event_id[:8],
                            camera_number,
                            sequence,
                            len(data),
                        )
                        if (
                            not progressed
                            and profile["notifications"]["progressive"]
                            and not event["test"]
                        ):
                            progressed = True
                            await self.notifier.send(
                                await self.store.get(event_id),
                                profile["notifications"],
                                progression=True,
                                still_enabled=enabled,
                            )
                        break
                else:
                    summary["errors"].append(failure)
                    continue
                if failure in {
                    "request_budget",
                    "battery_stream_not_allowed",
                    "power_policy",
                    "capture_paused_or_changed",
                }:
                    summary["errors"].append(failure)
                    return

        try:
            await self.store.begin(event)
            camera_jobs = enumerate(zip(planned, event["cameras"], strict=True), 1)
            if config["parallel"]:
                async with asyncio.TaskGroup() as group:
                    for index, ((selection, offsets), summary) in camera_jobs:
                        group.create_task(
                            capture_camera(index, selection, offsets, summary)
                        )
            else:
                for index, ((selection, offsets), summary) in camera_jobs:
                    await capture_camera(index, selection, offsets, summary)
            complete = await self.store.get(event_id)
            count = len(complete["frames"])
            requested = sum(camera["requested"] for camera in event["cameras"])
            status = (
                "completed"
                if count
                and count == requested
                and all(not camera["errors"] for camera in event["cameras"])
                else "partial"
                if count
                else "failed"
            )
            if profile_test and count and enabled():
                # Publish a terminal test status after all delivery attempts settle.
                await self.notifier.send(
                    complete, profile["notifications"], still_enabled=enabled
                )
            await self.store.finish(event, status)
            _APP_LOG.info(
                "Capture complete event=%s status=%s saved=%d requested=%d "
                "elapsed_ms=%.0f",
                event_id[:8],
                status,
                count,
                requested,
                (self.hass.loop.time() - start) * 1000,
            )
            self.runtime.changed(None)
            if enabled() and not event["test"]:
                await self.notifier.send(
                    await self.store.get(event_id),
                    profile["notifications"],
                    still_enabled=enabled,
                )
        except asyncio.CancelledError:
            # Reconciliation marks any in-flight rows interrupted on next setup.
            _APP_LOG.debug("Capture interrupted event=%s", event_id[:8])
            raise
        except Exception as error:
            # Methods use safe public errors. Do not retain provider exceptions.
            _LOGGER.debug("Event pipeline stopped: %s", type(error).__name__)
            _APP_LOG.info(
                "Event pipeline stopped event=%s error=%s",
                event_id[:8],
                type(error).__name__,
            )
            try:
                existing = await self.store.get(event_id)
                if existing["status"] == "capturing":
                    await self.store.finish(event, "failed")
            except RequestError:
                pass
        finally:
            if (
                key
                and not profile_test
                and profile["conditions"]["cooldown_mode"] == "completion"
            ):
                self.active_single_runs.discard(key)
                if self._allowed(key, revision):
                    self.ready_after[(key, revision)] = (
                        self.hass.loop.time() + profile["conditions"]["cooldown"]
                    )
            self.runtime.changed(None)

    async def test_notify(
        self,
        profile: dict,
        channel: str,
        recipient: str,
        event_id: str,
    ) -> dict[str, Any]:
        if self.closed:
            raise RequestError("events_not_loaded", 503)
        if self.notifier.target(channel, recipient) is None:
            raise RequestError("unsupported_target", 422)
        config = profile["notifications"]
        selected = (
            config["email_recipients"]
            if channel == "email"
            else (config["recipients"] + config["manual_targets"])
        )
        if recipient not in selected:
            raise RequestError("recipient_not_selected", 422)
        if event_id:
            event = await self.store.get(event_id)
            if not event["test"] or event["status"] == "capturing":
                raise RequestError("select_completed_test_event", 422)
        else:
            event, _ = self._payload(
                profile, [profile["primary_camera_id"]], [], "", 0, utc_now(), True
            )
            for camera in event["cameras"]:
                camera["requested"] = 0
            await self.store.begin(event)
            await self.store.finish(event, "test_notification")
            event = await self.store.get(event["id"])
        await self.notifier.send(
            event,
            config,
            override=(channel, recipient),
            still_enabled=lambda: not self.closed,
        )
        self.runtime.changed(None)
        return await self.store.get(event["id"])

    async def close(self) -> None:
        self.closed = True
        for job in self.jobs:
            job.cancel()
        await asyncio.gather(*tuple(self.jobs), return_exceptions=True)
        await self.pauses.close()
        self.notifier.tokens.clear()
        await self.store.close()
