import { screen, waitFor, waitForElementToBeRemoved } from '@testing-library/react'
import { delay, http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from '../../mocks/server'
import { renderWithProviders } from '../../test/utils'
import { TodoList } from './TodoList'

async function renderAndWaitForTodos() {
  const utils = renderWithProviders(<TodoList />)
  await screen.findByText('Wire up RTK Query')
  return utils
}

describe('TodoList (component + real store + mock API)', () => {
  it('shows a loading state, then the todos', async () => {
    server.use(
      http.get('/api/todos', async () => {
        await delay(100)
        return HttpResponse.json([])
      }),
    )
    renderWithProviders(<TodoList />)

    expect(screen.getByRole('status')).toHaveTextContent('Loading todos…')
    await waitForElementToBeRemoved(() => screen.queryByRole('status'))
  })

  it('renders the todos from the API with their completed state', async () => {
    await renderAndWaitForTodos()

    expect(screen.getByLabelText('Say hello to the world')).toBeChecked()
    expect(screen.getByLabelText('Wire up RTK Query')).not.toBeChecked()
    expect(screen.getByTestId('remaining-count')).toHaveTextContent(
      '2 items left',
    )
  })

  it('adds a todo through the form', async () => {
    const { user } = await renderAndWaitForTodos()

    await user.type(screen.getByLabelText('New todo'), 'Present the demo')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(await screen.findByText('Present the demo')).toBeInTheDocument()
    expect(screen.getByLabelText('New todo')).toHaveValue('')
    expect(screen.getByTestId('remaining-count')).toHaveTextContent(
      '3 items left',
    )
  })

  it('toggles a todo via its checkbox', async () => {
    const { user } = await renderAndWaitForTodos()

    await user.click(screen.getByLabelText('Wire up RTK Query'))

    await waitFor(() =>
      expect(screen.getByLabelText('Wire up RTK Query')).toBeChecked(),
    )
    expect(screen.getByTestId('remaining-count')).toHaveTextContent(
      '1 item left',
    )
  })

  it('deletes a todo', async () => {
    const { user } = await renderAndWaitForTodos()

    await user.click(
      screen.getByRole('button', { name: 'Delete "Wire up RTK Query"' }),
    )

    await waitForElementToBeRemoved(() =>
      screen.queryByText('Wire up RTK Query'),
    )
  })

  it('filters between all / active / completed', async () => {
    const { user } = await renderAndWaitForTodos()

    await user.click(screen.getByRole('button', { name: 'Completed' }))
    expect(screen.getByText('Say hello to the world')).toBeInTheDocument()
    expect(screen.queryByText('Wire up RTK Query')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Active' }))
    expect(screen.queryByText('Say hello to the world')).not.toBeInTheDocument()
    expect(screen.getByText('Wire up RTK Query')).toBeInTheDocument()
  })

  // Edge case: a filter with no matches shows a useful empty state.
  it('shows an empty state when a filter matches nothing', async () => {
    server.use(http.get('/api/todos', () => HttpResponse.json([])))
    const { user } = renderWithProviders(<TodoList />)
    await screen.findByTestId('empty-state')

    await user.click(screen.getByRole('button', { name: 'Completed' }))
    expect(screen.getByTestId('empty-state')).toHaveTextContent(
      'No completed todos.',
    )
  })

  // Edge case: API failure surfaces an alert and Retry recovers.
  it('shows an error state and recovers on retry', async () => {
    server.use(
      http.get('/api/todos', () =>
        HttpResponse.json({ message: 'boom' }, { status: 500 }),
      ),
    )
    const { user } = renderWithProviders(<TodoList />)

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Something went wrong loading your todos.',
    )

    server.resetHandlers() // the "server" comes back up
    await user.click(screen.getByRole('button', { name: 'Retry' }))

    expect(await screen.findByText('Wire up RTK Query')).toBeInTheDocument()
  })
})
