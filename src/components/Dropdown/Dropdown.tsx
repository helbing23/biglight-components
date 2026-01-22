import type { JSX } from 'preact'
import { useState, useRef, useEffect, useId } from 'preact/hooks'
import { ChevronDown, Clock } from 'lucide-preact'
import { cn } from '../../lib/cn'

export interface DropdownOption {
  value: string
  label: string
  disabled?: boolean
}

export interface DropdownProps {
  /** Dropdown label (floating label) */
  label?: string
  /** Placeholder text when no option is selected */
  placeholder?: string
  /** Available options */
  options: DropdownOption[]
  /** Currently selected value */
  value?: string
  /** Callback when selection changes */
  onChange?: (value: string) => void
  /** Helper text */
  helperText?: string
  /** Error message */
  error?: string
  /** Size variant */
  size?: 'sm' | 'md' | 'lg'
  /** Disabled state */
  disabled?: boolean
  /** Full width */
  fullWidth?: boolean
  /** Required field */
  required?: boolean
  /** Show clock icon */
  showIcon?: boolean
  /** Additional class name for the trigger */
  className?: string
}

export function Dropdown({
  label,
  placeholder = '',
  options,
  value,
  onChange,
  helperText,
  error,
  size = 'md',
  disabled = false,
  fullWidth = false,
  required = false,
  showIcon = true,
  className,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const id = useId()
  const labelId = `${id}-label`
  const listboxId = `${id}-listbox`
  const errorId = `${id}-error`
  const helperId = `${id}-helper`

  const selectedOption = options.find((opt) => opt.value === value)
  const hasError = !!error
  const hasValue = !!selectedOption
  const isLabelFloated = isFocused || isOpen || hasValue

  // Close dropdown on outside click
  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (e: MouseEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node) &&
        listRef.current &&
        !listRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  // Focus management
  useEffect(() => {
    if (isOpen && activeIndex >= 0 && listRef.current) {
      const activeItem = listRef.current.querySelector(`[data-index="${activeIndex}"]`)
      if (activeItem) {
        (activeItem as HTMLElement).scrollIntoView({ block: 'nearest' })
      }
    }
  }, [activeIndex, isOpen])

  const handleToggle = () => {
    if (disabled) return
    setIsOpen(!isOpen)
    if (!isOpen) {
      // Set active index to selected option when opening
      const selectedIndex = options.findIndex((opt) => opt.value === value)
      setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0)
    }
  }

  const handleSelect = (optionValue: string) => {
    onChange?.(optionValue)
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  const handleKeyDown = (e: JSX.TargetedKeyboardEvent<HTMLButtonElement>) => {
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (isOpen && activeIndex >= 0) {
          const option = options[activeIndex]
          if (option && !option.disabled) {
            handleSelect(option.value)
          }
        } else {
          handleToggle()
        }
        break
      case 'ArrowDown':
        e.preventDefault()
        if (!isOpen) {
          setIsOpen(true)
          const selectedIndex = options.findIndex((opt) => opt.value === value)
          setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0)
        } else {
          // Move to next enabled option
          let nextIndex = activeIndex + 1
          while (nextIndex < options.length && options[nextIndex]?.disabled) {
            nextIndex++
          }
          if (nextIndex < options.length) {
            setActiveIndex(nextIndex)
          }
        }
        break
      case 'ArrowUp':
        e.preventDefault()
        if (isOpen) {
          // Move to previous enabled option
          let prevIndex = activeIndex - 1
          while (prevIndex >= 0 && options[prevIndex]?.disabled) {
            prevIndex--
          }
          if (prevIndex >= 0) {
            setActiveIndex(prevIndex)
          }
        }
        break
      case 'Home':
        e.preventDefault()
        if (isOpen) {
          // Move to first enabled option
          const firstEnabled = options.findIndex((opt) => !opt.disabled)
          if (firstEnabled >= 0) {
            setActiveIndex(firstEnabled)
          }
        }
        break
      case 'End':
        e.preventDefault()
        if (isOpen) {
          // Move to last enabled option
          for (let i = options.length - 1; i >= 0; i--) {
            if (!options[i]?.disabled) {
              setActiveIndex(i)
              break
            }
          }
        }
        break
      case 'Escape':
        e.preventDefault()
        setIsOpen(false)
        break
      case 'Tab':
        if (isOpen) {
          setIsOpen(false)
        }
        break
    }
  }

  return (
    <div className={cn('flex flex-col gap-1', fullWidth ? 'w-full' : 'w-[280px]')}>
      <div className="relative">
        {/* Floating Label */}
        {label && (
          <label
            id={labelId}
            className={cn(
              'absolute transition-all duration-200 pointer-events-none z-10',
              isLabelFloated
                ? [
                    'left-3 top-0 -translate-y-1/2 px-1',
                    'text-xs',
                    'bg-(--surface-colour-secondary)',
                    isFocused || isOpen
                      ? 'text-(--text-colour-action-active)'
                      : 'text-(--text-colour-passive)',
                  ]
                : [
                    showIcon ? 'left-10' : 'left-3',
                    'top-1/2 -translate-y-1/2',
                    'text-sm',
                    'text-(--text-colour-passive)',
                  ],
              disabled && 'text-(--text-colour-disabled)'
            )}
          >
            {label}
          </label>
        )}

        <button
          ref={triggerRef}
          type="button"
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={listboxId}
          aria-labelledby={label ? labelId : undefined}
          aria-label={!label ? placeholder : undefined}
          aria-describedby={
            [hasError ? errorId : null, helperText ? helperId : null]
              .filter(Boolean)
              .join(' ') || undefined
          }
          aria-activedescendant={
            isOpen && activeIndex >= 0 ? `${id}-option-${activeIndex}` : undefined
          }
          disabled={disabled}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={cn(
            // Base styles
            'w-full',
            'flex items-center gap-3',
            'bg-(--surface-colour-secondary)',
            'text-(--text-colour-body)',
            'border',
            'rounded-(--border-radius-md)',
            'transition-colors',
            'text-left',
            // Focus styles
            'focus:outline-none',
            // Size variants
            size === 'sm' && 'px-3 py-2 min-h-10',
            size === 'md' && 'px-3 py-3 min-h-12',
            size === 'lg' && 'px-4 py-4 min-h-14',
            // Border color based on state
            hasError
              ? 'border-(--border-colour-error)'
              : isFocused || isOpen
                ? 'border-(--border-colour-action-active)'
                : 'border-(--border-colour-secondary)',
            // Disabled styles
            disabled && [
              'opacity-50',
              'cursor-not-allowed',
              'bg-(--surface-colour-disabled-light)',
            ],
            className
          )}
        >
          {/* Clock Icon */}
          {showIcon && (
            <Clock
              className={cn(
                'w-4 h-4 shrink-0',
                disabled
                  ? 'text-(--text-colour-disabled)'
                  : 'text-(--text-colour-passive)'
              )}
              aria-hidden="true"
            />
          )}

          {/* Value/Placeholder */}
          <span
            className={cn(
              'flex-1 truncate text-sm',
              !selectedOption && 'text-transparent'
            )}
          >
            {selectedOption ? selectedOption.label : placeholder || label}
          </span>

          {/* Chevron Icon */}
          <ChevronDown
            className={cn(
              'w-4 h-4 shrink-0 transition-transform',
              isOpen && 'rotate-180',
              disabled
                ? 'text-(--text-colour-disabled)'
                : 'text-(--text-colour-body)'
            )}
            aria-hidden="true"
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-labelledby={label ? labelId : undefined}
            className={cn(
              'absolute z-50 mt-1',
              'w-full max-h-60 overflow-auto',
              'bg-(--surface-colour-secondary)',
              'border border-(--border-colour-secondary)',
              'rounded-(--border-radius-md)',
              'shadow-lg',
              'py-1'
            )}
          >
            {options.map((option, index) => (
              <li
                key={option.value}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={option.value === value}
                aria-disabled={option.disabled}
                data-index={index}
                onClick={() => {
                  if (!option.disabled) {
                    handleSelect(option.value)
                  }
                }}
                className={cn(
                  'px-3 py-2 cursor-pointer',
                  'text-sm',
                  // Active/focused state
                  index === activeIndex && 'bg-(--surface-colour-hover)',
                  // Selected state
                  option.value === value && [
                    'text-(--text-colour-action-selected)',
                    'font-medium',
                  ],
                  // Disabled state
                  option.disabled && [
                    'opacity-50',
                    'cursor-not-allowed',
                    'text-(--text-colour-disabled)',
                  ],
                  // Hover state (when not disabled)
                  !option.disabled &&
                    index !== activeIndex &&
                    'hover:bg-(--surface-colour-hover)'
                )}
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Required hint - only show when no value is selected */}
      {required && !error && !hasValue && (
        <p className="text-xs">
          <span className="text-(--text-colour-warning)">*</span>
          <span className="text-(--text-colour-passive)">required</span>
        </p>
      )}

      {/* Error message */}
      {error && (
        <p
          id={errorId}
          role="alert"
          className={cn(
            'text-xs',
            'text-(--text-colour-error)'
          )}
        >
          {error}
        </p>
      )}

      {/* Helper text */}
      {helperText && !error && !required && (
        <p
          id={helperId}
          className={cn(
            'text-xs',
            'text-(--text-colour-passive)'
          )}
        >
          {helperText}
        </p>
      )}
    </div>
  )
}
