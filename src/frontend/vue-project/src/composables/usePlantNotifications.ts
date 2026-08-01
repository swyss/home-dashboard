// composables/usePlantNotifications.ts

import { onMounted } from 'vue'

import { usePlantStore } from '@/stores/plantStore'

import { PlantNotificationService } from '@/services/PlantNotificationService'


export function usePlantNotifications() {
  const store = usePlantStore()

  onMounted(async () => {
    await PlantNotificationService.initialize()

    PlantNotificationService.checkDailyReminder(store.inventory)

    PlantNotificationService.checkOverdue(store.inventory)
  })
}
