import type { Meta, StoryObj } from '@storybook/react-vite'
import { delay, http, HttpResponse } from 'msw'
import { TodoList } from './TodoList'

/**
 * The whole feature — RTK Query, MSW and the store working together.
 * Per-story MSW overrides give us instant empty / error / loading states
 * that are hard to reach by clicking around the real app.
 */
const meta = {
  title: 'Features/TodoList',
  component: TodoList,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof TodoList>

export default meta
type Story = StoryObj<typeof meta>

/** Uses the shared seed handlers from src/mocks/handlers.ts. */
export const Default: Story = {}

export const Empty: Story = {
  parameters: {
    msw: {
      handlers: [http.get('/api/todos', () => HttpResponse.json([]))],
    },
  },
}

export const ServerError: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/todos', () =>
          HttpResponse.json({ message: 'boom' }, { status: 500 }),
        ),
      ],
    },
  },
}

export const SlowNetwork: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/todos', async () => {
          await delay('infinite')
          return HttpResponse.json([])
        }),
      ],
    },
  },
}
