from app.core.persistence import store
from app.models.settings import AppSettings

SETTINGS_KEY = "settings"

# ---------------------------------------------------------------------------
# Business logic for application settings
# ---------------------------------------------------------------------------


class SettingsService:
    def get(self) -> AppSettings:
        data = store.get(SETTINGS_KEY, None)
        if data is None:
            defaults = AppSettings()
            self.save(defaults)
            return defaults
        return AppSettings(**data)

    def save(self, settings: AppSettings) -> AppSettings:
        store.set(SETTINGS_KEY, settings.model_dump())
        return settings


settings_service = SettingsService()