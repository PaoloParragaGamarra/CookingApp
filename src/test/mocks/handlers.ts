import { http, HttpResponse } from 'msw'
import type { MealDBMeal } from '../../services/api/types'

const BASE = 'https://www.themealdb.com/api/json/v1/1'

function createMockMeal(overrides?: Partial<MealDBMeal>): MealDBMeal {
  const meal: Record<string, string | null> = {
    idMeal: '52772',
    strMeal: 'Teriyaki Chicken Casserole',
    strDrinkAlternate: null,
    strCategory: 'Chicken',
    strArea: 'Japanese',
    strInstructions: 'Preheat oven to 350.\nCook chicken.\nAdd sauce.',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
    strTags: 'Meat,Casserole',
    strYoutube: 'https://www.youtube.com/watch?v=4aZr5hZXP_s',
    strSource: null,
    strImageSource: null,
    strCreativeCommonsConfirmed: null,
    dateModified: null,
    strIngredient1: 'soy sauce',
    strIngredient2: 'chicken',
    strMeasure1: '3 tbs',
    strMeasure2: '2 lbs',
  }
  for (let i = 3; i <= 20; i++) {
    meal[`strIngredient${i}`] = null
    meal[`strMeasure${i}`] = null
  }
  return { ...meal, ...overrides } as unknown as MealDBMeal
}

const mockMeal = createMockMeal()

export const handlers = [
  http.get(`${BASE}/search.php`, ({ request }) => {
    const url = new URL(request.url)
    const s = url.searchParams.get('s')
    if (s && s.toLowerCase() === 'teriyaki') {
      return HttpResponse.json({ meals: [mockMeal] })
    }
    if (s === 'nonexistent') {
      return HttpResponse.json({ meals: null })
    }
    return HttpResponse.json({ meals: null })
  }),

  http.get(`${BASE}/lookup.php`, ({ request }) => {
    const url = new URL(request.url)
    const id = url.searchParams.get('i')
    if (id === '52772') {
      return HttpResponse.json({ meals: [mockMeal] })
    }
    return HttpResponse.json({ meals: null })
  }),

  http.get(`${BASE}/random.php`, () => {
    return HttpResponse.json({ meals: [mockMeal] })
  }),

  http.get(`${BASE}/categories.php`, () => {
    return HttpResponse.json({
      categories: [
        {
          idCategory: '1',
          strCategory: 'Chicken',
          strCategoryThumb: '',
          strCategoryDescription: 'Chicken dishes',
        },
      ],
    })
  }),

  http.get(`${BASE}/filter.php`, ({ request }) => {
    const url = new URL(request.url)
    const category = url.searchParams.get('c')
    if (category) {
      return HttpResponse.json({
        meals: [{ idMeal: '52772', strMeal: 'Teriyaki Chicken Casserole', strMealThumb: '' }],
      })
    }
    return HttpResponse.json({ meals: null })
  }),

  http.get(`${BASE}/list.php`, ({ request }) => {
    const url = new URL(request.url)
    if (url.searchParams.get('c') === 'list') {
      return HttpResponse.json({ meals: [{ strCategory: 'Chicken' }, { strCategory: 'Beef' }] })
    }
    if (url.searchParams.get('a') === 'list') {
      return HttpResponse.json({ meals: [{ strArea: 'Japanese' }, { strArea: 'Italian' }] })
    }
    return HttpResponse.json({ meals: null })
  }),
]
