from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

# ---------------------------------------------------------------------------
# Application configuration
# ---------------------------------------------------------------------------


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_prefix="APP_",
        extra="ignore",
    )

    app_name: str = "Home Dashboard Backend"
    app_version: str = "1.0.0"

    data_path: Path = Path("./data")
    shelve_file: Path = Path("./data/storage/state/app")
    weather_parquet_dir: Path = Path("./data/storage/timeseries/weather")

    # Compiled Vue SPA (relative to the backend working directory)
    frontend_dist: Path = Path("../frontend/vue-project/dist")

    log_level: str = "INFO"

    # Comma-separated list of allowed CORS origins (dev only)
    cors_origins: str = "http://localhost:5173,http://localhost:3000"

    @property
    def shelve_path_str(self) -> str:
        return str(self.shelve_file)

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


settings = Settings()

# Ensure required directories exist on startup
settings.data_path.mkdir(parents=True, exist_ok=True)
settings.shelve_file.parent.mkdir(parents=True, exist_ok=True)
settings.weather_parquet_dir.mkdir(parents=True, exist_ok=True)