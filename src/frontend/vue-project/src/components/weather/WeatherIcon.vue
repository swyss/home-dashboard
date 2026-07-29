<template>
  <v-icon :size="size" :color="color">
    {{ weather.icon }}
  </v-icon>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import { getWeatherInfo } from '@/utils/weatherCodes'

interface Props {
  code: number

  isDay?: boolean

  size?: number | string

  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  isDay: true,

  size: 64,

  color: undefined,
})

const weather = computed(() => getWeatherInfo(props.code, props.isDay))
</script>
