import { delay, http, HttpResponse } from 'msw'
import { describe, expect, it, vi } from 'vitest'
import { makeStore } from '../../app/store'
import { server } from '../../mocks/server'
import { todosApi } from './todosApi'

/**
 * Store-level RTK Query tests: no components, no DOM. We dispatch the
 * generated thunks directly and assert on the cache slice — this is how
 * we test caching behaviour, tag invalidation, and optimistic updates.
 */

const selectTodos = todosApi.endpoints.getTodos.select()

describe('todosApi: queries and cache state', () => {
  it('getTodos populates the cache', async () => {
    const store = makeStore()

    await store.dispatch(todosApi.endpoints.getTodos.initiate())

    const cached = selectTodos(store.getState())
    expect(cached.isSuccess).toBe(true)
    expect(cached.data).toHaveLength(3)
    expect(cached.data?.[0]).toMatchObject({
      id: '1',
      title: 'Say hello to the world',
      completed: true,
    })
  })

  it('getTodos surfaces server errors in the cache', async () => {
    server.use(
      http.get('/api/todos', () =>
        HttpResponse.json({ message: 'boom' }, { status: 500 }),
      ),
    )
    const store = makeStore()

    await store.dispatch(todosApi.endpoints.getTodos.initiate())

    const cached = selectTodos(store.getState())
    expect(cached.isError).toBe(true)
    expect(cached.error).toMatchObject({ status: 500 })
  })

  it('serves a second subscriber from the cache without refetching', async () => {
    let hits = 0
    server.use(
      http.get('/api/todos', () => {
        hits += 1
        return HttpResponse.json([])
      }),
    )
    const store = makeStore()

    await store.dispatch(todosApi.endpoints.getTodos.initiate())
    await store.dispatch(todosApi.endpoints.getTodos.initiate())

    expect(hits).toBe(1)
  })
})

describe('todosApi: tag invalidation', () => {
  it('addTodo invalidates the list and triggers a refetch', async () => {
    const store = makeStore()
    // Keep an active subscription so invalidation actually refetches.
    store.dispatch(todosApi.endpoints.getTodos.initiate())
    await vi.waitFor(() =>
      expect(selectTodos(store.getState()).isSuccess).toBe(true),
    )

    await store
      .dispatch(todosApi.endpoints.addTodo.initiate({ title: 'Ship the demo' }))
      .unwrap()

    await vi.waitFor(() => {
      const titles = selectTodos(store.getState()).data?.map((t) => t.title)
      expect(titles).toContain('Ship the demo')
    })
  })

  it('deleteTodo invalidates the list and the item disappears', async () => {
    const store = makeStore()
    store.dispatch(todosApi.endpoints.getTodos.initiate())
    await vi.waitFor(() =>
      expect(selectTodos(store.getState()).data).toHaveLength(3),
    )

    await store.dispatch(todosApi.endpoints.deleteTodo.initiate('2')).unwrap()

    await vi.waitFor(() => {
      const ids = selectTodos(store.getState()).data?.map((t) => t.id)
      expect(ids).toEqual(['1', '3'])
    })
  })
})

describe('todosApi: optimistic updates', () => {
  it('toggleTodo patches the cache before the server responds', async () => {
    // Slow the server down so we can observe the optimistic window.
    server.use(
      http.patch('/api/todos/:id', async () => {
        await delay(150)
        return HttpResponse.json({
          id: '2',
          title: 'Wire up RTK Query',
          completed: true,
          createdAt: '2026-01-06T10:30:00.000Z',
        })
      }),
    )
    const store = makeStore()
    store.dispatch(todosApi.endpoints.getTodos.initiate())
    await vi.waitFor(() =>
      expect(selectTodos(store.getState()).isSuccess).toBe(true),
    )

    const mutation = store.dispatch(
      todosApi.endpoints.toggleTodo.initiate({ id: '2', completed: true }),
    )

    // Cache is already updated while the request is still in flight.
    const inFlight = selectTodos(store.getState()).data?.find((t) => t.id === '2')
    expect(inFlight?.completed).toBe(true)

    await mutation
  })

  it('rolls the cache back when the server rejects the toggle', async () => {
    server.use(
      http.patch('/api/todos/:id', () =>
        HttpResponse.json({ message: 'nope' }, { status: 500 }),
      ),
    )
    const store = makeStore()
    store.dispatch(todosApi.endpoints.getTodos.initiate())
    await vi.waitFor(() =>
      expect(selectTodos(store.getState()).isSuccess).toBe(true),
    )

    await store.dispatch(
      todosApi.endpoints.toggleTodo.initiate({ id: '2', completed: true }),
    )

    const after = selectTodos(store.getState()).data?.find((t) => t.id === '2')
    expect(after?.completed).toBe(false)
  })
})
