import { describe, it, expect } from 'vitest'
import { cn, formatDate, formatNumber } from '@/lib/utils'

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('px-4', 'py-2')).toBe('px-4 py-2')
  })

  it('handles conditional classes', () => {
    expect(cn('base', false && 'hidden', 'visible')).toBe('base visible')
  })

  it('handles undefined values', () => {
    expect(cn('a', undefined, 'b')).toBe('a b')
  })
})

describe('formatDate', () => {
  it('formats ISO date string', () => {
    expect(formatDate('2026-06-27T10:00:00Z')).toBe('Jun 27, 2026')
  })

  it('formats Date object', () => {
    expect(formatDate(new Date('2026-01-15'))).toBe('Jan 15, 2026')
  })
})

describe('formatNumber', () => {
  it('formats integer with commas', () => {
    expect(formatNumber(1247)).toBe('1,247')
  })

  it('formats zero', () => {
    expect(formatNumber(0)).toBe('0')
  })
})
