import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

import { createVuetify, type ThemeDefinition } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'

// ---------------------------------------------------------------------------
// Theme definitions
// ---------------------------------------------------------------------------

const lightTheme: ThemeDefinition = {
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

const darkTheme: ThemeDefinition = {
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
// Plugin instance with global component defaults
// ---------------------------------------------------------------------------

export default createVuetify({
  theme: {
    defaultTheme: 'otLight',
    themes: { otLight: lightTheme, otDark: darkTheme },
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  defaults: {
    VCard: { rounded: 'lg', elevation: 2 },
    VBtn: { variant: 'text' },
    VTextField: { variant: 'outlined', density: 'comfortable', hideDetails: 'auto' },
    VSelect: { variant: 'outlined', density: 'comfortable', hideDetails: 'auto' },
    VTextarea: { variant: 'outlined', density: 'comfortable', hideDetails: 'auto' },
  },
})
