import { Link } from 'react-router-dom'
import {
  Card, CardContent, LedgerLine,
} from '@/components/ui'
import {
  BookOpen, FileText, CalendarDays,
  Library, ArrowRight,
} from 'lucide-react'

const learningModules = [
  { to: '/learning/resources', label: 'Resource Library', desc: 'Upload and discover lesson plans, PPTs, PDFs, worksheets, and videos.', icon: BookOpen, color: 'text-marker-red' },
  { to: '/learning/lesson-plans', label: 'Lesson Planner', desc: 'Plan lessons, map curriculum, and share teaching strategies.', icon: FileText, color: 'text-chalkboard' },
  { to: '/learning/events', label: 'Events & Webinars', desc: 'Discover, register, and attend professional development events.', icon: CalendarDays, color: 'text-honor-gold' },
  { to: '/learning/knowledge-base', label: 'Knowledge Base', desc: 'Guides, best practices, FAQs, and policy documents.', icon: Library, color: 'text-pencil' },
]

export default function LearningHub() {
  return (
    <main className="p-4 lg:p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Learning Center</h1>
        <p className="text-sm text-pencil mt-1">Resources, lesson plans, events, and professional development</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {learningModules.map((mod) => {
          const Icon = mod.icon
          return (
            <Link key={mod.to} to={mod.to}>
              <Card variant="index-card" className="hover:shadow-dossier transition-all cursor-pointer group h-full">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-radius-md bg-ink/5 dark:bg-paper/10 ${mod.color}`}>
                      <Icon size={22} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-semibold text-ink dark:text-paper">{mod.label}</h3>
                        <ArrowRight size={16} className="text-pencil group-hover:text-ink dark:group-hover:text-paper transition-colors" />
                      </div>
                      <p className="text-sm text-pencil mt-1">{mod.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Quick stats */}
      <LedgerLine label="Your Learning Stats" />
      <Card variant="dossier">
        <CardContent className="p-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { label: 'Resources Downloaded', value: 'Connect to analytics for live stats' },
              { label: 'Lesson Plans Created', value: 'Connect to analytics' },
              { label: 'Events Attended', value: 'Connect to analytics' },
              { label: 'Courses Enrolled', value: 'Connect to analytics' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-display font-semibold text-ink dark:text-paper">{s.value}</p>
                <p className="text-xs text-pencil font-mono">{s.label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
