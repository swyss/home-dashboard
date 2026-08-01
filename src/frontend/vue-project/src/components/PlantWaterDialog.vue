// components/PlantWaterDialog.vue

<script setup lang="ts">
import { ref, watch } from 'vue'

import { type Plant, usePlantStore } from '@/stores/plantStore'

const props = defineProps<{
  modelValue: boolean

  plantId: string | null
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const plantStore = usePlantStore()

const amount = ref(0)

const note = ref('')
const plant = ref<Plant | undefined>(undefined)
watch(
  () => props.modelValue,

  (value) => {
    if (!value) {
      return
    }

    if (props.plantId) {
      plant.value = plantStore.getPlant(props.plantId)

      if (plant.value) {
        amount.value = plant.value.waterAmountMl
      }
    }

    note.value = ''
  },
)

function close() {
  emit(
    'update:modelValue',

    false,
  )
}

function confirmWatering() {
  if (!plant.value) {
    return
  }

  plantStore.waterPlant(plant.value.id)

  close()
}
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="500" @update:model-value="close">
    <v-card rounded="lg">
      <v-card-title>
        <v-icon icon="mdi-water" class="mr-2" />

        Pflanze giessen
      </v-card-title>

      <v-divider />

      <v-card-text>
        <div v-if="plant">
          <v-alert type="info" variant="tonal" class="mb-4">
            {{ plant.name }}

            <br />

            Nächstes Giessen:

            {{ plant.nextWatering }}
          </v-alert>

          <v-text-field v-model.number="amount" type="number" label="Wassermenge ml" suffix="ml" />

          <v-textarea v-model="note" label="Notiz" rows="3" />
        </div>
      </v-card-text>

      <v-divider />

      <v-card-actions>
        <v-spacer />

        <v-btn variant="text" @click="close"> Abbrechen </v-btn>

        <v-btn color="primary" prepend-icon="mdi-check" @click="confirmWatering"> Gegossen </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
