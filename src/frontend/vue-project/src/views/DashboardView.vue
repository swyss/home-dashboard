<script setup lang="ts">
import DigitalClock from '@/components/DigitalClock.vue'
import WeatherComponent from '@/components/WeatherComponent.vue'


</script>

<template>
  <div>
    <v-row>
      <v-card elevation="3" rounded="lg" class="pa-6">
        <DigitalClock />
      </v-card>
      <v-card elevation="3" rounded="lg" class="pa-6">
        <WeatherComponent />
      </v-card>
    </v-row>
  </div>
</template>
