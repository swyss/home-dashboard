<script setup lang="ts">
import { computed } from 'vue'

import { isToday, toLocalIso, weekRange } from '@/utils/dateUtils'
import type { CalendarMarker } from './CalendarGrid.vue'

// ---------------------------------------------------------------------------
// Horizontal week strip (Mon-Sun) with colored markers per day
// ---------------------------------------------------------------------------

const props = defineProps<{
  anchor: Date
  markers: CalendarMarker[]
}>()

const emit = defineEmits<{ (e: 'select-day', iso: string): void }>()

const days = computed(() => weekRange(props.anchor).days)

const weekdayLabels = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

const markersByDate = computed<Record<string, CalendarMarker[]>>(() => {
  const map: Record<string, CalendarMarker[]> = {}
  for (const marker of props.markers) {
    ;(map[marker.date] ??= []).push(marker)
  }
  return map
})

function markersFor(day: Date): CalendarMarker[] {
  return markersByDate.value[toLocalIso(day)] ?? []
}
</script>

<template>
  <div class="week-strip">
    <button
      v-for="(day, index) in days"
      :key="day.toISOString()"
      type="button"
      class="week-day"
      :class="{ 'week-day--today': isToday(day) }"
      @click="emit('select-day', toLocalIso(day))"
    >
      <span class="week-label">{{ weekdayLabels[index] }}</span>
      <span class="week-num">{{ day.getDate() }}</span>
      <span class="week-dots">
        <span
          v-for="marker in markersFor(day).slice(0, 5)"
          :key="marker.key"
          class="week-dot"
          :style="{ backgroundColor: marker.color, opacity: marker.done ? 0.3 : 1 }"
        />
      </span>
    </button>
  </div>
</template>

<style scoped>
.week-strip {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
}

.week-day {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 2px;
  border: 1px solid rgba(128, 128, 128, 0.14);
  border-radius: 12px;
  background: transparent;
  cursor: pointer;
  transition: background 0.12s ease;
}

.week-day:hover {
  background: rgba(128, 128, 128, 0.08);
}

.week-day--today {
  border-color: rgb(var(--v-theme-primary));
  border-width: 2px;
}

.week-label {
  font-size: 0.7rem;
  font-weight: 600;
  opacity: 0.55;
}

.week-num {
  font-size: 1.1rem;
  font-weight: 500;
}

.week-dots {
  display: flex;
  gap: 3px;
  min-height: 8px;
  flex-wrap: wrap;
  justify-content: center;
}

.week-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}
</style>
