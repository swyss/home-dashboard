// services/PlantWateringService.ts

import type { Plant } from '@/stores/plantStore'

export interface WateringStatus {
  state: 'overdue' | 'today' | 'upcoming' | 'future'

  days: number

  label: string
}

export class PlantWateringService {
  static getStatus(plant: Plant): WateringStatus {
    const days = this.daysUntil(plant.nextWatering)

    if (days < 0) {
      return {
        state: 'overdue',

        days,

        label: `${Math.abs(days)} Tage überfällig`,
      }
    }

    if (days === 0) {
      return {
        state: 'today',

        days,

        label: 'Heute giessen',
      }
    }

    if (days <= 2) {
      return {
        state: 'upcoming',

        days,

        label: `In ${days} Tagen giessen`,
      }
    }

    return {
      state: 'future',

      days,

      label: `In ${days} Tagen`,
    }
  }

  static daysUntil(date: string): number {
    const today = new Date()

    today.setHours(0, 0, 0, 0)

    const target = new Date(date)

    target.setHours(0, 0, 0, 0)

    return Math.floor((target.getTime() - today.getTime()) / 86400000)
  }

  static getCalendarRange(plants: Plant[]) {
    const today = new Date()

    today.setHours(0, 0, 0, 0)

    const from = new Date(today)

    from.setDate(from.getDate() - 2)

    const to = new Date(today)

    to.setDate(to.getDate() + 2)

    return plants

      .filter((plant) => {
        const date = new Date(plant.nextWatering)

        return date >= from && date <= to
      })

      .map((plant) => ({
        plant,

        status: this.getStatus(plant),
      }))

      .sort((a, b) => {
        return a.plant.nextWatering.localeCompare(b.plant.nextWatering)
      })
  }

  static getMissedWatering(
    plants: Plant[],

    overdueDays = 2,
  ) {
    return plants.filter((plant) => {
      return this.daysUntil(plant.nextWatering) < -overdueDays
    })
  }

  static formatDate(date: string) {
    return new Intl.DateTimeFormat(
      'de-CH',

      {
        weekday: 'short',

        day: '2-digit',

        month: '2-digit',
      },
    ).format(new Date(date))
  }
}
