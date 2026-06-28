import { create } from 'zustand'

export type Theme = 'light' | 'dark' | 'vibrant'

interface ThemeState {
  theme: Theme
  toggle: () => void
  setTheme: (t: Theme) => void
}

const THEME_CYCLE: Theme[] = ['light', 'dark', 'vibrant']

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  if (theme === 'vibrant') {
    document.documentElement.setAttribute('data-theme', 'vibrant')
  } else {
    document.documentElement.removeAttribute('data-theme')
  }
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: (localStorage.getItem('guru-theme') as Theme) || 'light',
  toggle: () =>
    set((state) => {
      const idx = THEME_CYCLE.indexOf(state.theme)
      const next = THEME_CYCLE[(idx + 1) % THEME_CYCLE.length]
      localStorage.setItem('guru-theme', next)
      applyTheme(next)
      return { theme: next }
    }),
  setTheme: (theme) => {
    localStorage.setItem('guru-theme', theme)
    applyTheme(theme)
    set({ theme })
  },
}))
