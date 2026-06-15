import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { NewTodo, Todo } from '../../types'

/**
 * RTK Query API slice for the todos resource.
 *
 * Demonstrates the patterns we test in the standards session:
 *  - tag-based cache invalidation (addTodo / deleteTodo)
 *  - optimistic cache updates with rollback (toggleTodo)
 *  - error surfaces for edge-case testing
 */
// Resolve against the current origin so the same code works in the
// browser and under Node-based test runners (which require absolute URLs).
const baseUrl = new URL('/api', globalThis.location?.href ?? 'http://localhost').toString()

export const todosApi = createApi({
  reducerPath: 'todosApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  tagTypes: ['Todos'],
  endpoints: (builder) => ({
    getTodos: builder.query<Todo[], void>({
      query: () => '/todos',
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Todos' as const, id })),
              { type: 'Todos', id: 'LIST' },
            ]
          : [{ type: 'Todos', id: 'LIST' }],
    }),

    addTodo: builder.mutation<Todo, NewTodo>({
      query: (body) => ({
        url: '/todos',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Todos', id: 'LIST' }],
    }),

    toggleTodo: builder.mutation<Todo, { id: string; completed: boolean }>({
      query: ({ id, completed }) => ({
        url: `/todos/${id}`,
        method: 'PATCH',
        body: { completed },
      }),
      // Optimistic update: patch the cache immediately, roll back on failure.
      async onQueryStarted({ id, completed }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          todosApi.util.updateQueryData('getTodos', undefined, (draft) => {
            const todo = draft.find((t) => t.id === id)
            if (todo) {
              todo.completed = completed
            }
          }),
        )
        try {
          await queryFulfilled
        } catch {
          patchResult.undo()
        }
      },
    }),

    deleteTodo: builder.mutation<{ id: string }, string>({
      query: (id) => ({
        url: `/todos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: 'Todos', id },
        { type: 'Todos', id: 'LIST' },
      ],
    }),
  }),
})

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useToggleTodoMutation,
  useDeleteTodoMutation,
} = todosApi
