import type { Badge, PointsEntry, LeaderboardEntry } from '@/types'

export const mockBadges: Badge[] = [
  { id: 'b1', name: 'Profile Pioneer', description: 'Completed your professional profile', category: 'Onboarding', criteriaType: 'profile_completion', earned: true, earnedAt: '2026-01-15T10:00:00Z' },
  { id: 'b2', name: 'Resource Sharer', description: 'Uploaded 5 resources to the library', category: 'Contribution', criteriaType: 'resource_count', earned: true, earnedAt: '2026-02-20T14:00:00Z' },
  { id: 'b3', name: 'Discussion Starter', description: 'Created 10 forum discussions', category: 'Community', criteriaType: 'forum_posts', earned: true, earnedAt: '2026-03-10T09:00:00Z' },
  { id: 'b4', name: 'Mentor Badge', description: 'Received 50 likes on your forum contributions', category: 'Community', criteriaType: 'likes_received', earned: false },
  { id: 'b5', name: 'Workshop Warrior', description: 'Attended 5 professional development workshops', category: 'Learning', criteriaType: 'events_attended', earned: false },
  { id: 'b6', name: 'Century Club', description: 'Earned 1000 contribution points', category: 'Milestone', criteriaType: 'points_total', earned: true, earnedAt: '2026-05-01T10:00:00Z' },
  { id: 'b7', name: 'Gold Contributor', description: 'Top 10 contributor in a monthly leaderboard', category: 'Contribution', criteriaType: 'leaderboard_rank', earned: false },
]

export const mockPointsLedger: PointsEntry[] = [
  { id: 'pt1', actionType: 'profile_completed', points: 50, createdAt: '2026-01-15T10:00:00Z' },
  { id: 'pt2', actionType: 'resource_uploaded', points: 20, createdAt: '2026-01-20T10:00:00Z' },
  { id: 'pt3', actionType: 'resource_uploaded', points: 20, createdAt: '2026-02-01T10:00:00Z' },
  { id: 'pt4', actionType: 'forum_post_created', points: 10, createdAt: '2026-02-10T10:00:00Z' },
  { id: 'pt5', actionType: 'forum_post_created', points: 10, createdAt: '2026-02-15T10:00:00Z' },
  { id: 'pt6', actionType: 'event_attended', points: 30, createdAt: '2026-03-01T10:00:00Z' },
  { id: 'pt7', actionType: 'resource_uploaded', points: 20, createdAt: '2026-03-10T10:00:00Z' },
  { id: 'pt8', actionType: 'forum_post_created', points: 10, createdAt: '2026-03-15T10:00:00Z' },
  { id: 'pt9', actionType: 'profile_completed', points: 50, createdAt: '2026-04-01T10:00:00Z' },
  { id: 'pt10', actionType: 'event_attended', points: 30, createdAt: '2026-04-10T10:00:00Z' },
]

export const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, user: { id: '1', fullName: 'Jane Okafor', profilePhoto: undefined }, points: 2450, badgeCount: 6 },
  { rank: 2, user: { id: '2', fullName: 'Emeka Nwachukwu', profilePhoto: undefined }, points: 2100, badgeCount: 5 },
  { rank: 3, user: { id: '3', fullName: 'Amara Okafor', profilePhoto: undefined }, points: 1875, badgeCount: 4 },
  { rank: 4, user: { id: '4', fullName: 'Babatunde Adeyemi', profilePhoto: undefined }, points: 1620, badgeCount: 4 },
  { rank: 5, user: { id: '5', fullName: 'Chioma Eze', profilePhoto: undefined }, points: 1430, badgeCount: 3 },
  { rank: 6, user: { id: '6', fullName: 'David Osei', profilePhoto: undefined }, points: 1200, badgeCount: 3 },
]

export function getBadges(): Promise<Badge[]> { return Promise.resolve(mockBadges) }

export function getPointsLedger(): Promise<PointsEntry[]> { return Promise.resolve(mockPointsLedger) }

export function getLeaderboard(): Promise<LeaderboardEntry[]> { return Promise.resolve(mockLeaderboard) }

export function getTotalPoints(): Promise<number> {
  return Promise.resolve(mockPointsLedger.reduce((sum, entry) => sum + entry.points, 0))
}
