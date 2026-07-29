<script setup lang="ts">
import type { MenuSection } from '@/layout/types'
import { ref } from 'vue'
import AppMenuItem from './AppMenuItem.vue'

withDefaults(defineProps<{ rail?: boolean }>(), { rail: false })

// ---------------------------------------------------------------------------
// Navigation model
// ---------------------------------------------------------------------------

const model = ref<MenuSection[]>([
  {
    title: 'Home',
    items: [{ title: 'Dashboard', icon: 'mdi-view-dashboard-outline', to: '/' }],
  },
  {
    title: 'Gateway',
    items: [
      { title: 'Devices', icon: 'mdi-chip', to: '/gateway/devices' },
      { title: 'Protocols', icon: 'mdi-protocol', to: '/gateway/protocols' },
      { title: 'Data Points', icon: 'mdi-database-outline', to: '/gateway/datapoints' },
      {
        title: 'Connections',
        icon: 'mdi-transit-connection-variant',
        children: [
          { title: 'OPC UA', icon: 'mdi-server-network', to: '/gateway/connections/opcua' },
          { title: 'Modbus', icon: 'mdi-serial-port', to: '/gateway/connections/modbus' },
          { title: 'MQTT', icon: 'mdi-swap-horizontal', to: '/gateway/connections/mqtt' },
        ],
      },
    ],
  },
  {
    title: 'Monitoring',
    items: [
      { title: 'Telemetry', icon: 'mdi-chart-line', to: '/monitoring/telemetry' },
      { title: 'Alarms', icon: 'mdi-alert-outline', to: '/monitoring/alarms' },
      { title: 'Audit Log', icon: 'mdi-history', to: '/monitoring/audit' },
    ],
  },
  {
    title: 'Administration',
    items: [
      { title: 'Users', icon: 'mdi-account-group-outline', to: '/admin/users' },
      { title: 'Password Manager', icon: 'mdi-shield-key-outline', to: '/vault' },
      { title: 'Certificates', icon: 'mdi-certificate-outline', to: '/admin/certificates' },
      { title: 'Settings', icon: 'mdi-cog-outline', to: '/admin/settings' },
    ],
  },
  {
    title: 'Get Started',
    items: [
      {
        title: 'Documentation',
        icon: 'mdi-book-open-page-variant-outline',
        to: '/start/documentation',
      },
      { title: 'View Source', icon: 'mdi-github', href: 'https://github.com/', target: '_blank' },
    ],
  },
])
</script>

<template>
  <v-list density="compact" nav>
    <template v-for="(section, index) in model" :key="section.title">
      <v-list-subheader v-if="!rail">{{ section.title }}</v-list-subheader>
      <v-divider v-else-if="index > 0" class="my-2" />

      <AppMenuItem v-for="item in section.items" :key="item.title" :item="item" />
    </template>
  </v-list>
</template>
