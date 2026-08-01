// stores/notificationStore.ts

import { defineStore } from 'pinia'

export interface AppNotification {
  id: number

  title: string

  message: string

  type: 'success' | 'info' | 'warning' | 'error'

  timestamp: string

  read: boolean
}

export const useNotificationStore = defineStore(
  'notifications',

  {
    state: () => ({
      notifications: [] as AppNotification[],

      snackbar: false,

      current: null as AppNotification | null,
    }),

    getters: {
      unreadCount: (state) => state.notifications.filter((n) => !n.read).length,
    },

    actions: {
      push(notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) {
        const item: AppNotification = {
          id: Date.now(),

          timestamp: new Date().toISOString(),

          read: false,

          ...notification,
        }

        this.notifications.unshift(item)

        this.current = item

        this.snackbar = true
      },

      closeSnackbar() {
        this.snackbar = false
      },

      markRead(id: number) {
        const item = this.notifications.find((x) => x.id === id)

        if (item) {
          item.read = true
        }
      },

      clear() {
        this.notifications = []
      },
    },
  },
)
