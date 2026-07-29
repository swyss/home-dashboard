// ---------------------------------------------------------------------------
// Shared layout types
// ---------------------------------------------------------------------------

export interface MenuItem {
  title: string
  icon?: string
  to?: string
  href?: string
  target?: string
  disabled?: boolean
  children?: MenuItem[]
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}
