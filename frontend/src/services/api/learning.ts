import type { Resource, LessonPlan, Event, KbArticle } from '@/types'
import { apiGet, apiPost } from './client'

export function getResources(): Promise<Resource[]> {
  return apiGet('/resources')
}

export function getLessonPlans(): Promise<LessonPlan[]> {
  return apiGet('/lesson-plans')
}

export function getEvents(): Promise<Event[]> {
  return apiGet('/events')
}

export function getKbArticles(): Promise<KbArticle[]> {
  return apiGet('/knowledge-base')
}

export function registerForEvent(eventId: string): Promise<void> {
  return apiPost(`/events/${eventId}/register`)
}
