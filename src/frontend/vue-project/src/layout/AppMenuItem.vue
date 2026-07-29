<script setup lang="ts">
import type { MenuItem } from '@/layout/types'

defineProps<{ item: MenuItem }>()
</script>

<template>
  <!-- Nested group -->
  <v-list-group v-if="item.children?.length" :value="item.title">
    <template #activator="{ props }">
      <v-list-item v-bind="props" :prepend-icon="item.icon" :title="item.title" />
    </template>

    <AppMenuItem v-for="child in item.children" :key="child.title" :item="child" />
  </v-list-group>

  <!-- External link -->
  <v-list-item
    v-else-if="item.href"
    :href="item.href"
    :target="item.target"
    :prepend-icon="item.icon"
    :title="item.title"
    :disabled="item.disabled"
    rel="noopener noreferrer"
  />

  <!-- Internal route -->
  <v-list-item
    v-else
    :to="item.to"
    :prepend-icon="item.icon"
    :title="item.title"
    :disabled="item.disabled"
    exact
  />
</template>
