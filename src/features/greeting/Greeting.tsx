import { useState } from 'react'
import { TextInput } from '../../components/TextInput'

/**
 * The "hello world" of the demo: pure local state, no store, no network.
 * First stop for component testing and the simplest Storybook story.
 */
export function Greeting({ initialName = '' }: { initialName?: string }) {
  const [name, setName] = useState(initialName)
  const trimmed = name.trim()
  return (
    <section className="card greeting" aria-labelledby="greeting-heading">
      <h2 id="greeting-heading">
        Hello, {trimmed === '' ? 'World' : trimmed}!
      </h2>
      <TextInput
        label="Your name"
        placeholder="World"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </section>
  )
}
