import { useEffect } from 'react'
import { useThemeStore } from '@/store/theme'
import { AppRoutes } from '@/app/AppRoutes'

export default function App() {
  const { theme } = useThemeStore()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    if (theme === 'vibrant') {
      document.documentElement.setAttribute('data-theme', 'vibrant')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
  }, [theme])

  return <AppRoutes />
}
