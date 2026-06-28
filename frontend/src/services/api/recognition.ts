import type { Badge, PointsEntry, LeaderboardEntry } from '@/types'
import { apiGet } from './client'

export function getBadges(): Promise<Badge[]> {
  return apiGet('/badges')
}

export function getPointsLedger(): Promise<PointsEntry[]> {
  return apiGet('/points')
}

export function getLeaderboard(): Promise<LeaderboardEntry[]> {
  return apiGet('/leaderboard')
}

export function getTotalPoints(): Promise<{ total: number }> {
  return apiGet('/points/total')
}
