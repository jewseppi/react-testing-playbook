import { combineSlices, configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { todosApi } from '../features/todos/todosApi'
import { filterSlice } from '../features/todos/filterSlice'
import { counterSlice } from '../features/counter/counterSlice'

const rootReducer = combineSlices(counterSlice, filterSlice, todosApi)

/**
 * `makeStore` lets every test create a fresh, fully-wired store —
 * the pattern we standardise on instead of exporting a singleton only.
 */
export function makeStore(preloadedState?: Partial<RootState>) {
  const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(todosApi.middleware),
    preloadedState,
  })
  setupListeners(store.dispatch)
  return store
}

export const store = makeStore()

export type RootState = ReturnType<typeof rootReducer>
export type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore['dispatch']
