from datetime import date, datetime, timedelta

from app.core.persistence import store
from app.models.task import ReminderInfo, Task, TaskOccurrence

TASK_STORAGE_KEY = "tasks"

# ---------------------------------------------------------------------------
# Business logic for recurring tasks, reminders and calendar occurrences
# ---------------------------------------------------------------------------


class TaskService:
    def get_all(self) -> list[Task]:
        raw = store.get(TASK_STORAGE_KEY, [])
        return [Task(**item) for item in raw]

    def get(self, task_id: str) -> Task | None:
        return next((t for t in self.get_all() if t.id == task_id), None)

    def create(self, task: Task) -> Task:
        if task.nextExecution is None:
            task.nextExecution = task.compute_next()
        tasks = self.get_all()
        tasks.append(task)
        self._save(tasks)
        return task

    def update(self, task_id: str, task: Task) -> Task | None:
        tasks = self.get_all()
        for index, item in enumerate(tasks):
            if item.id == task_id:
                tasks[index] = task
                self._save(tasks)
                return task
        return None

    def delete(self, task_id: str) -> bool:
        tasks = self.get_all()
        filtered = [t for t in tasks if t.id != task_id]
        if len(filtered) == len(tasks):
            return False
        self._save(filtered)
        return True

    def complete(self, task_id: str) -> Task | None:
        task = self.get(task_id)
        if task is None:
            return None

        today = date.today()
        task.lastExecution = today.isoformat()
        task.nextExecution = task.compute_next(today)
        return self.update(task_id, task)

    # -----------------------------------------------------------------------
    # Calendar occurrences within a date window
    # -----------------------------------------------------------------------

    def get_occurrences(self, start: date, end: date) -> list[TaskOccurrence]:
        occurrences: list[TaskOccurrence] = []

        for task in self.get_all():
            if not task.enabled:
                continue

            for occurrence_date in self._expand(task, start, end):
                done = (
                    task.lastExecution is not None
                    and task.lastExecution == occurrence_date.isoformat()
                )
                occurrences.append(
                    TaskOccurrence(
                        taskId=task.id,
                        title=task.title,
                        category=task.category,
                        color=task.color,
                        date=occurrence_date.isoformat(),
                        done=done,
                    )
                )

        occurrences.sort(key=lambda o: o.date)
        return occurrences

    def _expand(self, task: Task, start: date, end: date) -> list[date]:
        result: list[date] = []
        cursor = start

        while cursor <= end:
            if self._matches(task, cursor):
                result.append(cursor)
            cursor += timedelta(days=1)

        return result

    @staticmethod
    def _matches(task: Task, day: date) -> bool:
        if task.schedule == "daily":
            return True
        if task.schedule == "weekly":
            target = task.weekday if task.weekday is not None else 0
            return day.weekday() == target
        if task.schedule == "monthly":
            target = task.dayOfMonth or 1
            return day.day == target
        return False

    # -----------------------------------------------------------------------
    # Reminders due now or overdue
    # -----------------------------------------------------------------------

    def get_reminders(self) -> list[ReminderInfo]:
        now = datetime.now()
        reminders: list[ReminderInfo] = []

        for task in self.get_all():
            if not task.enabled or task.nextExecution is None:
                continue

            try:
                due_date = date.fromisoformat(task.nextExecution)
            except ValueError:
                continue

            due_at = datetime(
                due_date.year,
                due_date.month,
                due_date.day,
                task.reminderHour,
                task.reminderMinute,
            )

            if due_at <= now:
                reminders.append(
                    ReminderInfo(
                        taskId=task.id,
                        title=task.title,
                        dueAt=due_at.isoformat(),
                        overdue=due_date < now.date(),
                    )
                )

        reminders.sort(key=lambda r: r.dueAt)
        return reminders

    # -----------------------------------------------------------------------
    # Internal helpers
    # -----------------------------------------------------------------------

    def _save(self, tasks: list[Task]) -> None:
        store.set(TASK_STORAGE_KEY, [t.model_dump() for t in tasks])


task_service = TaskService()