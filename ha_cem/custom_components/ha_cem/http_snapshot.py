"""Dahua stills from explicit LAN targets with bounded, private requests."""

import asyncio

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

TEST_TIMEOUT = 6
RECORDER_FALLBACK = {"http_snapshot_unsupported", "invalid_jpeg", "image_dimensions"}
LOCAL_CONNECTIONS = {"local_direct", "local_hub"}


def allowed_http_capture(camera: dict) -> bool:
    return camera["power"] == "mains" and camera["connection"] in LOCAL_CONNECTIONS


async def fetch_snapshot(target: dict, recorder_frame: bool, deadline: int) -> bytes:
    """Fetch only the canonical path on the approved device and channel."""
    query = {"channel": str(target["channel"])}
    if recorder_frame:
        query["type"] = "1"
    url = URL.build(
        scheme=target["scheme"],
        host=target["host"],
        port=target["port"],
        path="/cgi-bin/snapshot.cgi",
        query=query,
    )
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
