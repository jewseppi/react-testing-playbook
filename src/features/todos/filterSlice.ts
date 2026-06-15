import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { TodoFilter } from '../../types'

interface FilterState {
  current: TodoFilter
}

const initialState: FilterState = {
  current: 'all',
}

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    filterChanged(state, action: PayloadAction<TodoFilter>) {
      state.current = action.payload
    },
  },
  selectors: {
    selectFilter: (state) => state.current,
  },
})

export const { filterChanged } = filterSlice.actions
export const { selectFilter } = filterSlice.selectors
