import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import {
  Card, CardContent, CardHeader, Badge,
  LedgerLine, Button, EmptyState, Loader,
} from '@/components/ui'
import { getForums, getGroups, getAnnouncements } from '@/services'
import {
  MessageSquare, Users, Megaphone, ArrowRight, Plus,
} from 'lucide-react'

export default function CommunityHub() {
  const { data: forums, isLoading: forumsLoading, isError: forumsError } = useQuery({ queryKey: ['forums'], queryFn: getForums })
  const { data: groups, isLoading: groupsLoading, isError: groupsError } = useQuery({ queryKey: ['groups'], queryFn: getGroups })
  const { data: announcements, isLoading: annLoading, isError: annError } = useQuery({ queryKey: ['announcements'], queryFn: getAnnouncements })

  return (
    <main className="p-4 lg:p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Community</h1>
          <p className="text-sm text-pencil mt-1">Discuss, share, and connect with fellow educators</p>
        </div>
        <Button>
          <Plus size={16} /> New Discussion
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Forums */}
        <Card variant="dossier" className="lg:col-span-2">
          <CardHeader className="flex items-center justify-between">
            <LedgerLine label="Discussions" />
            <Link to="/community" className="text-xs text-pencil hover:text-ink dark:hover:text-paper flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </CardHeader>
          <CardContent>
            {forumsError ? (
              <EmptyState title="Could not load data" message="Please try again later." />
            ) : forumsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader variant="bounce" size="md" />
              </div>
            ) : forums?.length === 0 ? (
              <EmptyState title="No discussions yet" message="Be the first to start a discussion." />
            ) : (
              <div className="space-y-1">
                {forums?.map((forum) => (
                  <Link
                    key={forum.id}
                    to={`/community/forums/${forum.id}`}
                    className="flex items-center justify-between p-3 rounded-radius-md hover:bg-ink/5 dark:hover:bg-paper/5 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <MessageSquare size={16} className="text-pencil shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink dark:text-paper truncate">{forum.title}</p>
                        <div className="flex items-center gap-2 text-xs text-pencil">
                          <span>{forum.postCount} replies</span>
                          <span>&middot;</span>
                          <span>{forum.type === 'qa' ? 'Q&A' : 'Discussion'}</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-pencil shrink-0">{new Date(forum.lastActivity).toLocaleDateString()}</span>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Groups */}
          <Card variant="dossier">
            <CardHeader className="flex items-center justify-between">
              <LedgerLine label="Groups" />
              <Link to="/community/groups" className="text-xs text-pencil hover:text-ink dark:hover:text-paper">View all</Link>
            </CardHeader>
            <CardContent>
            {groupsError ? (
              <EmptyState title="Could not load data" message="Please try again later." />
            ) : groupsLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader variant="bounce" size="md" />
              </div>
            ) : groups?.length === 0 ? (
              <EmptyState title="No groups yet" message="Join or create a group to get started." />
            ) : (
              <div className="space-y-2">
                {groups?.slice(0, 4).map((group) => (
                    <Link
                      key={group.id}
                      to={`/community/groups/${group.id}`}
                      className="flex items-center gap-3 p-2 rounded-radius-md hover:bg-ink/5 dark:hover:bg-paper/5 transition-colors"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-radius-md bg-ink/5 dark:bg-paper/10">
                        <Users size={14} className="text-pencil" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-ink dark:text-paper truncate">{group.name}</p>
                        <p className="text-xs text-pencil">{group.memberCount} members</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Announcements */}
          <Card variant="dossier">
            <CardHeader>
              <LedgerLine label="Announcements" />
            </CardHeader>
            <CardContent>
            {annError ? (
              <EmptyState title="Could not load data" message="Please try again later." />
            ) : annLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader variant="bounce" size="md" />
              </div>
            ) : announcements?.length === 0 ? (
              <EmptyState title="No announcements" message="Check back later for updates." />
            ) : (
              <div className="space-y-3">
                {announcements?.slice(0, 3).map((ann) => (
                    <div key={ann.id} className="flex gap-2">
                      <Megaphone size={14} className="text-marker-red shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-ink dark:text-paper">{ann.title}</p>
                        <p className="text-xs text-pencil line-clamp-2">{ann.body}</p>
                        {ann.priority === 'high' && <Badge variant="red" className="mt-1">Important</Badge>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
