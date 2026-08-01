// services/PlantUiNotificationService.ts

import { useNotificationStore } from '@/stores/notificationStore'

export class PlantUiNotificationService {
  static plantWaterDue(plants: string[]) {
    const store = useNotificationStore()

    store.push({
      title: 'Pflanzen giessen',

      message: plants.join(', '),

      type: 'info',
    })
  }

  static plantOverdue(plants: string[]) {
    const store = useNotificationStore()

    store.push({
      title: 'Giessen überfällig',

      message: plants.join(', '),

      type: 'error',
    })
  }

  static plantWatered(plant: string) {
    const store = useNotificationStore()

    store.push({
      title: 'Giessvorgang bestätigt',

      message: `${plant} wurde gegossen`,

      type: 'success',
    })
  }
}

