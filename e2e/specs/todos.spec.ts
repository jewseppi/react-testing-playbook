import { expect, test } from '@playwright/test'

test.describe('Todo list', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    // Wait for the mock API round-trip to finish.
    await expect(page.getByText('Wire up RTK Query')).toBeVisible()
  })

  test('shows the seeded todos with their completed state', async ({ page }) => {
    await expect(page.getByRole('checkbox', { name: 'Say hello to the world' })).toBeChecked()
    await expect(page.getByRole('checkbox', { name: 'Wire up RTK Query' })).not.toBeChecked()
    await expect(page.getByTestId('remaining-count')).toHaveText('2 items left')
  })

  test('adds a todo', async ({ page }) => {
    await page.getByLabel('New todo').fill('Demo Playwright to the team')
    await page.getByRole('button', { name: 'Add', exact: true }).click()

    await expect(page.getByText('Demo Playwright to the team')).toBeVisible()
    await expect(page.getByLabel('New todo')).toHaveValue('')
    await expect(page.getByTestId('remaining-count')).toHaveText('3 items left')
  })

  test('completes a todo (optimistic UI)', async ({ page }) => {
    // click(), not check(): the controlled checkbox flips on the Redux
    // round-trip, racing check()'s immediate post-click verification.
    await page.getByRole('checkbox', { name: 'Wire up RTK Query' }).click()

    // The checkbox flips immediately — before the 350ms mock latency elapses —
    // because the RTK Query cache is patched optimistically.
    await expect(page.getByRole('checkbox', { name: 'Wire up RTK Query' })).toBeChecked()
    await expect(page.getByTestId('remaining-count')).toHaveText('1 item left')
  })

  test('deletes a todo', async ({ page }) => {
    await page
      .getByRole('button', { name: 'Delete "Wire up RTK Query"' })
      .click()

    await expect(page.getByText('Wire up RTK Query')).toBeHidden()
    await expect(page.getByTestId('remaining-count')).toHaveText('1 item left')
  })

  test('filters todos', async ({ page }) => {
    await page.getByRole('button', { name: 'Completed' }).click()
    await expect(page.getByText('Say hello to the world')).toBeVisible()
    await expect(page.getByText('Wire up RTK Query')).toBeHidden()

    await page.getByRole('button', { name: 'Active' }).click()
    await expect(page.getByText('Say hello to the world')).toBeHidden()
    await expect(page.getByText('Wire up RTK Query')).toBeVisible()
  })

  test('rejects an empty submission (edge case)', async ({ page }) => {
    await page.getByRole('button', { name: 'Add', exact: true }).click()
    await expect(page.getByRole('alert')).toHaveText('Please enter a title.')
  })
})

test.describe('Todo list failure modes', () => {
  test('shows an error state when the API is down', async ({ page }) => {
    await page.goto('/?scenario=server-error')

    await expect(page.getByRole('alert')).toContainText(
      'Something went wrong loading your todos.',
    )
  })

  test('recovers via Retry after a transient failure', async ({ page }) => {
    await page.goto('/?scenario=flaky')

    await expect(page.getByRole('alert')).toBeVisible()
    await page.getByRole('button', { name: 'Retry' }).click()

    await expect(page.getByText('Wire up RTK Query')).toBeVisible()
    await expect(page.getByRole('alert')).toBeHidden()
  })
})
