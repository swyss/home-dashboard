// components/PlantWaterPlanner.vue

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

import { usePlantStore } from '@/stores/plantStore'

import { PlantInventoryLoader } from '@/services/PlantInventoryLoader'

import { PlantNotificationService } from '@/services/PlantNotificationService'

import { PlantApiService } from '@/services/PlantApiService'

import PlantCalendarWidget from './PlantCalendarWidget.vue'

import PlantInventory from './PlantInventory.vue'

const plantStore = usePlantStore()

let timer: number | undefined

async function initialize() {
  await PlantInventoryLoader.loadIntoStore()

  if (plantStore.settings.autoUpdateIntervals) {
    await PlantApiService.updateInventory(plantStore.inventory)
  }

  await PlantNotificationService.initialize()

  PlantNotificationService.schedule(plantStore.inventory)
}

onMounted(async () => {
  await initialize()

  timer = window.setInterval(
    () => {
      PlantNotificationService.checkDailyReminder(plantStore.inventory)


      PlantNotificationService.checkOverdue(plantStore.inventory)
    },
    60 * 60 * 1000,
  )
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12" lg="6">
        <PlantCalendarWidget />
      </v-col>

      <v-col cols="12" lg="6">
        <PlantInventory />
      </v-col>
    </v-row>
  </v-container>
</template>
