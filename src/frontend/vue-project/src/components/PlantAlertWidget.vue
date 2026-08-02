<script setup lang="ts">
import { onMounted } from 'vue'

import { usePlantStore, wateringStatus } from '@/stores/plantStore'

// ---------------------------------------------------------------------------
// Compact watering alerts for the dashboard
// ---------------------------------------------------------------------------

const store = usePlantStore()

onMounted(store.fetchPlants)
</script>

<template>
  <v-card class="pa-4 h-100">
    <v-card-title class="d-flex align-center pa-0 mb-3">
      <v-icon icon="mdi-water-alert" class="mr-2" />
      Giesswarnungen
      <v-chip class="ml-auto" size="small">{{ store.alerts.length }}</v-chip>
    </v-card-title>

    <v-list v-if="store.alerts.length" density="compact" class="pa-0">
      <v-list-item v-for="item in store.alerts" :key="item.plant.id" class="px-0">
        <template #prepend>
          <v-avatar :color="item.plant.color" size="12" class="mr-3" />
        </template>
        <v-list-item-title>{{ item.plant.name }}</v-list-item-title>
        <v-list-item-subtitle>{{ item.status.label }}</v-list-item-subtitle>
        <template #append>
          <v-icon
            :color="item.status.state === 'overdue' ? 'error' : 'warning'"
            icon="mdi-water-alert"
            size="small"
          />
        </template>
      </v-list-item>
    </v-list>

    <v-alert v-else type="success" variant="tonal" density="compact">
      Alle Pflanzen sind aktuell.
    </v-alert>
  </v-card>
</template>
