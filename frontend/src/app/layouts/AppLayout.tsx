import { useState, useEffect, useRef } from 'react'
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu, X, Sun, Moon, Palette, Bell, Search, ChevronDown,
  User, Users, BookOpen, Award, ShieldCheck, HelpCircle, LayoutDashboard,
  MessageSquare, LogOut, Settings, FileText, Calendar,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useThemeStore } from '@/store/theme'
import { useUiStore } from '@/store/ui'
import { useAuthStore } from '@/store/auth'
import { Avatar } from '@/components/ui/Avatar'
import { FullScreenLoader } from '@/components/ui/Loader'

const mockNotifications = [
  { id: '1', icon: Calendar, text: 'Webinar "Inquiry-Based Learning" starts in 30 mins', time: '30 min ago', unread: true },
  { id: '2', icon: Users, text: 'Dr. Priya Sharma commented on your post', time: '2 hr ago', unread: true },
  { id: '3', icon: Award, text: 'You earned the "First Post" badge', time: '1 day ago', unread: false },
  { id: '4', icon: FileText, text: 'Your lesson plan was approved', time: '2 days ago', unread: false },
]

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/profile/me', label: 'My Profile', icon: User },
  { to: '/directory', label: 'Teacher Directory', icon: Search },
  { to: '/community', label: 'Community', icon: Users },
  { to: '/community/messages', label: 'Messages', icon: MessageSquare },
  { to: '/learning', label: 'Learning', icon: BookOpen },
  { to: '/recognition', label: 'Recognition', icon: Award },
  { to: '/admin', label: 'Administration', icon: ShieldCheck },
  { to: '/support', label: 'Help & Support', icon: HelpCircle },
]

const navItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1, x: 0,
    transition: { delay: i * 0.04, type: 'spring' as const, stiffness: 300, damping: 24 },
  }),
}

const sidebarVariants = {
  open: { x: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 30 } },
  closed: { x: '-100%', transition: { type: 'spring' as const, stiffness: 300, damping: 30 } },
}

export function AppLayout() {
  const { theme, toggle } = useThemeStore()
  const { sidebarOpen, toggleSidebar } = useUiStore()
  const { user, isAuthenticated, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const prevPath = useRef(location.pathname)
  const [isNavigating, setIsNavigating] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const notifRef = useRef<HTMLButtonElement>(null)
  const userMenuRef = useRef<HTMLDivElement>(null)
  const unreadCount = mockNotifications.filter((n) => n.unread).length

  useEffect(() => {
    if (prevPath.current !== location.pathname) {
      prevPath.current = location.pathname
      setIsNavigating(true)
      const timer = setTimeout(() => setIsNavigating(false), 400)
      return () => clearTimeout(timer)
    }
  }, [location.pathname])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node) && !(notifRef.current.nextElementSibling as HTMLElement)?.contains(e.target as Node)) setNotifOpen(false)
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) setUserMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  function handleViewProfile() {
    setUserMenuOpen(false)
    navigate('/profile/me')
  }

  return (
    <div className="flex h-screen overflow-hidden bg-paper dark:bg-ink">
      <FullScreenLoader isLoading={isNavigating} label="Loading" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:inset-x-4 focus:top-4 focus:flex focus:items-center focus:justify-center focus:h-10 focus:rounded-radius-md focus:bg-ink focus:text-paper focus:px-4 focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <AnimatePresence mode="wait">
        <motion.aside
          key="sidebar"
          aria-label="Main navigation"
          initial={false}
          animate={sidebarOpen ? 'open' : 'closed'}
          variants={sidebarVariants}
          className={cn(
            'fixed inset-y-0 left-0 z-30 flex w-64 max-w-[85vw] flex-col',
            'lg:static lg:translate-x-0',
            'bg-white dark:bg-chalkboard',
            'border-r border-ink/10 dark:border-paper/10',
          )}
        >
          <div className="flex items-center gap-3 px-5 py-5 border-b border-ink/10 dark:border-paper/10">
            <motion.div
              whileHover={{ rotate: -5, scale: 1.05 }}
              transition={{ type: 'spring' as const, stiffness: 300 }}
              className="flex h-9 w-9 items-center justify-center rounded-radius-md bg-gradient-to-br from-ocean to-lavender shadow-sm"
            >
              <span className="text-xs font-display font-bold text-white">GtG</span>
            </motion.div>
            <div>
              <span className="font-display text-lg font-semibold text-ink dark:text-paper leading-tight">
                Guru To Globe
              </span>
              <p className="text-[10px] font-mono text-pencil tracking-wider uppercase">Teacher Community</p>
            </div>
          </div>

          <nav aria-label="Main menu" className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
            {navItems.map((item, i) => {
              const Icon = item.icon
              const isActive = location.pathname.startsWith(item.to)
              return (
                <motion.div
                  key={item.to}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={navItemVariants}
                >
                  <NavLink
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => { if (window.innerWidth < 1024) toggleSidebar() }}
                    className={cn(
                      'relative flex items-center gap-3 rounded-radius-md px-3 py-2.5 text-sm font-medium transition-colors duration-150 overflow-hidden group',
                      isActive
                        ? 'text-ink dark:text-paper'
                        : 'text-pencil hover:text-ink dark:hover:text-paper',
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-radius-md bg-gradient-to-r from-ocean/10 to-lavender/10 dark:from-ocean/20 dark:to-lavender/20"
                        transition={{ type: 'spring' as const, stiffness: 350, damping: 25 }}
                      />
                    )}
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: 'spring' as const, stiffness: 300 }}
                      className="relative z-10 flex items-center gap-3"
                    >
                      <Icon size={18} className={cn(
                        'transition-colors duration-150',
                        isActive && 'text-ocean dark:text-ocean',
                      )} />
                      {item.label}
                    </motion.div>
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-ocean shadow-[0_0_6px_rgba(14,165,233,0.5)]"
                        transition={{ type: 'spring' as const, stiffness: 350, damping: 25 }}
                      />
                    )}
                  </NavLink>
                </motion.div>
              )
            })}
          </nav>

          <div className="border-t border-ink/10 dark:border-paper/10 p-3 space-y-1">
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-radius-md bg-ink/5 dark:bg-paper/10">
              <Avatar name={user?.fullName || 'User'} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-ink dark:text-paper truncate">{user?.fullName || 'User'}</p>
                <p className="text-[11px] text-pencil/80 dark:text-pencil truncate">{user?.role ? user.role.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'Teacher'}</p>
              </div>
            </div>
            <motion.button
              onClick={handleLogout}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center gap-3 rounded-radius-md px-3 py-2.5 text-sm font-medium text-pencil hover:text-marker-red hover:bg-marker-red/5 dark:hover:bg-marker-red/10 transition-colors"
            >
              <LogOut size={18} />
              Sign Out
            </motion.button>
          </div>
        </motion.aside>
      </AnimatePresence>

      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-20 bg-ink/40 backdrop-blur-sm lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="relative bg-white dark:bg-chalkboard border-b border-ink/10 dark:border-paper/10 flex h-16 items-center justify-between px-4 lg:px-6 shrink-0">
          <div className="flex items-center gap-3">
            <motion.button
              onClick={toggleSidebar}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-radius-md p-2 text-pencil hover:text-ocean hover:bg-ink/5 dark:hover:bg-paper/10 transition-colors lg:hidden"
              aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>

            <div className="relative hidden sm:block group">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-pencil/60 group-focus-within:text-ocean transition-colors duration-200" />
              <input
                type="search"
                aria-label="Search teachers and resources"
                placeholder="Search teachers, resources..."
                className="w-64 rounded-radius-md border border-ink/20 dark:border-paper/20 bg-ink/5 dark:bg-paper/10 pl-9 pr-3 py-1.5 text-sm font-body text-ink dark:text-paper placeholder:text-pencil focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean/40 focus-visible:border-ocean/30 transition-all duration-200"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              onClick={toggle}
              whileHover={{ scale: 1.1, rotate: theme === 'dark' ? -15 : theme === 'vibrant' ? 180 : 15 }}
              whileTap={{ scale: 0.9 }}
              className="rounded-radius-md p-2 text-pencil hover:text-ocean hover:bg-ink/5 dark:hover:bg-paper/10 data-[theme=vibrant]:hover:text-amber-600 transition-colors"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : theme === 'dark' ? 'vibrant' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={18} /> : theme === 'dark' ? <Palette size={18} /> : <Sun size={18} />}
            </motion.button>

            <motion.button
              ref={notifRef}
              onClick={() => { setNotifOpen((v) => !v); setUserMenuOpen(false) }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative rounded-radius-md p-2 text-pencil hover:text-ocean hover:bg-ink/5 dark:hover:bg-paper/10 transition-colors"
              aria-label="Notifications"
              aria-expanded={notifOpen}
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-marker-red shadow-[0_0_6px_rgba(239,68,68,0.5)]"
                />
              )}
            </motion.button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-4 top-full mt-2 w-80 rounded-radius-lg bg-white dark:bg-chalkboard border border-ink/10 dark:border-paper/10 shadow-elevated z-50 overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-ink/10 dark:border-paper/10">
                    <span className="text-sm font-semibold text-ink dark:text-paper">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="text-xs bg-ocean/10 text-ocean px-2 py-0.5 rounded-full font-medium">{unreadCount} new</span>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {mockNotifications.map((notif) => {
                      const Icon = notif.icon
                      return (
                        <button
                          key={notif.id}
                          onClick={() => setNotifOpen(false)}
                          className={cn(
                            'flex items-start gap-3 w-full px-4 py-3 text-left hover:bg-ink/5 dark:hover:bg-paper/10 transition-colors border-b border-ink/5 dark:border-paper/5 last:border-0',
                            notif.unread && 'bg-ocean/5 dark:bg-ocean/10'
                          )}
                        >
                          <div className={cn('mt-0.5 rounded-full p-1.5 shrink-0', notif.unread ? 'bg-ocean/10' : 'bg-ink/5 dark:bg-paper/10')}>
                            <Icon size={13} className="text-ocean dark:text-ocean" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-ink dark:text-paper leading-snug">{notif.text}</p>
                            <p className="text-[11px] text-pencil mt-0.5">{notif.time}</p>
                          </div>
                          {notif.unread && <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-ocean shrink-0" />}
                        </button>
                      )
                    })}
                  </div>
                  <button
                    onClick={() => setNotifOpen(false)}
                    className="w-full px-4 py-2.5 text-xs text-center text-ocean hover:bg-ocean/5 dark:hover:bg-ocean/10 font-medium border-t border-ink/10 dark:border-paper/10 transition-colors"
                  >
                    View all notifications
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              ref={userMenuRef}
              onClick={() => { setUserMenuOpen((v) => !v); setNotifOpen(false) }}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-2 pl-3 border-l border-ink/10 dark:border-paper/10 cursor-pointer relative"
            >
              <Avatar name={user?.fullName || 'User'} size="sm" />
              <span className="hidden md:block text-sm font-medium text-ink dark:text-paper">{user?.fullName || 'User'}</span>
              <ChevronDown size={14} className={cn('text-pencil hidden md:block transition-transform', userMenuOpen && 'rotate-180')} />

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-48 rounded-radius-lg bg-white dark:bg-chalkboard border border-ink/10 dark:border-paper/10 shadow-elevated z-50 overflow-hidden"
                  >
                    <div className="px-3 py-2.5 border-b border-ink/10 dark:border-paper/10">
                      <p className="text-sm font-semibold text-ink dark:text-paper truncate">{user?.fullName || 'User'}</p>
                      <p className="text-xs text-pencil truncate">{user?.email || ''}</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleViewProfile() }}
                      className="flex w-full items-center gap-2.5 px-3 py-2.5 text-xs text-pencil hover:text-ocean hover:bg-ocean/5 dark:hover:bg-ocean/10 transition-colors"
                    >
                      <User size={14} />
                      View Profile
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleLogout() }}
                      className="flex w-full items-center gap-2.5 px-3 py-2.5 text-xs text-pencil hover:text-marker-red hover:bg-marker-red/5 dark:hover:bg-marker-red/10 transition-colors"
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </header>

        <main id="main-content" className="flex-1 overflow-y-auto" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
