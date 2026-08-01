<script setup lang="ts">
import DigitalClock from '@/components/DigitalClock.vue'
import WeatherComponent from '@/components/WeatherComponent.vue'
import PlantWaterPlanner from '@/components/PlantWaterPlanner.vue'
import PlantAlertWidget from '@/components/PlantAlertWidget.vue'
</script>

<template>
  <div>
    <v-row>
      <v-col cols="12" md="4">
        <v-card elevation="3" rounded="lg" class="pa-6">
          <DigitalClock />
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card elevation="3" rounded="lg" class="pa-6">
          <WeatherComponent />
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <PlantWaterPlanner />
      </v-col>
      <v-card elevation="3" rounded="lg" class="pa-6">
        <PlantAlertWidget />
      </v-card>
    </v-row>
  </div>
</template>
