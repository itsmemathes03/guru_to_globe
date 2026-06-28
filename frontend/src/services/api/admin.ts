import type { AdminUser, ReportSnapshot, SystemSetting } from '@/types'
import { apiGet, apiPut } from './client'

export function getAdminUsers(): Promise<AdminUser[]> {
  return apiGet('/admin/users')
}

export function getReports(): Promise<ReportSnapshot[]> {
  return apiGet('/admin/reports')
}

export function getSystemSettings(): Promise<SystemSetting> {
  return apiGet('/admin/settings')
}

export function getDashboardStats(): Promise<{
  totalUsers: number
  totalResources: number
  totalForums: number
  totalEvents: number
  activeToday: number
  reportedContent: number
}> {
  return apiGet('/admin/stats')
}

export function updateUserRole(userId: string, data: Partial<AdminUser>): Promise<AdminUser> {
  return apiPut(`/admin/users/${userId}`, data)
}

export function updateSettings(settings: Record<string, string>): Promise<void> {
  return apiPut('/admin/settings', settings)
}
