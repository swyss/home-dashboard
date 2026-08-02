<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'

import { usePlantStore } from '@/stores/plantStore'
import CalendarGrid, { type CalendarMarker } from './calendar/CalendarGrid.vue'
import { endOfMonth, startOfMonth, toLocalIso } from '@/utils/dateUtils'

// ---------------------------------------------------------------------------
// Plant watering calendar: month grid plus the selected day's waterings
// ---------------------------------------------------------------------------

const store = usePlantStore()

const cursor = ref(new Date())
const selected = ref(toLocalIso(new Date()))

const markers = computed<CalendarMarker[]>(() =>
  store.occurrences.map((o) => ({
    date: o.date,
    color: o.color,
    done: o.done,
    key: `${o.plantId}-${o.date}`,
  })),
)

const dayItems = computed(() => store.occurrencesForDay(selected.value))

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
      <v-icon icon="mdi-calendar-water" class="mr-2" />
      Giess-Kalender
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

    <v-list v-if="dayItems.length" density="compact" class="pa-0">
      <v-list-item v-for="item in dayItems" :key="`${item.plantId}-${item.date}`" class="px-0">
        <template #prepend>
          <v-avatar :color="item.color" size="12" class="mr-3" />
        </template>
        <v-list-item-title :class="{ 'text-decoration-line-through text-disabled': item.done }">
          {{ item.name }}
        </v-list-item-title>
        <template #append>
          <span class="text-caption text-medium-emphasis">{{ item.amountMl }} ml</span>
        </template>
      </v-list-item>
    </v-list>

    <v-alert v-else type="success" variant="tonal" density="compact">
      Keine Giessvorgänge an diesem Tag.
    </v-alert>
  </v-card>
</template>
