import type { ComponentChildren } from 'preact'
import { User } from 'lucide-preact'
import { cn } from '../../lib/cn'
import { Button } from '../Button'

// Geometric pattern SVG for brand card
function BrandPattern({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="145"
      height="146"
      viewBox="0 0 145 146"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_card_promo)">
        <mask id="path-1-inside-1_card_promo" fill="white">
          <path d="M0 8C0 3.58173 3.58172 0 8 0H136.413C140.831 0 144.413 3.58172 144.413 8V138C144.413 142.418 140.831 146 136.413 146H7.99999C3.58172 146 0 142.418 0 138V8Z" />
        </mask>
        <path
          d="M0 8C0 3.58173 3.58172 0 8 0H136.413C140.831 0 144.413 3.58172 144.413 8V138C144.413 142.418 140.831 146 136.413 146H7.99999C3.58172 146 0 142.418 0 138V8Z"
          fill="#FAF9F5"
        />
        <path
          d="M1.94922 72.8495H72.1168V143.761L1.94922 72.8495Z"
          fill="#FC4C02"
        />
        <path
          d="M1.94922 2.67896L72.1168 72.8495M142.284 143.761L72.1168 72.8495M72.1168 72.8495H1.94922L72.1168 143.761V72.8495Z"
          stroke="black"
          strokeWidth="1.5"
        />
      </g>
      <defs>
        <clipPath id="clip0_card_promo">
          <rect width="145" height="146" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}

export interface CardProps {
  /** Additional class name */
  className?: string
  /** Card title */
  title?: string
  /** Primary action button text */
  primaryAction?: string
  /** Primary action click handler */
  onPrimaryAction?: () => void
  /** Card size */
  size?: 'default' | 'compact'
  /** Show icon in primary action button */
  showActionIcon?: boolean
  /** Card children (body content) */
  children?: ComponentChildren
}

export function Card({
  title,
  primaryAction,
  onPrimaryAction,
  size = 'default',
  showActionIcon = true,
  children,
  className,
}: CardProps) {
  return (
    <article
      className={cn(
        'flex items-stretch',
        'bg-(--surface-colour-brand-primary)',
        'rounded-(--border-radius-lg)',
        'overflow-hidden',
        size === 'default' && 'p-6 gap-6 w-full max-w-[394px]',
        size === 'compact' && 'p-4 gap-4 w-full max-w-[295px] h-[138px]',
        className
      )}
    >
      {/* Content section */}
      <div
        className={cn(
          'flex flex-col flex-1 min-w-0',
          size === 'default' && 'gap-8',
          size === 'compact' && 'gap-5'
        )}
      >
        {title && (
          <h3
            className={cn(
              'font-heading font-medium m-0 w-full',
              'text-(--text-colour-inverse)',
              size === 'default' && 'text-[32px] leading-[1.2]',
              size === 'compact' && 'text-xl leading-[1.2]'
            )}
          >
            {title}
          </h3>
        )}
        {primaryAction && (
          <Button
            variant="primary"
            size="sm"
            className="self-start"
            onClick={onPrimaryAction}
          >
            {showActionIcon && (
              <User className="w-3 h-3 shrink-0" aria-hidden="true" />
            )}
            <span className="px-2">{primaryAction}</span>
          </Button>
        )}
        {children && (
          <div className="text-(--text-colour-inverse)">{children}</div>
        )}
      </div>
      {/* Graphic section */}
      <div
        className={cn(
          'shrink-0 self-center',
          size === 'default' && 'w-[145px] h-[146px]',
          size === 'compact' && 'w-[84px] h-[85px]'
        )}
      >
        <BrandPattern className="w-full h-full" />
      </div>
    </article>
  )
}
