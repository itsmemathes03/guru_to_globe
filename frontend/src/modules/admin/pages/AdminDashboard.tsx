import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import {
  Card, CardContent, Loader, EmptyState,
} from '@/components/ui'
import { getDashboardStats } from '@/services'
import { Users, BookOpen, MessageSquare, CalendarDays, Activity, Flag } from 'lucide-react'

export default function AdminDashboard() {
  const { data: stats, isLoading, isError } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: getDashboardStats,
  })

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader variant="bounce" size="lg" />
      </div>
    )
  }

  if (isError) {
    return (
      <main className="p-6">
        <EmptyState title="Could not load data" message="Please try again later." />
      </main>
    )
  }

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers ?? 0, icon: Users },
    { label: 'Resources', value: stats?.totalResources ?? 0, icon: BookOpen },
    { label: 'Forums', value: stats?.totalForums ?? 0, icon: MessageSquare },
    { label: 'Events', value: stats?.totalEvents ?? 0, icon: CalendarDays },
    { label: 'Active Today', value: stats?.activeToday ?? 0, icon: Activity },
    { label: 'Reported Content', value: stats?.reportedContent ?? 0, icon: Flag },
  ]

  return (
    <main className="p-4 lg:p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Administration</h1>
        <p className="text-sm text-pencil mt-1">Manage users, content, events, and system settings</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {statCards.map((s) => {
          const Icon = s.icon
          return (
            <Card key={s.label} variant="index-card">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-radius-md bg-ink/5 dark:bg-paper/10">
                  <Icon size={18} className="text-ink dark:text-paper" />
                </div>
                <div>
                  <p className="text-xs text-pencil font-mono">{s.label}</p>
                  <p className="text-xl font-display font-semibold text-ink dark:text-paper">{s.value.toLocaleString()}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link to="/admin/users">
          <Card variant="dossier" className="hover:shadow-dossier transition-shadow cursor-pointer">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="font-display font-semibold text-ink dark:text-paper">User Management</p>
                <p className="text-xs text-pencil mt-1">View, manage, and moderate user accounts</p>
              </div>
              <Users size={20} className="text-pencil" />
            </CardContent>
          </Card>
        </Link>
        <Link to="/admin/content">
          <Card variant="dossier" className="hover:shadow-dossier transition-shadow cursor-pointer">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="font-display font-semibold text-ink dark:text-paper">Content Moderation</p>
                <p className="text-xs text-pencil mt-1">Manage resources, forum posts, and reported content</p>
              </div>
              <BookOpen size={20} className="text-pencil" />
            </CardContent>
          </Card>
        </Link>
        <Link to="/admin/reports">
          <Card variant="dossier" className="hover:shadow-dossier transition-shadow cursor-pointer">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="font-display font-semibold text-ink dark:text-paper">Reports & Analytics</p>
                <p className="text-xs text-pencil mt-1">Community engagement, downloads, activity insights</p>
              </div>
              <Activity size={20} className="text-pencil" />
            </CardContent>
          </Card>
        </Link>
        <Link to="/admin/settings">
          <Card variant="dossier" className="hover:shadow-dossier transition-shadow cursor-pointer">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="font-display font-semibold text-ink dark:text-paper">System Settings</p>
                <p className="text-xs text-pencil mt-1">Platform configuration and maintenance</p>
              </div>
              <Flag size={20} className="text-pencil" />
            </CardContent>
          </Card>
        </Link>
      </div>
    </main>
  )
}
