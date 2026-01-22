import { useEffect, useRef, useState } from 'preact/hooks'
import { X, User } from 'lucide-preact'
import { cn } from '../../lib/cn'
import { useTheme } from '../../lib/ThemeProvider'
import { Dropdown } from '../Dropdown'
import { Input } from '../Input'

const CUSTOMER_TYPE_OPTIONS = [
  { value: 'retail', label: 'Retail Store Owner' },
  { value: 'convenience', label: 'Convenience Shop' },
  { value: 'hospitality', label: 'Hospitality' },
  { value: 'catering', label: 'Catering & Events' },
  { value: 'online', label: 'Online/Delivery Only' },
]

export interface LoginDrawerProps {
  /** Whether the drawer is open */
  isOpen: boolean
  /** Callback when the drawer should close */
  onClose?: () => void
  /** Callback when login is submitted */
  onSubmit?: (data: { email: string; customerType?: string }) => void
  /** Callback when "Login with your password" is clicked */
  onPasswordLogin?: () => void
  /** Loading state for the submit button */
  loading?: boolean
  /** Error message to display */
  error?: string
  /** Title for the drawer */
  title?: string
  /** Description text */
  description?: string
  /** Show promotional card at bottom */
  showPromoCard?: boolean
}

export function LoginDrawer({
  isOpen,
  onClose,
  onSubmit,
  onPasswordLogin,
  loading = false,
  error,
  title = 'Log into your account',
  description = 'Please enter your email for a one-time-only code',
  showPromoCard = true,
}: LoginDrawerProps) {
  const { theme } = useTheme()
  const isBrandB = theme === 'brand-b'
  const drawerRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const [customerType, setCustomerType] = useState<string>('')
  const [email, setEmail] = useState<string>('')

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose?.()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement
      closeButtonRef.current?.focus()
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus()
      previousFocusRef.current = null
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || !drawerRef.current) return

    const drawer = drawerRef.current
    const focusableElements = drawer.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const firstFocusable = focusableElements[0]
    const lastFocusable = focusableElements[focusableElements.length - 1]

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return

      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault()
          lastFocusable?.focus()
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault()
          firstFocusable?.focus()
        }
      }
    }

    drawer.addEventListener('keydown', handleTabKey)
    return () => drawer.removeEventListener('keydown', handleTabKey)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      setCustomerType('')
      setEmail('')
    }
  }, [isOpen])

  const handleSubmit = (e: Event) => {
    e.preventDefault()
    onSubmit?.({ email, customerType: customerType || undefined })
  }

  if (!isOpen) return null

  return (
    <>
      <div
        className={cn(
          'fixed inset-0 z-40',
          'bg-(--surface-colour-page)',
          'transition-opacity'
        )}
        aria-hidden="true"
        onClick={onClose}
      />

      <div
        className={cn(
          'fixed inset-0 z-50',
          'flex items-center justify-center',
          'p-4'
        )}
      >
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-drawer-title"
          aria-describedby="login-drawer-description"
          className={cn(
            'relative w-full sm:w-[480px] max-w-full',
            'max-h-[90vh] overflow-auto',
            'bg-(--surface-colour-secondary)',
            'border border-(--border-colour-primary)',
            'shadow-[16px_32px_56px_-24px_rgba(0,0,0,0.1)]',
            'flex flex-col',
            'p-6 sm:p-10',
            'gap-6',
            'transform transition-all duration-300',
            isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          )}
        >
          <div className="flex justify-end items-center h-6 self-stretch">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className={cn(
                'w-6 h-6 flex items-center justify-center',
                'text-(--icon-colour-primary)',
                'hover:opacity-70',
                'focus:outline-none',
                'focus-visible:ring-2',
                'focus-visible:ring-(--border-colour-action-active)'
              )}
            >
              <X className="w-6 h-6" strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col items-start gap-10 w-full max-w-[400px]">
            <h2
              id="login-drawer-title"
              className={cn(
                'font-medium m-0 w-full',
                'text-(length:--font-size-heading-h4)',
                'leading-[120%]',
                'text-(--text-colour-brand)'
              )}
            >
              {title}
            </h2>

            <p
              id="login-drawer-description"
              className={cn(
                'text-(length:--font-size-body-md)',
                'leading-[140%]',
                'text-(--text-colour-body)',
                'm-0 w-full'
              )}
            >
              {description}
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-8 w-full">
              {error && (
                <div
                  role="alert"
                  className={cn(
                    'p-3',
                    'bg-(--surface-colour-error-light)',
                    'border border-(--border-colour-error)',
                    'rounded-(--border-radius-md)',
                    'text-(length:--font-size-body-sm)',
                    'text-(--text-colour-error)'
                  )}
                >
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-3 w-full">
                <Dropdown
                  label="Customer type"
                  options={CUSTOMER_TYPE_OPTIONS}
                  value={customerType}
                  onChange={setCustomerType}
                  fullWidth
                  required
                />

                <Input
                  label="Email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail((e.target as HTMLInputElement).value)}
                  onClear={() => setEmail('')}
                  fullWidth
                  required
                />
              </div>

              <div className="flex flex-col gap-4 w-full">
                <button
                  type="submit"
                  disabled={loading}
                  className={cn(
                    'w-full h-12',
                    'px-4 py-4',
                    'bg-(--surface-colour-action-secondary)',
                    'rounded-(--border-radius-round)',
                    'text-(--text-colour-action-on-secondary)',
                    'text-(length:--font-size-action-md)',
                    'font-medium leading-[110%]',
                    'flex items-center justify-center',
                    'transition-colors',
                    isBrandB ? 'hover:bg-black' : 'hover:bg-(--surface-colour-action-hover-secondary)',
                    'disabled:opacity-50 disabled:cursor-not-allowed'
                  )}
                >
                  {loading ? (
                    <svg
                      className="animate-spin h-4 w-4 mr-2"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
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
                  ) : null}
                  Continue
                </button>

                <button
                  type="button"
                  onClick={onPasswordLogin}
                  className={cn(
                    'w-full h-12',
                    'px-4 py-4',
                    'bg-transparent',
                    'border-[1.5px] border-(--border-colour-primary)',
                    'rounded-(--border-radius-round)',
                    'text-(--text-colour-action-on-tertiary)',
                    'text-(length:--font-size-action-md)',
                    'font-medium leading-[110%]',
                    'flex items-center justify-center',
                    'transition-colors',
                    'hover:bg-(--surface-colour-action-secondary)',
                    'hover:text-(--text-colour-action-inverse)',
                    'hover:border-transparent'
                  )}
                >
                  Login with your password
                </button>
              </div>
            </form>

            {showPromoCard && (
              <div
                className={cn(
                  'w-full',
                  'bg-(--surface-colour-brand-primary)',
                  'rounded-(--border-radius-xl)',
                  'p-4 sm:p-6',
                  'flex items-start gap-4 sm:gap-6',
                  'overflow-hidden'
                )}
              >
                <div className="flex flex-col items-start gap-5 sm:gap-8 flex-1">
                  <h3
                    className={cn(
                      'font-medium m-0',
                      'text-xl sm:text-(length:--font-size-heading-h5)',
                      'leading-[120%]',
                      'text-(--text-colour-inverse)'
                    )}
                  >
                    Join the family.
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      window.location.href = '#signup'
                    }}
                    className={cn(
                      'h-10',
                      'px-4 py-3',
                      isBrandB ? 'bg-black' : 'bg-(--surface-colour-action-primary)',
                      'rounded-(--border-radius-round)',
                      'text-(--text-colour-action-on-primary)',
                      'text-sm',
                      'font-medium leading-[110%]',
                      'inline-flex items-center gap-2',
                      'whitespace-nowrap',
                      'transition-all duration-200',
                      isBrandB ? 'hover:bg-neutral-800' : 'hover:bg-(--surface-colour-action-hover-primary)',
                      'hover:text-(--text-colour-action-inverse)',
                      'active:opacity-90'
                    )}
                  >
                    <User className="w-3 h-3 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <span className="px-2">Become a member</span>
                  </button>
                </div>
                <div className="shrink-0" aria-hidden="true">
                  <svg
                    width="144"
                    height="146"
                    viewBox="0 0 144 146"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="hidden sm:block"
                  >
                    <rect
                      x="0.75"
                      y="0.75"
                      width="142.5"
                      height="144.5"
                      rx="7.25"
                      className="fill-(--surface-colour-page) stroke-(--border-colour-primary)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M2 73H72V144L2 73Z"
                      className="fill-(--surface-colour-brand-primary) stroke-(--border-colour-primary)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M2 2L72 73M142 144L72 73M72 73H2L72 144V73Z"
                      className="stroke-(--border-colour-primary)"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <svg
                    width="84"
                    height="85"
                    viewBox="0 0 84 85"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="block sm:hidden"
                  >
                    <rect
                      x="0.75"
                      y="0.75"
                      width="82.5"
                      height="83.5"
                      rx="7.25"
                      className="fill-(--surface-colour-page) stroke-(--border-colour-primary)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M2 42.5H42V84L2 42.5Z"
                      className="fill-(--surface-colour-brand-primary) stroke-(--border-colour-primary)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M2 2L42 42.5M82 84L42 42.5M42 42.5H2L42 84V42.5Z"
                      className="stroke-(--border-colour-primary)"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
