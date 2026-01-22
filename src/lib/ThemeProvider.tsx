import { createContext } from 'preact'
import { useContext, useState, useEffect } from 'preact/hooks'
import type { ComponentChildren } from 'preact'

export type Theme = 'brand-a' | 'brand-b'

interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'brand-a',
  setTheme: () => {},
})

interface ThemeProviderProps {
  children: ComponentChildren
  defaultTheme?: Theme
}

function getInitialTheme(defaultTheme: Theme): Theme {
  if (typeof document !== 'undefined') {
    const domTheme = document.documentElement.getAttribute('data-theme')
    if (domTheme === 'brand-a' || domTheme === 'brand-b') {
      return domTheme
    }
  }
  return defaultTheme
}

export function ThemeProvider({ children, defaultTheme = 'brand-a' }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme(defaultTheme))

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
