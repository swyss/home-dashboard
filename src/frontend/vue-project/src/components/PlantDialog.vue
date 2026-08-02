<script setup lang="ts">
import { ref, watch } from 'vue'

import { usePlantStore } from '@/stores/plantStore'
import type { Plant } from '@/services/PlantApiService'
import { addDays, toLocalIso } from '@/utils/dateUtils'

// ---------------------------------------------------------------------------
// Create / edit dialog for plants
// ---------------------------------------------------------------------------

const props = defineProps<{
  modelValue: boolean
  plant: Plant | null
}>()

const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void }>()

const store = usePlantStore()
const saving = ref(false)

const presetColors = ['#0ea5e9', '#10b981', '#f59e0b', '#e11d48', '#8b5cf6', '#14b8a6']

function emptyPlant(): Plant {
  const today = toLocalIso(new Date())
  return {
    id: crypto.randomUUID(),
    name: '',
    species: '',
    room: '',
    location: '',
    intervalDays: 7,
    waterAmountMl: 300,
    color: '#0ea5e9',
    lastWatered: today,
    nextWatering: toLocalIso(addDays(new Date(), 7)),
    history: [],
  }
}

const form = ref<Plant>(emptyPlant())

watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      form.value = props.plant ? JSON.parse(JSON.stringify(props.plant)) : emptyPlant()
    }
  },
)

function close(): void {
  emit('update:modelValue', false)
}

async function save(): Promise<void> {
  if (!form.value.name.trim()) return
  saving.value = true
  try {
    if (props.plant) {
      await store.updatePlant(form.value.id, form.value)
    } else {
      await store.createPlant(form.value)
    }
    close()
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="560" @update:model-value="close">
    <v-card>
      <v-card-title class="d-flex align-center">
        <v-icon icon="mdi-flower-outline" class="mr-2" />
        {{ props.plant ? 'Pflanze bearbeiten' : 'Neue Pflanze' }}
      </v-card-title>

      <v-divider />

      <v-card-text>
        <v-text-field v-model="form.name" label="Name" class="mb-2" />
        <v-text-field v-model="form.species" label="Art" class="mb-2" />

        <v-row>
          <v-col cols="6">
            <v-text-field v-model="form.room" label="Raum" />
          </v-col>
          <v-col cols="6">
            <v-text-field v-model="form.location" label="Standort" />
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="6">
            <v-text-field
              v-model.number="form.intervalDays"
              type="number"
              label="Intervall (Tage)"
              min="1"
            />
          </v-col>
          <v-col cols="6">
            <v-text-field
              v-model.number="form.waterAmountMl"
              type="number"
              label="Wassermenge"
              suffix="ml"
              min="0"
            />
          </v-col>
        </v-row>

        <v-text-field
          v-model="form.nextWatering"
          type="date"
          label="Nächstes Giessen"
          class="mb-2"
        />

        <div class="text-body-2 mb-2">Farbe</div>
        <div class="d-flex ga-2">
          <button
            v-for="color in presetColors"
            :key="color"
            type="button"
            class="swatch"
            :class="{ 'swatch--active': form.color === color }"
            :style="{ backgroundColor: color }"
            @click="form.color = color"
          />
        </div>
      </v-card-text>

      <v-divider />

      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="close">Abbrechen</v-btn>
        <v-btn color="primary" :loading="saving" prepend-icon="mdi-check" @click="save">
          Speichern
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.swatch {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
}

.swatch--active {
  border-color: rgb(var(--v-theme-on-surface));
}
</style>
