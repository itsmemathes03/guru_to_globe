import type { SupportTicket, TicketMessage, KbArticle } from '@/types'
import { apiGet, apiPost } from './client'

export function getTickets(): Promise<SupportTicket[]> {
  return apiGet('/support/tickets')
}

export function getTicketMessages(ticketId: string): Promise<TicketMessage[]> {
  return apiGet(`/support/tickets/${ticketId}`).then((data: any) => data.messages || data)
}

export function getSupportArticles(): Promise<KbArticle[]> {
  return apiGet('/support/articles')
}

export function createTicket(subject: string, body: string, priority: string): Promise<SupportTicket> {
  return apiPost('/support/tickets', { subject, body, priority })
}

export function replyToTicket(ticketId: string, body: string): Promise<TicketMessage> {
  return apiPost(`/support/tickets/${ticketId}/reply`, { body })
}
