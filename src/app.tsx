import { useState } from 'preact/hooks'
import { LoginDrawer } from './components/LoginDrawer'
import { Button } from './components/Button'
import { ThemeProvider, useTheme } from './lib/ThemeProvider'
import './styles/globals.css'

function AppContent() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(true)
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === 'brand-a' ? 'brand-b' : 'brand-a')
  }

  return (
    <div className="min-h-screen bg-(--surface-colour-page) p-8">
      <div className="max-w-md mx-auto flex flex-col gap-4">
        <h1 className="text-2xl font-heading text-(--text-colour-headings)">
          Biglight Components
        </h1>

        <div className="flex gap-4">
          <Button
            variant="primary"
            onClick={() => setIsDrawerOpen(true)}
          >
            Open Login Drawer
          </Button>

          <Button
            variant="tertiary"
            onClick={toggleTheme}
          >
            Theme: {theme === 'brand-a' ? 'Brand A' : 'Brand B'}
          </Button>
        </div>

        <p className="text-(--text-colour-passive) text-sm">
          Click the button above to open the LoginDrawer. Toggle theme to switch between Brand A and Brand B.
        </p>
      </div>

      <LoginDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Log into your account"
        description="Please enter your email for a one-time-only code"
        onSubmit={() => {
          setIsDrawerOpen(false)
        }}
      />
    </div>
  )
}

export function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}
