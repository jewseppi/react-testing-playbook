import { screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from '../../mocks/server'
import { renderWithProviders } from '../../test/utils'
import { AddTodoForm, MAX_TITLE_LENGTH } from './AddTodoForm'

describe('AddTodoForm validation edge cases', () => {
  it('rejects an empty title without calling the API', async () => {
    let called = false
    server.use(
      http.post('/api/todos', () => {
        called = true
        return HttpResponse.json({}, { status: 201 })
      }),
    )
    const { user } = renderWithProviders(<AddTodoForm />)

    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a title.')
    expect(called).toBe(false)
  })

  it('rejects a whitespace-only title', async () => {
    const { user } = renderWithProviders(<AddTodoForm />)

    await user.type(screen.getByLabelText('New todo'), '    ')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a title.')
  })

  it(`rejects titles longer than ${MAX_TITLE_LENGTH} characters`, async () => {
    const { user } = renderWithProviders(<AddTodoForm />)

    const longTitle = 'x'.repeat(MAX_TITLE_LENGTH + 1)
    await user.click(screen.getByLabelText('New todo'))
    await user.paste(longTitle)
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      `Keep it under ${MAX_TITLE_LENGTH} characters.`,
    )
  })

  it('clears the error as soon as the user types again', async () => {
    const { user } = renderWithProviders(<AddTodoForm />)

    await user.click(screen.getByRole('button', { name: 'Add' }))
    expect(screen.getByRole('alert')).toBeInTheDocument()

    await user.type(screen.getByLabelText('New todo'), 'a')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('surfaces a friendly message when the server rejects the todo', async () => {
    server.use(
      http.post('/api/todos', () =>
        HttpResponse.json({ message: 'nope' }, { status: 500 }),
      ),
    )
    const { user } = renderWithProviders(<AddTodoForm />)

    await user.type(screen.getByLabelText('New todo'), 'Doomed todo')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Could not save the todo. Please try again.',
    )
    // The user's input is preserved so they can retry.
    expect(screen.getByLabelText('New todo')).toHaveValue('Doomed todo')
  })
})
