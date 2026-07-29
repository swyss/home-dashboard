<template>
  <div class="digital-clock text-center">
    <div class="time">
      {{ time }}
    </div>

    <div class="date">
      {{ date }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const now = ref(new Date())

let timer: number

onMounted(() => {
  update()

  timer = window.setInterval(() => {
    update()
  }, 1000)
})

onBeforeUnmount(() => {
  clearInterval(timer)
})

function update() {
  now.value = new Date()
}

const time = computed(() =>
  now.value.toLocaleTimeString('de-CH', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }),
)

const date = computed(() =>
  now.value.toLocaleDateString('de-CH', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }),
)
</script>

<style scoped>
.digital-clock {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  user-select: none;
}

.time {
  font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: 300;
  font-family: 'Consolas', 'Courier New', monospace;
  line-height: 1;
  letter-spacing: 0.08em;
}

.date {
  margin-top: 12px;
  font-size: clamp(1rem, 2vw, 1.4rem);
  opacity: 0.75;
}
</style>
