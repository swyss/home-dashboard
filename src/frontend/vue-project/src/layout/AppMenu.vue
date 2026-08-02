<script setup lang="ts">
import type { MenuSection } from '@/layout/types'
import AppMenuItem from './AppMenuItem.vue'

withDefaults(defineProps<{ rail?: boolean }>(), { rail: false })

// ---------------------------------------------------------------------------
// Navigation model (only routes that actually exist)
// ---------------------------------------------------------------------------

const model: MenuSection[] = [
  {
    title: 'Übersicht',
    items: [
      { title: 'Dashboard', icon: 'mdi-view-dashboard-outline', to: '/' },
      { title: 'Aufgaben', icon: 'mdi-format-list-checks', to: '/tasks' },
      { title: 'Pflanzen', icon: 'mdi-flower-outline', to: '/plants' },
    ],
  },
]
</script>

<template>
  <v-list density="compact" nav>
    <template v-for="section in model" :key="section.title">
      <v-list-subheader v-if="!rail">{{ section.title }}</v-list-subheader>
      <AppMenuItem v-for="item in section.items" :key="item.title" :item="item" />
    </template>
  </v-list>
</template>
