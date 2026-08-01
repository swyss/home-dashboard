// services/PlantApiService.ts

import type { Plant } from '@/stores/plantStore.ts'

export interface OpenFarmPlant {
  id: number

  type: string

  attributes: {
    name: string

    description: string

    sun_requirements: string

    sowing_method: string

    spread: number | null

    height: number | null

    row_spacing: number | null
  }
}

export interface PlantCareInfo {
  intervalDays: number

  waterAmountMl: number

  source: string
}

export class PlantApiService {
  private static readonly BASE_URL = 'https://openfarm.cc/api/v1'

  private static readonly CACHE_DAYS = 30

  static async getCareInformation(
    species: string,

    fallbackInterval: number,

    fallbackAmount: number,
  ): Promise<PlantCareInfo> {
    const cacheKey = `plantcare_${species}`

    const cached = this.readCache(cacheKey)

    if (cached) {
      return cached
    }

    try {
      const response = await fetch(`${this.BASE_URL}/crops/?filter=${encodeURIComponent(species)}`)

      if (!response.ok) {
        throw new Error()
      }

      const json = await response.json()

      const crop = json.data?.[0]

      if (!crop) {
        return {
          intervalDays: fallbackInterval,

          waterAmountMl: fallbackAmount,

          source: 'yaml',
        }
      }

      const care = this.estimateWatering(crop)

      this.writeCache(cacheKey, care)

      return care
    } catch {
      return {
        intervalDays: fallbackInterval,

        waterAmountMl: fallbackAmount,

        source: 'yaml',
      }
    }
  }

  private static estimateWatering(crop: OpenFarmPlant): PlantCareInfo {
    const description = (crop.attributes.description ?? '').toLowerCase()

    let interval = 7

    let amount = 300

    //----------------------------------------------------------
    // estimation based on OpenFarm text
    //----------------------------------------------------------

    if (description.includes('dry') || description.includes('drought')) {
      interval = 14

      amount = 250
    }

    if (description.includes('moist') || description.includes('humid')) {
      interval = 4

      amount = 350
    }

    if (description.includes('tropical')) {
      interval = 5

      amount = 350
    }

    if (description.includes('succulent')) {
      interval = 21

      amount = 150
    }

    if (description.includes('cactus')) {
      interval = 28

      amount = 120
    }

    return {
      intervalDays: interval,

      waterAmountMl: amount,

      source: 'openfarm',
    }
  }

  //--------------------------------------------------------------
  // cache
  //--------------------------------------------------------------

  private static readCache(key: string): PlantCareInfo | null {
    const value = localStorage.getItem(key)

    if (!value) {
      return null
    }

    try {
      const parsed = JSON.parse(value)

      const expires = new Date(parsed.expires)

      if (expires < new Date()) {
        localStorage.removeItem(key)

        return null
      }

      return parsed.data
    } catch {
      return null
    }
  }

  private static writeCache(
    key: string,

    data: PlantCareInfo,
  ) {
    const expires = new Date()

    expires.setDate(expires.getDate() + this.CACHE_DAYS)

    localStorage.setItem(
      key,

      JSON.stringify({
        expires,

        data,
      }),
    )
  }

  //--------------------------------------------------------------
  // update complete inventory
  //--------------------------------------------------------------

  static async updateInventory(plants: Plant[]) {
    for (const plant of plants) {
      if (!plant.apiLookup) {
        continue
      }

      const care = await this.getCareInformation(
        plant.species,

        plant.intervalDays,

        plant.waterAmountMl,
      )

      plant.intervalDays = care.intervalDays

      plant.waterAmountMl = care.waterAmountMl
    }
  }
}
