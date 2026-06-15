import type { Todo } from '../types'

/**
 * Tiny in-memory "database" backing the MSW handlers.
 * Reset between tests via `resetDb()` so every test starts clean.
 */
const seedTodos: Todo[] = [
  {
    id: '1',
    title: 'Say hello to the world',
    completed: true,
    createdAt: '2026-01-05T09:00:00.000Z',
  },
  {
    id: '2',
    title: 'Wire up RTK Query',
    completed: false,
    createdAt: '2026-01-06T10:30:00.000Z',
  },
  {
    id: '3',
    title: 'Write tests that actually catch bugs',
    completed: false,
    createdAt: '2026-01-07T14:15:00.000Z',
  },
]

let todos: Todo[] = structuredClone(seedTodos)
let nextId = 4

export const db = {
  list(): Todo[] {
    return todos
  },
  find(id: string): Todo | undefined {
    return todos.find((t) => t.id === id)
  },
  create(title: string): Todo {
    const todo: Todo = {
      id: String(nextId++),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    todos.push(todo)
    return todo
  },
  update(id: string, patch: Partial<Pick<Todo, 'title' | 'completed'>>): Todo | undefined {
    const todo = this.find(id)
    if (!todo) return undefined
    Object.assign(todo, patch)
    return todo
  },
  remove(id: string): boolean {
    const before = todos.length
    todos = todos.filter((t) => t.id !== id)
    return todos.length < before
  },
}

export function resetDb() {
  todos = structuredClone(seedTodos)
  nextId = 4
}
