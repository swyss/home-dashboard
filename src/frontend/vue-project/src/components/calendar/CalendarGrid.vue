<script setup lang="ts">
import { computed } from 'vue'

import { isToday, monthGrid, toLocalIso } from '@/utils/dateUtils'

// ---------------------------------------------------------------------------
// Generic month calendar with colored dot markers.
// Marker = { date: 'YYYY-MM-DD', color: string, done?: boolean }
// ---------------------------------------------------------------------------

export interface CalendarMarker {
  date: string
  color: string
  done?: boolean
  key: string
}

const props = defineProps<{
  cursor: Date
  selected: string
  markers: CalendarMarker[]
}>()

const emit = defineEmits<{
  (e: 'select-day', iso: string): void
  (e: 'shift-month', delta: number): void
}>()

const weekdayLabels = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

const grid = computed(() => monthGrid(props.cursor))

const monthLabel = computed(() =>
  new Intl.DateTimeFormat('de-CH', { month: 'long', year: 'numeric' }).format(props.cursor),
)

const markersByDate = computed<Record<string, CalendarMarker[]>>(() => {
  const map: Record<string, CalendarMarker[]> = {}
  for (const marker of props.markers) {
    ;(map[marker.date] ??= []).push(marker)
  }
  return map
})

function inCurrentMonth(day: Date): boolean {
  return day.getMonth() === props.cursor.getMonth()
}

function markersFor(day: Date): CalendarMarker[] {
  return markersByDate.value[toLocalIso(day)] ?? []
}
</script>

<template>
  <div>
    <div class="d-flex align-center mb-3">
      <v-btn icon="mdi-chevron-left" variant="text" size="small" @click="emit('shift-month', -1)" />
      <span class="mx-2 text-body-1 font-weight-medium">{{ monthLabel }}</span>
      <v-btn icon="mdi-chevron-right" variant="text" size="small" @click="emit('shift-month', 1)" />
    </div>

    <div class="cal-grid mb-1">
      <div v-for="label in weekdayLabels" :key="label" class="cal-weekday">
        {{ label }}
      </div>
    </div>

    <div class="cal-grid">
      <button
        v-for="day in grid"
        :key="day.toISOString()"
        type="button"
        class="cal-cell"
        :class="{
          'cal-cell--muted': !inCurrentMonth(day),
          'cal-cell--today': isToday(day),
          'cal-cell--selected': toLocalIso(day) === selected,
        }"
        @click="emit('select-day', toLocalIso(day))"
      >
        <span class="cal-daynum">{{ day.getDate() }}</span>
        <span class="cal-dots">
          <span
            v-for="marker in markersFor(day).slice(0, 4)"
            :key="marker.key"
            class="cal-dot"
            :style="{ backgroundColor: marker.color, opacity: marker.done ? 0.3 : 1 }"
          />
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.cal-weekday {
  text-align: center;
  font-size: 0.72rem;
  font-weight: 600;
  opacity: 0.55;
  padding: 2px 0;
}

.cal-cell {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6px 2px 4px;
  border: 1px solid rgba(128, 128, 128, 0.14);
  border-radius: 10px;
  background: transparent;
  cursor: pointer;
  transition: background 0.12s ease, border-color 0.12s ease;
}

.cal-cell:hover {
  background: rgba(128, 128, 128, 0.08);
}

.cal-cell--muted {
  opacity: 0.32;
}

.cal-cell--today {
  border-color: rgb(var(--v-theme-primary));
  border-width: 2px;
}

.cal-cell--selected {
  background: rgba(var(--v-theme-primary), 0.14);
}

.cal-daynum {
  font-size: 0.82rem;
  line-height: 1.4;
}

.cal-dots {
  display: flex;
  gap: 3px;
  margin-top: auto;
  min-height: 8px;
  flex-wrap: wrap;
  justify-content: center;
}

.cal-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}
</style>
