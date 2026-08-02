// services/PlantApiService.ts

import { ApiClient } from './ApiClient'

// ---------------------------------------------------------------------------
// Plant API types mirroring the backend models
// ---------------------------------------------------------------------------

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
  intervalDays: number
  waterAmountMl: number
  color: string
  lastWatered: string
  nextWatering: string
  history: PlantHistory[]
}

export interface PlantOccurrence {
  plantId: string
  name: string
  color: string
  date: string
  amountMl: number
  done: boolean
}

// ---------------------------------------------------------------------------
// Plant API service
// ---------------------------------------------------------------------------

export const PlantApiService = {
  getAll: () => ApiClient.get<Plant[]>('/plants'),

  create: (plant: Plant) => ApiClient.post<Plant>('/plants', plant),

  update: (id: string, plant: Plant) => ApiClient.put<Plant>(`/plants/${id}`, plant),

  remove: (id: string) => ApiClient.del<void>(`/plants/${id}`),

  water: (id: string, amount?: number) =>
    ApiClient.post<Plant>(`/plants/${id}/water${amount != null ? `?amount=${amount}` : ''}`),

  getOccurrences: (start: string, end: string) =>
    ApiClient.get<PlantOccurrence[]>(`/plants/occurrences?start=${start}&end=${end}`),
}
