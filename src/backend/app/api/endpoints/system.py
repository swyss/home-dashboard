import psutil
from fastapi import APIRouter

from app.core.runtime import Runtime

router = APIRouter(prefix="/system", tags=["system"])

# ---------------------------------------------------------------------------
# System state and resource metrics
# ---------------------------------------------------------------------------


@router.get("/state")
def state() -> dict[str, object]:
    return Runtime.state()


@router.get("/resources")
def resources() -> dict[str, object]:
    return {
        "cpu": psutil.cpu_percent(),
        "memory": psutil.virtual_memory()._asdict(),
        "disk": psutil.disk_usage("/")._asdict(),
    }