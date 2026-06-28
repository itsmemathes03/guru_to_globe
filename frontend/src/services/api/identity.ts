import type { Profile, User, DirectoryFilters, DirectoryItem } from '@/types'
import { apiGet, apiPost, apiPut } from './client'

export function getProfile(username: string): Promise<Profile> {
  return apiGet(`/profile/${username}`)
}

export function getMyProfile(): Promise<Profile> {
  return apiGet('/profile/me')
}

export function getCurrentUser(): Promise<User> {
  return apiGet<Profile>('/profile/me').then((profile) => profile.user)
}

export function searchDirectory(filters: DirectoryFilters): Promise<DirectoryItem[]> {
  const params: Record<string, string> = {}
  if (filters.query) params.query = filters.query
  if (filters.subject) params.subject = filters.subject
  if (filters.country) params.country = filters.country
  if (filters.state) params.state = filters.state
  if (filters.city) params.city = filters.city
  if (filters.institution) params.institution = filters.institution
  if (filters.minExperience !== undefined) params.minExperience = String(filters.minExperience)
  if (filters.maxExperience !== undefined) params.maxExperience = String(filters.maxExperience)
  if (filters.qualification) params.qualification = filters.qualification
  if (filters.methodology) params.methodology = filters.methodology
  if (filters.language) params.language = filters.language
  if (filters.availability) params.availability = filters.availability
  if (filters.page) params.page = String(filters.page)
  if (filters.perPage) params.perPage = String(filters.perPage)
  return apiGet('/directory', params)
}

export function updateProfile(data: Partial<Profile>): Promise<Profile> {
  return apiPut('/profile/me', data)
}

export function loginUser(email: string, password: string): Promise<{ user: User; token: string; refreshToken: string }> {
  return apiPost<{ accessToken?: string; access_token?: string; refreshToken?: string; refresh_token?: string; user: User }>('/auth/login', { email, password }).then((data) => ({
    user: data.user,
    token: data.accessToken ?? data.access_token ?? '',
    refreshToken: data.refreshToken ?? data.refresh_token ?? '',
  }))
}

export function registerUser(data: Partial<User & { password: string }>): Promise<{ user: User; token: string; refreshToken: string }> {
  return apiPost<{ accessToken?: string; access_token?: string; refreshToken?: string; refresh_token?: string; user: User }>('/auth/register', {
    email: data.email,
    password: data.password,
    fullName: data.fullName,
    username: data.username,
  }).then((res) => ({
    user: res.user,
    token: res.accessToken ?? res.access_token ?? '',
    refreshToken: res.refreshToken ?? res.refresh_token ?? '',
  }))
}
