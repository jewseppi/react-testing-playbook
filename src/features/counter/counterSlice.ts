import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface CounterState {
  value: number
}

const initialState: CounterState = {
  value: 0,
}

/**
 * Classic Redux slice — the simplest possible target for pure
 * reducer/selector unit tests in the standards session.
 */
export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    incremented(state) {
      state.value += 1
    },
    decremented(state) {
      // Business rule for edge-case tests: the counter never goes below zero.
      state.value = Math.max(0, state.value - 1)
    },
    reset(state) {
      state.value = 0
    },
    amountAdded(state, action: PayloadAction<number>) {
      state.value += action.payload
    },
  },
  selectors: {
    selectCount: (state) => state.value,
  },
})

export const { incremented, decremented, reset, amountAdded } =
  counterSlice.actions
export const { selectCount } = counterSlice.selectors
