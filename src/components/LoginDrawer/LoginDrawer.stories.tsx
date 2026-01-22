import type { Meta, StoryObj } from '@storybook/preact-vite'
import { useState } from 'preact/hooks'
import { LoginDrawer } from './LoginDrawer'
import { Button } from '../Button'

/** Helper component to wrap button label text with proper padding */
function Label({ children }: { children: string }) {
  return <span className="px-2">{children}</span>
}

const meta: Meta<typeof LoginDrawer> = {
  title: 'Components/LoginDrawer',
  component: LoginDrawer,
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: 'boolean',
      description: 'Whether the drawer is open',
    },
    loading: {
      control: 'boolean',
      description: 'Loading state for the submit button',
    },
    error: {
      control: 'text',
      description: 'Error message to display',
    },
    title: {
      control: 'text',
      description: 'Title for the drawer',
    },
    description: {
      control: 'text',
      description: 'Description text',
    },
    showPromoCard: {
      control: 'boolean',
      description: 'Show promotional card at bottom',
    },
  },
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj<typeof LoginDrawer>

// Interactive example with state management
function InteractiveLoginDrawer({
  loading = false,
  error = '',
  showPromoCard = true,
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [submittedData, setSubmittedData] = useState<{
    email: string
    customerType?: string
  } | null>(null)

  const handleSubmit = (data: { email: string; customerType?: string }) => {
    setSubmittedData(data)
    console.log('Login submitted:', data)
  }

  const handlePasswordLogin = () => {
    console.log('Password login clicked')
    // In a real app, this would navigate to password login form
  }

  return (
    <div className="p-8 min-h-[400px]">
      <Button onClick={() => setIsOpen(true)}><Label>Open Login Drawer</Label></Button>

      {submittedData && (
        <div className="mt-4 p-4 bg-(--surface-colour-positive-light) rounded-(--border-radius-md)">
          <p className="text-(--text-colour-success) font-medium">
            Magic link request submitted!
          </p>
          <p className="text-(--text-colour-body) mt-1">
            Email: {submittedData.email}
          </p>
          {submittedData.customerType && (
            <p className="text-(--text-colour-body) mt-1">
              Customer Type: {submittedData.customerType}
            </p>
          )}
        </div>
      )}

      <LoginDrawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleSubmit}
        onPasswordLogin={handlePasswordLogin}
        loading={loading}
        error={error}
        showPromoCard={showPromoCard}
      />
    </div>
  )
}

export const Default: Story = {
  render: () => <InteractiveLoginDrawer />,
}

export const WithError: Story = {
  render: () => (
    <InteractiveLoginDrawer error="We couldn't find an account with that email address." />
  ),
}

export const Loading: Story = {
  render: () => <InteractiveLoginDrawer loading />,
}

export const WithoutPromoCard: Story = {
  render: () => <InteractiveLoginDrawer showPromoCard={false} />,
}

// Open by default for visual testing
function OpenDrawer(props: Partial<Parameters<typeof LoginDrawer>[0]>) {
  return (
    <div className="min-h-screen bg-(--surface-colour-page)">
      <LoginDrawer
        isOpen={true}
        onClose={() => {}}
        onPasswordLogin={() => console.log('Password login')}
        {...props}
      />
    </div>
  )
}

export const OpenState: Story = {
  render: () => <OpenDrawer />,
}

export const OpenWithError: Story = {
  render: () => (
    <OpenDrawer error="We couldn't find an account with that email address." />
  ),
}

export const OpenLoading: Story = {
  render: () => <OpenDrawer loading />,
}

export const OpenWithoutPromoCard: Story = {
  render: () => <OpenDrawer showPromoCard={false} />,
}

export const CustomTitles: Story = {
  render: () => (
    <OpenDrawer
      title="Welcome Back"
      description="Enter your email and we'll send you a magic link"
    />
  ),
}

// Keyboard navigation demo
function KeyboardNavigationDemo() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="p-8 min-h-[400px]">
      <div className="space-y-4">
        <h2 className="text-(length:--font-size-heading-h5) text-(--text-colour-headings) font-semibold">
          Keyboard Navigation
        </h2>
        <ul className="list-disc pl-5 text-(--text-colour-body) space-y-1">
          <li>
            <kbd className="px-1.5 py-0.5 bg-(--surface-colour-passive) rounded text-sm">
              Tab
            </kbd>{' '}
            - Navigate between form fields
          </li>
          <li>
            <kbd className="px-1.5 py-0.5 bg-(--surface-colour-passive) rounded text-sm">
              Escape
            </kbd>{' '}
            - Close the drawer
          </li>
          <li>
            <kbd className="px-1.5 py-0.5 bg-(--surface-colour-passive) rounded text-sm">
              Arrow keys
            </kbd>{' '}
            - Navigate dropdown options
          </li>
          <li>
            <kbd className="px-1.5 py-0.5 bg-(--surface-colour-passive) rounded text-sm">
              Enter
            </kbd>{' '}
            - Submit the form
          </li>
          <li>Focus is trapped within the drawer when open</li>
          <li>Focus returns to the trigger button when closed</li>
        </ul>
        <Button onClick={() => setIsOpen(true)}><Label>Open Login Drawer</Label></Button>
      </div>

      <LoginDrawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={(data) => {
          console.log('Submitted:', data)
          setIsOpen(false)
        }}
        onPasswordLogin={() => {
          console.log('Password login clicked')
        }}
      />
    </div>
  )
}

export const KeyboardNavigation: Story = {
  render: () => <KeyboardNavigationDemo />,
}

// Mobile viewport stories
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

export const MobileOpenState: Story = {
  render: () => <OpenDrawer />,
  parameters: {
    ...mobileViewport,
  },
}

export const MobileWithError: Story = {
  render: () => (
    <OpenDrawer error="We couldn't find an account with that email address." />
  ),
  parameters: {
    ...mobileViewport,
  },
}

export const MobileLoading: Story = {
  render: () => <OpenDrawer loading />,
  parameters: {
    ...mobileViewport,
  },
}

export const MobileWithoutPromoCard: Story = {
  render: () => <OpenDrawer showPromoCard={false} />,
  parameters: {
    ...mobileViewport,
  },
}
