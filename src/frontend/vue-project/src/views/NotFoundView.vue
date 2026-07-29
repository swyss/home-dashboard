<script setup lang="ts"></script>

<template>
  <v-empty-state
    icon="mdi-map-marker-question-outline"
    title="Page not found"
    text="The requested resource does not exist."
  >
    <template #actions>
      <v-btn to="/" variant="tonal" color="primary" prepend-icon="mdi-home"
        >Back to dashboard</v-btn
      >
    </template>
  </v-empty-state>
</template>
