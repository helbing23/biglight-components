# Biglight Component Library

A multi-brand component library built with Preact, TailwindCSS v4, and design tokens. This library supports two distinct brand themes with different visual styles while maintaining consistent component APIs.

## Quick Start

```bash
# Install dependencies
npm install

# Build design tokens
npm run tokens

# Start Storybook
npm run storybook
```

Then open [http://localhost:6006](http://localhost:6006) to view the component library.

## Theme Switching

The library supports two brand themes:

- **Brand A**: Modern, rounded corners, Inter font, teal/orange color palette
- **Brand B**: Sharp corners, Georgia/Open Sans fonts, cherry/burgundy color palette

### In Storybook

Use the paintbrush icon in the Storybook toolbar to switch between Brand A and Brand B themes. All components will automatically update to reflect the selected theme.

### In Your Application

```tsx
import { ThemeProvider } from './lib/ThemeProvider'

function App() {
  return (
    <ThemeProvider defaultTheme="brand-a">
      {/* Your app content */}
    </ThemeProvider>
  )
}
```

Or set the theme directly on the document:

```html
<html data-theme="brand-a">
  <!-- or data-theme="brand-b" -->
</html>
```

## Available Components

### Button

A versatile button component with multiple variants and sizes.

```tsx
import { Button } from './components/Button'

<Button variant="primary" size="md">Click me</Button>
<Button variant="secondary" loading>Loading...</Button>
<Button variant="tertiary" disabled>Disabled</Button>
```

### Input

A form input with label, helper text, and error states.

```tsx
import { Input } from './components/Input'

<Input
  label="Email"
  placeholder="Enter your email"
  helperText="We'll never share your email"
/>
<Input
  label="Password"
  type="password"
  error="Password is required"
  required
/>
```

### Dropdown

An accessible listbox dropdown with keyboard navigation.

```tsx
import { Dropdown } from './components/Dropdown'

<Dropdown
  label="Country"
  options={[
    { value: 'uk', label: 'United Kingdom' },
    { value: 'us', label: 'United States' },
  ]}
  value={selectedValue}
  onChange={setSelectedValue}
/>
```

### Card

A content card with optional image, actions, and multiple variants.

```tsx
import { Card } from './components/Card'

<Card
  title="Card Title"
  subtitle="Card subtitle"
  image="/path/to/image.jpg"
  primaryAction="Learn More"
  onPrimaryAction={() => {}}
>
  Card body content
</Card>
```

### LoginDrawer

A slide-out panel containing a login form.

```tsx
import { LoginDrawer } from './components/LoginDrawer'

<LoginDrawer
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  onSubmit={() => handleLogin()}
/>
```

## Project Structure

```
src/
├── components/          # UI components
│   ├── Button/
│   ├── Card/
│   ├── Dropdown/
│   ├── Input/
│   └── LoginDrawer/
├── lib/                 # Utility functions
│   ├── cn.ts           # Class name utility
│   └── ThemeProvider.tsx
├── styles/
│   └── globals.css     # Global styles and token imports
└── tokens/
    ├── figma-tokens.json    # Design tokens from Figma
    ├── build-tokens.js      # Token transformation script
    └── build/               # Generated CSS files
        ├── brand-a.css
        ├── brand-b.css
        └── tokens.css
```

## Design Token Pipeline

Design tokens are exported from Figma and transformed into CSS custom properties.

### Regenerating Tokens

If you update `figma-tokens.json`, regenerate the CSS:

```bash
npm run tokens
```

This creates CSS files in `src/tokens/build/` with all design tokens as CSS custom properties, scoped to `[data-theme="brand-a"]` and `[data-theme="brand-b"]` selectors.

### Token Structure

Tokens are organized in layers:
1. **Primitives**: Raw color values, fonts, scales
2. **Aliases**: Brand-specific color mappings
3. **Mapped**: Semantic tokens used by components (surface, text, border, etc.)

## Scripts

| Script | Description |
|--------|-------------|
| `npm run storybook` | Start Storybook development server |
| `npm run build-storybook` | Build static Storybook |
| `npm run tokens` | Build design tokens from JSON |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run typecheck` | Run TypeScript type checking |

## Tech Stack

- **Preact** - Lightweight React alternative
- **TailwindCSS v4** - Utility-first CSS framework
- **Storybook 10** - Component documentation
- **TypeScript** - Type safety
- **Vite** - Build tool
- **lucide-preact** - Icons

## Accessibility

All components are built with accessibility in mind:

- Proper ARIA attributes and roles
- Keyboard navigation support
- Focus management
- Screen reader announcements
- Color contrast compliance

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge) with CSS custom property support.
