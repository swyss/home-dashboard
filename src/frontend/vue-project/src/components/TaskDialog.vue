<script setup lang="ts">
import { ref, watch } from 'vue'

import { useTaskStore } from '@/stores/taskStore'
import type { Schedule, Task, TaskCategory } from '@/services/TaskApiService'

// ---------------------------------------------------------------------------
// Create / edit dialog for recurring tasks
// ---------------------------------------------------------------------------

const props = defineProps<{
  modelValue: boolean
  task: Task | null
}>()

const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void }>()

const store = useTaskStore()
const saving = ref(false)

const scheduleOptions: { value: Schedule; title: string }[] = [
  { value: 'daily', title: 'Täglich' },
  { value: 'weekly', title: 'Wöchentlich' },
  { value: 'monthly', title: 'Monatlich' },
]

const categoryOptions: { value: TaskCategory; title: string }[] = [
  { value: 'household', title: 'Haushalt' },
  { value: 'maintenance', title: 'Wartung' },
  { value: 'finance', title: 'Finanzen' },
  { value: 'health', title: 'Gesundheit' },
  { value: 'other', title: 'Sonstiges' },
]

const weekdayOptions = [
  { value: 0, title: 'Montag' },
  { value: 1, title: 'Dienstag' },
  { value: 2, title: 'Mittwoch' },
  { value: 3, title: 'Donnerstag' },
  { value: 4, title: 'Freitag' },
  { value: 5, title: 'Samstag' },
  { value: 6, title: 'Sonntag' },
]

const presetColors = ['#10b981', '#0ea5e9', '#f59e0b', '#e11d48', '#8b5cf6', '#475569']

function emptyTask(): Task {
  return {
    id: crypto.randomUUID(),
    title: '',
    description: '',
    category: 'other',
    schedule: 'weekly',
    color: '#10b981',
    enabled: true,
    reminderHour: 8,
    reminderMinute: 0,
    weekday: 0,
    dayOfMonth: 1,
    lastExecution: null,
    nextExecution: null,
  }
}

const form = ref<Task>(emptyTask())

watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      form.value = props.task ? JSON.parse(JSON.stringify(props.task)) : emptyTask()
    }
  },
)

function close() {
  emit('update:modelValue', false)
}

async function save() {
  if (!form.value.title.trim()) return
  saving.value = true
  try {
    if (props.task) {
      await store.updateTask(form.value.id, form.value)
    } else {
      await store.createTask(form.value)
    }
    close()
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="560" @update:model-value="close">
    <v-card rounded="lg">
      <v-card-title>
        <v-icon icon="mdi-clipboard-text-outline" class="mr-2" />
        {{ props.task ? 'Aufgabe bearbeiten' : 'Neue Aufgabe' }}
      </v-card-title>

      <v-divider />

      <v-card-text>
        <v-text-field v-model="form.title" label="Titel" class="mb-2" />

        <v-textarea v-model="form.description" label="Beschreibung" rows="2" class="mb-2" />

        <v-row>
          <v-col cols="6">
            <v-select v-model="form.schedule" :items="scheduleOptions" label="Wiederholung" />
          </v-col>
          <v-col cols="6">
            <v-select v-model="form.category" :items="categoryOptions" label="Kategorie" />
          </v-col>
        </v-row>

        <v-select
          v-if="form.schedule === 'weekly'"
          v-model="form.weekday"
          :items="weekdayOptions"
          label="Wochentag"
          class="mb-2"
        />

        <v-text-field
          v-if="form.schedule === 'monthly'"
          v-model.number="form.dayOfMonth"
          type="number"
          label="Tag im Monat"
          min="1"
          max="31"
          class="mb-2"
        />

        <v-row>
          <v-col cols="6">
            <v-text-field
              v-model.number="form.reminderHour"
              type="number"
              label="Erinnerung Stunde"
              min="0"
              max="23"
            />
          </v-col>
          <v-col cols="6">
            <v-text-field
              v-model.number="form.reminderMinute"
              type="number"
              label="Erinnerung Minute"
              min="0"
              max="59"
            />
          </v-col>
        </v-row>

        <div class="mb-2 text-body-2">Farbe</div>
        <div class="d-flex ga-2 mb-4">
          <button
            v-for="color in presetColors"
            :key="color"
            type="button"
            class="color-swatch"
            :class="{ 'color-swatch--active': form.color === color }"
            :style="{ backgroundColor: color }"
            @click="form.color = color"
          />
        </div>

        <v-switch v-model="form.enabled" label="Aktiv" color="primary" />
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
.color-swatch {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
}

.color-swatch--active {
  border-color: rgb(var(--v-theme-on-surface));
}
</style>
