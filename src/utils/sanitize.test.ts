import { describe, expect, it } from 'vitest'
import { stripHtml, truncate } from './sanitize'

describe('stripHtml', () => {
  it('removes basic HTML tags', () => {
    expect(stripHtml('<p>Hello</p>')).toBe('Hello')
  })

  it('removes nested tags', () => {
    expect(stripHtml('<div><p>Nested</p></div>')).toBe('Nested')
  })

  it('handles empty string', () => {
    expect(stripHtml('')).toBe('')
  })

  it('handles string with no HTML', () => {
    expect(stripHtml('plain text')).toBe('plain text')
  })
})

describe('truncate', () => {
  it('returns full text when under max length', () => {
    expect(truncate('hello', 10)).toBe('hello')
  })

  it('truncates text over max length', () => {
    const result = truncate('hello world this is long', 10)
    expect(result).toHaveLength(11)
    expect(result.endsWith('…')).toBe(true)
  })
})
