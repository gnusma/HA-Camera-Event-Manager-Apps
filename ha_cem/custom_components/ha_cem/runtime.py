"""Entry-scoped discovery, validation and passive rule evaluation."""

import asyncio
import json
from base64 import b64encode
from copy import deepcopy
from datetime import UTC, datetime
from hashlib import sha256
from time import monotonic
from typing import Any
from uuid import uuid4

from homeassistant.const import (
    EVENT_HOMEASSISTANT_STARTED,
    EVENT_SERVICE_REGISTERED,
    EVENT_SERVICE_REMOVED,
    EVENT_STATE_CHANGED,
)
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import label_registry as lr

from .capture import frame_schedule
from .const import APP_GATEWAY
from .discovery import snapshot
from .event_store import jpeg_thumbnail
from .events import MAX_EVENT_CAMERAS, MAX_EVENT_FRAMES, EventEngine
from .health import Health
from .http_snapshot import (
    RECORDER_FALLBACK,
    SNAPSHOT_ATTRIBUTES,
    TEST_TIMEOUT,
    advertised_snapshot_target,
    allowed_http_capture,
    dahua_candidates,
    device_snapshot_address,
    fetch_snapshot,
    profile_channel,
    snapshot_url,
)
from .legacy import LegacyPreview
from .observation import MAX_BUS_TYPES, MAX_EVALUATING, Observation
from .previews import CameraPreviews
from .repository import DraftRepository, RequestError
from .retention import Archive
from .rules import Rule, compile_rule
from .schema import CAMERA, HTTP_SNAPSHOT_TARGET, PROFILE, references

EVENT_UPDATED = "ha_cem_updated"


class Runtime:
    """Own passive observation and lifecycle without a dispatcher."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.repository = DraftRepository(hass)
        self.observation = Observation(hass, self.on_match)
        self.events = EventEngine(hass, self)
        self.previews = CameraPreviews(self)
        self.health = Health(self)
        self.archive = Archive(self.events.store, lambda: self.changed(None))
        self.legacy = LegacyPreview(hass)
        self.generation = 1
        self.active = True
        self._unsubscribes = []
        self._timer: asyncio.TimerHandle | None = None
        self._snapshots: dict[str, tuple[float, dict[str, Any]]] = {}

    async def load(self) -> None:
        await self.repository.async_load()
        await self.events.open()
        await self.previews.load()
        await self.archive.recover()

    @callback
    def on_match(self, match: dict) -> None:
        self.changed(None)
        self.events.admit(match)

    @callback
    def start(self) -> None:
        self.archive.start()
        self.previews.start()
        for event_type in (
            er.EVENT_ENTITY_REGISTRY_UPDATED,
            dr.EVENT_DEVICE_REGISTRY_UPDATED,
            ar.EVENT_AREA_REGISTRY_UPDATED,
            lr.EVENT_LABEL_REGISTRY_UPDATED,
        ):
            self._unsubscribes.append(
                self.hass.bus.async_listen(event_type, self.registry_changed)
            )
        self._unsubscribes.append(
            self.hass.bus.async_listen(EVENT_STATE_CHANGED, self.state_changed)
        )
        self._unsubscribes.append(
            self.hass.bus.async_listen(
                EVENT_HOMEASSISTANT_STARTED, self.registry_changed
            )
        )
        for event_type in (EVENT_SERVICE_REGISTERED, EVENT_SERVICE_REMOVED):
            self._unsubscribes.append(
                self.hass.bus.async_listen(event_type, self.changed)
            )
        self.changed(None)
        self.configure_rules()

    @callback
    def registry_changed(self, event: Event) -> None:
        self.changed(event)
        self.configure_rules()

    @callback
    def state_changed(self, event: Event) -> None:
        if not self.active:
            return
        self.changed(event)
        self.observation.state_event(event)
        self.health.state_changed(event.data["entity_id"])
        if event.data["old_state"] is None or event.data["new_state"] is None:
            self.configure_rules()

    @callback
    def configure_rules(self) -> None:
        if not self.active:
            return
        rules = list(self.repository.data["rules"].values())
        watching = any(rule["mode"] != "disabled" for rule in rules)
        entities = (
            {row["id"]: row for row in snapshot(self.hass)["entities"]}
            if watching
            else {}
        )
        self.observation.configure(rules, entities)
        if gateway := self.hass.data.get(APP_GATEWAY):
            gateway.subscribe_bus(set(self.observation.subscriptions))
        self.events.adapters.configure(rules)
        self.health.configure(rules, entities)

    @callback
    def changed(self, event: Any) -> None:
        if not self.active:
            return
        self.generation += 1
        if self._timer is None:
            self._timer = self.hass.loop.call_later(1, self._notify)

    @callback
    def _notify(self) -> None:
        self._timer = None
        if self.active:
            # Only a counter is broadcast. Discovery/profile data remains admin-only.
            self.hass.bus.async_fire(EVENT_UPDATED, {"generation": self.generation})

    def ensure_active(self) -> None:
        if not self.active:
            raise RequestError("not_loaded", 503)

    def discovery(self, token: str, offset: int, limit: int) -> dict[str, Any]:
        self.ensure_active()
        if token:
            cached = self._snapshots.get(token)
            if not cached or monotonic() - cached[0] > 120:
                raise RequestError("snapshot_expired", 409)
            data = cached[1]
        else:
            if offset:
                raise RequestError("snapshot_required")
            data = snapshot(self.hass)
            # Explicit failure, never a silently truncated entity catalog.
            if len(json.dumps(data, allow_nan=False).encode()) > 16 * 1024 * 1024:
                raise RequestError("catalog_too_large", 413)
            data["generation"] = self.generation
            while len(self._snapshots) >= 2:
                self._snapshots.pop(next(iter(self._snapshots)))
            token = uuid4().hex
            self._snapshots[token] = (monotonic(), data)
        rows = data["entities"]
        if offset > len(rows):
            raise RequestError("invalid_offset")
        result = {
            "schema_version": 1,
            "snapshot_id": token,
            "generation": data["generation"],
            "total": len(rows),
            "entities": rows[offset : offset + limit],
            "next_offset": offset + limit if offset + limit < len(rows) else None,
        }
        if offset == 0:
            result.update(
                {
                    key: value
                    for key, value in data.items()
                    if key not in {"entities", "generation"}
                }
            )
        return result

    def validate(self, profile: dict[str, Any], draft_id: str = "") -> dict[str, Any]:
        """Check references, rule compilation and plan capabilities."""
        self.ensure_active()
        profile = PROFILE(profile)
        catalog = snapshot(self.hass)
        entities = {row["id"]: row for row in catalog["entities"]}
        recipients = {row["id"]: row for row in catalog["recipients"]}
        errors: list[str] = []
        warnings: list[str] = []
        if not profile["name"].strip():
            errors.append("A profile name is required for review.")
        if not profile["cameras"]:
            errors.append("Select at least one camera for a camera monitoring profile.")
        camera_ids = {camera["ref"]["id"] for camera in profile["cameras"]}
        if profile["cameras"] and profile["primary_camera_id"] not in camera_ids:
            errors.append("Select a primary camera from the profile's cameras.")
        for ref in {ref["id"]: ref for ref in references(profile)}.values():
            row = entities.get(ref["id"])
            if row is None:
                errors.append(f"Missing selected entity: {ref['entity_id']}")
            elif any(
                flag in row["flags"]
                for flag in (
                    "disabled",
                    "unavailable",
                    "unknown",
                    "registry_only",
                    "orphaned",
                )
            ):
                warnings.append(
                    f"Selected entity needs attention: {row['entity_id']} "
                    f"({', '.join(row['flags'])})."
                )
            if row and row["entity_id"] != ref["entity_id"]:
                warnings.append(
                    f"Renamed selection resolves to {row['entity_id']} "
                    "by stable registry ID."
                )
        for camera in profile["cameras"]:
            for key in ("ref", "capture", "live"):
                row = entities.get(camera[key]["id"])
                if row and row["domain"] != "camera":
                    errors.append(
                        "Camera/capture/live selections must reference camera entities."
                    )
            if camera["power"] in {"battery", "solar"}:
                warnings.append(
                    "Battery/solar capture is event-driven. "
                    "Passive health reads only HA state."
                )
            if camera["power"] == "unknown":
                warnings.append(
                    "Camera power is unknown; capture capability has not been verified."
                )
            if profile["capture"]["method"] == "http_snapshot":
                if not allowed_http_capture(camera):
                    errors.append(
                        "Verified snapshots require local, always-powered cameras."
                    )
                if (
                    camera["capture"]["id"]
                    not in self.repository.data["http_snapshots"]
                ):
                    errors.append("Verify a snapshot source for each capture camera.")
        for ref in profile["actions"] + profile["capture"]["script"]:
            if not ref["entity_id"].startswith("script."):
                errors.append(
                    "Additional/script adapter selections must reference "
                    "existing scripts."
                )
        health = profile["health"]
        for window in (
            health["quiet"],
            health["maintenance"],
            profile["notifications"]["quiet"],
        ):
            start, end = window["start"], window["end"]
            if bool(start) != bool(end) or (start and start == end):
                errors.append(
                    "Enter distinct start and end times for each enabled window."
                )
        if health["alerts"] and (not health["enabled"] or not health["recipients"]):
            errors.append(
                "Health alerts require passive health and at least one recipient."
            )
        if any(
            camera["power_status"]["critical"] >= camera["power_status"]["warning"]
            for camera in profile["cameras"]
        ):
            errors.append("Battery critical level must be below the warning level.")
        power_domains = {
            "sleep": "binary_sensor",
            "charging": "binary_sensor",
            "battery": "sensor",
            "solar": "sensor",
        }
        for camera in profile["cameras"]:
            for role, expected in power_domains.items():
                if any(
                    not ref["entity_id"].startswith(f"{expected}.")
                    for ref in camera["power_status"][role]
                ):
                    errors.append(
                        f"{role.title()} telemetry requires a {expected} entity."
                    )
        if any(
            not ref["entity_id"].startswith("binary_sensor.")
            for ref in health["hosts"] + health["providers"]
        ):
            errors.append("Host and provider health require an existing binary sensor.")
        selected_recipients = (
            profile["notifications"]["recipients"]
            + profile["notifications"]["email_recipients"]
            + profile["health"]["recipients"]
        )
        for selected in selected_recipients:
            row = recipients.get(selected)
            if row is None or not row["usable"]:
                warnings.append(
                    "A selected notification destination is missing or unavailable."
                )
        if profile["notifications"]["manual_targets"]:
            warnings.append(
                "Manual notification targets are stored only; availability "
                "and delivery are unverified."
            )
        gateway = self.hass.data.get(APP_GATEWAY)
        if getattr(gateway, "standalone", False):
            if (
                profile["notifications"]["mode"] in {"email", "both"}
                and not gateway.smtp
            ):
                warnings.append(
                    "Configure the App's TLS SMTP destination to deliver email."
                )
            if profile["capture"]["method"] == "native" and any(
                camera["power"] in {"battery", "solar"} for camera in profile["cameras"]
            ):
                warnings.append(
                    "Native battery/solar capture is unavailable in App mode. "
                    "Use an approved capture script."
                )
        for draft in self.repository.data["drafts"].values():
            if draft["id"] != draft_id and camera_ids & {
                camera["ref"]["id"] for camera in draft["profile"]["cameras"]
            }:
                warnings.append(
                    "Another disabled draft/template selects the same camera. "
                    "Review overlap before future activation."
                )
                break
        for rule in self.repository.data["rules"].values():
            if rule["id"] != draft_id and camera_ids & {
                camera["ref"]["id"] for camera in rule["profile"]["cameras"]
            }:
                warnings.append(
                    "Another committed rule selects the same camera. "
                    "Review overlap across committed revisions."
                )
                break
        _, rule_errors, rule_warnings = compile_rule(profile, entities)
        warnings.extend(rule_warnings)
        warnings.append(
            "Provider delivery and device wake behavior need separate verification."
        )
        return {
            "schema_version": 1,
            "valid_for_review": not errors,
            "activation_allowed": not errors and not rule_errors,
            "rule_errors": rule_errors,
            "errors": list(dict.fromkeys(errors)),
            "warnings": list(dict.fromkeys(warnings)),
            "checks": {
                "references": "checked",
                "storage_io": "event_store_available",
                "capture": "available_for_explicit_test",
                "notification_delivery": "not_run",
                "rule_simulation": "available",
            },
        }

    def normalize_profile(self, profile: dict[str, Any]) -> dict[str, Any]:
        """Registry identity is authoritative; update renamed display fallbacks."""
        profile = PROFILE(profile)
        if gateway := self.hass.data.get(APP_GATEWAY):
            for ref in references(profile):
                if row := gateway.entities.get(ref["id"]):
                    ref["entity_id"] = row["entity_id"]
            return profile
        registry = er.async_get(self.hass)
        for ref in references(profile):
            if ref["id"].startswith("registry:"):
                entry = registry.async_get(ref["id"].removeprefix("registry:"))
                if entry:
                    ref["entity_id"] = entry.entity_id
        return profile

    def checked_rule(self, profile: dict, draft_id: str = "") -> Rule:
        validation = self.validate(profile, draft_id)
        if not validation["activation_allowed"]:
            raise RequestError("rule_validation_failed", 422)
        entities = {row["id"]: row for row in snapshot(self.hass)["entities"]}
        return compile_rule(profile, entities)[0]

    def commit_check(self, profile: dict, draft_id: str, mode: str) -> None:
        self.ensure_active()
        rule = self.checked_rule(profile, draft_id)
        if mode not in {"evaluate", "operate"}:
            return
        if mode == "operate":
            self.check_capture(profile)
        others = [
            row
            for row in self.repository.data["rules"].values()
            if row["mode"] in {"evaluate", "operate"} and row["id"] != draft_id
        ]
        event_types = {
            trigger["event_type"]
            for row in others
            for trigger in row["profile"]["triggers"]["items"]
            if trigger["kind"] == "bus"
        }
        event_types.update(
            trigger.source.removeprefix("bus:")
            for trigger in rule.triggers
            if trigger.kind == "bus"
        )
        if len(others) >= MAX_EVALUATING or len(event_types) > MAX_BUS_TYPES:
            raise RequestError("evaluation_limit", 409)

    def simulate(self, payload: dict) -> dict:
        profile = payload["profile"]
        rule = self.checked_rule(profile)
        rows = snapshot(self.hass)["entities"]
        results = self.observation.replay(
            rule, payload, {row["id"]: row["entity_id"] for row in rows}
        )
        return {"schema_version": 1, "simulated": True, "results": results}

    def check_capture(self, profile: dict) -> None:
        config = profile["capture"]
        if (
            len(profile["cameras"]) > MAX_EVENT_CAMERAS
            or sum(len(frame_schedule(camera, config)) for camera in profile["cameras"])
            > MAX_EVENT_FRAMES
        ):
            raise RequestError("capture_plan_limit", 422)
        if config["method"] == "unsupported":
            raise RequestError("unsupported_adapter", 422)
        if config["method"] == "http_snapshot":
            sources = self.repository.data["http_snapshots"]
            if any(not allowed_http_capture(camera) for camera in profile["cameras"]):
                raise RequestError("http_snapshot_requires_local_mains", 422)
            if any(
                camera["capture"]["id"] not in sources for camera in profile["cameras"]
            ):
                raise RequestError("http_source_missing", 422)
        if config["method"] == "existing_script" and (
            len(config["script"]) != 1
            or config["script_filename_field"] == config["script_camera_field"]
        ):
            raise RequestError("invalid_capture_script", 422)
        if config["offsets"] != sorted(set(config["offsets"])):
            raise RequestError("invalid_capture_offsets", 422)
        if any(
            camera["power"] == "mains"
            and (camera["frame_override"] or config["frames"]) > len(config["offsets"])
            for camera in profile["cameras"]
        ):
            raise RequestError("missing_capture_offsets", 422)

    async def probe_http_snapshot(
        self,
        camera: dict,
        target: dict,
        *,
        try_recorder_frame: bool,
        try_rtsp: bool = False,
        save_source: bool = True,
        recorder_frame: bool = False,
    ) -> dict:
        key = camera["id"]
        adapters = self.events.adapters
        if not key.startswith("registry:"):
            raise RequestError("http_source_requires_registry", 422)
        adapters.preview_reference(camera, require_available=False)
        if save_source:
            self.repository.ensure_http_source_editable(key)
        if adapters.http_probe_lock.locked():
            raise RequestError("http_snapshot_busy", 409)
        async with adapters.http_probe_lock:
            started = monotonic()
            async with (
                asyncio.timeout(22 if try_rtsp else 16),
                adapters.camera_locks[hash(key) % len(adapters.camera_locks)],
                adapters.workers,
            ):
                selection = CAMERA(
                    {
                        "ref": camera,
                        "capture": camera,
                        "live": camera,
                        "power": "mains",
                        "connection": "local_hub",
                    }
                )

                async def check_request() -> None:
                    self.ensure_active()
                    await self.previews.check_policy(key)
                    await adapters.take_budget(key, selection)

                async def capture_variant(recorder_frame: bool) -> bytes:
                    await check_request()
                    jpeg = await fetch_snapshot(target, recorder_frame, TEST_TIMEOUT)
                    return await self.hass.async_add_executor_job(jpeg_thumbnail, jpeg)

                http_error = ""
                rtsp_result = ""
                http_thumb = None
                rtsp_thumb = None
                try:
                    try:
                        http_thumb = await capture_variant(recorder_frame)
                    except RequestError as error:
                        if (
                            recorder_frame
                            or "url" in target
                            or not try_recorder_frame
                            or error.code not in RECORDER_FALLBACK
                        ):
                            raise
                        http_thumb = await capture_variant(True)
                        recorder_frame = True
                except RequestError as error:
                    if not try_rtsp:
                        raise
                    http_error = error.code
                if try_rtsp:
                    try:
                        data = await adapters.rtsp_still(
                            selection, TEST_TIMEOUT, check_request
                        )
                        rtsp_thumb = await self.hass.async_add_executor_job(
                            jpeg_thumbnail, data
                        )
                        rtsp_result = "verified"
                    except RequestError as error:
                        if not http_thumb:
                            if http_error == "http_snapshot_auth_failed":
                                raise RequestError(http_error, 422) from None
                            raise
                        rtsp_result = error.code
            self.ensure_active()
            adapters.preview_reference(camera, require_available=False)
            elapsed_ms = round((monotonic() - started) * 1000)
            protocol = (
                "http_rtsp"
                if http_thumb and rtsp_thumb
                else "http"
                if http_thumb
                else "rtsp"
            )
            verified_at = datetime.now(UTC).isoformat()
            if save_source:
                await self.repository.set_http_source(
                    key,
                    {
                        "target": target
                        if http_thumb
                        else {
                            key: value for key, value in target.items() if key != "url"
                        }
                        | {"auth": "none", "username": "", "password": ""},
                        "recorder_frame": recorder_frame,
                        "verified_at": verified_at,
                        "protocol": protocol,
                    },
                )
            return {
                "channel": target["channel"],
                "recorder_frame": recorder_frame,
                "verified_at": verified_at,
                "elapsed_ms": elapsed_ms,
                "protocol": protocol,
                "jpeg": b64encode(http_thumb or rtsp_thumb).decode("ascii"),
                **({"rtsp_result": rtsp_result} if rtsp_result else {}),
                **({"http_result": http_error} if http_error else {}),
            }

    async def probe_saved_camera_signin(self, camera: dict, verified_at: str) -> dict:
        record = self.repository.data["http_snapshots"].get(camera["id"])
        if not record or record.get("protocol", "http") == "rtsp":
            raise RequestError("http_source_mapping_missing", 422)
        if record["verified_at"] != verified_at:
            raise RequestError("http_source_mapping_changed", 409)
        return await self.probe_http_snapshot(
            camera,
            record["target"],
            try_recorder_frame=False,
            recorder_frame=record["recorder_frame"],
            save_source=False,
        )

    def http_snapshot_candidates(self, catalog: dict | None = None) -> list[dict]:
        catalog = snapshot(self.hass) if catalog is None else catalog
        if gateway := self.hass.data.get(APP_GATEWAY):
            addresses = gateway.snapshot_addresses
            channels = gateway.snapshot_channels
        else:
            registry = dr.async_get(self.hass)
            addresses = {
                device.id: address
                for device in registry.devices
                if (address := device_snapshot_address(device.configuration_url))
            }
            child_devices = [
                {
                    "id": device.id,
                    "via_device_id": device.parent_device_id,
                    "disabled": bool(device.disabled_by),
                }
                for device in registry.child_devices
            ]
            catalog = catalog | {"devices": [*catalog["devices"], *child_devices]}
            channels = {
                f"registry:{entry.id}": channel
                for entry in er.async_get(self.hass).entities.values()
                if entry.domain == "camera"
                and (channel := profile_channel(entry.original_name, entry.entity_id))
            }
        return dahua_candidates(catalog, addresses, channels)

    def http_snapshot_signin(self, address: dict) -> dict | None:
        signins = {
            (target["auth"], target["username"], target["password"])
            for item in self.repository.data["http_snapshots"].values()
            if item.get("protocol", "http") != "rtsp"
            for target in (item["target"],)
            if "url" not in target
            and all(target[key] == value for key, value in address.items())
        }
        if len(signins) == 1:
            auth, username, password = next(iter(signins))
            return {"auth": auth, "username": username, "password": password}
        return None

    def http_snapshot_plan(self) -> dict:
        sources = self.repository.data["http_snapshots"]
        catalog = snapshot(self.hass)
        dahua = self.http_snapshot_candidates(catalog)
        recorder = {item["camera"]["id"]: item for item in dahua}
        return {
            "schema_version": 1,
            "cameras": [
                candidate
                | {
                    "saved": candidate["camera"]["id"] in sources,
                    "endpoint": str(
                        snapshot_url(
                            candidate["address"] | {"channel": candidate["channel"]},
                            False,
                        )
                    )
                    if candidate["address"] and candidate["channel"]
                    else None,
                    "saved_signin": bool(
                        candidate["address"]
                        and self.http_snapshot_signin(candidate["address"])
                    ),
                }
                for candidate in dahua[:200]
            ],
            "suggestions": {
                row["id"]: [
                    {
                        "id": key,
                        "label": label,
                        "origin": str(snapshot_url(target, False).origin()),
                    }
                    for key, (label, target, _recorder) in options.items()
                ]
                for row in catalog["entities"]
                if row["domain"] == "camera"
                and (options := self._snapshot_options(row, recorder.get(row["id"])))
            },
            "sources": [
                {
                    "id": key,
                    "url": str(snapshot_url(record["target"], record["recorder_frame"]))
                    if record.get("protocol", "http") != "rtsp"
                    and "url" not in record["target"]
                    else None,
                    **(
                        {
                            "manual_origin": str(
                                snapshot_url(record["target"], False).origin()
                            )
                        }
                        if "url" in record["target"]
                        else {}
                    ),
                    "channel": record["target"]["channel"],
                    "protocol": record.get("protocol", "http"),
                    "verified_at": record["verified_at"],
                    "saved_signin": record["target"]["auth"] != "none",
                }
                for key, record in sources.items()
            ],
        }

    def _snapshot_options(self, row: dict, recorder: dict | None) -> dict:
        if row["disabled"] or not row["id"].startswith("registry:"):
            return {}
        entity_id = row["entity_id"]
        if (state := self.hass.states.get(entity_id)) is None:
            return {}
        channel = (recorder or {}).get("channel") or 1
        values = [
            (state.attributes.get(key), "Reported by camera")
            for key in SNAPSHOT_ATTRIBUTES
        ]
        if (
            self.hass.data.get(APP_GATEWAY) is None
            and row["integration"] == "generic"
            and (
                entry := self.hass.config_entries.async_get_entry(
                    row["config_entry_id"]
                )
            )
        ):
            values.insert(
                0, (entry.options.get("still_image_url"), "Home Assistant still image")
            )
        options = {}

        def add(label: str, target: dict, allow_recorder: bool):
            endpoint = str(snapshot_url(target, False))
            key = sha256(f"{row['id']}\n{endpoint}".encode()).hexdigest()
            options.setdefault(key, (label, target, allow_recorder))

        for value, label in values:
            if target := advertised_snapshot_target(value, channel):
                add(label, target, False)
        if recorder and recorder["address"] and recorder["channel"]:
            add(
                "Dahua snapshot",
                recorder["address"] | {"channel": recorder["channel"]},
                recorder["recorder"],
            )
        return options

    async def probe_snapshot_candidate(
        self, camera: dict, candidate_id: str, signin: dict, *, save_source: bool
    ) -> dict:
        catalog = snapshot(self.hass)
        row = next(
            (
                row
                for row in catalog["entities"]
                if row["domain"] == "camera"
                and row["id"] == camera["id"]
                and row["entity_id"] == camera["entity_id"]
            ),
            None,
        )
        recorder = next(
            (
                item
                for item in self.http_snapshot_candidates(catalog)
                if item["camera"] == camera
            ),
            None,
        )
        options = self._snapshot_options(row, recorder) if row else {}
        if candidate_id not in options:
            raise RequestError("http_source_mapping_changed", 409)
        _label, target, allow_recorder = options[candidate_id]
        return await self.probe_http_snapshot(
            camera,
            HTTP_SNAPSHOT_TARGET(target | signin),
            try_recorder_frame=allow_recorder,
            save_source=save_source,
        )

    async def probe_discovered_http_snapshot(
        self,
        camera: dict,
        expected_url: str,
        signin: dict,
        *,
        try_recorder_frame: bool,
        try_rtsp: bool = False,
        save_source: bool = True,
    ) -> dict:
        candidate = next(
            (
                item
                for item in self.http_snapshot_candidates()
                if item["camera"] == camera
            ),
            None,
        )
        if not candidate or not candidate["address"] or candidate["channel"] is None:
            raise RequestError("http_source_mapping_missing", 422)
        endpoint = candidate["address"] | {"channel": candidate["channel"]}
        if str(snapshot_url(endpoint, False)) != expected_url:
            raise RequestError("http_source_mapping_changed", 409)
        if signin["auth"] == "saved":
            signin = self.http_snapshot_signin(candidate["address"])
            if signin is None:
                raise RequestError("http_source_signin_missing", 422)
        target = HTTP_SNAPSHOT_TARGET(endpoint | signin)
        return await self.probe_http_snapshot(
            camera,
            target,
            try_recorder_frame=try_recorder_frame and candidate["recorder"],
            try_rtsp=try_rtsp,
            save_source=save_source,
        )

    async def remove_http_snapshot(self, key: str) -> None:
        lock = self.events.adapters.http_probe_lock
        if lock.locked():
            raise RequestError("http_snapshot_busy", 409)
        async with lock:
            await self.repository.set_http_source(key, None)

    async def close(self) -> None:
        self.active = False
        self.observation.close()
        await self.health.close()
        await self.archive.close()
        await self.previews.close()
        self.legacy.snapshots.clear()
        await self.events.close()
        for unsubscribe in self._unsubscribes:
            unsubscribe()
        self._unsubscribes.clear()
        if self._timer:
            self._timer.cancel()
            self._timer = None
        self._snapshots.clear()
        await self.repository.close()

    def settings(self) -> dict[str, Any]:
        self.ensure_active()
        data = self.repository.data
        return {
            "schema_version": 1,
            **deepcopy(data["settings"]),
            "preview_cameras": deepcopy(data["preview_cameras"]),
            "http_snapshots": [
                {
                    "id": key,
                    "channel": record["target"]["channel"],
                    "verified_at": record["verified_at"],
                    "protocol": record.get("protocol", "http"),
                }
                for key, record in data["http_snapshots"].items()
            ],
        }
