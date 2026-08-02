import os
import platform
import time
from typing import Any

# ---------------------------------------------------------------------------
# Runtime metadata for the running process
# ---------------------------------------------------------------------------


class Runtime:
    start_time: float = time.time()

    @staticmethod
    def state() -> dict[str, Any]:
        return {
            "pid": os.getpid(),
            "hostname": platform.node(),
            "python": platform.python_version(),
            "uptime": round(time.time() - Runtime.start_time, 2),
        }