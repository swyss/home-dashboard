<script setup lang="ts">
import { onMounted } from 'vue'
import { useTheme } from 'vuetify'
import { restorePersistedTheme, type ThemeName } from '@/layout/composables/layout'
import AppFooter from './AppFooter.vue'
import AppSidebar from './AppSidebar.vue'
import AppTopbar from './AppTopbar.vue'
import AppSnackbar from '@/components/AppSnackbar.vue'

const theme = useTheme()

// ---------------------------------------------------------------------------
// Restore the user's theme preference on mount
// ---------------------------------------------------------------------------

onMounted(() => {
  restorePersistedTheme((name: ThemeName) => theme.change(name))
})
</script>

<template>
  <v-app>
    <AppTopbar />
    <AppSidebar />

    <v-main>
      <v-container fluid class="pa-6">
        <router-view />
        <AppSnackbar />
      </v-container>
    </v-main>

    <AppFooter />
  </v-app>
</template>
