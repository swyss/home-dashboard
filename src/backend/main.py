from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import settings
from app.core.logger import setup_logger
from app.core.spa import mount_frontend
from app.services.weather_service import weather_poller

# ---------------------------------------------------------------------------
# Application lifespan: start and stop the background weather poller
# ---------------------------------------------------------------------------


@asynccontextmanager
async def lifespan(app: FastAPI):
    setup_logger()
    weather_poller.start()
    yield
    await weather_poller.stop()


app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    lifespan=lifespan,
)

# CORS is only relevant for the split dev setup (Vite on another port)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API first, so /api/* is never shadowed by the SPA catch-all
app.include_router(api_router, prefix="/api")

# SPA catch-all mounted last (serves index.html for client routes)
mount_frontend(app, settings.frontend_dist)