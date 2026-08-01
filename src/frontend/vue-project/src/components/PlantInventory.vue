// components/PlantInventory.vue

<script setup lang="ts">
import { computed, ref } from 'vue'

import { type Plant, usePlantStore } from '@/stores/plantStore'

import { PlantWateringService } from '@/services/PlantWateringService'

import PlantWaterDialog from './PlantWaterDialog.vue'

const plantStore = usePlantStore()

const search = ref('')

const dialog = ref(false)

const selectedPlant = ref<string | null>(null)

const filteredPlants = computed(() => {
  const value = search.value.toLowerCase()

  return plantStore.sortedPlants.filter((plant) => {
    if (!value) {
      return true
    }

    return (
      plant.name.toLowerCase().includes(value) ||
      plant.species.toLowerCase().includes(value) ||
      plant.room.toLowerCase().includes(value)
    )
  })
})

function openWaterDialog(id: string) {
  selectedPlant.value = id

  dialog.value = true
}

function colorForPlant(plant: Plant) {
  return PlantWateringService.getStatus(plant).state === 'overdue' ? 'error' : undefined
}

function statusText(plant: Plant) {
  return PlantWateringService.getStatus(plant).label
}
</script>

<template>
  <v-card elevation="3" rounded="lg" class="pa-4">
    <v-card-title class="d-flex align-center">
      <v-icon icon="mdi-flower" class="mr-2" />

      Pflanzen Inventar

      <v-spacer />

      <v-chip color="primary">
        {{ plantStore.totalPlants }}

        Pflanzen
      </v-chip>
    </v-card-title>

    <v-card-text>
      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        label="Pflanze suchen"
        clearable
        class="mb-4"
      />

      <v-list lines="two">
        <v-list-item
          v-for="plant in filteredPlants"
          :key="plant.id"
          :class="{
            'bg-red-lighten-5': colorForPlant(plant),
          }"
        >
          <template #prepend>
            <v-avatar>
              <v-icon icon="mdi-flower" />
            </v-avatar>
          </template>

          <v-list-item-title>
            {{ plant.name }}
          </v-list-item-title>

          <v-list-item-subtitle>
            {{ plant.species }}

            <br />

            Standort:

            {{ plant.room }}

            <br />

            {{ statusText(plant) }}

            <br />

            Letzte Bewässerung:

            {{ plant.lastWatered }}
          </v-list-item-subtitle>

          <template #append>
            <v-btn
              icon="mdi-water"
              color="primary"
              variant="tonal"
              @click="openWaterDialog(plant.id)"
            >
              <v-tooltip activator="parent"> Pflanze giessen </v-tooltip>
            </v-btn>
          </template>
        </v-list-item>
      </v-list>

      <v-alert v-if="filteredPlants.length === 0" type="warning" variant="tonal">
        Keine Pflanzen gefunden.
      </v-alert>
    </v-card-text>
  </v-card>

  <PlantWaterDialog v-model="dialog" :plant-id="selectedPlant" />
</template>
