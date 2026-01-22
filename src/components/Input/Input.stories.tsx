import type { Meta, StoryObj } from '@storybook/preact-vite'
import { useState } from 'preact/hooks'
import { Input } from './Input'

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Floating label text',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text when input is empty',
    },
    helperText: {
      control: 'text',
      description: 'Helper text displayed below the input',
    },
    error: {
      control: 'text',
      description: 'Error message to display',
    },
    success: {
      control: 'boolean',
      description: 'Success state with checkmark',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the input',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Whether the input takes full width',
    },
    required: {
      control: 'boolean',
      description: 'Marks the field as required',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the input',
    },
    showClearIcon: {
      control: 'boolean',
      description: 'Show clear icon on the right',
    },
  },
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: {
    label: 'Input label',
    required: true,
  },
}

export const WithValue: Story = {
  args: {
    label: 'Label',
    value: 'Placeholder',
    required: true,
  },
}

export const WithError: Story = {
  args: {
    label: 'Label',
    value: 'Placeholder',
    error: 'Error message',
    required: true,
  },
}

export const Success: Story = {
  args: {
    label: 'Label',
    value: 'Placeholder',
    success: true,
    required: true,
  },
}

export const Disabled: Story = {
  args: {
    label: 'Input label',
    disabled: true,
    required: true,
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Label',
    helperText: 'This is helper text',
  },
}

export const Small: Story = {
  args: {
    label: 'Small Input',
    size: 'sm',
    required: true,
  },
}

export const Large: Story = {
  args: {
    label: 'Large Input',
    size: 'lg',
    required: true,
  },
}

export const FullWidth: Story = {
  args: {
    label: 'Full Width Input',
    fullWidth: true,
    required: true,
  },
}

// Interactive example with state
function InteractiveInput() {
  const [value, setValue] = useState('')

  return (
    <div className="max-w-md">
      <Input
        label="Label"
        value={value}
        onChange={(e) => setValue((e.target as HTMLInputElement).value)}
        onClear={() => setValue('')}
        required
      />
      {value && (
        <p className="mt-4 text-(--text-colour-body)">
          Value: <strong>{value}</strong>
        </p>
      )}
    </div>
  )
}

export const Interactive: Story = {
  render: () => <InteractiveInput />,
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-6">
      <div className="grid grid-cols-[100px_280px] gap-4 items-center">
        <span className="text-(--text-colour-passive) text-sm">Default</span>
        <Input label="Input label" required />
      </div>
      <div className="grid grid-cols-[100px_280px] gap-4 items-center">
        <span className="text-(--text-colour-passive) text-sm">Focus</span>
        <Input label="Label" required />
      </div>
      <div className="grid grid-cols-[100px_280px] gap-4 items-center">
        <span className="text-(--text-colour-passive) text-sm">Filled</span>
        <Input label="Label" value="Placeholder" required />
      </div>
      <div className="grid grid-cols-[100px_280px] gap-4 items-center">
        <span className="text-(--text-colour-passive) text-sm">Disabled</span>
        <Input label="Label" value="Input label" disabled required />
      </div>
      <div className="grid grid-cols-[100px_280px] gap-4 items-center">
        <span className="text-(--text-colour-passive) text-sm">Error</span>
        <Input label="Label" value="Placeholder" error="error" required />
      </div>
      <div className="grid grid-cols-[100px_280px] gap-4 items-center">
        <span className="text-(--text-colour-passive) text-sm">Success</span>
        <Input label="Label" value="Placeholder" success required />
      </div>
    </div>
  ),
}

