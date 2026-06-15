import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { Button } from '../../components/Button'
import {
  amountAdded,
  decremented,
  incremented,
  reset,
  selectCount,
} from './counterSlice'

/**
 * Plain Redux feature (no network) — the bridge between "hello world"
 * and the RTK Query todo list when teaching store testing.
 */
export function Counter() {
  const count = useAppSelector(selectCount)
  const dispatch = useAppDispatch()

  return (
    <section className="card counter" aria-labelledby="counter-heading">
      <h2 id="counter-heading">Counter</h2>
      <p className="counter__value" data-testid="counter-value">
        {count}
      </p>
      <div className="counter__controls">
        <Button
          variant="secondary"
          aria-label="Decrement"
          onClick={() => dispatch(decremented())}
        >
          −
        </Button>
        <Button aria-label="Increment" onClick={() => dispatch(incremented())}>
          +
        </Button>
        <Button variant="secondary" onClick={() => dispatch(amountAdded(5))}>
          +5
        </Button>
        <Button variant="ghost" onClick={() => dispatch(reset())}>
          Reset
        </Button>
      </div>
    </section>
  )
}
