import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import {
  Card, CardContent, Badge, LedgerLine, Button,
  EmptyState, Loader,
} from '@/components/ui'
import { getGroups } from '@/services'
import { Users, Plus, Lock } from 'lucide-react'

const groupTypeLabels: Record<string, string> = {
  subject: 'Subject Community',
  school: 'School Group',
  region: 'Regional Network',
}

export default function Groups() {
  const { data: groups, isLoading, isError } = useQuery({ queryKey: ['groups'], queryFn: getGroups })

  return (
    <main className="p-4 lg:p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Groups & Communities</h1>
          <p className="text-sm text-pencil mt-1">Join subject, school, and regional educator networks</p>
        </div>
        <Button><Plus size={16} /> Create Group</Button>
      </div>

      <LedgerLine label={`${groups?.length || 0} groups available`} />

      {isError ? (
        <EmptyState title="Could not load data" message="Please try again later." />
      ) : isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader variant="bounce" size="lg" />
        </div>
      ) : groups?.length === 0 ? (
        <EmptyState title="No groups yet" message="Create the first group for your school or subject area." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {groups?.map((group) => (
            <Link key={group.id} to={`/community/groups/${group.id}`}>
              <Card variant="index-card" className="hover:shadow-dossier transition-shadow cursor-pointer">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-radius-md bg-ink/5 dark:bg-paper/10">
                      <Users size={20} className="text-ink dark:text-paper" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-ink dark:text-paper truncate">{group.name}</h3>
                        {group.visibility === 'private' && <Lock size={12} className="text-pencil" />}
                      </div>
                      <Badge variant="chalkboard" className="mt-1">{groupTypeLabels[group.type] || group.type}</Badge>
                      <p className="text-xs text-pencil mt-1 line-clamp-2">{group.description}</p>
                      <p className="text-xs font-mono text-pencil mt-2">{group.memberCount} members</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}
