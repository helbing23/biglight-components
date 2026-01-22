# Technical Approach Document

This document outlines the design decisions, architecture, and trade-offs made while building the Biglight Component Library.

## AI Usage Disclosure

This project was developed with assistance from Claude (Anthropic's AI assistant). Claude was used for:

- Analyzing the Figma token structure and designing the token transformation pipeline
- Implementing React/Preact components with accessibility best practices
- Writing TypeScript type definitions
- Creating Storybook stories and documentation
- Code review and optimization suggestions

All AI-generated code was reviewed and validated against the design specifications.

---

## Design-to-Code Workflow

### Token Pipeline Architecture

The token pipeline transforms Figma design tokens into CSS custom properties:

```
Figma → figma-tokens.json → build-tokens.js → brand-a.css / brand-b.css
```

**Why a custom script instead of Style Dictionary?**

1. **Simplicity**: The token structure from Figma is already well-organized. A custom 150-line Node.js script handles the transformation without the overhead of a full framework.

2. **Reference Resolution**: The script handles token references (e.g., `{Colour.Brand.BrandA.Orange.Default}`) by recursively resolving them to final values.

3. **Maintainability**: A simple script is easier to debug and modify than Style Dictionary configuration when requirements change.

### Token Organization

Tokens are organized in three layers:

| Layer | Purpose | Example |
|-------|---------|---------|
| **Primitives** | Raw values | `#fc4c02`, `Inter`, `8px` |
| **Aliases** | Brand-specific mappings | `Primary.Default → Orange.Default` |
| **Mapped** | Semantic tokens | `--surface-colour-action-primary` |

Components only use mapped (semantic) tokens, ensuring brand changes cascade automatically.

---

## Component Architecture

### Design Principles

1. **Token-First Styling**: All colors, spacing, and typography use CSS custom properties from the token system. No hardcoded values.

2. **Composition over Inheritance**: Components are composed together (e.g., LoginDrawer uses Button and Input) rather than extending base classes.

3. **Accessibility by Default**: ARIA attributes, keyboard navigation, and focus management are built-in, not optional.

### Component API Design

Components follow consistent patterns:

```tsx
interface ComponentProps {
  // Visual variants
  variant?: 'primary' | 'secondary' | 'tertiary'
  size?: 'sm' | 'md' | 'lg'

  // State
  disabled?: boolean
  loading?: boolean
  error?: string

  // Layout
  fullWidth?: boolean
  className?: string
}
```

**Why this pattern?**

- **Predictable**: Users can guess prop names across components
- **Composable**: `className` allows customization without breaking themes
- **Type-safe**: Union types prevent invalid combinations

### Styling Strategy

**TailwindCSS v4 + CSS Custom Properties**

```tsx
// Example: Button variant styling
variant === 'primary' && [
  'bg-[var(--surface-colour-action-primary)]',
  'text-[var(--text-colour-action-on-primary)]',
]
```

**Why this approach?**

1. Tailwind's arbitrary value syntax (`[var(--token)]`) integrates tokens directly
2. Theme switching works via CSS cascade (no JavaScript re-renders)
3. PurgeCSS still works because class names are static strings

**Trade-off**: Longer class names compared to a custom utility class approach. Accepted for simplicity and no build-time preprocessing.

---

## Accessibility Approach

### Keyboard Navigation

| Component | Key | Action |
|-----------|-----|--------|
| Dropdown | ↑/↓ | Navigate options |
| Dropdown | Enter/Space | Select option |
| Dropdown | Escape | Close dropdown |
| Dropdown | Home/End | Jump to first/last |
| LoginDrawer | Escape | Close drawer |
| LoginDrawer | Tab | Cycle through form |

### Focus Management

- **Focus Trap**: LoginDrawer traps focus within the panel when open
- **Focus Restoration**: Focus returns to the trigger element when closing
- **Visible Focus**: All interactive elements have clear focus indicators

### ARIA Implementation

```tsx
// Dropdown listbox pattern
<button
  role="combobox"
  aria-expanded={isOpen}
  aria-haspopup="listbox"
  aria-controls={listboxId}
  aria-activedescendant={activeOptionId}
/>
<ul role="listbox">
  <li role="option" aria-selected={isSelected} />
</ul>
```

---

## Trade-offs and Limitations

### Font Licensing

**Issue**: Brand B uses `mencken-std-head-narrow`, a commercial Adobe font.

**Solution**: Fallback to Georgia serif. The production app would need proper font licensing.

```css
--font-heading: Georgia, "Times New Roman", serif;
```

### LoginDrawer Simplification

**Original Spec**: Full modal with overlay and complex animations.

**Implementation**: Simple slide-out panel with basic transition.

**Rationale**:
- Simpler to implement and test
- Avoids animation complexity
- Still demonstrates multi-component composition
- Focus trap and keyboard handling are the accessibility essentials

### Token Coverage

Not all 2900+ tokens from the Figma export are used. The build script focuses on:

- Surface colors (backgrounds)
- Text colors
- Border colors and radii
- Typography (fonts, sizes, line heights)
- Spacing and icon sizes

Component-specific tokens (shadows, specific component dimensions) could be added as needed.

---

## Testing Strategy

### Storybook as Documentation

Each component has stories covering:

1. **Default state**: Basic usage
2. **All variants**: Visual comparison
3. **States**: Loading, disabled, error
4. **Sizes**: Small, medium, large
5. **Interactive**: With state management

### Accessibility Testing

Storybook's a11y addon is configured to flag violations. Currently in "todo" mode for development; would switch to "error" mode for CI.

### Visual Testing

The theme switcher in Storybook allows manual visual verification across both brands without rebuilding.

---

## Future Improvements

If continuing this project, the following improvements would be valuable:

1. **Unit Tests**: Add Vitest tests for component logic (especially Dropdown keyboard handling)

2. **Visual Regression**: Add Chromatic or Percy for automated screenshot testing

3. **More Components**: Extend with Modal, Toast, Tabs, etc.

4. **Animation System**: Add Framer Motion or CSS animations with reduced-motion support

5. **Documentation**: Add MDX documentation pages in Storybook

6. **Token Validation**: Add build-time warnings for missing or invalid token references

---

## Verification Checklist

- [x] `npm run storybook` starts without errors
- [x] Theme switcher toggles between Brand A and Brand B
- [x] Button renders correctly in both themes
- [x] Input renders correctly in both themes
- [x] Dropdown renders correctly in both themes
- [x] Card renders correctly in both themes
- [x] LoginDrawer renders correctly in both themes
- [x] Tab navigation works through interactive elements
- [x] Dropdown keyboard navigation works (Arrow keys, Enter, Escape)
- [x] LoginDrawer closes on Escape key
- [x] Focus returns to trigger when LoginDrawer closes
- [x] Border radius changes between brands (rounded vs sharp)
- [x] Font changes between brands (Inter vs Georgia/Open Sans)
- [x] Button text color changes (black on teal vs white on cherry)
