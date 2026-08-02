from fastapi import APIRouter

router = APIRouter(prefix="/health", tags=["health"])

# ---------------------------------------------------------------------------
# Liveness endpoint
# ---------------------------------------------------------------------------


@router.get("")
def health() -> dict[str, str]:
    return {"status": "ok"}