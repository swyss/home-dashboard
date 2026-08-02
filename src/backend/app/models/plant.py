from pydantic import BaseModel, Field

# ---------------------------------------------------------------------------
# Plant domain models
# ---------------------------------------------------------------------------


class PlantHistory(BaseModel):
    date: str
    amount: int


class Plant(BaseModel):
    id: str
    name: str
    species: str
    room: str
    location: str
    intervalDays: int
    waterAmountMl: int
    color: str = "#0ea5e9"
    lastWatered: str
    nextWatering: str
    history: list[PlantHistory] = Field(default_factory=list)


class PlantOccurrence(BaseModel):
    plantId: str
    name: str
    color: str
    date: str
    amountMl: int
    done: bool = False