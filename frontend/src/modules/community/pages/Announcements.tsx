import { useQuery } from '@tanstack/react-query'
import {
  Card, CardContent, Badge,
  Button, Loader, EmptyState,
} from '@/components/ui'
import { getAnnouncements } from '@/services'
import { Megaphone, Plus } from 'lucide-react'

export default function Announcements() {
  const { data: announcements, isLoading, isError } = useQuery({ queryKey: ['announcements'], queryFn: getAnnouncements })

  if (isError) {
    return (
      <main className="p-4 lg:p-6 max-w-4xl mx-auto">
        <EmptyState title="Could not load data" message="Please try again later." />
      </main>
    )
  }

  return (
    <main className="p-4 lg:p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Announcements</h1>
          <p className="text-sm text-pencil mt-1">Platform notices, circulars, and education news</p>
        </div>
        <Button><Plus size={16} /> New Announcement</Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader variant="bounce" size="lg" />
        </div>
      ) : announcements?.length === 0 ? (
        <EmptyState title="No announcements" message="Check back later for updates." />
      ) : (
        <div className="space-y-4">
          {announcements?.map((ann) => (
            <Card key={ann.id} variant="dossier">
              <CardContent className="p-5">
                <div className="flex gap-3">
                  <Megaphone size={18} className={`shrink-0 mt-0.5 ${ann.priority === 'high' ? 'text-marker-red' : 'text-pencil'}`} />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-ink dark:text-paper">{ann.title}</h3>
                      {ann.priority === 'high' && <Badge variant="red">Important</Badge>}
                      {ann.priority === 'low' && <Badge variant="default">Update</Badge>}
                    </div>
                    <p className="text-sm text-ink dark:text-paper/80 whitespace-pre-wrap">{ann.body}</p>
                    <div className="flex items-center gap-3 mt-3 text-xs text-pencil font-mono">
                      <span>{ann.publishedBy}</span>
                      <span>&middot;</span>
                      <span>{new Date(ann.publishedAt).toLocaleDateString()}</span>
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
