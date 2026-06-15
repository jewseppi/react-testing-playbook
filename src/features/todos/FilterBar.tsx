import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { Button } from '../../components/Button'
import type { TodoFilter } from '../../types'
import { filterChanged, selectFilter } from './filterSlice'

const FILTERS: { value: TodoFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

export function FilterBar() {
  const current = useAppSelector(selectFilter)
  const dispatch = useAppDispatch()

  return (
    <div className="filter-bar" role="group" aria-label="Filter todos">
      {FILTERS.map(({ value, label }) => (
        <Button
          key={value}
          size="sm"
          variant={current === value ? 'primary' : 'ghost'}
          aria-pressed={current === value}
          onClick={() => dispatch(filterChanged(value))}
        >
          {label}
        </Button>
      ))}
    </div>
  )
}
