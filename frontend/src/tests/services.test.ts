import { describe, it, expect, vi, beforeEach } from 'vitest'

const mockFetch = vi.fn()
globalThis.fetch = mockFetch

beforeEach(() => {
  mockFetch.mockReset()
  localStorage.clear()
})

describe('API client', () => {
  it('exports setTokens and clearTokens', async () => {
    const { setTokens, clearTokens } = await import('@/services/api/client')
    setTokens('access-123', 'refresh-456')
    expect(localStorage.getItem('guru-token')).toBe('access-123')
    expect(localStorage.getItem('guru-refresh-token')).toBe('refresh-456')
    clearTokens()
    expect(localStorage.getItem('guru-token')).toBeNull()
  })

  it('apiGet sends GET request with token', async () => {
    localStorage.setItem('guru-token', 'test-token')
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ data: [{ id: '1' }] }),
    })
    const { apiGet } = await import('@/services/api/client')
    const result = await apiGet('/test')
    expect(result).toEqual([{ id: '1' }])
    const call = mockFetch.mock.calls[0]
    expect(call[1].headers['Authorization']).toBe('Bearer test-token')
  })

  it('apiPost sends POST request with body', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ data: { id: '1' } }),
    })
    const { apiPost } = await import('@/services/api/client')
    const result = await apiPost('/test', { name: 'test' })
    expect(result).toEqual({ id: '1' })
    const call = mockFetch.mock.calls[0]
    expect(call[1].method).toBe('POST')
    expect(JSON.parse(call[1].body)).toEqual({ name: 'test' })
  })

  it('apiPut sends PUT request', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ data: { success: true } }),
    })
    const { apiPut } = await import('@/services/api/client')
    const result = await apiPut('/test', { key: 'value' })
    expect(result).toEqual({ success: true })
    const call = mockFetch.mock.calls[0]
    expect(call[1].method).toBe('PUT')
  })

  it('throws on non-ok response', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      json: () => Promise.resolve({ error: 'Bad request' }),
    })
    const { apiGet } = await import('@/services/api/client')
    await expect(apiGet('/test')).rejects.toThrow('Bad request')
  })

  it('refreshes token on 401', async () => {
    localStorage.setItem('guru-token', 'expired-token')
    localStorage.setItem('guru-refresh-token', 'refresh-token')

    mockFetch
      .mockResolvedValueOnce({
        ok: false,
        status: 401,
        json: () => Promise.resolve({ error: 'Unauthorized' }),
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ data: { accessToken: 'new-token', refreshToken: 'new-refresh' } }),
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ data: { id: '1' } }),
      })

    const { apiGet } = await import('@/services/api/client')
    const result = await apiGet('/test')
    expect(result).toEqual({ id: '1' })
    expect(localStorage.getItem('guru-token')).toBe('new-token')
  })
})

describe('API service functions', () => {
  beforeEach(() => {
    mockFetch.mockReset()
    localStorage.setItem('guru-token', 'test-token')
  })

  it('identity service maps functions correctly', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: { id: '1', user: { id: '1', fullName: 'Jane' }, visibility: 'published', completedSections: 8, totalSections: 10, professionalInfo: { designation: 'Teacher' }, educationalQualifications: [], teachingMethodology: { methodologiesUsed: [], digitalTools: [], aiTools: [], lmsPlatforms: [], classroomManagementTechniques: [], assessmentMethods: [] }, researchPublications: [], sponsoredProjects: [], certifications: [], awards: [], professionalMemberships: [], introVideo: {} } }),
    })
    const { getProfile } = await import('@/services/api/identity')
    const profile = await getProfile('jane')
    expect(profile.id).toBe('1')
    expect(mockFetch.mock.calls[0][0]).toContain('/profile/jane')
  })

  it('community service maps functions correctly', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: [{ id: 'f1', title: 'Test Forum', type: 'discussion', postCount: 0, lastActivity: '', createdBy: '', createdAt: '' }] }),
    })
    const { getForums } = await import('@/services/api/community')
    const forums = await getForums()
    expect(forums).toHaveLength(1)
    expect(mockFetch.mock.calls[0][0]).toContain('/forums')
  })

  it('learning service maps functions correctly', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: [{ id: 'r1', title: 'Resource', type: 'pdf', subject: 'Math', gradeLevel: '10', tags: [], downloadsCount: 0, fileUrl: '#', description: '', owner: { id: '1', fullName: 'Jane' }, createdAt: '' }] }),
    })
    const { getResources } = await import('@/services/api/learning')
    const resources = await getResources()
    expect(resources).toHaveLength(1)
    expect(mockFetch.mock.calls[0][0]).toContain('/resources')
  })

  it('recognition service maps functions correctly', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: [{ id: 'b1', name: 'Badge', description: '', category: '', criteriaType: 'test' }] }),
    })
    const { getBadges } = await import('@/services/api/recognition')
    const badges = await getBadges()
    expect(badges).toHaveLength(1)
    expect(mockFetch.mock.calls[0][0]).toContain('/badges')
  })

  it('admin service maps functions correctly', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: { totalUsers: 100, totalResources: 50, totalForums: 10, totalEvents: 5, activeToday: 30, reportedContent: 2 } }),
    })
    const { getDashboardStats } = await import('@/services/api/admin')
    const stats = await getDashboardStats()
    expect(stats.totalUsers).toBe(100)
    expect(mockFetch.mock.calls[0][0]).toContain('/admin/stats')
  })

  it('support service maps functions correctly', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: [{ id: 't1', subject: 'Help', body: '', status: 'open', priority: 'high', user: { id: '1', fullName: 'Jane' }, messageCount: 0, createdAt: '' }] }),
    })
    const { getTickets } = await import('@/services/api/support')
    const tickets = await getTickets()
    expect(tickets).toHaveLength(1)
    expect(mockFetch.mock.calls[0][0]).toContain('/support/tickets')
  })
})
