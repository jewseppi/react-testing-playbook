import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Greeting } from './Greeting'

describe('Greeting (hello world)', () => {
  it('greets the world by default', () => {
    render(<Greeting />)
    expect(
      screen.getByRole('heading', { name: 'Hello, World!' }),
    ).toBeInTheDocument()
  })

  it('greets the typed name', async () => {
    const user = userEvent.setup()
    render(<Greeting />)

    await user.type(screen.getByLabelText('Your name'), 'Ada')
    expect(
      screen.getByRole('heading', { name: 'Hello, Ada!' }),
    ).toBeInTheDocument()
  })

  // Edge case: whitespace-only input falls back to "World".
  it('ignores whitespace-only names', async () => {
    const user = userEvent.setup()
    render(<Greeting />)

    await user.type(screen.getByLabelText('Your name'), '   ')
    expect(
      screen.getByRole('heading', { name: 'Hello, World!' }),
    ).toBeInTheDocument()
  })
})
