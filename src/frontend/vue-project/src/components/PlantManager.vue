<script setup lang="ts">
import { onMounted, ref } from 'vue'

import { usePlantStore, wateringStatus } from '@/stores/plantStore'
import type { Plant } from '@/services/PlantApiService'

import PlantCalendar from './PlantCalendar.vue'
import PlantDialog from './PlantDialog.vue'
import PlantWaterDialog from './PlantWaterDialog.vue'

// ---------------------------------------------------------------------------
// Plant manager: calendar and inventory side by side
// ---------------------------------------------------------------------------

const store = usePlantStore()

const search = ref('')
const editDialog = ref(false)
const waterDialog = ref(false)
const editing = ref<Plant | null>(null)
const selectedPlantId = ref<string | null>(null)

function openCreate(): void {
  editing.value = null
  editDialog.value = true
}

function openEdit(plant: Plant): void {
  editing.value = plant
  editDialog.value = true
}

function openWater(id: string): void {
  selectedPlantId.value = id
  waterDialog.value = true
}

function statusColor(plant: Plant): string {
  const state = wateringStatus(plant).state
  if (state === 'overdue') return 'error'
  if (state === 'today') return 'warning'
  return 'success'
}

onMounted(store.fetchPlants)
</script>

<template>
  <v-row>
    <v-col cols="12" lg="7">
      <PlantCalendar />
    </v-col>

    <v-col cols="12" lg="5">
      <v-card class="pa-4">
        <v-card-title class="d-flex align-center pa-0 mb-3">
          <v-icon icon="mdi-flower" class="mr-2" />
          Inventar
          <v-chip color="primary" size="small" class="ml-2">{{ store.totalPlants }}</v-chip>
          <v-spacer />
          <v-btn color="primary" prepend-icon="mdi-plus" size="small" @click="openCreate">
            Neu
          </v-btn>
        </v-card-title>

        <v-text-field
          v-model="search"
          prepend-inner-icon="mdi-magnify"
          label="Suchen"
          density="compact"
          clearable
          hide-details
          class="mb-3"
        />

        <v-list lines="two" class="pa-0">
          <v-list-item
            v-for="plant in store.sortedPlants.filter(
              (p) =>
                !search ||
                p.name.toLowerCase().includes(search.toLowerCase()) ||
                p.species.toLowerCase().includes(search.toLowerCase()) ||
                p.room.toLowerCase().includes(search.toLowerCase()),
            )"
            :key="plant.id"
            class="px-0"
          >
            <template #prepend>
              <v-avatar :color="plant.color" size="14" class="mr-3" />
            </template>

            <v-list-item-title>{{ plant.name }}</v-list-item-title>
            <v-list-item-subtitle>
              {{ plant.room }} · {{ wateringStatus(plant).label }}
            </v-list-item-subtitle>

            <template #append>
              <v-btn
                icon="mdi-water"
                variant="text"
                size="small"
                :color="statusColor(plant)"
                @click="openWater(plant.id)"
              />
              <v-btn icon="mdi-pencil" variant="text" size="small" @click="openEdit(plant)" />
              <v-btn
                icon="mdi-delete"
                variant="text"
                size="small"
                color="error"
                @click="store.removePlant(plant.id)"
              />
            </template>
          </v-list-item>
        </v-list>

        <v-alert v-if="store.totalPlants === 0" type="info" variant="tonal" density="compact">
          Noch keine Pflanzen angelegt.
        </v-alert>
      </v-card>
    </v-col>

    <PlantDialog v-model="editDialog" :plant="editing" />
    <PlantWaterDialog v-model="waterDialog" :plant-id="selectedPlantId" />
  </v-row>
</template>
