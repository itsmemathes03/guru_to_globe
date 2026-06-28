import type { Forum, ForumPost, Group, Message, Announcement } from '@/types'

export const mockForums: Forum[] = [
  { id: 'f1', title: 'Tips for Teaching Biology Online', type: 'discussion', postCount: 24, lastActivity: '2026-06-26T14:30:00Z', createdBy: 'Jane Okafor', createdAt: '2026-05-01T10:00:00Z' },
  { id: 'f2', title: 'Best Assessment Methods for Large Classes', type: 'qa', postCount: 18, lastActivity: '2026-06-25T09:15:00Z', createdBy: 'Emeka Nwachukwu', createdAt: '2026-05-10T10:00:00Z' },
  { id: 'f3', title: 'Integrating AI Tools in Lesson Planning', type: 'discussion', postCount: 31, lastActivity: '2026-06-27T08:00:00Z', createdBy: 'Amara Okafor', createdAt: '2026-04-20T10:00:00Z' },
  { id: 'f4', title: 'Lab Safety Resources for Chemistry Teachers', type: 'qa', postCount: 12, lastActivity: '2026-06-24T16:45:00Z', createdBy: 'Babatunde Adeyemi', createdAt: '2026-05-15T10:00:00Z' },
  { id: 'f5', title: 'Transitioning from Physical to Digital Gradebooks', type: 'discussion', postCount: 9, lastActivity: '2026-06-23T11:30:00Z', createdBy: 'Chioma Eze', createdAt: '2026-06-01T10:00:00Z' },
]

export const mockForumPosts: Record<string, ForumPost[]> = {
  f1: [
    {
      id: 'p1', forumId: 'f1', author: { id: '1', fullName: 'Jane Okafor', profilePhoto: undefined },
      body: 'I have found that using Nearpod for synchronous online biology lessons works really well. The virtual dissections feature has been a game changer for my Grade 11 students.', likes: 15, isLiked: false, isPinned: true, isClosed: false, replyCount: 7, createdAt: '2026-05-01T10:00:00Z',
    },
    {
      id: 'p2', forumId: 'f1', parentPostId: 'p1', author: { id: '2', fullName: 'Emeka Nwachukwu', profilePhoto: undefined },
      body: 'Great suggestion! Have you tried Labster for virtual labs? My students loved the gamified approach.', likes: 8, isLiked: false, isPinned: false, isClosed: false, replyCount: 3, createdAt: '2026-05-02T14:00:00Z',
    },
    {
      id: 'p3', forumId: 'f1', author: { id: '4', fullName: 'Babatunde Adeyemi', profilePhoto: undefined },
      body: 'For biology, I recommend using PhET Interactive Simulations from University of Colorado Boulder. They are free and cover genetics, natural selection, and more.', likes: 12, isLiked: false, isPinned: false, isClosed: false, replyCount: 5, createdAt: '2026-05-03T09:30:00Z',
    },
  ],
  f2: [
    {
      id: 'p4', forumId: 'f2', author: { id: '2', fullName: 'Emeka Nwachukwu', profilePhoto: undefined },
      body: 'With 40+ students per class, I have moved to a combination of weekly online quizzes (Google Forms auto-graded) and project-based assessments. What strategies work for you?', likes: 20, isLiked: false, isPinned: false, isClosed: false, replyCount: 10, createdAt: '2026-05-10T10:00:00Z',
    },
  ],
}

export const mockGroups: Group[] = [
  { id: 'g1', name: 'Biology Teachers Network', type: 'subject', description: 'A community for biology educators to share resources, lesson plans, and best practices.', visibility: 'public', memberCount: 342, createdBy: 'Jane Okafor' },
  { id: 'g2', name: 'Lagos State Educators', type: 'region', description: 'Teachers in Lagos State collaborating on curriculum alignment and professional development.', visibility: 'public', memberCount: 189, createdBy: 'Emeka Nwachukwu' },
  { id: 'g3', name: 'STEM Innovators', type: 'subject', description: 'Cross-disciplinary STEM teaching strategies and project ideas.', visibility: 'public', memberCount: 276, createdBy: 'Babatunde Adeyemi' },
  { id: 'g4', name: 'Abuja Grammar School Staff', type: 'school', description: 'Internal group for AGS faculty announcements and collaboration.', visibility: 'private', memberCount: 54, createdBy: 'Emeka Nwachukwu' },
  { id: 'g5', name: 'Early Career Teachers Support', type: 'subject', description: 'Mentorship and resources for teachers in their first 5 years.', visibility: 'public', memberCount: 158, createdBy: 'Amara Okafor' },
]

export const mockMessages: Message[] = [
  { id: 'm1', sender: { id: '2', fullName: 'Emeka Nwachukwu', profilePhoto: undefined }, recipientId: '1', body: 'Hi Jane, would you be interested in co-presenting at the upcoming STEM conference?', messageType: 'text', sentAt: '2026-06-27T09:00:00Z' },
  { id: 'm2', sender: { id: '1', fullName: 'Jane Okafor', profilePhoto: undefined }, recipientId: '2', body: 'Absolutely! I have some great material on using gamification in biology. Let me send you my slides.', messageType: 'text', sentAt: '2026-06-27T09:15:00Z' },
  { id: 'm3', sender: { id: '3', fullName: 'Amara Okafor', profilePhoto: undefined }, recipientId: '1', body: 'Jane, have you seen the new curriculum guidelines for next year?', messageType: 'text', sentAt: '2026-06-26T14:00:00Z' },
]

export const mockAnnouncements: Announcement[] = [
  { id: 'a1', title: 'National Teacher Conference 2026', body: 'The annual National Teacher Conference will be held from August 15-17 at the International Conference Center. Early bird registration ends July 15.', audience: 'all', publishedBy: 'Admin', publishedAt: '2026-06-20T08:00:00Z', priority: 'high' },
  { id: 'a2', title: 'New Curriculum Guidelines Released', body: 'The Ministry of Education has released updated curriculum guidelines for the 2026-2027 academic year. All teachers are encouraged to review the changes.', audience: 'all', publishedBy: 'Admin', publishedAt: '2026-06-18T10:00:00Z', priority: 'normal' },
  { id: 'a3', title: 'Platform Maintenance Scheduled', body: 'The platform will be undergoing maintenance on Saturday, June 28, from 2:00 AM to 6:00 AM WAT. Some features may be unavailable during this time.', audience: 'all', publishedBy: 'System', publishedAt: '2026-06-25T12:00:00Z', priority: 'low' },
]

export function getForums(): Promise<Forum[]> { return Promise.resolve(mockForums) }

export function getForumPosts(forumId: string): Promise<ForumPost[]> {
  return Promise.resolve(mockForumPosts[forumId] || [])
}

export function getGroups(): Promise<Group[]> { return Promise.resolve(mockGroups) }

export function getMessages(): Promise<Message[]> { return Promise.resolve(mockMessages) }

export function getAnnouncements(): Promise<Announcement[]> { return Promise.resolve(mockAnnouncements) }

export function createPost(forumId: string, body: string, parentPostId?: string): Promise<ForumPost> {
  const post: ForumPost = {
    id: `p${Date.now()}`,
    forumId,
    parentPostId,
    author: { id: '1', fullName: 'Jane Okafor', profilePhoto: undefined },
    body,
    likes: 0,
    isLiked: false,
    isPinned: false,
    isClosed: false,
    replyCount: 0,
    createdAt: new Date().toISOString(),
  }
  if (!mockForumPosts[forumId]) mockForumPosts[forumId] = []
  mockForumPosts[forumId].push(post)
  return Promise.resolve(post)
}

export function toggleLike(postId: string): Promise<void> {
  for (const posts of Object.values(mockForumPosts)) {
    const post = posts.find((p) => p.id === postId)
    if (post) {
      post.isLiked = !post.isLiked
      post.likes += post.isLiked ? 1 : -1
      return Promise.resolve()
    }
  }
  return Promise.resolve()
}
