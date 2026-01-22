import type { Meta, StoryObj } from '@storybook/preact-vite'
import { Card } from './Card'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Card title',
    },
    size: {
      control: 'select',
      options: ['default', 'compact'],
      description: 'Card size',
    },
    showActionIcon: {
      control: 'boolean',
      description: 'Show icon in primary action button',
    },
    primaryAction: {
      control: 'text',
      description: 'Text for the primary action button',
    },
  },
}

export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  args: {
    title: 'Join the family.',
    primaryAction: 'Join',
    onPrimaryAction: () => alert('Join clicked'),
  },
}

export const Compact: Story = {
  args: {
    title: 'Join the family.',
    size: 'compact',
    primaryAction: 'Join',
    onPrimaryAction: () => alert('Join clicked'),
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col sm:flex-row flex-wrap gap-6 sm:gap-10 p-4 sm:p-6 bg-(--surface-colour-passive) items-start">
      <Card
        title="Join the family."
        size="default"
        primaryAction="Join"
        onPrimaryAction={() => alert('Join clicked')}
      />
      <Card
        title="Join the family."
        size="compact"
        primaryAction="Join"
        onPrimaryAction={() => alert('Join clicked')}
      />
    </div>
  ),
}

// Mobile viewport configuration
const mobileViewport = {
  viewport: {
    viewports: {
      mobile: {
        name: 'Mobile',
        styles: {
          width: '375px',
          height: '667px',
        },
      },
    },
    defaultViewport: 'mobile',
  },
}

export const MobileSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-4 bg-(--surface-colour-passive) items-start">
      <Card
        title="Join the family."
        size="default"
        primaryAction="Join"
        onPrimaryAction={() => alert('Join clicked')}
      />
      <Card
        title="Join the family."
        size="compact"
        primaryAction="Join"
        onPrimaryAction={() => alert('Join clicked')}
      />
    </div>
  ),
  parameters: {
    ...mobileViewport,
  },
}

export const WithoutIcon: Story = {
  args: {
    title: 'Join the family.',
    primaryAction: 'Join',
    showActionIcon: false,
    onPrimaryAction: () => alert('Join clicked'),
  },
}
