import asyncio
from datetime import datetime, timedelta, timezone

import httpx
from loguru import logger

from app.core.persistence import store
from app.core.timeseries import weather_timeseries
from app.models.weather import (
    CurrentWeather,
    WeatherHistoryPoint,
    WeatherSettings,
)

WEATHER_SETTINGS_KEY = "weather_settings"

OPEN_METEO_URL = "https://api.open-meteo.com/v1/forecast"

# Current-weather variables requested from open-meteo
CURRENT_VARS = [
    "temperature_2m",
    "relative_humidity_2m",
    "is_day",
    "weather_code",
    "cloud_cover",
    "surface_pressure",
    "precipitation",
    "wind_speed_10m",
    "wind_direction_10m",
]

# ---------------------------------------------------------------------------
# Weather retrieval, persistence and background polling
# ---------------------------------------------------------------------------


class WeatherService:
    def get_settings(self) -> WeatherSettings:
        raw = store.get(WEATHER_SETTINGS_KEY, None)
        if raw is None:
            defaults = WeatherSettings()
            self.save_settings(defaults)
            return defaults
        return WeatherSettings(**raw)

    def save_settings(self, settings: WeatherSettings) -> WeatherSettings:
        store.set(WEATHER_SETTINGS_KEY, settings.model_dump())
        return settings

    async def fetch_current(self) -> CurrentWeather:
        cfg = self.get_settings()
        params = {
            "latitude": cfg.location.latitude,
            "longitude": cfg.location.longitude,
            "current": ",".join(CURRENT_VARS),
            "timezone": "UTC",
        }

        async with httpx.AsyncClient(timeout=15.0) as client:
            response = await client.get(OPEN_METEO_URL, params=params)
            response.raise_for_status()
            data = response.json()

        current = data["current"]
        # open-meteo returns local-naive time for the requested timezone (UTC)
        iso_time = f"{current['time']}:00Z" if len(current["time"]) == 16 else current["time"]

        return CurrentWeather(
            time=iso_time,
            temperature=float(current["temperature_2m"]),
            humidity=float(current["relative_humidity_2m"]),
            weatherCode=int(current["weather_code"]),
            windSpeed=float(current["wind_speed_10m"]),
            windDirection=float(current["wind_direction_10m"]),
            precipitation=float(current["precipitation"]),
            cloudCover=float(current["cloud_cover"]),
            isDay=int(current["is_day"]),
            surfacePressure=float(current["surface_pressure"]),
        )

    async def poll_and_persist(self) -> CurrentWeather:
        current = await self.fetch_current()
        weather_timeseries.append(
            {
                "time": current.time,
                "temperature": current.temperature,
                "humidity": current.humidity,
                "precipitation": current.precipitation,
                "windSpeed": current.windSpeed,
                "weatherCode": current.weatherCode,
                "cloudCover": current.cloudCover,
                "surfacePressure": current.surfacePressure,
            }
        )
        logger.debug("Weather persisted at {}", current.time)
        return current

    def get_history(self, hours: int = 24) -> list[WeatherHistoryPoint]:
        end = datetime.now(timezone.utc)
        start = end - timedelta(hours=hours)
        frame = weather_timeseries.read_range(start, end)

        if frame.empty:
            return []

        return [
            WeatherHistoryPoint(
                time=row["time"],
                temperature=float(row["temperature"]),
                humidity=float(row["humidity"]),
                precipitation=float(row["precipitation"]),
                windSpeed=float(row["windSpeed"]),
            )
            for _, row in frame.iterrows()
        ]


weather_service = WeatherService()

# ---------------------------------------------------------------------------
# Background poller (started on application lifespan)
# ---------------------------------------------------------------------------


class WeatherPoller:
    def __init__(self) -> None:
        self._task: asyncio.Task | None = None
        self._stop = asyncio.Event()

    async def _run(self) -> None:
        logger.info("Weather poller started")
        while not self._stop.is_set():
            cfg = weather_service.get_settings()

            if cfg.enabled:
                try:
                    await weather_service.poll_and_persist()
                    weather_timeseries.prune(cfg.historyRetentionDays)
                except Exception as exc:  # noqa: BLE001
                    logger.error("Weather poll failed: {}", exc)

            interval = max(1, cfg.pollIntervalMinutes) * 60
            try:
                await asyncio.wait_for(self._stop.wait(), timeout=interval)
            except asyncio.TimeoutError:
                continue

        logger.info("Weather poller stopped")

    def start(self) -> None:
        if self._task is None:
            self._stop.clear()
            self._task = asyncio.create_task(self._run())

    async def stop(self) -> None:
        self._stop.set()
        if self._task is not None:
            await self._task
            self._task = None


weather_poller = WeatherPoller()