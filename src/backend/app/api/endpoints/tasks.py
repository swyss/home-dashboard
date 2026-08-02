from datetime import date

from fastapi import APIRouter, HTTPException, Query

from app.models.task import ReminderInfo, Task, TaskOccurrence
from app.services.task_service import task_service

router = APIRouter(prefix="/tasks", tags=["tasks"])

# ---------------------------------------------------------------------------
# Task management endpoints
# ---------------------------------------------------------------------------


@router.get("")
def list_tasks() -> list[Task]:
    return task_service.get_all()


@router.get("/reminders")
def list_reminders() -> list[ReminderInfo]:
    return task_service.get_reminders()


@router.get("/occurrences")
def list_occurrences(
    start: date = Query(...),
    end: date = Query(...),
) -> list[TaskOccurrence]:
    if end < start:
        raise HTTPException(status_code=400, detail="end must be >= start")
    return task_service.get_occurrences(start, end)


@router.get("/{task_id}")
def get_task(task_id: str) -> Task:
    task = task_service.get(task_id)
    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")
    return task


@router.post("", status_code=201)
def create_task(task: Task) -> Task:
    return task_service.create(task)


@router.put("/{task_id}")
def update_task(task_id: str, task: Task) -> Task:
    updated = task_service.update(task_id, task)
    if updated is None:
        raise HTTPException(status_code=404, detail="Task not found")
    return updated


@router.post("/{task_id}/complete")
def complete_task(task_id: str) -> Task:
    task = task_service.complete(task_id)
    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")
    return task


@router.delete("/{task_id}", status_code=204)
def delete_task(task_id: str) -> None:
    if not task_service.delete(task_id):
        raise HTTPException(status_code=404, detail="Task not found")