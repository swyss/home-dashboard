// components/PlantAlertWidget.vue

<script setup lang="ts">
import { computed } from 'vue'


import { usePlantStore } from '@/stores/plantStore'

import { PlantWateringService } from '@/services/PlantWateringService'

const store = usePlantStore()

const alerts = computed(() => {
  return store.inventory

    .map((plant) => ({
      plant,

      status: PlantWateringService.getStatus(plant),
    }))

    .filter((x) => x.status.state !== 'future')
})
</script>

<template>
  <v-card elevation="3" rounded="lg" class="pa-4">
    <v-card-title>
      <v-icon icon="mdi-alert" class="mr-2" />

      Giesswarnungen

      <v-chip class="ml-auto" size="small">
        {{ alerts.length }}
      </v-chip>
    </v-card-title>

    <v-divider />

    <v-list>
      <v-list-item v-for="item in alerts" :key="item.plant.id">
        <v-list-item-title>
          {{ item.plant.name }}
        </v-list-item-title>

        <v-list-item-subtitle>
          {{ item.status.label }}
        </v-list-item-subtitle>

        <template #append>
          <v-icon
            :color="item.status.state === 'overdue' ? 'error' : 'warning'"
            icon="mdi-water-alert"
          />
        </template>
      </v-list-item>
    </v-list>

    <v-alert v-if="alerts.length === 0" type="success" variant="tonal">
      Alle Pflanzen sind aktuell.
    </v-alert>
  </v-card>
</template>
