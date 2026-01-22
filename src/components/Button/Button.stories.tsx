import type { Meta, StoryObj } from '@storybook/preact-vite'
import { Button } from './Button'

/** Helper component to wrap button label text with proper padding */
function Label({ children }: { children: string }) {
  return <span className="px-2">{children}</span>
}

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary'],
      description: 'Visual style variant of the button',
    },
    size: {
      control: 'select',
      options: ['sm', 'md'],
      description: 'Size of the button (sm: 40px, md: 48px)',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Whether the button takes full width',
    },
    loading: {
      control: 'boolean',
      description: 'Shows loading spinner and disables button',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the button',
    },
    iconLeft: {
      control: 'boolean',
      description: 'Show left chevron icon',
    },
    iconRight: {
      control: 'boolean',
      description: 'Show right chevron icon',
    },
  },
}

export default meta
type Story = StoryObj<typeof Button>

// Default stories for each variant
export const Primary: Story = {
  args: {
    variant: 'primary',
    iconLeft: true,
    iconRight: true,
  },
  render: (args) => (
    <Button {...args}>
      <Label>Button label</Label>
    </Button>
  ),
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    iconLeft: true,
    iconRight: true,
  },
  render: (args) => (
    <Button {...args}>
      <Label>Button label</Label>
    </Button>
  ),
}

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    iconLeft: true,
    iconRight: true,
  },
  render: (args) => (
    <Button {...args}>
      <Label>Button label</Label>
    </Button>
  ),
}

// Size variants
export const Small: Story = {
  args: {
    size: 'sm',
    iconLeft: true,
    iconRight: true,
  },
  render: (args) => (
    <Button {...args}>
      <Label>Button label</Label>
    </Button>
  ),
}

export const Medium: Story = {
  args: {
    size: 'md',
    iconLeft: true,
    iconRight: true,
  },
  render: (args) => (
    <Button {...args}>
      <Label>Button label</Label>
    </Button>
  ),
}

// State variants
export const Loading: Story = {
  args: {
    loading: true,
  },
  render: (args) => (
    <Button {...args}>
      <Label>Loading...</Label>
    </Button>
  ),
}

export const Disabled: Story = {
  args: {
    disabled: true,
    iconLeft: true,
    iconRight: true,
  },
  render: (args) => (
    <Button {...args}>
      <Label>Button label</Label>
    </Button>
  ),
}

export const FullWidth: Story = {
  args: {
    fullWidth: true,
  },
  render: (args) => (
    <Button {...args}>
      <Label>Full Width Button</Label>
    </Button>
  ),
}

// Comprehensive all variants story matching Figma layout
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-10 p-8 bg-(--surface-colour-page) min-w-[900px]">
      {/* Header row */}
      <div className="grid grid-cols-[100px_1fr_1fr_1fr] gap-6">
        <div /> {/* Spacer for labels */}
        <div className="bg-black text-white text-center py-3 rounded-lg font-medium">
          Primary
        </div>
        <div className="bg-black text-white text-center py-3 rounded-lg font-medium">
          Secondary
        </div>
        <div className="bg-black text-white text-center py-3 rounded-lg font-medium">
          Tertiary
        </div>
      </div>

      {/* Default row */}
      <div className="grid grid-cols-[100px_1fr_1fr_1fr] gap-6 items-center">
        <div className="text-right text-(--text-colour-passive) text-sm">
          Default
        </div>
        <div className="flex gap-3 justify-center flex-wrap">
          <Button variant="primary" size="md" iconLeft iconRight>
            <Label>Button label</Label>
          </Button>
          <Button variant="primary" size="sm" iconLeft iconRight>
            <Label>Button label</Label>
          </Button>
        </div>
        <div className="flex gap-3 justify-center flex-wrap">
          <Button variant="secondary" size="md" iconLeft iconRight>
            <Label>Button label</Label>
          </Button>
          <Button variant="secondary" size="sm" iconLeft iconRight>
            <Label>Button label</Label>
          </Button>
        </div>
        <div className="flex gap-3 justify-center flex-wrap">
          <Button variant="tertiary" size="md" iconLeft iconRight>
            <Label>Button label</Label>
          </Button>
          <Button variant="tertiary" size="sm" iconLeft iconRight>
            <Label>Button label</Label>
          </Button>
        </div>
      </div>

      {/* Hovered row - using CSS to simulate hover state */}
      <div className="grid grid-cols-[100px_1fr_1fr_1fr] gap-6 items-center">
        <div className="text-right text-(--text-colour-passive) text-sm">
          Hovered
        </div>
        <div className="flex gap-3 justify-center flex-wrap">
          {/* Primary hover = black bg, white text */}
          <Button
            variant="primary"
            size="md"
            iconLeft
            iconRight
            className="!bg-(--surface-colour-action-hover-primary) !text-(--text-colour-action-inverse)"
          >
            <Label>Button label</Label>
          </Button>
          <Button
            variant="primary"
            size="sm"
            iconLeft
            iconRight
            className="!bg-(--surface-colour-action-hover-primary) !text-(--text-colour-action-inverse)"
          >
            <Label>Button label</Label>
          </Button>
        </div>
        <div className="flex gap-3 justify-center flex-wrap">
          {/* Secondary hover = teal bg, black text */}
          <Button
            variant="secondary"
            size="md"
            iconLeft
            iconRight
            className="!bg-(--surface-colour-action-hover-secondary) !text-(--text-colour-action-on-primary)"
          >
            <Label>Button label</Label>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            iconLeft
            iconRight
            className="!bg-(--surface-colour-action-hover-secondary) !text-(--text-colour-action-on-primary)"
          >
            <Label>Button label</Label>
          </Button>
        </div>
        <div className="flex gap-3 justify-center flex-wrap">
          {/* Tertiary hover = black bg, white text */}
          <Button
            variant="tertiary"
            size="md"
            iconLeft
            iconRight
            className="!bg-(--surface-colour-action-secondary) !text-(--text-colour-action-inverse) !border-transparent"
          >
            <Label>Button label</Label>
          </Button>
          <Button
            variant="tertiary"
            size="sm"
            iconLeft
            iconRight
            className="!bg-(--surface-colour-action-secondary) !text-(--text-colour-action-inverse) !border-transparent"
          >
            <Label>Button label</Label>
          </Button>
        </div>
      </div>

      {/* Disabled row */}
      <div className="grid grid-cols-[100px_1fr_1fr_1fr] gap-6 items-center">
        <div className="text-right text-(--text-colour-passive) text-sm">
          Disabled
        </div>
        <div className="flex gap-3 justify-center flex-wrap">
          <Button variant="primary" size="md" iconLeft iconRight disabled>
            <Label>Button label</Label>
          </Button>
          <Button variant="primary" size="sm" iconLeft iconRight disabled>
            <Label>Button label</Label>
          </Button>
        </div>
        <div className="flex gap-3 justify-center flex-wrap">
          <Button variant="secondary" size="md" iconLeft iconRight disabled>
            <Label>Button label</Label>
          </Button>
          <Button variant="secondary" size="sm" iconLeft iconRight disabled>
            <Label>Button label</Label>
          </Button>
        </div>
        <div className="flex gap-3 justify-center flex-wrap">
          <Button variant="tertiary" size="md" iconLeft iconRight disabled>
            <Label>Button label</Label>
          </Button>
          <Button variant="tertiary" size="sm" iconLeft iconRight disabled>
            <Label>Button label</Label>
          </Button>
        </div>
      </div>
    </div>
  ),
}

// Individual state stories for each variant
export const PrimaryStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-6">
      <h3 className="text-lg font-semibold">Primary Button States</h3>
      <div className="flex gap-4 items-center">
        <span className="w-24 text-sm text-gray-500">Default:</span>
        <Button variant="primary" size="md" iconLeft iconRight>
          <Label>Button label</Label>
        </Button>
        <Button variant="primary" size="sm" iconLeft iconRight>
          <Label>Button label</Label>
        </Button>
      </div>
      <div className="flex gap-4 items-center">
        <span className="w-24 text-sm text-gray-500">Hover:</span>
        <Button
          variant="primary"
          size="md"
          iconLeft
          iconRight
          className="!bg-(--surface-colour-action-hover-primary) !text-(--text-colour-action-inverse)"
        >
          <Label>Button label</Label>
        </Button>
        <Button
          variant="primary"
          size="sm"
          iconLeft
          iconRight
          className="!bg-(--surface-colour-action-hover-primary) !text-(--text-colour-action-inverse)"
        >
          <Label>Button label</Label>
        </Button>
      </div>
      <div className="flex gap-4 items-center">
        <span className="w-24 text-sm text-gray-500">Disabled:</span>
        <Button variant="primary" size="md" iconLeft iconRight disabled>
          <Label>Button label</Label>
        </Button>
        <Button variant="primary" size="sm" iconLeft iconRight disabled>
          <Label>Button label</Label>
        </Button>
      </div>
    </div>
  ),
}

export const SecondaryStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-6">
      <h3 className="text-lg font-semibold">Secondary Button States</h3>
      <div className="flex gap-4 items-center">
        <span className="w-24 text-sm text-gray-500">Default:</span>
        <Button variant="secondary" size="md" iconLeft iconRight>
          <Label>Button label</Label>
        </Button>
        <Button variant="secondary" size="sm" iconLeft iconRight>
          <Label>Button label</Label>
        </Button>
      </div>
      <div className="flex gap-4 items-center">
        <span className="w-24 text-sm text-gray-500">Hover:</span>
        <Button
          variant="secondary"
          size="md"
          iconLeft
          iconRight
          className="!bg-(--surface-colour-action-hover-secondary) !text-(--text-colour-action-on-primary)"
        >
          <Label>Button label</Label>
        </Button>
        <Button
          variant="secondary"
          size="sm"
          iconLeft
          iconRight
          className="!bg-(--surface-colour-action-hover-secondary) !text-(--text-colour-action-on-primary)"
        >
          <Label>Button label</Label>
        </Button>
      </div>
      <div className="flex gap-4 items-center">
        <span className="w-24 text-sm text-gray-500">Disabled:</span>
        <Button variant="secondary" size="md" iconLeft iconRight disabled>
          <Label>Button label</Label>
        </Button>
        <Button variant="secondary" size="sm" iconLeft iconRight disabled>
          <Label>Button label</Label>
        </Button>
      </div>
    </div>
  ),
}

export const TertiaryStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-6">
      <h3 className="text-lg font-semibold">Tertiary Button States</h3>
      <div className="flex gap-4 items-center">
        <span className="w-24 text-sm text-gray-500">Default:</span>
        <Button variant="tertiary" size="md" iconLeft iconRight>
          <Label>Button label</Label>
        </Button>
        <Button variant="tertiary" size="sm" iconLeft iconRight>
          <Label>Button label</Label>
        </Button>
      </div>
      <div className="flex gap-4 items-center">
        <span className="w-24 text-sm text-gray-500">Hover:</span>
        <Button
          variant="tertiary"
          size="md"
          iconLeft
          iconRight
          className="!bg-(--surface-colour-action-secondary) !text-(--text-colour-action-inverse) !border-transparent"
        >
          <Label>Button label</Label>
        </Button>
        <Button
          variant="tertiary"
          size="sm"
          iconLeft
          iconRight
          className="!bg-(--surface-colour-action-secondary) !text-(--text-colour-action-inverse) !border-transparent"
        >
          <Label>Button label</Label>
        </Button>
      </div>
      <div className="flex gap-4 items-center">
        <span className="w-24 text-sm text-gray-500">Disabled:</span>
        <Button variant="tertiary" size="md" iconLeft iconRight disabled>
          <Label>Button label</Label>
        </Button>
        <Button variant="tertiary" size="sm" iconLeft iconRight disabled>
          <Label>Button label</Label>
        </Button>
      </div>
    </div>
  ),
}

// Without icons
export const WithoutIcons: Story = {
  render: () => (
    <div className="flex gap-4 p-6">
      <Button variant="primary"><Label>Primary</Label></Button>
      <Button variant="secondary"><Label>Secondary</Label></Button>
      <Button variant="tertiary"><Label>Tertiary</Label></Button>
    </div>
  ),
}

// With icons
export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-6">
      <div className="flex gap-4">
        <Button variant="primary" iconLeft>
          <Label>Left Icon</Label>
        </Button>
        <Button variant="primary" iconRight>
          <Label>Right Icon</Label>
        </Button>
        <Button variant="primary" iconLeft iconRight>
          <Label>Both Icons</Label>
        </Button>
      </div>
      <div className="flex gap-4">
        <Button variant="secondary" iconLeft>
          <Label>Left Icon</Label>
        </Button>
        <Button variant="secondary" iconRight>
          <Label>Right Icon</Label>
        </Button>
        <Button variant="secondary" iconLeft iconRight>
          <Label>Both Icons</Label>
        </Button>
      </div>
      <div className="flex gap-4">
        <Button variant="tertiary" iconLeft>
          <Label>Left Icon</Label>
        </Button>
        <Button variant="tertiary" iconRight>
          <Label>Right Icon</Label>
        </Button>
        <Button variant="tertiary" iconLeft iconRight>
          <Label>Both Icons</Label>
        </Button>
      </div>
    </div>
  ),
}
