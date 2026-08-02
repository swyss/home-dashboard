from fastapi import APIRouter, HTTPException, Query

from app.models.weather import CurrentWeather, WeatherHistoryPoint, WeatherSettings
from app.services.weather_service import weather_service

router = APIRouter(prefix="/weather", tags=["weather"])

# ---------------------------------------------------------------------------
# Weather endpoints
# ---------------------------------------------------------------------------


@router.get("/current")
async def current_weather() -> CurrentWeather:
    try:
        return await weather_service.fetch_current()
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(status_code=502, detail=f"Weather source error: {exc}") from exc


@router.get("/history")
def weather_history(
    hours: int = Query(default=24, ge=1, le=720),
) -> list[WeatherHistoryPoint]:
    return weather_service.get_history(hours)


@router.get("/settings")
def get_weather_settings() -> WeatherSettings:
    return weather_service.get_settings()


@router.put("/settings")
def update_weather_settings(settings: WeatherSettings) -> WeatherSettings:
    return weather_service.save_settings(settings)