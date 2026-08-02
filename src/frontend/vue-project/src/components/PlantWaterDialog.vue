<script setup lang="ts">
import { ref, watch } from 'vue'

import { usePlantStore } from '@/stores/plantStore'
import type { Plant } from '@/services/PlantApiService'

// ---------------------------------------------------------------------------
// Watering confirmation dialog
// ---------------------------------------------------------------------------

const props = defineProps<{
  modelValue: boolean
  plantId: string | null
}>()

const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void }>()

const store = usePlantStore()
const amount = ref(0)
const plant = ref<Plant | undefined>(undefined)
const saving = ref(false)

watch(
  () => props.modelValue,
  (open) => {
    if (!open || !props.plantId) return
    plant.value = store.getPlant(props.plantId)
    if (plant.value) amount.value = plant.value.waterAmountMl
  },
)

function close(): void {
  emit('update:modelValue', false)
}

async function confirm(): Promise<void> {
  if (!plant.value) return
  saving.value = true
  try {
    await store.waterPlant(plant.value.id, amount.value)
    close()
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="480" @update:model-value="close">
    <v-card v-if="plant">
      <v-card-title class="d-flex align-center">
        <v-icon icon="mdi-water" class="mr-2" />
        Pflanze giessen
      </v-card-title>

      <v-divider />

      <v-card-text>
        <v-alert type="info" variant="tonal" density="compact" class="mb-4">
          {{ plant.name }} · nächstes Giessen: {{ plant.nextWatering }}
        </v-alert>
        <v-text-field v-model.number="amount" type="number" label="Wassermenge" suffix="ml" />
      </v-card-text>

      <v-divider />

      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="close">Abbrechen</v-btn>
        <v-btn color="primary" :loading="saving" prepend-icon="mdi-check" @click="confirm">
          Gegossen
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
