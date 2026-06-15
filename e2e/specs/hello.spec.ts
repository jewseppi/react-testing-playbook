import { expect, test } from '@playwright/test'

test.describe('Hello world basics', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('renders the app shell', async ({ page }) => {
    await expect(page).toHaveTitle(/Hello Quality/)
    await expect(
      page.getByRole('heading', { name: 'Hello Quality 👋' }),
    ).toBeVisible()
  })

  test('greets the visitor by name', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Hello, World!' }),
    ).toBeVisible()

    await page.getByLabel('Your name').fill('Grace')

    await expect(
      page.getByRole('heading', { name: 'Hello, Grace!' }),
    ).toBeVisible()
  })

  test('counter increments, adds five and resets', async ({ page }) => {
    const value = page.getByTestId('counter-value')
    await expect(value).toHaveText('0')

    await page.getByRole('button', { name: 'Increment' }).click()
    await page.getByRole('button', { name: '+5' }).click()
    await expect(value).toHaveText('6')

    await page.getByRole('button', { name: 'Reset' }).click()
    await expect(value).toHaveText('0')
  })

  test('counter never goes below zero (edge case)', async ({ page }) => {
    const value = page.getByTestId('counter-value')
    await page.getByRole('button', { name: 'Decrement' }).click()
    await page.getByRole('button', { name: 'Decrement' }).click()
    await expect(value).toHaveText('0')
  })
})
