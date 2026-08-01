// services/PlantInventoryLoader.ts

import YAML from 'yaml'
import { usePlantStore, type Plant } from '@/stores/plantStore'

export interface PlantInventory {
  plants: Plant[]

  settings: {
    overdueDays: number
    upcomingDays: number
    reminderHour: number
    reminderMinute: number
    notifications: boolean
    autoUpdateIntervals: boolean
  }

  colors: {
    overdue: string
    today: string
    upcoming: string
    future: string
  }
}

export class PlantInventoryLoader {
  private static inventory: PlantInventory | null = null

  static async load(): Promise<PlantInventory> {
    if (this.inventory) {
      return this.inventory
    }

    const response = await fetch('/config/plantInventory.yaml')

    if (!response.ok) {
      throw new Error('Unable to load plantInventory.yaml')
    }

    const yaml = await response.text()

    const parsed = YAML.parse(yaml) as PlantInventory

    parsed.plants ??= []

    parsed.settings ??= {
      overdueDays: 2,
      upcomingDays: 2,
      reminderHour: 8,
      reminderMinute: 0,
      notifications: true,
      autoUpdateIntervals: true,
    }

    parsed.colors ??= {
      overdue: '#f44336',
      today: '#ff9800',
      upcoming: '#4caf50',
      future: '#90a4ae',
    }

    this.inventory = parsed

    return parsed
  }

  static async loadIntoStore() {
    const store = usePlantStore()

    const inventory = await this.load()

    store.loadInventory(inventory.plants)

    store.updateSettings(inventory.settings)
  }

  static async reload() {
    this.inventory = null

    return this.loadIntoStore()
  }

  static async save(): Promise<void> {
    // YAML kann im Browser nicht direkt gespeichert werden.
    // Diese Methode ist für eine spätere REST-API vorgesehen.
    // POST /api/plants/save
  }
}
