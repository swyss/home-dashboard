from pydantic import BaseModel

# ---------------------------------------------------------------------------
# Weather domain models
# ---------------------------------------------------------------------------


class WeatherLocation(BaseModel):
    latitude: float = 47.4641
    longitude: float = 7.8089
    city: str = "Sissach"
    timezone: str = "Europe/Zurich"


class WeatherSettings(BaseModel):
    location: WeatherLocation = WeatherLocation()
    pollIntervalMinutes: int = 15
    historyRetentionDays: int = 90
    enabled: bool = True


class CurrentWeather(BaseModel):
    time: str
    temperature: float
    humidity: float
    weatherCode: int
    windSpeed: float
    windDirection: float
    precipitation: float
    cloudCover: float
    isDay: int
    surfacePressure: float


class WeatherHistoryPoint(BaseModel):
    time: str
    temperature: float
    humidity: float
    precipitation: float
    windSpeed: float