from fastapi import APIRouter

from app.api.endpoints import health, plants, settings, system, tasks, weather

# ---------------------------------------------------------------------------
# Central API router aggregating all endpoint routers
# ---------------------------------------------------------------------------

api_router = APIRouter()

api_router.include_router(health.router)
api_router.include_router(system.router)
api_router.include_router(settings.router)
api_router.include_router(plants.router)
api_router.include_router(tasks.router)
api_router.include_router(weather.router)