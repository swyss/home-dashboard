// components/PlantCalendarWidget.vue

<script setup lang="ts">
import { computed } from 'vue'
import { usePlantStore } from '@/stores/plantStore'

import { PlantWateringService } from '@/services/PlantWateringService'

const plantStore = usePlantStore()

const calendarPlants = computed(() => {
  return PlantWateringService.getCalendarRange(plantStore.inventory)
})

function statusColor(state: string) {
  switch (state) {
    case 'overdue':
      return 'error'

    case 'today':
      return 'warning'

    case 'upcoming':
      return 'success'

    default:
      return 'grey'
  }
}

function iconForState(state: string) {
  switch (state) {
    case 'overdue':
      return 'mdi-alert-circle'

    case 'today':
      return 'mdi-water'

    case 'upcoming':
      return 'mdi-calendar-clock'

    default:
      return 'mdi-calendar'
  }
}

function todayText() {
  return new Intl.DateTimeFormat(
    'de-CH',

    {
      weekday: 'long',

      day: '2-digit',

      month: 'long',

      year: 'numeric',
    },
  ).format(new Date())
}
</script>

<template>
  <v-card elevation="3" rounded="lg" class="pa-4">
    <v-card-title class="d-flex align-center">
      <v-icon icon="mdi-calendar-water" class="mr-2" />

      Pflanzen Giessplan
    </v-card-title>

    <v-divider />

    <v-card-text>
      <v-alert type="info" variant="tonal" class="mb-4">
        <strong>
          {{ todayText() }}
        </strong>

        <br />

        Übersicht: 2 Tage zurück bis 2 Tage voraus

      </v-alert>

      <v-list lines="two">
        <v-list-item v-for="item in calendarPlants" :key="item.plant.id">
          <template #prepend>
            <v-avatar>
              <v-icon
                :icon="iconForState(item.status.state)"
                :color="statusColor(item.status.state)"
              />
            </v-avatar>
          </template>

          <v-list-item-title>
            {{ item.plant.name }}
          </v-list-item-title>

          <v-list-item-subtitle>
            {{ PlantWateringService.formatDate(item.plant.nextWatering) }}

            -

            {{ item.status.label }}

            <br />

            Menge:

            {{ item.plant.waterAmountMl }}

            ml
          </v-list-item-subtitle>

          <template #append>
            <v-chip :color="statusColor(item.status.state)" size="small">
              {{ item.status.state }}
            </v-chip>
          </template>
        </v-list-item>
      </v-list>

      <v-alert v-if="calendarPlants.length === 0" type="success" variant="tonal">
        Keine Giessvorgänge im Zeitraum.
      </v-alert>
    </v-card-text>
  </v-card>
</template>
