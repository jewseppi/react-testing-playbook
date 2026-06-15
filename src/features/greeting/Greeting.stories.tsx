import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Greeting } from './Greeting'

const meta = {
  title: 'Features/Greeting',
  component: Greeting,
} satisfies Meta<typeof Greeting>

export default meta
type Story = StoryObj<typeof meta>

export const HelloWorld: Story = {}

export const WithName: Story = {
  args: { initialName: 'Ada' },
}

/** Interaction test: runs in the browser via the Interactions panel. */
export const TypeAName: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByLabelText('Your name'), 'Grace')
    await expect(
      canvas.getByRole('heading', { name: 'Hello, Grace!' }),
    ).toBeInTheDocument()
  },
}
