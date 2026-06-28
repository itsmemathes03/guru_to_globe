import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { AppLayout } from './layouts/AppLayout'
import { ProtectedRoute } from './ProtectedRoute'
import { Loader } from '@/components/ui/Loader'

function RouteFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-paper dark:bg-ink">
      <Loader variant="bounce" size="lg" />
    </div>
  )
}

function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="bg-paper dark:bg-ink"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

const Dashboard = lazy(() => import('@/modules/identity/pages/Dashboard'))
const ProfileView = lazy(() => import('@/modules/identity/pages/ProfileView'))
const ProfileEdit = lazy(() => import('@/modules/identity/pages/ProfileEdit'))
const RegistrationWizard = lazy(() => import('@/modules/identity/pages/RegistrationWizard'))
const TeacherDirectory = lazy(() => import('@/modules/identity/pages/TeacherDirectory'))
const LoginPage = lazy(() => import('@/modules/identity/pages/LoginPage'))
const CommunityHub = lazy(() => import('@/modules/community/pages/CommunityHub'))
const ForumThread = lazy(() => import('@/modules/community/pages/ForumThread'))
const Groups = lazy(() => import('@/modules/community/pages/Groups'))
const GroupDetail = lazy(() => import('@/modules/community/pages/GroupDetail'))
const Messaging = lazy(() => import('@/modules/community/pages/Messaging'))
const Announcements = lazy(() => import('@/modules/community/pages/Announcements'))
const LearningHub = lazy(() => import('@/modules/learning/pages/LearningHub'))
const ResourceLibrary = lazy(() => import('@/modules/learning/pages/ResourceLibrary'))
const LessonPlanner = lazy(() => import('@/modules/learning/pages/LessonPlanner'))
const EventsPage = lazy(() => import('@/modules/learning/pages/EventsPage'))
const KnowledgeBase = lazy(() => import('@/modules/learning/pages/KnowledgeBase'))
const RecognitionPage = lazy(() => import('@/modules/recognition/pages/RecognitionPage'))
const AdminDashboard = lazy(() => import('@/modules/admin/pages/AdminDashboard'))
const AdminUsers = lazy(() => import('@/modules/admin/pages/AdminUsers'))
const AdminContent = lazy(() => import('@/modules/admin/pages/AdminContent'))
const AdminReports = lazy(() => import('@/modules/admin/pages/AdminReports'))
const AdminSettings = lazy(() => import('@/modules/admin/pages/AdminSettings'))
const SupportCenter = lazy(() => import('@/modules/support/pages/SupportCenter'))
const SupportTicketDetail = lazy(() => import('@/modules/support/pages/SupportTicketDetail'))

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="popLayout">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<PageTransition><LoginPage /></PageTransition>} />
        <Route path="/register" element={<PageTransition><RegistrationWizard /></PageTransition>} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<PageTransition><Dashboard /></PageTransition>} />
            <Route path="/profile/:username" element={<PageTransition><ProfileView /></PageTransition>} />
            <Route path="/profile/:username/edit" element={<PageTransition><ProfileEdit /></PageTransition>} />
            <Route path="/directory" element={<PageTransition><TeacherDirectory /></PageTransition>} />
            <Route path="/community" element={<PageTransition><CommunityHub /></PageTransition>} />
            <Route path="/community/forums/:id" element={<PageTransition><ForumThread /></PageTransition>} />
            <Route path="/community/groups" element={<PageTransition><Groups /></PageTransition>} />
            <Route path="/community/groups/:id" element={<PageTransition><GroupDetail /></PageTransition>} />
            <Route path="/community/messages" element={<PageTransition><Messaging /></PageTransition>} />
            <Route path="/community/announcements" element={<PageTransition><Announcements /></PageTransition>} />
            <Route path="/learning" element={<PageTransition><LearningHub /></PageTransition>} />
            <Route path="/learning/resources" element={<PageTransition><ResourceLibrary /></PageTransition>} />
            <Route path="/learning/lesson-plans" element={<PageTransition><LessonPlanner /></PageTransition>} />
            <Route path="/learning/events" element={<PageTransition><EventsPage /></PageTransition>} />
            <Route path="/learning/knowledge-base" element={<PageTransition><KnowledgeBase /></PageTransition>} />
            <Route path="/recognition" element={<PageTransition><RecognitionPage /></PageTransition>} />
            <Route path="/admin" element={<PageTransition><AdminDashboard /></PageTransition>} />
            <Route path="/admin/users" element={<PageTransition><AdminUsers /></PageTransition>} />
            <Route path="/admin/content" element={<PageTransition><AdminContent /></PageTransition>} />
            <Route path="/admin/reports" element={<PageTransition><AdminReports /></PageTransition>} />
            <Route path="/admin/settings" element={<PageTransition><AdminSettings /></PageTransition>} />
            <Route path="/support" element={<PageTransition><SupportCenter /></PageTransition>} />
            <Route path="/support/tickets/:id" element={<PageTransition><SupportTicketDetail /></PageTransition>} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Route>
      </Routes>
    </AnimatePresence>
  )
}

export function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <AnimatedRoutes />
    </Suspense>
  )
}
