import { create } from 'zustand'
import type { User } from '@/types'

interface AuthState {
  token: string | null
  user: User | null
  isAuthenticated: boolean
  login: (token: string, user: User) => void
  setUser: (user: User) => void
  logout: () => void
}

function loadAuth() {
  const token = localStorage.getItem('guru-token')
  const raw = localStorage.getItem('guru-user')
  let user: User | null = null
  if (raw) {
    try { user = JSON.parse(raw) } catch { /* ignore */ }
  }
  return { token, user, isAuthenticated: !!token }
}

export const useAuthStore = create<AuthState>((set) => ({
  ...loadAuth(),
  login: (token, user) => {
    localStorage.setItem('guru-token', token)
    localStorage.setItem('guru-user', JSON.stringify(user))
    set({ token, user, isAuthenticated: true })
  },
  setUser: (user) => {
    localStorage.setItem('guru-user', JSON.stringify(user))
    set({ user })
  },
  logout: () => {
    localStorage.removeItem('guru-token')
    localStorage.removeItem('guru-refresh-token')
    localStorage.removeItem('guru-user')
    localStorage.removeItem('guru-user-id')
    set({ token: null, user: null, isAuthenticated: false })
  },
}))
