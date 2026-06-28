import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Card, CardContent, Button, Avatar, Badge,
  EmptyState, Loader,
} from '@/components/ui'
import { getEvents, registerForEvent } from '@/services'
import { CalendarDays, Users } from 'lucide-react'

export default function EventsPage() {
  const queryClient = useQueryClient()
  const [filter, setFilter] = useState<'all' | 'webinar' | 'workshop' | 'conference'>('all')

  const { data: events, isLoading, isError } = useQuery({ queryKey: ['events'], queryFn: getEvents })

  const registerMutation = useMutation({
    mutationFn: (eventId: string) => registerForEvent(eventId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['events'] }),
  })

  const filtered = events?.filter((e) => filter === 'all' || e.type === filter)

  return (
    <main className="p-4 lg:p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Events & Webinars</h1>
          <p className="text-sm text-pencil mt-1">Discover, register, and attend professional development events</p>
        </div>
        <Button onClick={() => {}}>Create Event</Button>
      </div>

      <div className="flex gap-2 mb-6" role="group" aria-label="Event type filter">
        {(['all', 'webinar', 'workshop', 'conference'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            aria-pressed={filter === t}
            className={`px-3 py-1.5 rounded-radius-md text-xs font-medium transition-colors ${
              filter === t
                ? 'bg-ink text-paper dark:bg-paper dark:text-ink'
                : 'bg-ink/5 text-ink dark:bg-paper/10 dark:text-paper hover:bg-ink/10 dark:hover:bg-paper/20'
            }`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {isError ? (
        <EmptyState title="Could not load data" message="Please try again later." />
      ) : isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader variant="bounce" size="lg" />
        </div>
      ) : filtered?.length === 0 ? (
        <EmptyState title="No events found" message="Check back later for upcoming events." />
      ) : (
        <div className="space-y-4">
          {filtered?.map((event) => (
            <Card key={event.id} variant="dossier">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-3 flex-1">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-radius-md bg-ink/5 dark:bg-paper/10">
                      <CalendarDays size={20} className="text-ink dark:text-paper" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-medium text-ink dark:text-paper">{event.title}</h3>
                        <Badge variant="chalkboard">{event.type}</Badge>
                      </div>
                      <p className="text-sm text-pencil mt-1 line-clamp-2">{event.description}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-pencil">
                        <span className="flex items-center gap-1">
                          <CalendarDays size={12} />
                          {new Date(event.startsAt).toLocaleDateString()} {new Date(event.startsAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users size={12} /> {event.registeredCount}/{event.capacity}
                        </span>
                        <span className="flex items-center gap-1">
                          <Avatar name={(event as any).hostName} size="sm" />
                          {(event as any).hostName}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant={event.isRegistered ? 'secondary' : 'primary'}
                    onClick={() => registerMutation.mutate(event.id)}
                    loading={registerMutation.isPending}
                    disabled={event.isRegistered}
                  >
                    {event.isRegistered ? 'Registered' : 'Register'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  )
}
