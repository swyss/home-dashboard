from fastapi import APIRouter

from app.models.settings import AppSettings
from app.services.settings_service import settings_service

router = APIRouter(prefix="/settings", tags=["settings"])

# ---------------------------------------------------------------------------
# Application settings endpoints
# ---------------------------------------------------------------------------


@router.get("")
def get_settings() -> AppSettings:
    return settings_service.get()


@router.put("")
def update_settings(settings: AppSettings) -> AppSettings:
    return settings_service.save(settings)