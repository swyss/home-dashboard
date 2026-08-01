// stores/plantStore.ts

import { defineStore } from 'pinia'
import { PlantPersistence } from './plantPersistence'

export interface PlantHistory {
  date: string
  amount: number
}

export interface Plant {
  id: string

  name: string

  species: string

  room: string

  location: string

  image: string

  intervalDays: number

  waterAmountMl: number

  apiLookup: boolean

  created: string

  notes?: string

  lastWatered: string

  nextWatering: string

  history: PlantHistory[]
}

export interface PlantSettings {
  overdueDays: number

  upcomingDays: number

  reminderHour: number

  reminderMinute: number

  notifications: boolean

  autoUpdateIntervals: boolean
}

export interface PlantState {
  plants: Plant[]

  settings: PlantSettings

  loaded: boolean
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date)

  d.setDate(d.getDate() + days)

  return d
}

function formatDate(date: Date): string {
  return date.toISOString().substring(0, 10)
}

function diffDays(date: string): number {
  const now = new Date()

  now.setHours(0, 0, 0, 0)

  const d = new Date(date)

  d.setHours(0, 0, 0, 0)

  return Math.floor((d.getTime() - now.getTime()) / 86400000)
}

export const usePlantStore = defineStore('plants', {
  state: (): PlantState => ({
    plants: [],

    loaded: false,

    settings: {
      overdueDays: 2,

      upcomingDays: 2,

      reminderHour: 8,

      reminderMinute: 0,

      notifications: true,

      autoUpdateIntervals: true,
    },
  }),

  getters: {
    inventory: (state) => state.plants,

    totalPlants: (state) => state.plants.length,

    overduePlants: (state) => state.plants.filter((p) => diffDays(p.nextWatering) < 0),

    todayPlants: (state) => state.plants.filter((p) => diffDays(p.nextWatering) === 0),

    upcomingPlants: (state) =>
      state.plants.filter((p) => {
        const d = diffDays(p.nextWatering)

        return d > 0 && d <= state.settings.upcomingDays
      }),

    nextWeekPlants: (state) =>
      state.plants.filter((p) => {
        const d = diffDays(p.nextWatering)

        return d > state.settings.upcomingDays && d <= 7
      }),

    sortedPlants: (state) =>
      [...state.plants].sort((a, b) => a.nextWatering.localeCompare(b.nextWatering)),
  },

  actions: {
    loadInventory(plants: Plant[]) {
      this.plants = plants

      this.loaded = true
    },

    updateSettings(settings: Partial<PlantSettings>) {
      this.settings = {
        ...this.settings,

        ...settings,
      }
    },
    postponePlant(id: string, days = 1) {
      const plant = this.plants.find((x) => x.id === id)

      if (!plant) return

      const next = addDays(new Date(plant.nextWatering), days)

      plant.nextWatering = formatDate(next)
    },

    addPlant(plant: Plant) {
      this.plants.push(plant)
    },

    removePlant(id: string) {
      this.plants = this.plants.filter((x) => x.id !== id)
    },

    updatePlant(updated: Plant) {
      const index = this.plants.findIndex((x) => x.id === updated.id)

      if (index >= 0) {
        this.plants[index] = updated
      }
    },

    getPlant(id: string): Plant | undefined {
      return this.plants.find((x) => x.id === id)
    },
    loadPersistedData() {
      const plants = PlantPersistence.load()

      if (plants) {
        this.plants = plants
      }
    },

    persist() {
      PlantPersistence.save(this.plants)
    },

    waterPlant(id: string) {
      const plant = this.plants.find((x) => x.id === id)

      if (!plant) {
        return
      }

      const today = new Date()

      const date = today

        .toISOString()

        .substring(0, 10)

      plant.lastWatered = date

      const next = new Date(today)

      next.setDate(next.getDate() + plant.intervalDays)

      plant.nextWatering = next

        .toISOString()

        .substring(0, 10)

      plant.history.unshift({
        date,

        amount: plant.waterAmountMl,
      })

      this.persist()
    },
  },
})
