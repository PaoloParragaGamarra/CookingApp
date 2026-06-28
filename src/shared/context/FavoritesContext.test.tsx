import { describe, expect, it, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useFavorites } from './useFavoritesContext'
import { FavoritesProvider } from './FavoritesContext'
import type { FavoriteRecipe } from './FavoritesContextDef'

const mockRecipe: FavoriteRecipe = {
  id: '1',
  name: 'Test Recipe',
  image: 'test.jpg',
  category: 'Chicken',
  area: 'Japanese',
  savedAt: Date.now(),
}

const mockRecipe2: FavoriteRecipe = {
  id: '2',
  name: 'Test Recipe 2',
  image: 'test2.jpg',
  category: 'Beef',
  area: 'Italian',
  savedAt: Date.now(),
}

function setup() {
  return renderHook(() => useFavorites(), { wrapper: FavoritesProvider })
}

describe('FavoritesContext', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('starts with empty favorites', () => {
    const { result } = setup()
    expect(result.current.favorites).toEqual([])
    expect(result.current.favoritesCount).toBe(0)
  })

  it('adds a favorite', () => {
    const { result } = setup()
    act(() => result.current.addFavorite(mockRecipe))
    expect(result.current.favorites).toHaveLength(1)
    expect(result.current.favorites[0].name).toBe('Test Recipe')
    expect(result.current.favoritesCount).toBe(1)
  })

  it('does not add duplicate favorites', () => {
    const { result } = setup()
    act(() => result.current.addFavorite(mockRecipe))
    act(() => result.current.addFavorite(mockRecipe))
    expect(result.current.favorites).toHaveLength(1)
  })

  it('removes a favorite', () => {
    const { result } = setup()
    act(() => result.current.addFavorite(mockRecipe))
    act(() => result.current.removeFavorite('1'))
    expect(result.current.favorites).toHaveLength(0)
    expect(result.current.favoritesCount).toBe(0)
  })

  it('toggles favorite on and off', () => {
    const { result } = setup()
    act(() => result.current.toggleFavorite(mockRecipe))
    expect(result.current.isFavorite('1')).toBe(true)
    act(() => result.current.toggleFavorite(mockRecipe))
    expect(result.current.isFavorite('1')).toBe(false)
  })

  it('checks if recipe is a favorite', () => {
    const { result } = setup()
    expect(result.current.isFavorite('1')).toBe(false)
    act(() => result.current.addFavorite(mockRecipe))
    expect(result.current.isFavorite('1')).toBe(true)
    expect(result.current.isFavorite('2')).toBe(false)
  })

  it('clears all favorites', () => {
    const { result } = setup()
    act(() => result.current.addFavorite(mockRecipe))
    act(() => result.current.addFavorite(mockRecipe2))
    expect(result.current.favoritesCount).toBe(2)
    act(() => result.current.clearFavorites())
    expect(result.current.favorites).toEqual([])
    expect(result.current.favoritesCount).toBe(0)
  })

  it('persists favorites to localStorage', () => {
    const { result } = setup()
    act(() => result.current.addFavorite(mockRecipe))
    const saved = JSON.parse(localStorage.getItem('savorly_favorites') || '[]')
    expect(saved).toHaveLength(1)
    expect(saved[0].id).toBe('1')
  })

  it('throws when used outside provider', () => {
    expect(() => renderHook(() => useFavorites())).toThrow(
      'useFavorites must be used within a FavoritesProvider'
    )
  })
})
