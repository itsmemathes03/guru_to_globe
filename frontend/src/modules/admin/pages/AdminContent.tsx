import { useQuery } from '@tanstack/react-query'
import {
  Card, CardContent, Badge, LedgerLine,
  Button, EmptyState, Skeleton,
} from '@/components/ui'
import { Flag, BookOpen, MessageSquare } from 'lucide-react'

export default function AdminContent() {
  const { data: reportedItems, isLoading } = useQuery({
    queryKey: ['reported-content'],
    queryFn: async () => {
      const { apiGet } = await import('@/services/api/client')
      return apiGet<any[]>('/admin/content/reported')
    },
  })

  if (isLoading) {
    return (
      <div className="p-6 max-w-5xl mx-auto space-y-4">
        {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-20" />)}
      </div>
    )
  }

  return (
    <main className="p-4 lg:p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Content Moderation</h1>
        <p className="text-sm text-pencil mt-1">Review reported content and manage platform resources</p>
      </div>

      <LedgerLine label="Reported Content" />
      {!reportedItems || reportedItems.length === 0 ? (
        <EmptyState title="No reported content" message="All content is clean." />
      ) : (
        <div className="space-y-3 mt-4">
          {reportedItems.map((item: any) => (
            <Card key={item.id}>
              <CardContent className="p-4 flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  {item.type === 'forum_post' ? <MessageSquare size={16} className="text-pencil shrink-0 mt-0.5" /> :
                   item.type === 'resource' ? <BookOpen size={16} className="text-pencil shrink-0 mt-0.5" /> :
                   <Flag size={16} className="text-pencil shrink-0 mt-0.5" />}
                  <div>
                    <p className="text-sm font-medium text-ink dark:text-paper">{item.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant={item.status === 'pending' ? 'red' : 'chalkboard'}>{item.status}</Badge>
                      <span className="text-xs text-pencil">Reported by {item.reporter}</span>
                      <span className="text-xs font-mono text-pencil">{item.date}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  )
}
