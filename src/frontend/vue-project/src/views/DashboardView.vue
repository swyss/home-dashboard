<script setup lang="ts">
// ---------------------------------------------------------------------------
// Placeholder metrics
// ---------------------------------------------------------------------------

import DigitalClock from '@/components/DigitalClock.vue'

interface Metric {
  label: string
  value: string
  icon: string
  color: string
}

const metrics: Metric[] = [
  { label: 'Active Devices', value: '128', icon: 'mdi-chip', color: 'primary' },
  { label: 'Data Points/s', value: '4 210', icon: 'mdi-chart-line', color: 'info' },
  { label: 'Open Alarms', value: '3', icon: 'mdi-alert-outline', color: 'warning' },
  { label: 'Uptime', value: '99.98 %', icon: 'mdi-check-circle-outline', color: 'success' },
]
</script>

<template>
  <div>
    <h1 class="text-h5 font-weight-medium mb-6">Dashboard</h1>

    <v-row>
      <v-col v-for="metric in metrics" :key="metric.label" cols="12" sm="6" lg="3">
        <v-card>
          <v-card-text class="d-flex align-center ga-4">
            <v-avatar :color="metric.color" variant="tonal" size="48">
              <v-icon :icon="metric.icon" />
            </v-avatar>
            <div>
              <div class="text-caption text-medium-emphasis">{{ metric.label }}</div>
              <div class="text-h6">{{ metric.value }}</div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-card elevation="3" rounded="lg" class="pa-6">
        <DigitalClock />
      </v-card>
      <v-card> DigitalClock </v-card>

      <v-card> WeatherCurrentCard </v-card>

      <v-card> WeatherForecastCard </v-card>
    </v-row>
  </div>
</template>
