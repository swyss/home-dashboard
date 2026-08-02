import threading
from datetime import datetime, timedelta
from pathlib import Path

import pandas as pd

from app.core.config import settings

# ---------------------------------------------------------------------------
# Parquet-based time-series store, partitioned by UTC day (fastparquet engine)
# ---------------------------------------------------------------------------


class ParquetTimeSeriesStore:
    ENGINE = "fastparquet"

    def __init__(self, base_dir: Path) -> None:
        self._base_dir = base_dir
        self._base_dir.mkdir(parents=True, exist_ok=True)
        self._lock = threading.Lock()

    def _partition_path(self, day: str) -> Path:
        # One file per UTC day, e.g. weather-2026-08-01.parquet
        return self._base_dir / f"weather-{day}.parquet"

    def append(self, record: dict) -> None:
        # record must contain an ISO 'time' field
        ts = datetime.fromisoformat(record["time"].replace("Z", "+00:00"))
        day = ts.date().isoformat()
        path = self._partition_path(day)

        frame = pd.DataFrame([record])

        with self._lock:
            if path.exists():
                existing = pd.read_parquet(path, engine=self.ENGINE)
                combined = pd.concat([existing, frame], ignore_index=True)
                combined = combined.drop_duplicates(subset=["time"], keep="last")
            else:
                combined = frame

            combined.to_parquet(path, engine=self.ENGINE, index=False)

    def read_range(self, start: datetime, end: datetime) -> pd.DataFrame:
        frames: list[pd.DataFrame] = []

        current = start.date()
        while current <= end.date():
            path = self._partition_path(current.isoformat())
            if path.exists():
                frames.append(pd.read_parquet(path, engine=self.ENGINE))
            current += timedelta(days=1)

        if not frames:
            return pd.DataFrame()

        result = pd.concat(frames, ignore_index=True)
        result["_parsed"] = pd.to_datetime(result["time"], utc=True, format="ISO8601")

        # start/end may be tz-aware or naive; normalize both to UTC Timestamps
        start_ts = pd.Timestamp(start)
        end_ts = pd.Timestamp(end)
        start_ts = start_ts.tz_localize("UTC") if start_ts.tzinfo is None else start_ts.tz_convert("UTC")
        end_ts = end_ts.tz_localize("UTC") if end_ts.tzinfo is None else end_ts.tz_convert("UTC")

        mask = (result["_parsed"] >= start_ts) & (result["_parsed"] <= end_ts)
        result = result.loc[mask].drop(columns=["_parsed"])
        return result.sort_values("time").reset_index(drop=True)

    def prune(self, retention_days: int) -> int:
        # Delete partition files older than the retention window
        cutoff = (datetime.utcnow() - timedelta(days=retention_days)).date()
        removed = 0

        with self._lock:
            for file in self._base_dir.glob("weather-*.parquet"):
                try:
                    day_str = file.stem.replace("weather-", "")
                    day = datetime.fromisoformat(day_str).date()
                except ValueError:
                    continue

                if day < cutoff:
                    file.unlink(missing_ok=True)
                    removed += 1

        return removed


weather_timeseries = ParquetTimeSeriesStore(settings.weather_parquet_dir)