import { useQuery } from '@tanstack/react-query'
import {
  Card, CardContent, Loader, EmptyState,
} from '@/components/ui'
import { getReports } from '@/services'
import { TrendingUp, Users, BookOpen, CalendarDays } from 'lucide-react'

const reportIcons: Record<string, React.ElementType> = {
  user_growth: Users,
  engagement: TrendingUp,
  resources: BookOpen,
  events: CalendarDays,
}

export default function AdminReports() {
  const { data: reports, isLoading, isError } = useQuery({ queryKey: ['admin-reports'], queryFn: getReports })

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

  return (
    <main className="p-4 lg:p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Reports & Analytics</h1>
        <p className="text-sm text-pencil mt-1">Community engagement, downloads, and activity insights</p>
      </div>

      <div className="space-y-4">
        {reports && reports.length > 0 ? reports.map((report) => {
          const Icon = reportIcons[report.reportType] || TrendingUp
          const reportPeriod = `${new Date(report.periodStart).toLocaleDateString()} – ${new Date(report.periodEnd).toLocaleDateString()}`
          return (
            <Card key={report.id} variant="dossier">
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Icon size={18} className="text-pencil" />
                  <span className="font-display font-semibold text-ink dark:text-paper capitalize">
                    {report.reportType.replace(/_/g, ' ')}
                  </span>
                  <span className="text-xs font-mono text-pencil">{reportPeriod}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {Object.entries(typeof report.data === 'string' ? JSON.parse(report.data) : (report.data as Record<string, unknown>)).map(([key, value]) => (
                    <div key={key} className="rounded-radius-md bg-ink/5 dark:bg-paper/5 p-3">
                      <p className="text-xs text-pencil font-mono capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                      <p className="text-lg font-display font-semibold text-ink dark:text-paper">
                        {typeof value === 'number' ? value.toLocaleString() : String(value)}
                      </p>
                    </div>
                  ))}
                  </div>
                </CardContent>
              </Card>
            )
          }) : (
            <EmptyState title="No reports available" message="Check back later for generated reports." />
          )}
        </div>
      </main>
    )
  }
