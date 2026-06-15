import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Checkbox } from './Checkbox'

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { onChange: fn() },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Unchecked: Story = {
  args: { label: 'Wire up RTK Query', checked: false },
}

export const Checked: Story = {
  args: { label: 'Say hello to the world', checked: true },
}

export const LongLabel: Story = {
  args: {
    label:
      'A very long todo title that wraps onto multiple lines to check the layout still holds up',
    checked: false,
  },
}
