<script setup lang="ts">
import DigitalClock from '@/components/DigitalClock.vue'
import WeatherComponent from '@/components/WeatherComponent.vue'
import PlantAlertWidget from '@/components/PlantAlertWidget.vue'
import DashboardTaskCard from '@/components/DashboardTaskCard.vue'
import DashboardWeekCard from '@/components/DashboardWeekCard.vue'
</script>

<template>
  <v-row>
    <v-col cols="12" md="4">
      <v-card class="pa-6 h-100">
        <DigitalClock />
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card class="pa-2 h-100">
        <WeatherComponent />
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <PlantAlertWidget />
    </v-col>

    <v-col cols="12" md="8">
      <DashboardWeekCard />
    </v-col>

    <v-col cols="12" md="4">
      <DashboardTaskCard />
    </v-col>
  </v-row>
</template>
