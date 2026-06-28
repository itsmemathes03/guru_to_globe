const API_BASE = import.meta.env.VITE_API_URL || '/api'

function getToken(): string | null {
  return localStorage.getItem('guru-token')
}

function getRefreshToken(): string | null {
  return localStorage.getItem('guru-refresh-token')
}

function setTokens(access: string, refresh: string) {
  localStorage.setItem('guru-token', access)
  localStorage.setItem('guru-refresh-token', refresh)
}

export function clearTokens() {
  localStorage.removeItem('guru-token')
  localStorage.removeItem('guru-refresh-token')
}

async function refreshAccessToken(): Promise<string | null> {
  const refresh = getRefreshToken()
  if (!refresh) return null
  try {
    const res = await fetch(`${API_BASE}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: refresh }),
    })
    if (!res.ok) { clearTokens(); return null }
    const data = await res.json()
    const accessToken = data.data?.access_token ?? data.data?.accessToken
    setTokens(accessToken, data.data?.refreshToken || refresh)
    return accessToken
  } catch { clearTokens(); return null }
}

function camelCaseKey(key: string): string {
  if (key === 'profile_photo_url') return 'profilePhoto'
  if (key === 'intro_videos') return 'introVideo'
  if (key === 'direct_upload_url') return 'directUpload'
  return key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase())
}

function camelCaseKeys<T>(obj: unknown): T {
  if (obj === null || typeof obj !== 'object') return obj as T
  if (Array.isArray(obj)) return obj.map((v) => camelCaseKeys(v)) as T
  return Object.fromEntries(
    Object.entries(obj as Record<string, unknown>).map(([k, v]) => [camelCaseKey(k), camelCaseKeys(v)])
  ) as T
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = getToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }
  if (token) headers['Authorization'] = `Bearer ${token}`

  let res = await fetch(`${API_BASE}${path}`, { ...options, headers })

  if (res.status === 401 && getRefreshToken()) {
    const newToken = await refreshAccessToken()
    if (newToken) {
      headers['Authorization'] = `Bearer ${newToken}`
      res = await fetch(`${API_BASE}${path}`, { ...options, headers })
    }
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error || `Request failed: ${res.status}`)
  }

  const body = await res.json()
  return camelCaseKeys<T>((body as Record<string, unknown>).data !== undefined ? (body as Record<string, unknown>).data : body)
}

export function apiGet<T>(path: string, params?: Record<string, string>): Promise<T> {
  const qs = params ? '?' + new URLSearchParams(params).toString() : ''
  return apiRequest<T>(`${path}${qs}`)
}

export function apiPost<T>(path: string, body?: unknown): Promise<T> {
  return apiRequest<T>(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined })
}

export function apiPut<T>(path: string, body?: unknown): Promise<T> {
  return apiRequest<T>(path, { method: 'PUT', body: body ? JSON.stringify(body) : undefined })
}

export { setTokens, API_BASE }