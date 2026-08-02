<script setup lang="ts">
import { computed, onMounted } from 'vue'

import { useTaskStore } from '@/stores/taskStore'
import { useNotificationStore } from '@/stores/notificationStore'
import { addDays, toLocalIso } from '@/utils/dateUtils'

// ---------------------------------------------------------------------------
// Dashboard card: tasks from 2 days ago to 2 days ahead, completable
// ---------------------------------------------------------------------------

const store = useTaskStore()
const notifications = useNotificationStore()

const rangeItems = computed(() => {
  const today = toLocalIso(new Date())
  return store.occurrences
    .map((o) => ({ ...o, isToday: o.date === today }))
    .sort((a, b) => a.date.localeCompare(b.date))
})

function dayLabel(iso: string): string {
  return new Intl.DateTimeFormat('de-CH', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
  }).format(new Date(iso))
}

async function complete(taskId: string): Promise<void> {
  await store.completeTask(taskId)
  await load()
  notifications.push({ title: 'Aufgabe erledigt', message: '', type: 'success' })
}

async function load(): Promise<void> {
  const start = toLocalIso(addDays(new Date(), -2))
  const end = toLocalIso(addDays(new Date(), 2))
  await Promise.all([store.fetchTasks(), store.fetchOccurrences(start, end)])
}

onMounted(load)
</script>

<template>
  <v-card class="pa-4 h-100">
    <v-card-title class="d-flex align-center pa-0 mb-3">
      <v-icon icon="mdi-checkbox-marked-circle-outline" class="mr-2" />
      Aufgaben (±2 Tage)
    </v-card-title>

    <v-list v-if="rangeItems.length" density="compact" class="pa-0">
      <v-list-item
        v-for="occ in rangeItems"
        :key="`${occ.taskId}-${occ.date}`"
        class="px-0"
        :class="{ 'bg-primary-lighten-5': occ.isToday }"
      >
        <template #prepend>
          <v-avatar :color="occ.color" size="12" class="mr-3" />
        </template>

        <v-list-item-title :class="{ 'text-decoration-line-through text-disabled': occ.done }">
          {{ occ.title }}
        </v-list-item-title>
        <v-list-item-subtitle>{{ dayLabel(occ.date) }}</v-list-item-subtitle>

        <template #append>
          <v-btn
            v-if="!occ.done"
            icon="mdi-check"
            variant="text"
            size="small"
            color="success"
            @click="complete(occ.taskId)"
          />
          <v-icon v-else icon="mdi-check-circle" color="success" size="small" />
        </template>
      </v-list-item>
    </v-list>

    <v-alert v-else type="success" variant="tonal" density="compact">
      Keine Aufgaben im Zeitraum.
    </v-alert>
  </v-card>
</template>
