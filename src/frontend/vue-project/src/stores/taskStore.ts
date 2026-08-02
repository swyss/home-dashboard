// stores/taskStore.ts

import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import {
  TaskApiService,
  type ReminderInfo,
  type Task,
  type TaskOccurrence,
} from '@/services/TaskApiService'

// ---------------------------------------------------------------------------
// Task store backed by the FastAPI backend
// ---------------------------------------------------------------------------

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>([])
  const occurrences = ref<TaskOccurrence[]>([])
  const reminders = ref<ReminderInfo[]>([])
  const loading = ref(false)

  const reminderCount = computed(() => reminders.value.length)

  async function fetchTasks(): Promise<void> {
    loading.value = true
    try {
      tasks.value = await TaskApiService.getAll()
    } finally {
      loading.value = false
    }
  }

  async function fetchOccurrences(start: string, end: string): Promise<void> {
    occurrences.value = await TaskApiService.getOccurrences(start, end)
  }

  async function fetchReminders(): Promise<void> {
    reminders.value = await TaskApiService.getReminders()
  }

  async function createTask(task: Task): Promise<void> {
    await TaskApiService.create(task)
    await fetchTasks()
  }

  async function updateTask(id: string, task: Task): Promise<void> {
    await TaskApiService.update(id, task)
    await fetchTasks()
  }

  async function removeTask(id: string): Promise<void> {
    await TaskApiService.remove(id)
    await fetchTasks()
  }

  async function completeTask(id: string): Promise<void> {
    await TaskApiService.complete(id)
    await Promise.all([fetchTasks(), fetchReminders()])
  }

  return {
    tasks,
    occurrences,
    reminders,
    loading,
    reminderCount,
    fetchTasks,
    fetchOccurrences,
    fetchReminders,
    createTask,
    updateTask,
    removeTask,
    completeTask,
  }
})
