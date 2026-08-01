// services/PlantNotificationService.ts

import type { Plant } from '@/stores/plantStore'
import { PlantWateringService } from './PlantWateringService'

export class PlantNotificationService {
  private static permission: NotificationPermission = 'default'

  static async initialize() {
    if (!('Notification' in window)) {
      console.warn('Browser notifications are not supported')

      return
    }

    this.permission = await Notification.requestPermission()
  }

  static notify(
    title: string,

    message: string,
  ) {
    if (this.permission !== 'granted') {
      return
    }

    new Notification(
      title,

      {
        body: message,

        icon: '/icons/plant.png',
      },
    )
  }

  static checkDailyReminder(plants: Plant[]) {
    const todayPlants = plants.filter(
      (plant) => PlantWateringService.getStatus(plant).state === 'today',
    )

    if (todayPlants.length === 0) {
      return
    }

    const names = todayPlants

      .map((p) => p.name)

      .join(', ')

    this.notify(
      'Pflanzen giessen',

      `Heute giessen: ${names}`,
    )
  }

  static checkOverdue(plants: Plant[]) {
    const overdue = plants.filter(
      (plant) => PlantWateringService.getStatus(plant).state === 'overdue',
    )

    if (overdue.length === 0) {
      return
    }

    const names = overdue

      .map((p) => p.name)

      .join(', ')

    this.notify(
      'Pflanzen nicht gegossen',

      `Überfällig: ${names}`,
    )
  }

  static schedule(plants: Plant[]) {
    const now = new Date()

    const reminder = new Date()

    reminder.setHours(
      8,

      0,

      0,

      0,
    )

    let timeout = reminder.getTime() - now.getTime()

    if (timeout < 0) {
      reminder.setDate(reminder.getDate() + 1)

      timeout = reminder.getTime() - now.getTime()
    }

    window.setTimeout(
      () => {
        this.checkDailyReminder(plants)

        this.checkOverdue(plants)

        this.schedule(plants)
      },

      timeout,
    )
  }
}
