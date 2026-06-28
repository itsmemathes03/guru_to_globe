import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  Card, CardContent, Button, Badge,
  EmptyState, LedgerLine, Loader,
} from '@/components/ui'
import { getGroups } from '@/services'
import { Users, ArrowLeft, MessageSquare } from 'lucide-react'

export default function GroupDetail() {
  const { id } = useParams()
  const { data: groups, isLoading, isError } = useQuery({ queryKey: ['groups'], queryFn: getGroups })
  const group = groups?.find((g) => g.id === id)

  if (isError) {
    return (
      <main className="p-6 max-w-3xl mx-auto">
        <EmptyState title="Could not load data" message="Please try again later." />
      </main>
    )
  }

  if (isLoading) {
    return (
      <main className="p-6 max-w-3xl mx-auto flex items-center justify-center min-h-[60vh]">
        <Loader variant="bounce" size="lg" />
      </main>
    )
  }

  if (!group) {
    return (
      <div className="p-6 text-center">
        <p className="text-pencil">Group not found</p>
        <Link to="/community/groups" className="text-sm text-marker-red hover:underline mt-2 inline-block">Back to groups</Link>
      </div>
    )
  }

  return (
    <main className="p-4 lg:p-6 max-w-4xl mx-auto">
      <Link to="/community/groups" className="inline-flex items-center gap-1 text-sm text-pencil hover:text-ink dark:hover:text-paper mb-4 transition-colors">
        <ArrowLeft size={14} /> Back to groups
      </Link>

      <Card variant="dossier">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-radius-md bg-chalkboard/10 dark:bg-paper/10">
              <Users size={28} className="text-chalkboard dark:text-paper" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">{group.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="chalkboard">{group.type}</Badge>
                <span className="text-xs text-pencil font-mono">{group.memberCount} members</span>
              </div>
              <p className="text-sm text-ink dark:text-paper/80 mt-3">{group.description}</p>
              <div className="flex gap-2 mt-4">
                <Button size="sm">Join Group</Button>
                <Button variant="secondary" size="sm"><MessageSquare size={14} /> Discussion</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <LedgerLine label="Recent Activity" />
      <Card variant="dossier">
        <CardContent className="p-6 text-center text-pencil text-sm">
          Group activity and collaboration features are available. Members can share resources, start discussions, and coordinate events here.
        </CardContent>
      </Card>
    </main>
  )
}
