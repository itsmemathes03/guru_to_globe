import type { SupportTicket, TicketMessage, KbArticle } from '@/types'

export const mockTickets: SupportTicket[] = [
  { id: 't1', subject: 'Unable to upload profile photo', body: 'I keep getting an error when trying to upload my profile photo. The file is under 5MB and is a JPEG.', status: 'open', priority: 'high', user: { id: '1', fullName: 'Jane Okafor', profilePhoto: undefined }, messageCount: 3, createdAt: '2026-06-26T10:00:00Z' },
  { id: 't2', subject: 'Question about certificate verification', body: 'How can employers verify my professional development certificates?', status: 'in_progress', priority: 'medium', user: { id: '2', fullName: 'Emeka Nwachukwu', profilePhoto: undefined }, assignedTo: { id: '6', fullName: 'David Osei' }, messageCount: 5, createdAt: '2026-06-24T14:00:00Z', updatedAt: '2026-06-25T09:00:00Z' },
  { id: 't3', subject: 'Feature request: Gradebook export to CSV', body: 'It would be very helpful if we could export gradebook data to CSV for reporting purposes.', status: 'resolved', priority: 'low', user: { id: '3', fullName: 'Amara Okafor', profilePhoto: undefined }, messageCount: 2, createdAt: '2026-06-20T10:00:00Z', updatedAt: '2026-06-22T10:00:00Z' },
]

export const mockTicketMessages: Record<string, TicketMessage[]> = {
  t1: [
    { id: 'tm1', ticketId: 't1', author: { id: '1', fullName: 'Jane Okafor', profilePhoto: undefined }, body: 'I keep getting an error when trying to upload my profile photo. The file is under 5MB and is a JPEG.', createdAt: '2026-06-26T10:00:00Z' },
    { id: 'tm2', ticketId: 't1', author: { id: '6', fullName: 'Support Agent', profilePhoto: undefined }, body: 'Could you try clearing your browser cache and trying again? Also, please confirm what browser you are using.', createdAt: '2026-06-26T11:00:00Z' },
    { id: 'tm3', ticketId: 't1', author: { id: '1', fullName: 'Jane Okafor', profilePhoto: undefined }, body: 'I cleared my cache and tried in both Chrome and Firefox. Same issue on both.', createdAt: '2026-06-26T12:00:00Z' },
  ],
}

export const mockSupportArticles: KbArticle[] = [
  { id: 'sk1', title: 'How to Reset Your Password', body: 'If you have forgotten your password, click "Forgot Password" on the login page and follow the instructions sent to your email.', category: 'Guides', tags: ['password', 'account'], publishedAt: '2026-01-01T10:00:00Z' },
  { id: 'sk2', title: 'Uploading Files to the Resource Library', body: 'Supported file types: PDF, PPT, DOC, XLS, MP4, and common image formats. Maximum file size: 50MB.', category: 'Guides', tags: ['upload', 'resources'], publishedAt: '2026-01-05T10:00:00Z' },
  { id: 'sk3', title: 'Understanding Profile Visibility Settings', body: 'Your profile can be set to Private (visible only to you) or Published (visible to everyone). You can change this anytime.', category: 'FAQs', tags: ['profile', 'privacy'], publishedAt: '2026-01-10T10:00:00Z' },
]

export function getTickets(): Promise<SupportTicket[]> { return Promise.resolve(mockTickets) }

export function getTicketMessages(ticketId: string): Promise<TicketMessage[]> {
  return Promise.resolve(mockTicketMessages[ticketId] || [])
}

export function getSupportArticles(): Promise<KbArticle[]> { return Promise.resolve(mockSupportArticles) }

export function createTicket(subject: string, body: string, priority: string): Promise<SupportTicket> {
  const ticket: SupportTicket = {
    id: `t${Date.now()}`,
    subject,
    body,
    status: 'open',
    priority: priority as SupportTicket['priority'],
    user: { id: '1', fullName: 'Jane Okafor', profilePhoto: undefined },
    messageCount: 1,
    createdAt: new Date().toISOString(),
  }
  mockTickets.unshift(ticket)
  return Promise.resolve(ticket)
}
