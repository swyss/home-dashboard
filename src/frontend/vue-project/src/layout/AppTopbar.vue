<script setup lang="ts">
import { useLayout } from '@/layout/composables/layout'

const { isDarkTheme, toggleDrawer, toggleDarkMode } = useLayout()
</script>

<template>
  <v-app-bar flat border="b" density="comfortable">
    <v-app-bar-nav-icon aria-label="Toggle navigation" @click="toggleDrawer" />

    <v-app-bar-title>
      <router-link to="/" class="d-flex align-center ga-2 text-decoration-none text-high-emphasis">
        <v-icon icon="mdi-lan-connect" color="primary" />
        <span class="font-weight-bold">OT Gateway</span>
      </router-link>
    </v-app-bar-title>

    <v-spacer />

    <v-btn
      :icon="isDarkTheme ? 'mdi-weather-night' : 'mdi-weather-sunny'"
      :aria-label="isDarkTheme ? 'Switch to light theme' : 'Switch to dark theme'"
      @click="toggleDarkMode"
    />

    <v-btn icon="mdi-bell-outline" aria-label="Notifications" />

    <v-menu location="bottom end">
      <template #activator="{ props }">
        <v-btn v-bind="props" icon="mdi-account-circle-outline" aria-label="Account" />
      </template>

      <v-list density="compact" min-width="180">
        <v-list-item prepend-icon="mdi-account-outline" title="Profile" />
        <v-list-item prepend-icon="mdi-cog-outline" title="Settings" />
        <v-divider class="my-1" />
        <v-list-item prepend-icon="mdi-logout" title="Sign out" />
      </v-list>
    </v-menu>
  </v-app-bar>
</template>
