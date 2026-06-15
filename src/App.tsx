import { Counter } from './features/counter/Counter'
import { Greeting } from './features/greeting/Greeting'
import { TodoList } from './features/todos/TodoList'

export function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1>Hello Quality 👋</h1>
        <p className="app__tagline">
          A tiny app with just enough surface area to demonstrate Vitest,
          Storybook and Playwright — properly.
        </p>
      </header>
      <main className="app__main">
        <Greeting />
        <Counter />
        <TodoList />
      </main>
      <footer className="app__footer">
        <p>react-testing-playbook · corporate testing standards demo</p>
      </footer>
    </div>
  )
}
