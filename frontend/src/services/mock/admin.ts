import type { AdminUser, ReportSnapshot } from '@/types'

export const mockAdminUsers: AdminUser[] = [
  { id: '1', fullName: 'Jane Okafor', email: 'jane.okafor@example.com', role: 'teacher', status: 'active', joinedAt: '2026-01-15T10:00:00Z', lastLogin: '2026-06-27T08:30:00Z' },
  { id: '2', fullName: 'Emeka Nwachukwu', email: 'emeka.nwachukwu@example.com', role: 'teacher', status: 'active', joinedAt: '2026-01-20T10:00:00Z', lastLogin: '2026-06-26T14:00:00Z' },
  { id: '3', fullName: 'Amara Okafor', email: 'amara.okafor@example.com', role: 'moderator', status: 'active', joinedAt: '2026-02-01T10:00:00Z', lastLogin: '2026-06-27T09:00:00Z' },
  { id: '4', fullName: 'Babatunde Adeyemi', email: 'babatunde.adeyemi@example.com', role: 'teacher', status: 'suspended', joinedAt: '2026-02-15T10:00:00Z', lastLogin: '2026-05-30T10:00:00Z' },
  { id: '5', fullName: 'Chioma Eze', email: 'chioma.eze@example.com', role: 'teacher', status: 'active', joinedAt: '2026-03-01T10:00:00Z', lastLogin: '2026-06-25T16:00:00Z' },
  { id: '6', fullName: 'David Osei', email: 'david.osei@example.com', role: 'admin', status: 'active', joinedAt: '2025-11-01T10:00:00Z', lastLogin: '2026-06-27T07:00:00Z' },
  { id: '7', fullName: 'Sarah Mensah', email: 'sarah.mensah@example.com', role: 'teacher', status: 'pending', joinedAt: '2026-06-25T10:00:00Z', lastLogin: undefined },
]

export const mockReports: ReportSnapshot[] = [
  { id: 'rp1', reportType: 'user_growth', periodStart: '2026-06-01', periodEnd: '2026-06-27', data: { totalUsers: 1247, newUsers: 89, activeUsers: 876 }, generatedAt: '2026-06-27T00:00:00Z' },
  { id: 'rp2', reportType: 'engagement', periodStart: '2026-06-01', periodEnd: '2026-06-27', data: { forumPosts: 345, comments: 892, likes: 1456, messages: 567 }, generatedAt: '2026-06-27T00:00:00Z' },
  { id: 'rp3', reportType: 'resources', periodStart: '2026-06-01', periodEnd: '2026-06-27', data: { totalResources: 89, totalDownloads: 3456, newResources: 12 }, generatedAt: '2026-06-27T00:00:00Z' },
  { id: 'rp4', reportType: 'events', periodStart: '2026-06-01', periodEnd: '2026-06-27', data: { totalEvents: 6, totalRegistrations: 345, avgAttendance: 0.78 }, generatedAt: '2026-06-27T00:00:00Z' },
]

export const mockSystemSettings: Record<string, string> = {
  site_name: 'Guru To Globe',
  site_description: 'Professional Network for Educators',
  registration_open: 'true',
  require_approval: 'false',
  max_file_upload_mb: '50',
  session_timeout_minutes: '60',
  maintenance_mode: 'false',
  default_user_role: 'teacher',
}

export function getAdminUsers(): Promise<AdminUser[]> { return Promise.resolve(mockAdminUsers) }

export function getReports(): Promise<ReportSnapshot[]> { return Promise.resolve(mockReports) }

export function getSystemSettings(): Promise<Record<string, string>> { return Promise.resolve(mockSystemSettings) }

export function getDashboardStats(): Promise<{
  totalUsers: number
  totalResources: number
  totalForums: number
  totalEvents: number
  activeToday: number
  reportedContent: number
}> {
  return Promise.resolve({
    totalUsers: 1247,
    totalResources: 89,
    totalForums: 24,
    totalEvents: 6,
    activeToday: 342,
    reportedContent: 3,
  })
}
