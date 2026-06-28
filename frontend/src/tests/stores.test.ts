import { describe, it, expect, beforeEach } from 'vitest'
import { useThemeStore } from '@/store/theme'
import { useUiStore } from '@/store/ui'

describe('useThemeStore', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('dark')
    document.documentElement.removeAttribute('data-theme')
    useThemeStore.setState({ theme: 'light' })
  })

  it('starts in light mode', () => {
    expect(useThemeStore.getState().theme).toBe('light')
  })

  it('toggles light -> dark -> vibrant -> light', () => {
    useThemeStore.getState().toggle()
    expect(useThemeStore.getState().theme).toBe('dark')
    useThemeStore.getState().toggle()
    expect(useThemeStore.getState().theme).toBe('vibrant')
    useThemeStore.getState().toggle()
    expect(useThemeStore.getState().theme).toBe('light')
  })

  it('persists to localStorage', () => {
    useThemeStore.getState().toggle()
    expect(localStorage.getItem('guru-theme')).toBe('dark')
    useThemeStore.getState().toggle()
    expect(localStorage.getItem('guru-theme')).toBe('vibrant')
    useThemeStore.getState().toggle()
    expect(localStorage.getItem('guru-theme')).toBe('light')
  })

  it('applies correct classes for each theme', () => {
    useThemeStore.getState().setTheme('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false)

    useThemeStore.getState().setTheme('vibrant')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(document.documentElement.getAttribute('data-theme')).toBe('vibrant')

    useThemeStore.getState().setTheme('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false)
  })
})

describe('useUiStore', () => {
  beforeEach(() => {
    useUiStore.setState({ sidebarOpen: true, activeModal: null })
  })

  it('starts with sidebar open', () => {
    expect(useUiStore.getState().sidebarOpen).toBe(true)
  })

  it('toggles sidebar', () => {
    useUiStore.getState().toggleSidebar()
    expect(useUiStore.getState().sidebarOpen).toBe(false)
    useUiStore.getState().toggleSidebar()
    expect(useUiStore.getState().sidebarOpen).toBe(true)
  })

  it('opens and closes modal', () => {
    useUiStore.getState().openModal('test-modal')
    expect(useUiStore.getState().activeModal).toBe('test-modal')
    useUiStore.getState().closeModal()
    expect(useUiStore.getState().activeModal).toBeNull()
  })
})
