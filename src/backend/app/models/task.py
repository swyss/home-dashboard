from datetime import date, datetime, timedelta
from typing import Literal

from pydantic import BaseModel, Field

# ---------------------------------------------------------------------------
# Task domain models
# ---------------------------------------------------------------------------

Schedule = Literal["daily", "weekly", "monthly"]

TaskCategory = Literal["household", "maintenance", "finance", "health", "other"]


class Task(BaseModel):
    id: str
    title: str
    description: str | None = None
    category: TaskCategory = "other"
    schedule: Schedule
    color: str = "#10b981"

    enabled: bool = True

    # Time of day the reminder should fire (24h)
    reminderHour: int = Field(default=8, ge=0, le=23)
    reminderMinute: int = Field(default=0, ge=0, le=59)

    # Anchor for weekly (0=Mon..6=Sun) / monthly (day of month) schedules
    weekday: int | None = Field(default=None, ge=0, le=6)
    dayOfMonth: int | None = Field(default=None, ge=1, le=31)

    lastExecution: str | None = None
    nextExecution: str | None = None

    def compute_next(self, reference: date | None = None) -> str:
        base = reference or date.today()

        # ------------------------------------------------------------------
        # Daily
        # ------------------------------------------------------------------
        if self.schedule == "daily":
            return (base + timedelta(days=1)).isoformat()

        # ------------------------------------------------------------------
        # Weekly
        # ------------------------------------------------------------------
        if self.schedule == "weekly":
            target = self.weekday if self.weekday is not None else base.weekday()
            delta = (target - base.weekday()) % 7
            delta = 7 if delta == 0 else delta
            return (base + timedelta(days=delta)).isoformat()

        # ------------------------------------------------------------------
        # Monthly
        # ------------------------------------------------------------------
        day = self.dayOfMonth or base.day
        year = base.year + (1 if base.month == 12 else 0)
        month = 1 if base.month == 12 else base.month + 1
        # Clamp to the last valid day of the target month
        while True:
            try:
                return date(year, month, day).isoformat()
            except ValueError:
                day -= 1


class TaskOccurrence(BaseModel):
    taskId: str
    title: str
    category: str
    color: str
    date: str
    done: bool = False


class ReminderInfo(BaseModel):
    taskId: str
    title: str
    dueAt: str
    overdue: bool