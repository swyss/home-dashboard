<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

import { useTaskStore } from '@/stores/taskStore'
import { usePlantStore } from '@/stores/plantStore'
import WeekStrip from './calendar/WeekStrip.vue'
import type { CalendarMarker } from './calendar/CalendarGrid.vue'
import { toLocalIso, weekRange } from '@/utils/dateUtils'

// ---------------------------------------------------------------------------
// Dashboard card: current week overview combining tasks and plant waterings
// ---------------------------------------------------------------------------

const taskStore = useTaskStore()
const plantStore = usePlantStore()

const anchor = ref(new Date())
const selected = ref(toLocalIso(new Date()))

const markers = computed<CalendarMarker[]>(() => [
  ...taskStore.occurrences.map((o) => ({
    date: o.date,
    color: o.color,
    done: o.done,
    key: `t-${o.taskId}-${o.date}`,
  })),
  ...plantStore.occurrences.map((o) => ({
    date: o.date,
    color: o.color,
    done: o.done,
    key: `p-${o.plantId}-${o.date}`,
  })),
])

const dayEntries = computed(() => {
  const tasks = taskStore.occurrences
    .filter((o) => o.date === selected.value)
    .map((o) => ({
      key: `t-${o.taskId}`,
      label: o.title,
      color: o.color,
      icon: 'mdi-checkbox-marked-circle-outline',
      done: o.done,
    }))
  const plants = plantStore
    .occurrencesForDay(selected.value)
    .map((o) => ({
      key: `p-${o.plantId}`,
      label: `${o.name} (${o.amountMl} ml)`,
      color: o.color,
      icon: 'mdi-water',
      done: o.done,
    }))
  return [...tasks, ...plants]
})

const selectedLabel = computed(() =>
  new Intl.DateTimeFormat('de-CH', { weekday: 'long', day: '2-digit', month: 'long' }).format(
    new Date(selected.value),
  ),
)

onMounted(async () => {
  const { start, end } = weekRange(anchor.value)
  const startIso = toLocalIso(start)
  const endIso = toLocalIso(end)
  await Promise.all([
    taskStore.fetchOccurrences(startIso, endIso),
    plantStore.fetchOccurrences(startIso, endIso),
  ])
})
</script>

<template>
  <v-card class="pa-4">
    <v-card-title class="d-flex align-center pa-0 mb-3">
      <v-icon icon="mdi-calendar-week" class="mr-2" />
      Diese Woche
    </v-card-title>

    <WeekStrip :anchor="anchor" :markers="markers" @select-day="selected = $event" />

    <v-divider class="my-4" />

    <div class="text-body-2 font-weight-medium mb-2">{{ selectedLabel }}</div>

    <v-list v-if="dayEntries.length" density="compact" class="pa-0">
      <v-list-item v-for="entry in dayEntries" :key="entry.key" class="px-0">
        <template #prepend>
          <v-icon :icon="entry.icon" :color="entry.color" size="small" class="mr-3" />
        </template>
        <v-list-item-title :class="{ 'text-decoration-line-through text-disabled': entry.done }">
          {{ entry.label }}
        </v-list-item-title>
      </v-list-item>
    </v-list>

    <v-alert v-else type="info" variant="tonal" density="compact">
      Nichts geplant an diesem Tag.
    </v-alert>
  </v-card>
</template>
