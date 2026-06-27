import { test, expect } from '@playwright/test'

test.describe('Smoke Tests', () => {
  test('home page loads and shows app name', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Savorly/)
  })

  test('navigation bar is visible', async ({ page }) => {
    await page.goto('/')
    const nav = page.locator('header, nav').first()
    await expect(nav).toBeVisible()
  })

  test('search input is accessible', async ({ page }) => {
    await page.goto('/')
    const searchInput = page.locator('input[type="search"], input[placeholder*="Search" i]').first()
    await expect(searchInput).toBeVisible()
  })
})
