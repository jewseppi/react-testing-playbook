import { Button } from '../../components/Button'
import { Checkbox } from '../../components/Checkbox'
import type { Todo } from '../../types'
import { useDeleteTodoMutation, useToggleTodoMutation } from './todosApi'

export function TodoItem({ todo }: { todo: Todo }) {
  const [toggleTodo] = useToggleTodoMutation()
  const [deleteTodo, { isLoading: isDeleting }] = useDeleteTodoMutation()

  return (
    <li
      className={`todo-item ${todo.completed ? 'todo-item--done' : ''}`.trim()}
      data-testid={`todo-${todo.id}`}
    >
      <Checkbox
        label={todo.title}
        checked={todo.completed}
        onChange={() =>
          toggleTodo({ id: todo.id, completed: !todo.completed })
        }
      />
      <Button
        variant="danger"
        size="sm"
        aria-label={`Delete "${todo.title}"`}
        disabled={isDeleting}
        onClick={() => deleteTodo(todo.id)}
      >
        Delete
      </Button>
    </li>
  )
}
