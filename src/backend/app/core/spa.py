from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from loguru import logger
from starlette.requests import Request
from starlette.responses import Response

# ---------------------------------------------------------------------------
# Serve the compiled Vue SPA with client-side routing fallback
# ---------------------------------------------------------------------------


class SpaStaticFiles(StaticFiles):
    async def get_response(self, path: str, scope) -> Response:
        # Fall back to index.html for unknown client-side routes
        try:
            return await super().get_response(path, scope)
        except Exception:
            return await super().get_response("index.html", scope)


def mount_frontend(app: FastAPI, dist_dir: Path) -> None:
    if not dist_dir.exists():
        logger.warning(
            "Frontend dist not found at {} - SPA will not be served", dist_dir
        )
        return

    index_file = dist_dir / "index.html"
    if not index_file.exists():
        logger.warning("index.html missing in {} - build the frontend first", dist_dir)
        return

    # Mount at root; API is under /api and takes precedence via router order
    app.mount("/", SpaStaticFiles(directory=str(dist_dir), html=True), name="spa")
    logger.info("Frontend mounted from {}", dist_dir)
