from pydantic import BaseModel

# ---------------------------------------------------------------------------
# Persisted application settings model
# ---------------------------------------------------------------------------


class AppSettings(BaseModel):
    plantReminderHour: int = 8
    notifications: bool = True
    theme: str = "dark"
    language: str = "de-CH"
    timezone: str = "Europe/Zurich"
    dashboardRefreshSeconds: int = 30