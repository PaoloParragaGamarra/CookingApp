import { describe, expect, it, vi } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import { useApi } from './useApi'

describe('useApi', () => {
  it('starts with loading state', () => {
    const fetcher = vi.fn().mockResolvedValue('data')
    const { result } = renderHook(() => useApi(fetcher, [], { immediate: false }))
    expect(result.current.isLoading).toBe(false)
    expect(result.current.data).toBeNull()
    expect(result.current.error).toBeNull()
  })

  it('fetches data on mount by default', async () => {
    const fetcher = vi.fn().mockResolvedValue('hello')
    const { result } = renderHook(() => useApi(fetcher))
    expect(result.current.isLoading).toBe(true)
    await waitFor(() => expect(result.current.isLoading).toBe(false))
    expect(result.current.data).toBe('hello')
    expect(result.current.error).toBeNull()
  })

  it('sets error state on failure', async () => {
    const error = new Error('fetch failed')
    const fetcher = vi.fn().mockRejectedValue(error)
    const { result } = renderHook(() => useApi(fetcher))
    await waitFor(() => expect(result.current.isLoading).toBe(false))
    expect(result.current.data).toBeNull()
    expect(result.current.error).toEqual(error)
  })

  it('refetch retries the request', async () => {
    const fetcher = vi.fn().mockResolvedValue('data')
    const { result } = renderHook(() => useApi(fetcher, [], { immediate: false }))
    expect(result.current.data).toBeNull()
    await act(async () => {
      await result.current.refetch()
    })
    expect(result.current.data).toBe('data')
  })

  it('reset clears data and error', async () => {
    const fetcher = vi.fn().mockResolvedValue('data')
    const { result } = renderHook(() => useApi(fetcher, [], { immediate: false }))
    await act(async () => {
      await result.current.refetch()
    })
    expect(result.current.data).toBe('data')
    act(() => result.current.reset())
    expect(result.current.data).toBeNull()
    expect(result.current.error).toBeNull()
  })
})
