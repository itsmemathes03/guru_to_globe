import { useState, useMemo } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Card, CardContent, Avatar,
  Input, Button, EmptyState, Loader,
} from '@/components/ui'
import { getMessages } from '@/services'
import { Send, Search } from 'lucide-react'

const CURRENT_USER_ID = localStorage.getItem('guru-user-id') || '1'

export default function Messaging() {
  const queryClient = useQueryClient()
  const [input, setInput] = useState('')
  const [search, setSearch] = useState('')
  const [activeChat, setActiveChat] = useState<string | null>(null)

  const { data: messages, isLoading, isError } = useQuery({ queryKey: ['messages'], queryFn: getMessages })

  const sendMutation = useMutation({
    mutationFn: async (body: string) => {
      const { apiPost } = await import('@/services/api/client')
      return apiPost('/messages', {
        recipientId: activeChat,
        body,
        messageType: 'text',
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] })
    },
  })

  type ConversationMap = Record<string, any[]>
  const conversations = useMemo(() => {
    if (!messages) return {} as ConversationMap
    const result: ConversationMap = {}
    ;(messages as any).direct?.forEach((conv: any) => {
      const key = conv.conversationWith || 'direct'
      result[key] = [conv]
    })
    ;(messages as any).group?.forEach((conv: any) => {
      const key = conv.groupId || 'group'
      if (!result[key]) result[key] = []
      result[key].push(conv)
    })
    return result
  }, [messages])

  const filteredConversations = useMemo(() => {
    if (!search.trim()) return conversations
    const q = search.toLowerCase()
    const result: ConversationMap = {}
    for (const [key, msgs] of Object.entries(conversations)) {
      const last = msgs[msgs.length - 1]
      if ((last.fullName || '').toLowerCase().includes(q) || (last.lastMessageBody || '').toLowerCase().includes(q)) {
        result[key] = msgs
      }
    }
    return result
  }, [conversations, search])

  function handleSend() {
    if (!input.trim() || !activeChat) return
    sendMutation.mutate(input.trim())
    setInput('')
  }

  if (isError) {
    return (
      <div className="p-4 lg:p-6 max-w-5xl mx-auto">
        <EmptyState title="Could not load messages" message="Please try again later." />
      </div>
    )
  }

  return (
    <main className="p-4 lg:p-6 max-w-5xl mx-auto h-[calc(100vh-8rem)]">
      <div className="flex h-full gap-4">
        <Card className="w-72 max-w-[40vw] sm:max-w-none shrink-0 flex flex-col">
          <CardContent className="p-3 border-b border-ink/10 dark:border-paper/10">
            <div className="relative">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-pencil" />
              <input
                type="text"
                aria-label="Search messages"
                placeholder="Search messages..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-radius-md border border-ink/10 dark:border-paper/10 bg-transparent pl-8 pr-3 py-1.5 text-xs font-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marker-red/50"
              />
            </div>
          </CardContent>
          <nav className="flex-1 overflow-y-auto" aria-label="Conversations">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader variant="bounce" size="md" />
              </div>
            ) : Object.keys(filteredConversations).length === 0 ? (
              <EmptyState title={search ? 'No results' : 'No messages'} message={search ? 'Try a different search.' : 'Start a conversation with a fellow teacher.'} className="py-8" />
            ) : (
              Object.entries(filteredConversations).map(([key, msgs]) => {
                const last = msgs[msgs.length - 1]
                return (
                  <button
                    key={key}
                    onClick={() => setActiveChat(key)}
                    aria-current={activeChat === key ? 'page' : undefined}
                    className={`w-full text-left p-3 border-b border-ink/5 dark:border-paper/5 hover:bg-ink/5 dark:hover:bg-paper/5 transition-colors ${activeChat === key ? 'bg-ink/5 dark:bg-paper/10' : ''}`}
                  >
                    <div className="flex items-center gap-2">
                      <Avatar name={last.fullName || last.groupName || 'Unknown'} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-ink dark:text-paper truncate">{last.fullName || last.groupName || 'Unknown'}</p>
                        <p className="text-xs text-pencil truncate">{last.lastMessageBody}</p>
                      </div>
                      <span className="text-xs font-mono text-pencil shrink-0">{last.lastMessageAt ? new Date(last.lastMessageAt).toLocaleDateString() : ''}</span>
                    </div>
                  </button>
                )
              })
            )}
          </nav>
        </Card>

        <Card className="flex-1 flex flex-col">
          {activeChat ? (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {(conversations[activeChat] || []).map((msg: any) => {
                  const isOwn = msg.conversationWith === CURRENT_USER_ID
                  return (
                    <div key={msg.conversationWith || msg.groupId} className={`flex gap-2 ${isOwn ? 'justify-end' : ''}`}>
                      {!isOwn && <Avatar name={msg.fullName || msg.groupName || 'Unknown'} size="sm" />}
                      <div className={`max-w-[70%] rounded-radius-md px-3 py-2 ${
                        isOwn
                          ? 'bg-marker-red text-white'
                          : 'bg-ink/5 dark:bg-paper/10 text-ink dark:text-paper'
                      }`}>
                        <p className="text-sm">{msg.lastMessageBody}</p>
                        <p className="text-xs opacity-70 mt-0.5 font-mono">{msg.lastMessageAt ? new Date(msg.lastMessageAt).toLocaleTimeString() : ''}</p>
                      </div>
                    </div>
                  )
                })}
                {sendMutation.isPending && (
                  <div className="flex justify-end">
                    <div className="bg-marker-red/50 text-white rounded-radius-md px-3 py-2">
                      <p className="text-sm">Sending...</p>
                    </div>
                  </div>
                )}
                {sendMutation.isError && (
                  <p className="text-xs text-marker-red text-center">Failed to send. Try again.</p>
                )}
              </div>
              <div className="p-3 border-t border-ink/10 dark:border-paper/10">
                <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1"
                  />
                  <Button size="sm" type="submit" disabled={!input.trim() || sendMutation.isPending}><Send size={14} /></Button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <Send size={32} className="text-pencil/30 mx-auto mb-2" />
                <p className="text-sm text-pencil">Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </main>
  )
}
