<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <v-footer app border="t" height="48" class="justify-center text-caption text-medium-emphasis">
    OT Gateway &copy; {{ currentYear }}
  </v-footer>
</template>
