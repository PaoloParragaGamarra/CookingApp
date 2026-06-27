import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import { handlers } from '../../test/mocks/handlers'
import { mealDbApi } from './mealdb'

const server = setupServer(...handlers)

beforeAll(() => server.listen({ onUnhandledRequest: 'warn' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('mealDbApi', () => {
  describe('searchByName', () => {
    it('returns meals when found', async () => {
      const meals = await mealDbApi.searchByName('teriyaki')
      expect(meals).toHaveLength(1)
      expect(meals[0].idMeal).toBe('52772')
      expect(meals[0].strMeal).toBe('Teriyaki Chicken Casserole')
    })

    it('returns empty array when no results', async () => {
      const meals = await mealDbApi.searchByName('nonexistent')
      expect(meals).toEqual([])
    })
  })

  describe('getMealById', () => {
    it('returns meal when found', async () => {
      const meal = await mealDbApi.getMealById('52772')
      expect(meal).not.toBeNull()
      expect(meal!.strMeal).toBe('Teriyaki Chicken Casserole')
    })

    it('returns null when not found', async () => {
      const meal = await mealDbApi.getMealById('99999')
      expect(meal).toBeNull()
    })
  })

  describe('getRandomMeal', () => {
    it('returns a random meal', async () => {
      const meal = await mealDbApi.getRandomMeal()
      expect(meal).not.toBeNull()
      expect(meal!.idMeal).toBe('52772')
    })
  })

  describe('getCategories', () => {
    it('returns category list', async () => {
      const categories = await mealDbApi.getCategories()
      expect(categories).toHaveLength(1)
      expect(categories[0].strCategory).toBe('Chicken')
    })
  })

  describe('filterByCategory', () => {
    it('returns meals for a category', async () => {
      const meals = await mealDbApi.filterByCategory('Chicken')
      expect(meals).toHaveLength(1)
      expect(meals[0].idMeal).toBe('52772')
    })
  })

  describe('listCategories', () => {
    it('returns category names', async () => {
      const categories = await mealDbApi.listCategories()
      expect(categories).toEqual(['Chicken', 'Beef'])
    })
  })

  describe('listAreas', () => {
    it('returns area names', async () => {
      const areas = await mealDbApi.listAreas()
      expect(areas).toEqual(['Japanese', 'Italian'])
    })
  })

  describe('error handling', () => {
    it('throws on network error', async () => {
      server.use(
        http.get('*', () => {
          return HttpResponse.error()
        })
      )
      await expect(mealDbApi.searchByName('teriyaki')).rejects.toThrow()
    })
  })
})
