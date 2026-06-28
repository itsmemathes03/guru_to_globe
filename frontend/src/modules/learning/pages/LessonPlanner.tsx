import { useQuery } from '@tanstack/react-query'
import {
  Card, CardContent, Button, Badge,
  EmptyState, Loader,
} from '@/components/ui'
import { getLessonPlans } from '@/services'
import { Plus, FileEdit } from 'lucide-react'

export default function LessonPlanner() {
  const { data: lessonPlans, isLoading, isError } = useQuery({ queryKey: ['lesson-plans'], queryFn: getLessonPlans })

  return (
    <main className="p-4 lg:p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Lesson Planner</h1>
          <p className="text-sm text-pencil mt-1">Plan lessons, map curriculum, and share strategies</p>
        </div>
        <Button onClick={() => {}}><Plus size={16} /> New Lesson Plan</Button>
      </div>

      {isError ? (
        <EmptyState title="Could not load data" message="Please try again later." />
      ) : isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader variant="bounce" size="lg" />
        </div>
      ) : lessonPlans?.length === 0 ? (
        <EmptyState title="No lesson plans yet" message="Create your first lesson plan to get started." />
      ) : (
        <div className="space-y-4">
          {lessonPlans?.map((plan) => (
            <Card key={plan.id} variant="dossier">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-radius-md bg-ink/5 dark:bg-paper/10">
                      <FileEdit size={18} className="text-pencil" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-ink dark:text-paper">{plan.title}</h3>
                        {plan.status === 'published' ? (
                          <Badge variant="chalkboard">Published</Badge>
                        ) : (
                          <Badge variant="default">Draft</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge>{plan.subject}</Badge>
                        <Badge>{plan.gradeLevel}</Badge>
                        {(() => { try { const cm = typeof (plan as any).curriculumMappings === 'string' ? JSON.parse((plan as any).curriculumMappings) : (plan as any).curriculumMappings; return cm?.length > 0 ? <Badge variant="gold">{cm[0].standard}</Badge> : null } catch { return null } })()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right text-xs text-pencil font-mono shrink-0">
                    <p>{new Date(plan.updatedAt).toLocaleDateString()}</p>
                    <p className="mt-1">by {(plan as any).ownerName}</p>
                  </div>
                </div>

                {/* Lesson body preview */}
                <div className="mt-4 p-3 rounded-radius-md bg-ink/[0.02] dark:bg-paper/[0.02] border border-ink/5 dark:border-paper/5">
                  <div className="text-xs text-pencil leading-relaxed whitespace-pre-wrap line-clamp-4 font-mono">
                    {plan.body}
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="secondary" onClick={() => {}}>View</Button>
                  <Button size="sm" variant="ghost" onClick={() => {}}>Edit</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  )
}
