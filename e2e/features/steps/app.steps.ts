import { expect } from '@playwright/test'
import { createBdd } from 'playwright-bdd'

const { Given, When, Then } = createBdd()

// --- Navigation -----------------------------------------------------------

Given('I open the app', async ({ page }) => {
  await page.goto('/')
})

Given('the todo list has loaded', async ({ page }) => {
  await expect(page.getByText('Wire up RTK Query')).toBeVisible()
})

// --- Greeting -------------------------------------------------------------

When('I enter my name {string}', async ({ page }, name: string) => {
  await page.getByLabel('Your name').fill(name)
})

Then('I see the greeting {string}', async ({ page }, greeting: string) => {
  await expect(page.getByRole('heading', { name: greeting })).toBeVisible()
})

// --- Todos ----------------------------------------------------------------

When('I add a todo called {string}', async ({ page }, title: string) => {
  await page.getByLabel('New todo').fill(title)
  await page.getByRole('button', { name: 'Add', exact: true }).click()
})

When('I complete the todo {string}', async ({ page }, title: string) => {
  // click(), not check(): the checkbox is controlled, so its state flips on
  // the Redux round-trip — check()'s immediate post-click verification races it.
  await page.getByRole('checkbox', { name: title }).click()
})

When('I delete the todo {string}', async ({ page }, title: string) => {
  await page.getByRole('button', { name: `Delete "${title}"` }).click()
})

When('I filter by {string}', async ({ page }, filter: string) => {
  await page.getByRole('button', { name: filter, exact: true }).click()
})

Then('I see {int} todos', async ({ page }, count: number) => {
  await expect(page.getByRole('listitem')).toHaveCount(count)
})

Then('I see the todo {string}', async ({ page }, title: string) => {
  await expect(page.getByText(title)).toBeVisible()
})

Then('I do not see the todo {string}', async ({ page }, title: string) => {
  await expect(page.getByText(title)).toBeHidden()
})

Then('the todo {string} is completed', async ({ page }, title: string) => {
  await expect(page.getByRole('checkbox', { name: title })).toBeChecked()
})

Then(
  'the remaining count reads {string}',
  async ({ page }, text: string) => {
    await expect(page.getByTestId('remaining-count')).toHaveText(text)
  },
)

Then(
  'I see the validation message {string}',
  async ({ page }, message: string) => {
    await expect(page.getByRole('alert')).toHaveText(message)
  },
)
