import { http, HttpResponse, delay } from 'msw'
import { db } from './db'
import type { NewTodo } from '../types'

/**
 * MSW request handlers for the /api/todos resource.
 * Shared by the dev server (browser worker), Vitest (node server)
 * and Storybook, so every environment talks to the same "API".
 */

const ARTIFICIAL_LATENCY_MS = import.meta.env?.MODE === 'test' ? 0 : 350

/**
 * URL-driven failure scenarios for e2e tests. The MSW worker handles
 * requests inside the page, so Playwright's network interception never
 * sees them — instead e2e tests opt into failures via a query param:
 *   /?scenario=server-error  → GET /api/todos always fails
 *   /?scenario=flaky         → first GET fails, then recovers (retry demo)
 */
let flakyHasFailed = false
function activeScenario(): string | null {
  if (typeof location === 'undefined') return null
  return new URLSearchParams(location.search).get('scenario')
}

export const handlers = [
  http.get('/api/todos', async () => {
    const scenario = activeScenario()
    if (scenario === 'server-error') {
      return HttpResponse.json({ message: 'Injected failure.' }, { status: 500 })
    }
    if (scenario === 'flaky' && !flakyHasFailed) {
      flakyHasFailed = true
      return HttpResponse.json({ message: 'Injected failure.' }, { status: 500 })
    }
    await delay(ARTIFICIAL_LATENCY_MS)
    return HttpResponse.json(db.list())
  }),

  http.post('/api/todos', async ({ request }) => {
    const body = (await request.json()) as NewTodo
    const title = body.title?.trim()

    // Validation edge cases the tests exercise explicitly.
    if (!title) {
      return HttpResponse.json(
        { message: 'Title is required.' },
        { status: 400 },
      )
    }
    if (title.length > 120) {
      return HttpResponse.json(
        { message: 'Title must be 120 characters or fewer.' },
        { status: 422 },
      )
    }

    await delay(ARTIFICIAL_LATENCY_MS)
    return HttpResponse.json(db.create(title), { status: 201 })
  }),

  http.patch('/api/todos/:id', async ({ params, request }) => {
    const patch = (await request.json()) as { completed?: boolean; title?: string }
    const updated = db.update(String(params.id), patch)
    if (!updated) {
      return HttpResponse.json({ message: 'Todo not found.' }, { status: 404 })
    }
    await delay(ARTIFICIAL_LATENCY_MS)
    return HttpResponse.json(updated)
  }),

  http.delete('/api/todos/:id', async ({ params }) => {
    const removed = db.remove(String(params.id))
    if (!removed) {
      return HttpResponse.json({ message: 'Todo not found.' }, { status: 404 })
    }
    await delay(ARTIFICIAL_LATENCY_MS)
    return HttpResponse.json({ id: String(params.id) })
  }),
]
