import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../../components/Button'
import { TextInput } from '../../components/TextInput'
import { useAddTodoMutation } from './todosApi'

export const MAX_TITLE_LENGTH = 120

export function AddTodoForm() {
  const [title, setTitle] = useState('')
  const [error, setError] = useState<string | undefined>()
  const [addTodo, { isLoading }] = useAddTodoMutation()

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = title.trim()

    if (!trimmed) {
      setError('Please enter a title.')
      return
    }
    if (trimmed.length > MAX_TITLE_LENGTH) {
      setError(`Keep it under ${MAX_TITLE_LENGTH} characters.`)
      return
    }

    try {
      await addTodo({ title: trimmed }).unwrap()
      setTitle('')
      setError(undefined)
    } catch {
      setError('Could not save the todo. Please try again.')
    }
  }

  return (
    <form className="add-todo" onSubmit={handleSubmit} noValidate>
      <TextInput
        label="New todo"
        placeholder="What needs doing?"
        value={title}
        error={error}
        onChange={(e) => {
          setTitle(e.target.value)
          if (error) setError(undefined)
        }}
      />
      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Adding…' : 'Add'}
      </Button>
    </form>
  )
}
