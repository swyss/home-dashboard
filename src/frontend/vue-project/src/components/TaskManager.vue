<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

import { useTaskStore } from '@/stores/taskStore'
import { useNotificationStore } from '@/stores/notificationStore'
import type { Task } from '@/services/TaskApiService'

import TaskCalendar from './TaskCalendar.vue'
import TaskDialog from './TaskDialog.vue'

// ---------------------------------------------------------------------------
// Task manager: calendar and task list side by side
// ---------------------------------------------------------------------------

const store = useTaskStore()
const notifications = useNotificationStore()

const dialogOpen = ref(false)
const editing = ref<Task | null>(null)

let reminderTimer: number | undefined

const scheduleLabels: Record<string, string> = {
  daily: 'Täglich',
  weekly: 'Wöchentlich',
  monthly: 'Monatlich',
}

function openCreate(): void {
  editing.value = null
  dialogOpen.value = true
}

function openEdit(task: Task): void {
  editing.value = task
  dialogOpen.value = true
}

async function complete(taskId: string): Promise<void> {
  await store.completeTask(taskId)
  notifications.push({
    title: 'Aufgabe erledigt',
    message: 'Nächster Termin wurde geplant.',
    type: 'success',
  })
}

async function refreshReminders(): Promise<void> {
  await store.fetchReminders()
  for (const reminder of store.reminders) {
    notifications.push({
      title: reminder.overdue ? 'Aufgabe überfällig' : 'Aufgabe fällig',
      message: reminder.title,
      type: reminder.overdue ? 'error' : 'warning',
    })
  }
}

onMounted(async () => {
  await store.fetchTasks()
  await refreshReminders()
  reminderTimer = window.setInterval(refreshReminders, 15 * 60 * 1000)
})

onBeforeUnmount(() => {
  if (reminderTimer) clearInterval(reminderTimer)
})
</script>

<template>
  <v-row>
    <v-col cols="12" lg="7">
      <TaskCalendar />
    </v-col>

    <v-col cols="12" lg="5">
      <v-card class="pa-4">
        <v-card-title class="d-flex align-center pa-0 mb-3">
          <v-icon icon="mdi-format-list-checks" class="mr-2" />
          Aufgaben
          <v-spacer />
          <v-btn color="primary" prepend-icon="mdi-plus" size="small" @click="openCreate">
            Neu
          </v-btn>
        </v-card-title>

        <v-list v-if="store.tasks.length" lines="two" class="pa-0">
          <v-list-item v-for="task in store.tasks" :key="task.id" class="px-0">
            <template #prepend>
              <v-avatar :color="task.color" size="14" class="mr-3" />
            </template>

            <v-list-item-title>
              {{ task.title }}
              <v-chip v-if="!task.enabled" size="x-small" class="ml-2">inaktiv</v-chip>
            </v-list-item-title>

            <v-list-item-subtitle>
              {{ scheduleLabels[task.schedule] }} · nächste: {{ task.nextExecution ?? '-' }}
            </v-list-item-subtitle>

            <template #append>
              <v-btn
                icon="mdi-check"
                variant="text"
                size="small"
                color="success"
                @click="complete(task.id)"
              />
              <v-btn icon="mdi-pencil" variant="text" size="small" @click="openEdit(task)" />
              <v-btn
                icon="mdi-delete"
                variant="text"
                size="small"
                color="error"
                @click="store.removeTask(task.id)"
              />
            </template>
          </v-list-item>
        </v-list>

        <v-alert v-else type="info" variant="tonal" density="compact">
          Noch keine Aufgaben angelegt.
        </v-alert>
      </v-card>
    </v-col>

    <TaskDialog v-model="dialogOpen" :task="editing" />
  </v-row>
</template>
