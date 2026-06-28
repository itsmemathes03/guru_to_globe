import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import {
  Card, CardContent, Button, Input, Textarea,
  Badge, LedgerLine, EmptyState, Loader, Select,
} from '@/components/ui'
import { getTickets, createTicket, getSupportArticles } from '@/services'
import { MessageSquare, LifeBuoy, BookOpen, Plus, Send } from 'lucide-react'

type Tab = 'tickets' | 'new' | 'guides'

export default function SupportCenter() {
  const queryClient = useQueryClient()
  const [tab, setTab] = useState<Tab>('tickets')
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [priority, setPriority] = useState('medium')

  const { data: tickets, isLoading: ticketsLoading, isError: ticketsError } = useQuery({ queryKey: ['support-tickets'], queryFn: getTickets })
  const { data: articles } = useQuery({ queryKey: ['support-articles'], queryFn: getSupportArticles })

  const [submitError, setSubmitError] = useState('')

  const createMutation = useMutation({
    mutationFn: () => createTicket(subject, body, priority),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['support-tickets'] })
      setSubject('')
      setBody('')
      setPriority('medium')
      setTab('tickets')
      setSubmitError('')
    },
    onError: () => {
      setSubmitError('Failed to submit ticket. Please try again.')
    },
  })

  const tabs = [
    { id: 'tickets' as Tab, label: 'My Tickets', icon: MessageSquare },
    { id: 'new' as Tab, label: 'New Ticket', icon: Plus },
    { id: 'guides' as Tab, label: 'Help Guides', icon: BookOpen },
  ]

  if (ticketsError) {
    return (
      <main className="p-6">
        <EmptyState title="Could not load data" message="Please try again later." />
      </main>
    )
  }

  return (
    <main className="p-4 lg:p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper">Help & Support</h1>
        <p className="text-sm text-pencil mt-1">Get help through support tickets, live chat, and detailed guides</p>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <Card variant="index-card" className="cursor-pointer hover:shadow-dossier transition-shadow" onClick={() => setTab('new')}>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-radius-md bg-marker-red/10">
              <Plus size={20} className="text-marker-red" />
            </div>
            <div>
              <p className="font-medium text-ink dark:text-paper">Create a Ticket</p>
              <p className="text-xs text-pencil">Get help from our support team</p>
            </div>
          </CardContent>
        </Card>
        <Card variant="index-card" className="cursor-pointer hover:shadow-dossier transition-shadow" onClick={() => setTab('guides')}>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-radius-md bg-chalkboard/10">
              <LifeBuoy size={20} className="text-chalkboard" />
            </div>
            <div>
              <p className="font-medium text-ink dark:text-paper">Browse Guides</p>
              <p className="text-xs text-pencil">FAQs, tutorials, and documentation</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6" role="tablist" aria-label="Support sections">
        {tabs.map((t) => {
          const Icon = t.icon
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-radius-md text-sm font-medium transition-colors ${
                tab === t.id
                  ? 'bg-ink text-paper dark:bg-paper dark:text-ink'
                  : 'bg-ink/5 text-ink dark:bg-paper/10 dark:text-paper hover:bg-ink/10 dark:hover:bg-paper/20'
              }`}
            >
              <Icon size={16} /> {t.label}
            </button>
          )
        })}
      </div>

      {/* My Tickets */}
      {tab === 'tickets' && (
        <>
          {ticketsLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader variant="bounce" size="lg" />
            </div>
          ) : tickets?.length === 0 ? (
            <EmptyState title="No support tickets" message="Create a ticket and our team will help you." />
          ) : (
            <div className="space-y-3">
              {tickets?.map((ticket) => (
                <Link key={ticket.id} to={`/support/tickets/${ticket.id}`}>
                  <Card variant="dossier" className="hover:shadow-dossier transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex gap-3 min-w-0">
                          <MessageSquare size={16} className="text-pencil shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="font-medium text-sm text-ink dark:text-paper">{ticket.subject}</h3>
                              <Badge variant={ticket.status === 'open' ? 'red' : ticket.status === 'in_progress' ? 'gold' : 'chalkboard'}>
                                {ticket.status.replace(/_/g, ' ')}
                              </Badge>
                              <Badge variant={ticket.priority === 'high' ? 'red' : 'default'}>{ticket.priority}</Badge>
                            </div>
                            <p className="text-xs text-pencil mt-0.5 line-clamp-1">{ticket.body}</p>
                            <div className="flex items-center gap-2 mt-1 text-xs text-pencil font-mono">
                              <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                              <span>&middot;</span>
                              <span>{ticket.messageCount} messages</span>
                            </div>
                          </div>
                        </div>
                        {ticket.status === 'open' && (
                          <span className="flex h-2 w-2 shrink-0 rounded-full bg-marker-red mt-1.5" title="Needs your reply" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </>
      )}

      {/* New Ticket */}
      {tab === 'new' && (
        <Card variant="dossier">
          <CardContent className="p-6">
            <LedgerLine label="Create a Support Ticket" />
            <form onSubmit={(e) => { e.preventDefault(); createMutation.mutate() }} className="mt-4 space-y-4">
              <Input
                id="subject"
                label="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief description of your issue"
              />
              <Textarea
                id="body"
                label="Description"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Provide details about your issue..."
                rows={5}
              />
              <Select
                label="Priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                options={[
                  { value: 'low', label: 'Low' },
                  { value: 'medium', label: 'Medium' },
                  { value: 'high', label: 'High' },
                ]}
              />
              {submitError && <p className="text-sm text-marker-red">{submitError}</p>}
              <Button
                type="submit"
                loading={createMutation.isPending}
                disabled={!subject.trim() || !body.trim()}
              >
                <Send size={16} /> Submit Ticket
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Help Guides */}
      {tab === 'guides' && (
        <div className="space-y-3">
          {articles?.map((article) => (
            <Card key={article.id} variant="index-card" className="hover:shadow-dossier transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex gap-3">
                  <BookOpen size={16} className="text-pencil shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-sm text-ink dark:text-paper">{article.title}</h3>
                    <p className="text-xs text-pencil mt-0.5 line-clamp-2">{article.body}</p>
                    <Badge variant="chalkboard" className="mt-2">{article.category}</Badge>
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
