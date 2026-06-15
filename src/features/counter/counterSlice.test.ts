import { describe, expect, it } from 'vitest'
import {
  amountAdded,
  counterSlice,
  decremented,
  incremented,
  reset,
  selectCount,
} from './counterSlice'
import { makeStore } from '../../app/store'

const { reducer } = counterSlice

describe('counterSlice (pure reducer tests)', () => {
  it('returns the initial state', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual({ value: 0 })
  })

  it('increments', () => {
    expect(reducer({ value: 1 }, incremented())).toEqual({ value: 2 })
  })

  it('decrements', () => {
    expect(reducer({ value: 2 }, decremented())).toEqual({ value: 1 })
  })

  it('adds an arbitrary amount', () => {
    expect(reducer({ value: 1 }, amountAdded(5))).toEqual({ value: 6 })
  })

  it('resets to zero', () => {
    expect(reducer({ value: 42 }, reset())).toEqual({ value: 0 })
  })

  // Edge case: business rule says the counter can never go negative.
  it('never decrements below zero', () => {
    expect(reducer({ value: 0 }, decremented())).toEqual({ value: 0 })
  })
})

describe('counterSlice (store-level tests)', () => {
  it('selectCount reads the live store value', () => {
    const store = makeStore()
    expect(selectCount(store.getState())).toBe(0)

    store.dispatch(incremented())
    store.dispatch(amountAdded(10))
    expect(selectCount(store.getState())).toBe(11)
  })

  it('honours preloaded state', () => {
    const store = makeStore({ counter: { value: 100 } })
    expect(selectCount(store.getState())).toBe(100)
  })
})
