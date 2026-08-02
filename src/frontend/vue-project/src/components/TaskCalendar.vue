<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'

import { useTaskStore } from '@/stores/taskStore'
import CalendarGrid, { type CalendarMarker } from './calendar/CalendarGrid.vue'
import { endOfMonth, startOfMonth, toLocalIso } from '@/utils/dateUtils'

// ---------------------------------------------------------------------------
// Task calendar: month grid plus the selected day's task list
// ---------------------------------------------------------------------------

const store = useTaskStore()

const cursor = ref(new Date())
const selected = ref(toLocalIso(new Date()))

const markers = computed<CalendarMarker[]>(() =>
  store.occurrences.map((o) => ({
    date: o.date,
    color: o.color,
    done: o.done,
    key: `${o.taskId}-${o.date}`,
  })),
)

const dayTasks = computed(() => store.occurrences.filter((o) => o.date === selected.value))

const selectedLabel = computed(() =>
  new Intl.DateTimeFormat('de-CH', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
  }).format(new Date(selected.value)),
)

async function loadMonth(): Promise<void> {
  await store.fetchOccurrences(
    toLocalIso(startOfMonth(cursor.value)),
    toLocalIso(endOfMonth(cursor.value)),
  )
}

function shiftMonth(delta: number): void {
  cursor.value = new Date(cursor.value.getFullYear(), cursor.value.getMonth() + delta, 1)
}

watch(cursor, loadMonth)
onMounted(loadMonth)
</script>

<template>
  <v-card class="pa-4">
    <v-card-title class="d-flex align-center pa-0 mb-3">
      <v-icon icon="mdi-calendar-month" class="mr-2" />
      Aufgaben-Kalender
    </v-card-title>

    <CalendarGrid
      :cursor="cursor"
      :selected="selected"
      :markers="markers"
      @select-day="selected = $event"
      @shift-month="shiftMonth"
    />

    <v-divider class="my-4" />

    <div class="text-body-2 font-weight-medium mb-2">{{ selectedLabel }}</div>

    <v-list v-if="dayTasks.length" density="compact" class="pa-0">
      <v-list-item v-for="occ in dayTasks" :key="`${occ.taskId}-${occ.date}`" class="px-0">
        <template #prepend>
          <v-avatar :color="occ.color" size="12" class="mr-3" />
        </template>
        <v-list-item-title :class="{ 'text-decoration-line-through text-disabled': occ.done }">
          {{ occ.title }}
        </v-list-item-title>
        <template #append>
          <v-chip size="x-small" variant="tonal">{{ occ.category }}</v-chip>
        </template>
      </v-list-item>
    </v-list>

    <v-alert v-else type="success" variant="tonal" density="compact">
      Keine Aufgaben an diesem Tag.
    </v-alert>
  </v-card>
</template>
