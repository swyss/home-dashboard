# ---------------------------------------------------------------------------
# Gunicorn configuration for production (Linux, behind Apache reverse proxy)
# ---------------------------------------------------------------------------

import multiprocessing

# Uvicorn worker class provides ASGI support for FastAPI
worker_class = "uvicorn.workers.UvicornWorker"

# One master + N workers; background poller must run in a single worker only
workers = 1

bind = "127.0.0.1:8000"

timeout = 60
graceful_timeout = 30
keepalive = 5

accesslog = "-"
errorlog = "-"
loglevel = "info"