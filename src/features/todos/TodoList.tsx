import { useAppSelector } from '../../app/hooks'
import { AddTodoForm } from './AddTodoForm'
import { FilterBar } from './FilterBar'
import { TodoItem } from './TodoItem'
import { selectFilter } from './filterSlice'
import { useGetTodosQuery } from './todosApi'

export function TodoList() {
  const filter = useAppSelector(selectFilter)
  const { data: todos, isLoading, isError, refetch } = useGetTodosQuery()

  const visible = (todos ?? []).filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const remaining = (todos ?? []).filter((t) => !t.completed).length

  return (
    <section className="card todos" aria-labelledby="todos-heading">
      <h2 id="todos-heading">Todos</h2>
      <AddTodoForm />
      <FilterBar />

      {isLoading && (
        <p className="todos__status" role="status">
          Loading todos…
        </p>
      )}

      {isError && (
        <div className="todos__status todos__status--error" role="alert">
          <p>Something went wrong loading your todos.</p>
          <button className="btn btn--secondary btn--sm" onClick={() => refetch()}>
            Retry
          </button>
        </div>
      )}

      {!isLoading && !isError && visible.length === 0 && (
        <p className="todos__status" data-testid="empty-state">
          {filter === 'all'
            ? 'Nothing to do. Enjoy your day! 🎉'
            : `No ${filter} todos.`}
        </p>
      )}

      {visible.length > 0 && (
        <ul className="todo-list">
          {visible.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}

      {!isLoading && !isError && (
        <p className="todos__footer" data-testid="remaining-count">
          {remaining} item{remaining === 1 ? '' : 's'} left
        </p>
      )}
    </section>
  )
}
