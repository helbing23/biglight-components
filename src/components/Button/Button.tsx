import type { ComponentChildren, JSX } from 'preact'
import { cn } from '../../lib/cn'

/** Chevron Left Icon */
function ChevronLeftIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 12L6 8L10 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Chevron Right Icon */
function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 4L10 8L6 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export interface ButtonProps extends Omit<JSX.IntrinsicElements['button'], 'loading' | 'ref'> {
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'tertiary'
  /** Button size */
  size?: 'sm' | 'md'
  /** Full width button */
  fullWidth?: boolean
  /** Loading state */
  loading?: boolean
  /** Show left chevron icon */
  iconLeft?: boolean
  /** Show right chevron icon */
  iconRight?: boolean
  /** Button children */
  children: ComponentChildren
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  iconLeft = false,
  iconRight = false,
  disabled,
  type = 'button',
  children,
  className,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  // Icon size based on button size
  const iconSize = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={loading}
      className={cn(
        // Base styles
        'inline-flex items-center justify-center font-medium transition-all duration-200',
        'focus-visible:outline-2 focus-visible:outline-offset-2',
        // Border radius from tokens (pill-shaped)
        'rounded-(--border-radius-round)',
        // Size variants matching Figma exactly
        size === 'sm' && [
          'px-4 py-3',
          'text-[14px]',
          'leading-[1.1]',
          'h-10', // 40px
          'gap-2',
        ],
        size === 'md' && [
          'px-4 py-4',
          'text-[14px]',
          'leading-[1.1]',
          'h-12', // 48px
          'gap-2',
        ],
        // Variant styles - Primary
        variant === 'primary' && !isDisabled && [
          'bg-(--surface-colour-action-primary)',
          'text-(--text-colour-action-on-primary)',
          'border border-transparent',
          'hover:bg-(--surface-colour-action-hover-primary)',
          'hover:text-(--text-colour-action-inverse)',
          'active:opacity-90',
        ],
        // Variant styles - Secondary
        variant === 'secondary' && !isDisabled && [
          'bg-(--surface-colour-action-secondary)',
          'text-(--text-colour-action-on-secondary)',
          'border border-transparent',
          'hover:bg-(--surface-colour-action-hover-secondary)',
          'hover:text-(--text-colour-action-on-primary)',
          'active:opacity-90',
        ],
        // Variant styles - Tertiary
        variant === 'tertiary' && !isDisabled && [
          'bg-transparent',
          'text-(--text-colour-action-active)',
          'border-(length:--border-width-md) border-(--border-colour-primary)',
          'hover:bg-(--surface-colour-action-secondary)',
          'hover:text-(--text-colour-action-inverse)',
          'hover:border-transparent',
          'active:opacity-90',
        ],
        // Disabled styles for Primary and Secondary
        isDisabled && (variant === 'primary' || variant === 'secondary') && [
          'bg-(--surface-colour-disabled-dark)',
          'text-(--text-colour-action-disabled)',
          'border border-transparent',
          'cursor-not-allowed',
        ],
        // Disabled styles for Tertiary
        isDisabled && variant === 'tertiary' && [
          'bg-transparent',
          'text-(--text-colour-action-disabled)',
          'border-(length:--border-width-md) border-(--border-colour-disabled)',
          'cursor-not-allowed',
        ],
        // Full width
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {loading && (
        <svg
          className={cn('animate-spin', iconSize)}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {iconLeft && !loading && <ChevronLeftIcon className={iconSize} />}
      {children}
      {iconRight && <ChevronRightIcon className={iconSize} />}
    </button>
  )
}
