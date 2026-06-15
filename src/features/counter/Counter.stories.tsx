import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Counter } from './Counter'

const meta = {
  title: 'Features/Counter',
  component: Counter,
} satisfies Meta<typeof Counter>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Interaction test driving the real Redux store. */
export const IncrementTwice: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Increment' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Increment' }))
    await expect(canvas.getByTestId('counter-value')).toHaveTextContent('2')
  },
}
