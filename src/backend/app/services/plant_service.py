from datetime import date, datetime, timedelta

from app.core.persistence import store
from app.models.plant import Plant, PlantHistory, PlantOccurrence

PLANT_STORAGE_KEY = "plants"

# ---------------------------------------------------------------------------
# Business logic for plant management and watering
# ---------------------------------------------------------------------------


class PlantService:
    def get_all(self) -> list[Plant]:
        raw = store.get(PLANT_STORAGE_KEY, [])
        return [Plant(**item) for item in raw]

    def get(self, plant_id: str) -> Plant | None:
        return next((p for p in self.get_all() if p.id == plant_id), None)

    def create(self, plant: Plant) -> Plant:
        plants = self.get_all()
        plants.append(plant)
        self._save(plants)
        return plant

    def update(self, plant_id: str, data: Plant) -> Plant | None:
        plants = self.get_all()
        for index, plant in enumerate(plants):
            if plant.id == plant_id:
                plants[index] = data
                self._save(plants)
                return data
        return None

    def delete(self, plant_id: str) -> bool:
        plants = self.get_all()
        filtered = [p for p in plants if p.id != plant_id]
        if len(filtered) == len(plants):
            return False
        self._save(filtered)
        return True

    def water(self, plant_id: str, amount: int | None = None) -> Plant | None:
        plant = self.get(plant_id)
        if plant is None:
            return None

        today = date.today()
        plant.lastWatered = today.isoformat()
        plant.nextWatering = (today + timedelta(days=plant.intervalDays)).isoformat()

        plant.history.insert(
            0,
            PlantHistory(
                date=plant.lastWatered,
                amount=amount if amount is not None else plant.waterAmountMl,
            ),
        )

        return self.update(plant_id, plant)

    # -----------------------------------------------------------------------
    # Calendar occurrences: project future watering dates into a window
    # -----------------------------------------------------------------------

    def get_occurrences(self, start: date, end: date) -> list[PlantOccurrence]:
        occurrences: list[PlantOccurrence] = []

        for plant in self.get_all():
            interval = max(1, plant.intervalDays)

            # Past watering events from history fall within the window
            for entry in plant.history:
                try:
                    entry_date = date.fromisoformat(entry.date)
                except ValueError:
                    continue
                if start <= entry_date <= end:
                    occurrences.append(
                        PlantOccurrence(
                            plantId=plant.id,
                            name=plant.name,
                            color=plant.color,
                            date=entry_date.isoformat(),
                            amountMl=entry.amount,
                            done=True,
                        )
                    )

            # Future scheduled waterings from nextWatering forward
            try:
                cursor = date.fromisoformat(plant.nextWatering)
            except ValueError:
                continue

            # Rewind to the first scheduled date >= window start
            while cursor > start:
                cursor -= timedelta(days=interval)
            while cursor < start:
                cursor += timedelta(days=interval)

            while cursor <= end:
                already_done = any(
                    o.plantId == plant.id and o.date == cursor.isoformat()
                    for o in occurrences
                )
                if not already_done:
                    occurrences.append(
                        PlantOccurrence(
                            plantId=plant.id,
                            name=plant.name,
                            color=plant.color,
                            date=cursor.isoformat(),
                            amountMl=plant.waterAmountMl,
                            done=False,
                        )
                    )
                cursor += timedelta(days=interval)

        occurrences.sort(key=lambda o: o.date)
        return occurrences

    # -----------------------------------------------------------------------
    # Internal helpers
    # -----------------------------------------------------------------------

    def _save(self, plants: list[Plant]) -> None:
        store.set(PLANT_STORAGE_KEY, [p.model_dump() for p in plants])


plant_service = PlantService()