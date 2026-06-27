import { describe, expect, it, beforeEach } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { useLocalStorage } from './useLocalStorage'

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns initial value when no stored value exists', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'default'))
    expect(result.current[0]).toBe('default')
  })

  it('sets and reads a string value', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', ''))
    act(() => result.current[1]('stored value'))
    expect(result.current[0]).toBe('stored value')
    expect(localStorage.getItem('test-key')).toBe('"stored value"')
  })

  it('sets and reads a number value', () => {
    const { result } = renderHook(() => useLocalStorage('num-key', 0))
    act(() => result.current[1](42))
    expect(result.current[0]).toBe(42)
  })

  it('sets and reads an object value', () => {
    const { result } = renderHook(() => useLocalStorage('obj-key', {} as Record<string, string>))
    act(() => result.current[1]({ hello: 'world' }))
    expect(result.current[0]).toEqual({ hello: 'world' })
  })

  it('supports functional updates', () => {
    const { result } = renderHook(() => useLocalStorage('counter', 0))
    act(() => result.current[1](prev => prev + 1))
    expect(result.current[0]).toBe(1)
    act(() => result.current[1](prev => prev + 1))
    expect(result.current[0]).toBe(2)
  })

  it('removes value and restores initial', () => {
    const { result } = renderHook(() => useLocalStorage('removable', 'toremove'))
    act(() => result.current[1]('keep'))
    expect(result.current[0]).toBe('keep')
    act(() => result.current[2]())
    expect(result.current[0]).toBe('toremove')
    expect(localStorage.getItem('removable')).toBeNull()
  })
})
