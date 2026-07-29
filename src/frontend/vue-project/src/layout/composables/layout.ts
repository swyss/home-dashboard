import { computed, ref, type ComputedRef, type Ref } from 'vue'
import { useTheme } from 'vuetify'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type ThemeName = 'otLight' | 'otDark'

export interface UseLayoutReturn {
  drawerOpen: Ref<boolean>
  drawerRail: Ref<boolean>
  isDarkTheme: ComputedRef<boolean>
  toggleDrawer: () => void
  toggleRail: () => void
  toggleDarkMode: () => void
}

// ---------------------------------------------------------------------------
// Shared state singletons
// ---------------------------------------------------------------------------

const drawerOpen = ref<boolean>(true)
const drawerRail = ref<boolean>(false)

const STORAGE_KEY = 'ot-gateway.theme'

// ---------------------------------------------------------------------------
// Composable
// ---------------------------------------------------------------------------

export function useLayout(): UseLayoutReturn {
  const theme = useTheme()

  const isDarkTheme = computed<boolean>(() => theme.global.current.value.dark)

  const applyTheme = (name: ThemeName): void => {
    theme.change(name)

    try {
      window.localStorage.setItem(STORAGE_KEY, name)
    } catch {
      // Storage may be unavailable (private mode, quota) - non critical
    }
  }

  const toggleDarkMode = (): void => {
    applyTheme(isDarkTheme.value ? 'otLight' : 'otDark')
  }

  const toggleDrawer = (): void => {
    drawerOpen.value = !drawerOpen.value
  }

  const toggleRail = (): void => {
    drawerRail.value = !drawerRail.value
  }

  return {
    drawerOpen,
    drawerRail,
    isDarkTheme,
    toggleDrawer,
    toggleRail,
    toggleDarkMode,
  }
}

// ---------------------------------------------------------------------------
// Restores the persisted theme; call once after the Vuetify plugin is ready
// ---------------------------------------------------------------------------

export function restorePersistedTheme(setTheme: (name: ThemeName) => void): void {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)

    if (stored === 'otLight' || stored === 'otDark') {
      setTheme(stored)
    }
  } catch {
    // Ignore storage errors and keep the default theme
  }
}
