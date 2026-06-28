import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  Card, CardContent, Button, Badge,
  Avatar, EmptyState, Loader,
} from '@/components/ui'
import { getAdminUsers } from '@/services'
import { Search, ShieldCheck } from 'lucide-react'

export default function AdminUsers() {
  const [search, setSearch] = useState('')
  const { data: users, isLoading, isError } = useQuery({ queryKey: ['admin-users'], queryFn: getAdminUsers })

  const filtered = users?.filter((u) =>
    u.fullName.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  )

  const roleBadgeVariant = (role: string) => {
    switch (role) {
      case 'admin': return 'red'
      case 'moderator': return 'chalkboard'
      case 'super_admin': return 'gold'
      default: return 'default'
    }
  }

  const statusBadgeVariant = (status: string) => {
    switch (status) {
      case 'active': return 'chalkboard'
      case 'suspended': return 'red'
      default: return 'default'
    }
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
        <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">User Management</h1>
        <p className="text-sm text-pencil mt-1">Manage teacher accounts, roles, and access</p>
      </div>

      <div className="relative mb-4 max-w-md">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-pencil" />
        <input
          type="text"
          aria-label="Search users"
          placeholder="Search users by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-radius-md border border-ink/20 dark:border-paper/20 bg-transparent pl-9 pr-3 py-2 text-sm font-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marker-red/50"
        />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader variant="bounce" size="lg" />
        </div>
      ) : filtered?.length === 0 ? (
        <EmptyState title="No users found" message="Try a different search term." />
      ) : (
        <Card variant="dossier">
          <CardContent className="p-0">
            <div className="divide-y divide-ink/5 dark:divide-paper/5">
              {filtered?.map((user) => (
                <div key={user.id} className="flex items-center gap-3 p-4 hover:bg-ink/5 dark:hover:bg-paper/5 transition-colors">
                  <Avatar name={user.fullName} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-ink dark:text-paper">{user.fullName}</span>
                      <Badge variant={roleBadgeVariant(user.role)}>{user.role}</Badge>
                      <Badge variant={statusBadgeVariant(user.status)}>{user.status}</Badge>
                    </div>
                    <p className="text-xs text-pencil font-mono">{user.email}</p>
                  </div>
                  <div className="text-right text-xs text-pencil font-mono">
                    <p>Joined {new Date(user.joinedAt).toLocaleDateString()}</p>
                    {user.lastLogin && <p>Last login {new Date(user.lastLogin).toLocaleDateString()}</p>}
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => {}}>
                    <ShieldCheck size={14} /> Manage
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </main>
  )
}
