import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Card, CardContent, Button, Avatar, Textarea,
  LedgerLine, EmptyState, Loader,
} from '@/components/ui'
import { getForums, getForumPosts, createPost, toggleLike } from '@/services'
import { ArrowLeft, Heart, MessageSquare, Pin } from 'lucide-react'

export default function ForumThread() {
  const { id } = useParams()
  const queryClient = useQueryClient()
  const [newPost, setNewPost] = useState('')
  const [replyTo, setReplyTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState('')

  const { data: posts, isLoading, isError } = useQuery({
    queryKey: ['forum-posts', id],
    queryFn: () => getForumPosts(id || ''),
  })

  const { data: forums } = useQuery({ queryKey: ['forums'], queryFn: getForums })
  const forum = forums?.find((f) => f.id === id)

  const postMutation = useMutation({
    mutationFn: () => createPost(id || '', newPost),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forum-posts', id] })
      setNewPost('')
    },
  })

  const replyMutation = useMutation({
    mutationFn: () => createPost(id || '', replyContent, replyTo || undefined),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forum-posts', id] })
      setReplyContent('')
      setReplyTo(null)
    },
  })

  const likeMutation = useMutation({
    mutationFn: (postId: string) => toggleLike(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forum-posts', id] })
    },
  })

  const mainPosts = posts?.filter((p) => !p.parentPostId) || []
  const getReplies = (postId: string) => posts?.filter((p) => p.parentPostId === postId) || []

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

  return (
    <main className="p-4 lg:p-6 max-w-3xl mx-auto">
      <Link to="/community" className="inline-flex items-center gap-1 text-sm text-pencil hover:text-ink dark:hover:text-paper mb-4 transition-colors">
        <ArrowLeft size={14} /> Back to discussions
      </Link>

      <h1 className="text-2xl font-display font-semibold text-ink dark:text-paper mb-4">{forum?.title || 'Forum'}</h1>

      {mainPosts.length === 0 ? (
        <EmptyState title="No posts yet" message="Start the discussion by posting the first message." />
      ) : (
        <div className="space-y-4">
          {mainPosts.map((post) => (
            <Card key={post.id} variant="dossier">
              <CardContent className="p-5">
                <div className="flex gap-3">
                  <Avatar name={(post as any).authorName} size="md" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm text-ink dark:text-paper">{(post as any).authorName}</span>
                      {post.isPinned && <Pin size={12} className="text-marker-red" />}
                      <span className="text-xs font-mono text-pencil">{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-ink dark:text-paper/90 whitespace-pre-wrap">{post.body}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <button
                        onClick={() => likeMutation.mutate(post.id)}
                        disabled={likeMutation.isPending}
                        className={`flex items-center gap-1 text-xs transition-colors ${post.isLiked ? 'text-marker-red' : 'text-pencil hover:text-marker-red'} disabled:opacity-50`}
                      >
                        <Heart size={14} fill={post.isLiked ? '#D6473F' : 'none'} /> {(post as any).likesCount ?? 0}
                      </button>
                      {likeMutation.isError && <span className="text-xs text-marker-red">Error</span>}
                      <button
                        onClick={() => setReplyTo(replyTo === post.id ? null : post.id)}
                        className="flex items-center gap-1 text-xs text-pencil hover:text-ink dark:hover:text-paper transition-colors"
                      >
                        <MessageSquare size={14} /> {post.replyCount} replies
                      </button>
                    </div>

                    {/* Replies */}
                    {getReplies(post.id).length > 0 && (
                      <div className="mt-4 pl-4 border-l-2 border-ink/10 dark:border-paper/10 space-y-3">
                        {getReplies(post.id).map((reply) => (
                          <div key={reply.id} className="flex gap-2">
                            <Avatar name={(reply as any).authorName} size="sm" />
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-medium text-ink dark:text-paper">{(reply as any).authorName}</span>
                                <span className="text-xs font-mono text-pencil">{new Date(reply.createdAt).toLocaleDateString()}</span>
                              </div>
                              <p className="text-sm text-ink dark:text-paper/90 mt-0.5">{reply.body}</p>
                              <button
                                onClick={() => likeMutation.mutate(reply.id)}
                                disabled={likeMutation.isPending}
                                className={`flex items-center gap-1 text-xs mt-1 ${reply.isLiked ? 'text-marker-red' : 'text-pencil hover:text-marker-red'} transition-colors disabled:opacity-50`}
                              >
                                <Heart size={12} fill={reply.isLiked ? '#D6473F' : 'none'} /> {reply.likes}
                              </button>
                              {likeMutation.isError && <span className="text-xs text-marker-red ml-1">Error</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Reply form */}
                    {replyTo === post.id && (
                      <div className="mt-3 flex gap-2">
                        <div className="flex-1">
                          <Textarea
                            value={replyContent}
                            onChange={(e) => setReplyContent(e.target.value)}
                            placeholder="Write your reply..."
                            rows={2}
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <Button size="sm" onClick={() => replyMutation.mutate()} loading={replyMutation.isPending}>
                            Reply
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => { setReplyTo(null); setReplyContent('') }}>
                            Cancel
                          </Button>
                          {replyMutation.isError && <p className="text-xs text-marker-red">Failed to reply. Try again.</p>}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* New post form */}
      <Card variant="dossier" className="mt-6">
        <CardContent className="p-5">
          <LedgerLine label="Add to discussion" />
          <div className="mt-3 space-y-3">
            <Textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Share your thoughts, ask a question, or share a resource..."
              rows={3}
            />
            <Button onClick={() => postMutation.mutate()} loading={postMutation.isPending} disabled={!newPost.trim()}>
              Post
            </Button>
            {postMutation.isError && <p className="text-xs text-marker-red">Failed to post. Try again.</p>}
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
