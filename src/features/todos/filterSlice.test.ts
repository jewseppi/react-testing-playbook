import { describe, expect, it } from 'vitest'
import { filterChanged, filterSlice, selectFilter } from './filterSlice'
import { makeStore } from '../../app/store'

describe('filterSlice', () => {
  it('defaults to "all"', () => {
    expect(filterSlice.reducer(undefined, { type: 'unknown' })).toEqual({
      current: 'all',
    })
  })

  it('changes the active filter', () => {
    const store = makeStore()
    store.dispatch(filterChanged('completed'))
    expect(selectFilter(store.getState())).toBe('completed')

    store.dispatch(filterChanged('active'))
    expect(selectFilter(store.getState())).toBe('active')
  })
})
