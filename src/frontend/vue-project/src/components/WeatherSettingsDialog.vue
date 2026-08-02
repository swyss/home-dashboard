<script setup lang="ts">
import { ref, watch } from 'vue'

import { useWeatherStore } from '@/stores/weatherStore'
import type { WeatherSettings } from '@/services/WeatherApiService'

// ---------------------------------------------------------------------------
// Weather settings dialog (location, polling, retention)
// ---------------------------------------------------------------------------

const props = defineProps<{ modelValue: boolean }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void }>()

const store = useWeatherStore()
const form = ref<WeatherSettings | null>(null)
const saving = ref(false)

watch(
  () => props.modelValue,
  (open) => {
    if (open && store.settings) {
      // Deep clone to avoid mutating store state before save
      form.value = JSON.parse(JSON.stringify(store.settings))
    }
  },
)

function close() {
  emit('update:modelValue', false)
}

async function save() {
  if (!form.value) return
  saving.value = true
  try {
    await store.saveSettings(form.value)
    close()
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="520" @update:model-value="close">
    <v-card v-if="form" rounded="lg">
      <v-card-title>
        <v-icon icon="mdi-cog-outline" class="mr-2" />
        Wetter-Einstellungen
      </v-card-title>

      <v-divider />

      <v-card-text>
        <v-text-field v-model="form.location.city" label="Ort" class="mb-2" />

        <v-row>
          <v-col cols="6">
            <v-text-field
              v-model.number="form.location.latitude"
              type="number"
              label="Breitengrad"
            />
          </v-col>
          <v-col cols="6">
            <v-text-field
              v-model.number="form.location.longitude"
              type="number"
              label="Längengrad"
            />
          </v-col>
        </v-row>

        <v-text-field
          v-model.number="form.pollIntervalMinutes"
          type="number"
          label="Abfrageintervall (Minuten)"
          suffix="min"
        />

        <v-text-field
          v-model.number="form.historyRetentionDays"
          type="number"
          label="Aufbewahrung Historie (Tage)"
          suffix="Tage"
        />

        <v-switch v-model="form.enabled" label="Hintergrund-Abfrage aktiv" color="primary" />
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
