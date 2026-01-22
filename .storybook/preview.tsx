import type { Preview, Decorator } from '@storybook/preact-vite'
import { ThemeProvider } from '../src/lib/ThemeProvider'
import type { Theme } from '../src/lib/ThemeProvider'
import '../src/styles/globals.css'

// Theme decorator to set the data-theme attribute and wrap with ThemeProvider
const withTheme: Decorator = (Story, context) => {
  const theme = (context.globals.theme || 'brand-a') as Theme
  document.documentElement.setAttribute('data-theme', theme)
  return (
    <ThemeProvider defaultTheme={theme}>
      <Story />
    </ThemeProvider>
  )
}

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Brand theme for components',
      defaultValue: 'brand-a',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'brand-a', title: 'Brand A', left: '🟢' },
          { value: 'brand-b', title: 'Brand B', left: '🔴' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [withTheme],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
    layout: 'padded',
    backgrounds: {
      default: 'page',
      values: [
        { name: 'page', value: 'var(--surface-colour-page)' },
        { name: 'secondary', value: 'var(--surface-colour-secondary)' },
        { name: 'white', value: '#ffffff' },
        { name: 'dark', value: '#1a1a1a' },
      ],
    },
  },
}

export default preview
