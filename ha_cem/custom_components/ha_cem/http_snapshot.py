"""HTTP stills from explicit LAN targets with bounded, private requests."""

import asyncio
import re
from urllib.parse import urlsplit

import probatio as vol
from aiohttp import (
    ClientError,
    ClientSession,
    ClientTimeout,
    DigestAuthMiddleware,
    DummyCookieJar,
    encode_basic_auth,
)
from yarl import URL

from .event_store import MAX_FRAME
from .repository import RequestError
from .schema import manual_snapshot_origin, snapshot_host

TEST_TIMEOUT = 6
RECORDER_FALLBACK = {"http_snapshot_unsupported", "invalid_jpeg", "image_dimensions"}
LOCAL_CONNECTIONS = {"local_direct", "local_hub"}
SNAPSHOT_ATTRIBUTES = ("snapshot_url", "still_image_url", "snapshot_uri")
_PROFILE_CHANNEL = re.compile(
    r"(?:^|[^a-z0-9])mediaprofile[_ ]channel([1-9][0-9]{0,2})[_ ]"
    r"(?:mainstream|substream[0-9]+)(?:$|[^a-z0-9])",
    re.IGNORECASE,
)
_RECORDER_MODEL = re.compile(r"^(?:(?:DH|DHI)-)?(?:XVR|NVR|DVR)", re.IGNORECASE)
_IPC_MODEL = re.compile(r"^(?:(?:DH|DHI)-)?IPC", re.IGNORECASE)


def allowed_http_capture(camera: dict) -> bool:
    return camera["power"] == "mains" and camera["connection"] in LOCAL_CONNECTIONS


def device_snapshot_address(value: str | None) -> dict | None:
    """Keep only a safe private origin from the registry's configuration URL."""
    if not isinstance(value, str) or not value:
        return None
    try:
        url = urlsplit(value)
        if (
            url.scheme not in {"http", "https"}
            or not url.hostname
            or url.username is not None
        ):
            return None
        host = snapshot_host(url.hostname)
        port = (
            url.port if url.port is not None else (443 if url.scheme == "https" else 80)
        )
        if 1 <= port <= 65535:
            return {"scheme": url.scheme, "host": host, "port": port}
    except (ValueError, vol.Invalid):
        pass
    return None


def advertised_snapshot_target(value: object, channel: int) -> dict | None:
    """Use a literal local still URL with no embedded credentials or tokens."""
    if not isinstance(value, str) or any(char in value for char in "{}"):
        return None
    try:
        address = manual_snapshot_origin(value)
        snapshot_host(address["host"])
        url = URL(value, encoded=True)
        query = url.query
        if not 1 <= address["port"] <= 65535 or any(
            key not in {"channel", "type", "subtype", "width", "height"}
            or not re.fullmatch(r"[0-9]{1,5}", val)
            for key, val in query.items()
        ):
            return None
    except (ValueError, vol.Invalid):
        return None
    channels = query.getall("channel", [])
    if len(channels) == 1 and 1 <= int(channels[0]) <= 256:
        channel = int(channels[0])
    return address | {"url": value, "channel": channel}


def profile_channel(*names: str | None) -> int | None:
    channels = {
        int(match[1])
        for name in names
        if name
        for match in _PROFILE_CHANNEL.finditer(name)
    }
    if len(channels) == 1 and (channel := next(iter(channels))) <= 256:
        return channel
    return None


def dahua_candidates(catalog: dict, addresses: dict, channels: dict) -> list[dict]:
    devices = {row["id"]: row for row in catalog["devices"]}
    candidates = []
    for row in catalog["entities"]:
        if (
            row["domain"] != "camera"
            or row["disabled"]
            or row["state"] is None
            or not row["id"].startswith("registry:")
        ):
            continue
        device = devices.get(row["device_id"], {})
        parent = devices.get(device.get("via_device_id"), {})
        recorder = parent if _RECORDER_MODEL.match(parent.get("model", "")) else {}
        endpoint = device if device.get("id") in addresses else recorder or device
        if device.get("disabled") or endpoint.get("disabled"):
            continue
        model = endpoint.get("model", "")
        is_recorder = bool(_RECORDER_MODEL.match(model))
        is_ipc = bool(_IPC_MODEL.match(model))
        vendor_match = "dahua" in endpoint.get("manufacturer", "").lower()
        model_match = model.upper().startswith(("DH-", "DHI-"))
        if not (vendor_match or (model_match and (is_recorder or is_ipc))):
            continue
        channel = channels.get(row["id"])
        if channel is None and is_ipc:
            channel = 1
        candidates.append(
            {
                "camera": {"id": row["id"], "entity_id": row["entity_id"]},
                "name": row["name"],
                "device": endpoint.get("name", ""),
                "address": addresses.get(endpoint.get("id")),
                "channel": channel,
                "recorder": is_recorder,
            }
        )
    return candidates


def snapshot_url(target: dict, recorder_frame: bool) -> URL:
    """Use a verified manual URL or build the canonical Dahua endpoint."""
    if "url" in target:
        return URL(target["url"], encoded=True)
    query = {"channel": str(target["channel"])}
    if recorder_frame:
        query["type"] = "1"
    return URL.build(
        scheme=target["scheme"],
        host=target["host"],
        port=target["port"],
        path="/cgi-bin/snapshot.cgi",
        query=query,
    )


async def fetch_snapshot(target: dict, recorder_frame: bool, deadline: int) -> bytes:
    """Fetch a JPEG from the explicitly approved endpoint."""
    url = snapshot_url(target, recorder_frame)
    auth = target["auth"]
    credentials = (target["username"], target["password"])
    middlewares = (DigestAuthMiddleware(*credentials),) if auth == "digest" else ()
    headers = {"Accept": "image/jpeg", "Accept-Encoding": "identity"}
    if auth == "basic":
        headers["Authorization"] = encode_basic_auth(*credentials)
    try:
        async with (
            asyncio.timeout(deadline),
            ClientSession(
                cookie_jar=DummyCookieJar(),
                trust_env=False,
                auto_decompress=False,
                middlewares=middlewares,
                timeout=ClientTimeout(total=deadline, sock_connect=min(3, deadline)),
            ) as session,
            session.get(
                url,
                allow_redirects=False,
                headers=headers,
            ) as response,
        ):
            if response.status in {401, 403}:
                raise RequestError("http_snapshot_auth_failed", 422)
            if response.status != 200:
                code = (
                    "http_snapshot_unsupported"
                    if response.status in {400, 404, 405, 501}
                    else "http_snapshot_response"
                )
                raise RequestError(code, 422)
            if (
                response.content_type != "image/jpeg"
                or response.headers.get("Content-Encoding", "identity") != "identity"
            ):
                raise RequestError("invalid_jpeg", 422)
            length = response.content_length
            if length is not None and length > MAX_FRAME:
                raise RequestError("http_snapshot_too_large", 422)
            data = bytearray()
            async for chunk in response.content.iter_chunked(64 * 1024):
                if len(data) + len(chunk) > MAX_FRAME:
                    raise RequestError("http_snapshot_too_large", 422)
                data.extend(chunk)
            return bytes(data)
    except TimeoutError:
        raise RequestError("http_snapshot_timeout", 408) from None
    except (ClientError, ValueError):
        raise RequestError("http_snapshot_connection_failed", 422) from None
