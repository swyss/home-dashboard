// stores/plantPersistence.ts

import type { Plant } from './plantStore'

const STORAGE_KEY = 'plant-water-history'

export interface PlantPersistenceData {
  plants: Plant[]

  savedAt: string
}

export class PlantPersistence {
  static save(plants: Plant[]) {
    const data: PlantPersistenceData = {
      plants,

      savedAt: new Date().toISOString(),
    }

    localStorage.setItem(
      STORAGE_KEY,

      JSON.stringify(data),
    )
  }

  static load(): Plant[] | null {
    const value = localStorage.getItem(STORAGE_KEY)

    if (!value) {
      return null
    }

    try {
      const data = JSON.parse(value)

      return data.plants ?? null
    } catch {
      return null
    }
  }

  static clear() {
    localStorage.removeItem(STORAGE_KEY)
  }
}
