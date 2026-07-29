<script setup lang="ts">
import { useLayout } from '@/layout/composables/layout'
import AppMenu from './AppMenu.vue'

const { drawerOpen, drawerRail, toggleRail } = useLayout()
</script>

<template>
  <v-navigation-drawer v-model="drawerOpen" :rail="drawerRail" border="e" width="260">
    <AppMenu :rail="drawerRail" />

    <template #append>
      <v-divider />
      <v-list density="compact" nav>
        <v-list-item
          :prepend-icon="drawerRail ? 'mdi-chevron-right' : 'mdi-chevron-left'"
          :title="drawerRail ? '' : 'Collapse'"
          @click="toggleRail"
        />
      </v-list>
    </template>
  </v-navigation-drawer>
</template>
