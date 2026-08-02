<script setup lang="ts">
import { useLayout } from '@/layout/composables/layout'

const { isDarkTheme, toggleDrawer, toggleDarkMode } = useLayout()
</script>

<template>
  <v-app-bar flat border="b" density="comfortable">
    <v-app-bar-nav-icon aria-label="Navigation umschalten" @click="toggleDrawer" />

    <v-app-bar-title>
      <router-link to="/" class="d-flex align-center ga-2 text-decoration-none text-high-emphasis">
        <v-icon icon="mdi-home-analytics" color="primary" />
        <span class="font-weight-bold">Home Dashboard</span>
      </router-link>
    </v-app-bar-title>

    <v-spacer />

    <v-btn
      :icon="isDarkTheme ? 'mdi-weather-night' : 'mdi-weather-sunny'"
      :aria-label="isDarkTheme ? 'Helles Theme' : 'Dunkles Theme'"
      @click="toggleDarkMode"
    />
  </v-app-bar>
</template>
