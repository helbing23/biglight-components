import type { Meta, StoryObj } from '@storybook/preact-vite'
import { useState } from 'preact/hooks'
import { Dropdown } from './Dropdown'
import type { DropdownOption } from './Dropdown'

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text displayed above the dropdown',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text when no option is selected',
    },
    helperText: {
      control: 'text',
      description: 'Helper text displayed below the dropdown',
    },
    error: {
      control: 'text',
      description: 'Error message to display',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the dropdown',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Whether the dropdown takes full width',
    },
    required: {
      control: 'boolean',
      description: 'Marks the field as required',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the dropdown',
    },
  },
}

export default meta
type Story = StoryObj<typeof Dropdown>

const sampleOptions: DropdownOption[] = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
]

const countryOptions: DropdownOption[] = [
  { value: 'uk', label: 'United Kingdom' },
  { value: 'us', label: 'United States' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
]

const customerTypeOptions: DropdownOption[] = [
  { value: 'retail', label: 'Retail Store Owner' },
  { value: 'convenience', label: 'Convenience Shop' },
  { value: 'hospitality', label: 'Hospitality' },
  { value: 'catering', label: 'Catering & Events' },
  { value: 'online', label: 'Online/Delivery Only' },
]

export const Default: Story = {
  args: {
    label: 'Select an option',
    options: sampleOptions,
    placeholder: 'Choose...',
  },
}

export const WithSelectedValue: Story = {
  args: {
    label: 'Select an option',
    options: sampleOptions,
    value: 'option2',
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Country',
    options: countryOptions,
    placeholder: 'Select your country',
    helperText: 'This helps us personalize your experience',
  },
}

export const WithError: Story = {
  args: {
    label: 'Country',
    options: countryOptions,
    placeholder: 'Select your country',
    error: 'Please select a country',
  },
}

export const Required: Story = {
  args: {
    label: 'Country',
    options: countryOptions,
    placeholder: 'Select your country',
    required: true,
  },
}

export const Disabled: Story = {
  args: {
    label: 'Country',
    options: countryOptions,
    value: 'uk',
    disabled: true,
  },
}

export const WithDisabledOptions: Story = {
  args: {
    label: 'Select an option',
    options: [
      { value: 'option1', label: 'Available Option 1' },
      { value: 'option2', label: 'Disabled Option', disabled: true },
      { value: 'option3', label: 'Available Option 2' },
      { value: 'option4', label: 'Also Disabled', disabled: true },
      { value: 'option5', label: 'Available Option 3' },
    ],
    placeholder: 'Choose...',
  },
}

export const Small: Story = {
  args: {
    label: 'Small Dropdown',
    options: sampleOptions,
    size: 'sm',
  },
}

export const Large: Story = {
  args: {
    label: 'Large Dropdown',
    options: sampleOptions,
    size: 'lg',
  },
}

export const FullWidth: Story = {
  args: {
    label: 'Full Width Dropdown',
    options: countryOptions,
    fullWidth: true,
  },
}

// Interactive example with state
function InteractiveDropdown() {
  const [value, setValue] = useState<string>('')

  return (
    <div className="max-w-md">
      <Dropdown
        label="Select your country"
        options={countryOptions}
        value={value}
        onChange={setValue}
        placeholder="Choose a country..."
        fullWidth
      />
      {value && (
        <p className="mt-4 text-(--text-colour-body)">
          Selected: <strong>{countryOptions.find(o => o.value === value)?.label}</strong>
        </p>
      )}
    </div>
  )
}

export const Interactive: Story = {
  render: () => <InteractiveDropdown />,
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-6">
      <div className="grid grid-cols-[100px_280px] gap-4 items-center">
        <span className="text-(--text-colour-passive) text-sm">Default</span>
        <Dropdown
          label="Label"
          options={customerTypeOptions}
          required
        />
      </div>
      <div className="grid grid-cols-[100px_280px] gap-4 items-center">
        <span className="text-(--text-colour-passive) text-sm">Focus</span>
        <Dropdown
          label="Label"
          options={customerTypeOptions}
          required
        />
      </div>
      <div className="grid grid-cols-[100px_280px] gap-4 items-center">
        <span className="text-(--text-colour-passive) text-sm">Selected</span>
        <Dropdown
          label="Label"
          options={customerTypeOptions}
          value="retail"
          required
        />
      </div>
      <div className="grid grid-cols-[100px_280px] gap-4 items-center">
        <span className="text-(--text-colour-passive) text-sm">Disabled</span>
        <Dropdown
          label="Label"
          options={customerTypeOptions}
          value="retail"
          disabled
          required
        />
      </div>
      <div className="grid grid-cols-[100px_280px] gap-4 items-start">
        <span className="text-(--text-colour-passive) text-sm pt-3">Opened</span>
        <OpenedDropdown />
      </div>
    </div>
  ),
}

// Helper component to show opened state
function OpenedDropdown() {
  const [, setIsOpen] = useState(true)
  const [value, setValue] = useState<string>('')

  return (
    <div className="relative">
      <Dropdown
        label="Label"
        options={customerTypeOptions}
        value={value}
        onChange={(v) => {
          setValue(v)
          setIsOpen(false)
        }}
        required
      />
    </div>
  )
}
