from datetime import date

from fastapi import APIRouter, HTTPException, Query

from app.models.plant import Plant, PlantOccurrence
from app.services.plant_service import plant_service

router = APIRouter(prefix="/plants", tags=["plants"])

# ---------------------------------------------------------------------------
# Plant management endpoints
# ---------------------------------------------------------------------------


@router.get("")
def list_plants() -> list[Plant]:
    return plant_service.get_all()


@router.get("/occurrences")
def list_occurrences(
    start: date = Query(...),
    end: date = Query(...),
) -> list[PlantOccurrence]:
    if end < start:
        raise HTTPException(status_code=400, detail="end must be >= start")
    return plant_service.get_occurrences(start, end)


@router.get("/{plant_id}")
def get_plant(plant_id: str) -> Plant:
    plant = plant_service.get(plant_id)
    if plant is None:
        raise HTTPException(status_code=404, detail="Plant not found")
    return plant


@router.post("", status_code=201)
def create_plant(plant: Plant) -> Plant:
    return plant_service.create(plant)


@router.put("/{plant_id}")
def update_plant(plant_id: str, plant: Plant) -> Plant:
    updated = plant_service.update(plant_id, plant)
    if updated is None:
        raise HTTPException(status_code=404, detail="Plant not found")
    return updated


@router.delete("/{plant_id}", status_code=204)
def delete_plant(plant_id: str) -> None:
    if not plant_service.delete(plant_id):
        raise HTTPException(status_code=404, detail="Plant not found")


@router.post("/{plant_id}/water")
def water_plant(plant_id: str, amount: int | None = None) -> Plant:
    plant = plant_service.water(plant_id, amount)
    if plant is None:
        raise HTTPException(status_code=404, detail="Plant not found")
    return plant