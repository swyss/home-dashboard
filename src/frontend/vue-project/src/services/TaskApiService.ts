// services/TaskApiService.ts

import { ApiClient } from './ApiClient'

// ---------------------------------------------------------------------------
// Task API types mirroring the backend models
// ---------------------------------------------------------------------------

export type Schedule = 'daily' | 'weekly' | 'monthly'

export type TaskCategory = 'household' | 'maintenance' | 'finance' | 'health' | 'other'

export interface Task {
  id: string
  title: string
  description?: string | null
  category: TaskCategory
  schedule: Schedule
  color: string
  enabled: boolean
  reminderHour: number
  reminderMinute: number
  weekday?: number | null
  dayOfMonth?: number | null
  lastExecution?: string | null
  nextExecution?: string | null
}

export interface TaskOccurrence {
  taskId: string
  title: string
  category: string
  color: string
  date: string
  done: boolean
}

export interface ReminderInfo {
  taskId: string
  title: string
  dueAt: string
  overdue: boolean
}

// ---------------------------------------------------------------------------
// Task API service
// ---------------------------------------------------------------------------

export const TaskApiService = {
  getAll: () => ApiClient.get<Task[]>('/tasks'),

  create: (task: Task) => ApiClient.post<Task>('/tasks', task),

  update: (id: string, task: Task) => ApiClient.put<Task>(`/tasks/${id}`, task),

  remove: (id: string) => ApiClient.del<void>(`/tasks/${id}`),

  complete: (id: string) => ApiClient.post<Task>(`/tasks/${id}/complete`),

  getReminders: () => ApiClient.get<ReminderInfo[]>('/tasks/reminders'),

  getOccurrences: (start: string, end: string) =>
    ApiClient.get<TaskOccurrence[]>(`/tasks/occurrences?start=${start}&end=${end}`),
}
