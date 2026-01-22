import type { JSX } from 'preact'
import { useState, useId } from 'preact/hooks'
import { X, Check } from 'lucide-preact'
import { cn } from '../../lib/cn'

export interface InputProps extends Omit<JSX.IntrinsicElements['input'], 'size' | 'ref'> {
  /** Input label (floating label) */
  label?: string
  /** Helper text displayed below the input */
  helperText?: string
  /** Error message */
  error?: string
  /** Success state */
  success?: boolean
  /** Input size */
  size?: 'sm' | 'md' | 'lg'
  /** Full width input */
  fullWidth?: boolean
  /** Show clear icon */
  showClearIcon?: boolean
  /** Callback when clear icon is clicked */
  onClear?: () => void
}

export function Input({
  label,
  helperText,
  error,
  success = false,
  size = 'md',
  fullWidth = false,
  showClearIcon = true,
  onClear,
  required,
  disabled,
  id: providedId,
  className,
  value,
  defaultValue,
  onFocus,
  onBlur,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const generatedId = useId()
  const id = providedId || generatedId
  const labelId = `${id}-label`
  const errorId = `${id}-error`
  const helperId = `${id}-helper`

  const hasError = !!error
  const hasValue = !!(value || defaultValue || (typeof value === 'string' && value.length > 0))
  const isLabelFloated = isFocused || hasValue

  const handleFocus = (e: JSX.TargetedFocusEvent<HTMLInputElement>) => {
    setIsFocused(true)
    onFocus?.(e)
  }

  const handleBlur = (e: JSX.TargetedFocusEvent<HTMLInputElement>) => {
    setIsFocused(false)
    onBlur?.(e)
  }

  const handleClear = () => {
    onClear?.()
  }

  return (
    <div className={cn('flex flex-col gap-1', fullWidth ? 'w-full' : 'w-[280px]')}>
      <div className="relative">
        {/* Floating Label */}
        {label && (
          <label
            id={labelId}
            htmlFor={id}
            className={cn(
              'absolute transition-all duration-200 pointer-events-none z-10',
              isLabelFloated
                ? [
                    'left-3 top-0 -translate-y-1/2 px-1',
                    'text-xs',
                    'bg-(--surface-colour-secondary)',
                    hasError
                      ? 'text-(--text-colour-error)'
                      : isFocused
                        ? 'text-(--text-colour-action-active)'
                        : 'text-(--text-colour-passive)',
                  ]
                : [
                    'left-3 top-1/2 -translate-y-1/2',
                    'text-sm',
                    'text-(--text-colour-passive)',
                  ],
              disabled && 'text-(--text-colour-disabled)'
            )}
          >
            {label}
          </label>
        )}

        <input
          id={id}
          disabled={disabled}
          aria-disabled={disabled}
          aria-invalid={hasError}
          aria-labelledby={label ? labelId : undefined}
          aria-describedby={
            [hasError ? errorId : null, helperText ? helperId : null]
              .filter(Boolean)
              .join(' ') || undefined
          }
          aria-required={required}
          value={value}
          defaultValue={defaultValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={cn(
            // Base styles
            'w-full',
            'bg-(--surface-colour-secondary)',
            'text-(--text-colour-body)',
            'border',
            'rounded-(--border-radius-md)',
            'transition-colors',
            'placeholder:text-transparent',
            // Focus styles
            'focus:outline-none',
            // Size variants
            size === 'sm' && 'px-3 py-2 pr-10 min-h-10 text-sm',
            size === 'md' && 'px-3 py-3 pr-10 min-h-12 text-sm',
            size === 'lg' && 'px-4 py-4 pr-12 min-h-14 text-base',
            // Border color based on state
            hasError
              ? 'border-(--border-colour-error)'
              : success
                ? 'border-(--border-colour-success)'
                : isFocused
                  ? 'border-(--border-colour-action-active)'
                  : 'border-(--border-colour-secondary)',
            // Text color for error state
            hasError && 'text-(--text-colour-error)',
            // Disabled styles
            disabled && [
              'opacity-50',
              'cursor-not-allowed',
              'bg-(--surface-colour-disabled-light)',
            ],
            className
          )}
          {...props}
        />

        {/* Icon on right side */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
          {success && !hasError && (
            <Check
              className="w-4 h-4 text-(--text-colour-success)"
              aria-hidden="true"
            />
          )}
          {showClearIcon && !success && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className={cn(
                'p-0.5 rounded-sm',
                hasError
                  ? 'text-(--text-colour-error)'
                  : 'text-(--text-colour-passive) hover:text-(--text-colour-body)',
                'focus:outline-none focus:ring-1 focus:ring-(--border-colour-action-active)'
              )}
              aria-label="Clear input"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Required hint - only show when no value */}
      {required && !hasValue && (
        <p className="text-xs">
          <span className="text-(--text-colour-warning)">*</span>
          <span className="text-(--text-colour-passive)">required</span>
        </p>
      )}

      {/* Helper text */}
      {helperText && !error && !required && (
        <p
          id={helperId}
          className="text-xs text-(--text-colour-passive)"
        >
          {helperText}
        </p>
      )}
    </div>
  )
}
