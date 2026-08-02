// stores/plantStore.ts

import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { PlantApiService, type Plant, type PlantOccurrence } from '@/services/PlantApiService'
import { fromLocalIso, toLocalIso } from '@/utils/dateUtils'

// ---------------------------------------------------------------------------
// Watering status derived from a plant's nextWatering date
// ---------------------------------------------------------------------------

export type WateringState = 'overdue' | 'today' | 'upcoming' | 'future'

export interface WateringStatus {
  state: WateringState
  days: number
  label: string
}

function daysUntil(iso: string): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const target = fromLocalIso(iso)
  return Math.floor((target.getTime() - today.getTime()) / 86_400_000)
}

export function wateringStatus(plant: Plant): WateringStatus {
  const days = daysUntil(plant.nextWatering)
  if (days < 0) return { state: 'overdue', days, label: `${Math.abs(days)} Tage überfällig` }
  if (days === 0) return { state: 'today', days, label: 'Heute giessen' }
  if (days <= 2) return { state: 'upcoming', days, label: `In ${days} Tagen giessen` }
  return { state: 'future', days, label: `In ${days} Tagen` }
}

// ---------------------------------------------------------------------------
// Plant store backed by the FastAPI backend
// ---------------------------------------------------------------------------

export const usePlantStore = defineStore('plants', () => {
  const plants = ref<Plant[]>([])
  const occurrences = ref<PlantOccurrence[]>([])
  const loading = ref(false)

  const totalPlants = computed(() => plants.value.length)

  const sortedPlants = computed(() =>
    [...plants.value].sort((a, b) => a.nextWatering.localeCompare(b.nextWatering)),
  )

  const alerts = computed(() =>
    plants.value
      .map((plant) => ({ plant, status: wateringStatus(plant) }))
      .filter((x) => x.status.state !== 'future'),
  )

  async function fetchPlants(): Promise<void> {
    loading.value = true
    try {
      plants.value = await PlantApiService.getAll()
    } finally {
      loading.value = false
    }
  }

  async function fetchOccurrences(start: string, end: string): Promise<void> {
    occurrences.value = await PlantApiService.getOccurrences(start, end)
  }

  async function createPlant(plant: Plant): Promise<void> {
    await PlantApiService.create(plant)
    await fetchPlants()
  }

  async function updatePlant(id: string, plant: Plant): Promise<void> {
    await PlantApiService.update(id, plant)
    await fetchPlants()
  }

  async function removePlant(id: string): Promise<void> {
    await PlantApiService.remove(id)
    await fetchPlants()
  }

  async function waterPlant(id: string, amount?: number): Promise<void> {
    await PlantApiService.water(id, amount)
    await fetchPlants()
  }

  function getPlant(id: string): Plant | undefined {
    return plants.value.find((p) => p.id === id)
  }

  // Occurrences filtered to a single local ISO day
  function occurrencesForDay(iso: string): PlantOccurrence[] {
    return occurrences.value.filter((o) => o.date === iso)
  }

  return {
    plants,
    occurrences,
    loading,
    totalPlants,
    sortedPlants,
    alerts,
    fetchPlants,
    fetchOccurrences,
    createPlant,
    updatePlant,
    removePlant,
    waterPlant,
    getPlant,
    occurrencesForDay,
    toLocalIso,
  }
})
