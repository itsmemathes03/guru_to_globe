import type { Forum, ForumPost, Group, ConversationsResponse, Announcement } from '@/types'
import { apiGet, apiPost } from './client'

export function getForums(): Promise<Forum[]> {
  return apiGet('/forums')
}

export function getForumPosts(forumId: string): Promise<ForumPost[]> {
  return apiGet(`/forums/${forumId}`).then((data: any) => data.posts || data)
}

export function getGroups(): Promise<Group[]> {
  return apiGet('/groups')
}

export function getMessages(): Promise<ConversationsResponse> {
  return apiGet('/messages')
}

export function getAnnouncements(): Promise<Announcement[]> {
  return apiGet('/announcements')
}

export function createPost(forumId: string, body: string, parentPostId?: string): Promise<ForumPost> {
  return apiPost(`/forums/${forumId}/posts`, { body, parentPostId })
}

export function toggleLike(postId: string): Promise<void> {
  return apiPost(`/forums/posts/${postId}/like`)
}
