import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Card, CardContent, Button, Avatar, Badge,
  Textarea, LedgerLine, Loader, EmptyState, Skeleton,
} from '@/components/ui'
import { getTickets, getTicketMessages } from '@/services'
import { ArrowLeft, Send } from 'lucide-react'

export default function SupportTicketDetail() {
  const { id } = useParams()
  const queryClient = useQueryClient()
  const [reply, setReply] = useState('')

  const { data: tickets, isLoading: ticketsLoading } = useQuery({ queryKey: ['support-tickets'], queryFn: getTickets })
  const ticket = tickets?.find((t) => t.id === id)

  const { data: messages, isLoading: messagesLoading, isError: messagesError } = useQuery({
    queryKey: ['ticket-messages', id],
    queryFn: () => getTicketMessages(id || ''),
  })

  const replyMutation = useMutation({
    mutationFn: async (body: string) => {
      const { apiPost } = await import('@/services/api/client')
      return apiPost(`/support/tickets/${id}/reply`, { body })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ticket-messages', id] })
      queryClient.invalidateQueries({ queryKey: ['support-tickets'] })
      setReply('')
    },
  })

  function handleReply() {
    if (!reply.trim()) return
    replyMutation.mutate(reply.trim())
  }

  if (messagesLoading || ticketsLoading) {
    return (
      <div className="p-6 max-w-3xl mx-auto space-y-3">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32" />
        <Skeleton className="h-20" />
      </div>
    )
  }

  if (messagesError) {
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <EmptyState title="Could not load messages" message="Please try again later." />
      </div>
    )
  }

  if (!ticket) {
    return (
      <div className="p-6 text-center">
        <p className="text-pencil">Ticket not found</p>
        <Link to="/support" className="text-sm text-marker-red hover:underline mt-2 inline-block">Back to support</Link>
      </div>
    )
  }

  return (
    <main className="p-4 lg:p-6 max-w-3xl mx-auto">
      <Link to="/support" className="inline-flex items-center gap-1 text-sm text-pencil hover:text-ink dark:hover:text-paper mb-4 transition-colors">
        <ArrowLeft size={14} /> Back to tickets
      </Link>

      <Card>
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-display font-semibold text-ink dark:text-paper">{ticket.subject}</h1>
                <Badge variant={ticket.status === 'open' ? 'red' : ticket.status === 'in_progress' ? 'gold' : 'chalkboard'}>
                  {ticket.status.replace(/_/g, ' ')}
                </Badge>
              </div>
              <div className="flex items-center gap-2 mt-1 text-xs text-pencil font-mono">
                <span>Priority: {ticket.priority}</span>
                <span>&middot;</span>
                <span>Created {new Date(ticket.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <LedgerLine label="Messages" />

      {!messages || messages.length === 0 ? (
        <EmptyState title="No messages yet" message="Start the conversation by sending a reply." className="py-8" />
      ) : (
        <section className="space-y-3" aria-label="Ticket messages">
          {messages?.map((msg) => (
            <Card key={msg.id}>
              <CardContent className="p-4">
                <div className="flex gap-3">
                  <Avatar name={(msg as any).userName} size="sm" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-ink dark:text-paper">{(msg as any).userName}</span>
                      <span className="text-xs font-mono text-pencil">{new Date(msg.createdAt).toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-ink dark:text-paper/90 mt-1">{msg.body}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      )}

      {ticket.status !== 'closed' && (
        <Card className="mt-4">
          <CardContent className="p-4">
            <form onSubmit={(e) => { e.preventDefault(); handleReply(); }} className="flex gap-2">
              <Textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Type your reply..."
                rows={2}
                className="flex-1"
              />
              <Button
                type="submit"
                size="sm"
                disabled={!reply.trim() || replyMutation.isPending}
                className="self-end"
              >
                <Send size={14} />
              </Button>
            </form>
            {replyMutation.isError && (
              <p className="text-xs text-marker-red mt-1">Failed to send reply. Try again.</p>
            )}
          </CardContent>
        </Card>
      )}
    </main>
  )
}
