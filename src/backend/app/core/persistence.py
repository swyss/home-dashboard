import shelve
import threading
from typing import Any

from app.core.config import settings

# ---------------------------------------------------------------------------
# Thread-safe key-value store backed by shelve
# ---------------------------------------------------------------------------


class ShelveStore:
    def __init__(self) -> None:
        self._path = settings.shelve_path_str
        self._lock = threading.Lock()

    def get(self, key: str, default: Any = None) -> Any:
        with self._lock, shelve.open(self._path) as db:
            return db.get(key, default)

    def set(self, key: str, value: Any) -> None:
        with self._lock, shelve.open(self._path, writeback=False) as db:
            db[key] = value

    def delete(self, key: str) -> bool:
        with self._lock, shelve.open(self._path) as db:
            if key in db:
                del db[key]
                return True
            return False


store = ShelveStore()