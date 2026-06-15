import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextInput } from './TextInput'

const meta = {
  title: 'Components/TextInput',
  component: TextInput,
  tags: ['autodocs'],
} satisfies Meta<typeof TextInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { label: 'New todo', placeholder: 'What needs doing?' },
}

export const WithValue: Story = {
  args: { label: 'Your name', value: 'Ada', readOnly: true },
}

export const WithError: Story = {
  args: {
    label: 'New todo',
    value: '',
    error: 'Please enter a title.',
  },
}
