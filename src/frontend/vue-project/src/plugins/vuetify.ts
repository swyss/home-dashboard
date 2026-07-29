import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import type { ThemeDefinition } from 'vuetify'

// ---------------------------------------------------------------------------
// Theme definitions
// ---------------------------------------------------------------------------

const otLightTheme: ThemeDefinition = {
  dark: false,
  colors: {
    background: '#f8fafc',
    surface: '#ffffff',
    'surface-variant': '#f1f5f9',
    primary: '#10b981',
    'primary-darken-1': '#059669',
    secondary: '#475569',
    error: '#e11d48',
    info: '#0ea5e9',
    success: '#22c55e',
    warning: '#f59e0b',
  },
}

const otDarkTheme: ThemeDefinition = {
  dark: true,
  colors: {
    background: '#09090b',
    surface: '#18181b',
    'surface-variant': '#27272a',
    primary: '#34d399',
    'primary-darken-1': '#10b981',
    secondary: '#a1a1aa',
    error: '#fb7185',
    info: '#38bdf8',
    success: '#4ade80',
    warning: '#fbbf24',
  },
}

// ---------------------------------------------------------------------------
// Plugin instance
// ---------------------------------------------------------------------------

export default createVuetify({
  theme: {
    defaultTheme: 'otLight',
    themes: {
      otLight: otLightTheme,
      otDark: otDarkTheme,
    },
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  defaults: {
    VBtn: {
      variant: 'text',
    },
    VCard: {
      elevation: 1,
    },
  },
})
