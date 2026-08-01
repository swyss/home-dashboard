// components/AppSnackbar.vue

<script setup lang="ts">
import { computed } from 'vue'

import { useNotificationStore } from '@/stores/notificationStore'

const store = useNotificationStore()


const color = computed(() => {
  switch (store.current?.type) {
    case 'success':
      return 'success'

    case 'warning':
      return 'warning'

    case 'error':
      return 'error'

    default:
      return 'info'
  }
})
</script>

<template>
  <v-snackbar v-model="store.snackbar" :color="color" timeout="5000" location="bottom right">
    <div v-if="store.current">
      <strong>
        {{ store.current.title }}
      </strong>

      <br />

      {{ store.current.message }}
    </div>

    <template #actions>
      <v-btn variant="text" @click="store.closeSnackbar"> OK </v-btn>
    </template>
  </v-snackbar>
</template>
