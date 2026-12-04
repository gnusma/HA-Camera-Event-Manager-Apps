"""Keep a bounded, private diagnostic log for the current App process."""

import logging
from collections import deque
from contextlib import contextmanager
from time import gmtime
from uuid import uuid4

from custom_components.ha_cem.const import APP_LOGGER

LOGGER = logging.getLogger(APP_LOGGER)
MAX_LOG_LINES = 1000
MAX_LOG_LINE_LENGTH = 400


class DiagnosticFormatter(logging.Formatter):
    converter = staticmethod(gmtime)

    def format(self, record: logging.LogRecord) -> str:
        # Exception messages and stack traces can reveal credentials or URLs.
        message = " ".join(record.getMessage().splitlines())[:MAX_LOG_LINE_LENGTH]
        timestamp = self.formatTime(record, "%Y-%m-%dT%H:%M:%S")
        return f"{timestamp}Z {record.levelname} {message}"


class SessionLog(logging.Handler):
    def __init__(self) -> None:
        super().__init__(logging.DEBUG)
        self.session = uuid4().hex[:8]
        self.lines: deque[str] = deque(maxlen=MAX_LOG_LINES)
        self.setFormatter(DiagnosticFormatter())

    def emit(self, record: logging.LogRecord) -> None:
        self.lines.append(self.format(record))

    def read(self) -> str:
        with self.lock:
            return f"Camera Event Manager session {self.session}\n" + "".join(
                f"{line}\n" for line in self.lines
            )


@contextmanager
def session_logging():
    """Set up only App-owned records and release both handlers on exit."""
    session = SessionLog()
    stream = logging.StreamHandler()
    stream.setLevel(logging.INFO)
    stream.setFormatter(session.formatter)
    previous_level, previous_propagate = LOGGER.level, LOGGER.propagate
    LOGGER.setLevel(logging.DEBUG)
    LOGGER.propagate = False
    LOGGER.addHandler(session)
    LOGGER.addHandler(stream)
    try:
        yield session
    finally:
        LOGGER.removeHandler(stream)
        LOGGER.removeHandler(session)
        LOGGER.setLevel(previous_level)
        LOGGER.propagate = previous_propagate
        stream.close()
        session.close()
