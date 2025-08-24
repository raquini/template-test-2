import { describe, it, expect } from 'vitest'
import { render, screen } from '@/test/utils'
import { Badge, badgeVariants } from './badge'

describe('Badge', () => {
  it('renders without crashing', () => {
    render(<Badge>Test badge</Badge>)
    expect(screen.getByText('Test badge')).toBeInTheDocument()
  })

  it('applies data-slot attribute', () => {
    render(<Badge data-testid="badge">Badge content</Badge>)
    expect(screen.getByTestId('badge')).toHaveAttribute('data-slot', 'badge')
  })

  it('renders as span element by default', () => {
    render(<Badge data-testid="badge">Badge</Badge>)
    const badge = screen.getByTestId('badge')
    expect(badge.tagName).toBe('SPAN')
  })

  it('applies default variant classes', () => {
    render(<Badge data-testid="badge">Default badge</Badge>)
    const badge = screen.getByTestId('badge')
    expect(badge).toHaveClass(
      'inline-flex',
      'items-center',
      'justify-center',
      'rounded-md',
      'border',
      'px-2',
      'py-0.5',
      'text-xs',
      'font-medium',
      'w-fit',
      'whitespace-nowrap',
      'shrink-0',
      'border-transparent',
      'bg-primary',
      'text-primary-foreground'
    )
  })

  it('applies secondary variant classes', () => {
    render(<Badge variant="secondary" data-testid="badge">Secondary badge</Badge>)
    const badge = screen.getByTestId('badge')
    expect(badge).toHaveClass(
      'border-transparent',
      'bg-secondary',
      'text-secondary-foreground'
    )
  })

  it('applies destructive variant classes', () => {
    render(<Badge variant="destructive" data-testid="badge">Destructive badge</Badge>)
    const badge = screen.getByTestId('badge')
    expect(badge).toHaveClass(
      'border-transparent',
      'bg-destructive',
      'text-white'
    )
  })

  it('applies outline variant classes', () => {
    render(<Badge variant="outline" data-testid="badge">Outline badge</Badge>)
    const badge = screen.getByTestId('badge')
    expect(badge).toHaveClass(
      'text-foreground'
    )
  })

  it('merges custom className with variant classes', () => {
    render(<Badge className="custom-badge" data-testid="badge">Custom badge</Badge>)
    const badge = screen.getByTestId('badge')
    expect(badge).toHaveClass('custom-badge', 'inline-flex', 'bg-primary')
  })

  it('passes through all span props', () => {
    render(<Badge id="custom-id" data-custom="value" data-testid="badge">Badge</Badge>)
    const badge = screen.getByTestId('badge')
    expect(badge).toHaveAttribute('id', 'custom-id')
    expect(badge).toHaveAttribute('data-custom', 'value')
  })

  it('renders children content', () => {
    render(<Badge>Badge text</Badge>)
    expect(screen.getByText('Badge text')).toBeInTheDocument()
  })

  it('renders complex children', () => {
    render(
      <Badge>
        <span data-testid="icon">⭐</span>
        Badge with icon
      </Badge>
    )
    expect(screen.getByTestId('icon')).toBeInTheDocument()
    expect(screen.getByText('Badge with icon')).toBeInTheDocument()
  })

  it('supports asChild prop with false (default)', () => {
    render(<Badge asChild={false} data-testid="badge">Default span</Badge>)
    const badge = screen.getByTestId('badge')
    expect(badge.tagName).toBe('SPAN')
  })

  it('supports asChild prop with true', () => {
    render(
      <Badge asChild data-testid="badge-link">
        <a href="/test">Link badge</a>
      </Badge>
    )
    const link = screen.getByTestId('badge-link')
    expect(link.tagName).toBe('A')
    expect(link).toHaveAttribute('href', '/test')
    expect(link).toHaveClass('inline-flex', 'bg-primary')
  })

  it('works with button as child', () => {
    render(
      <Badge asChild>
        <button data-testid="badge-button" type="button">
          Button badge
        </button>
      </Badge>
    )
    const button = screen.getByTestId('badge-button')
    expect(button.tagName).toBe('BUTTON')
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass('inline-flex', 'bg-primary')
  })

  it('applies focus and accessibility classes', () => {
    render(<Badge data-testid="badge">Focus badge</Badge>)
    const badge = screen.getByTestId('badge')
    expect(badge).toHaveClass(
      'focus-visible:border-ring',
      'focus-visible:ring-ring/50',
      'focus-visible:ring-[3px]',
      'aria-invalid:ring-destructive/20',
      'aria-invalid:border-destructive'
    )
  })

  it('applies SVG and transition classes', () => {
    render(<Badge data-testid="badge">SVG badge</Badge>)
    const badge = screen.getByTestId('badge')
    expect(badge).toHaveClass(
      '[&>svg]:size-3',
      'gap-1',
      '[&>svg]:pointer-events-none',
      'transition-[color,box-shadow]',
      'overflow-hidden'
    )
  })

  it('supports different variants with asChild', () => {
    render(
      <Badge variant="destructive" asChild>
        <button data-testid="destructive-button">Destructive button</button>
      </Badge>
    )
    const button = screen.getByTestId('destructive-button')
    expect(button).toHaveClass('bg-destructive', 'text-white')
  })

  it('handles empty children', () => {
    render(<Badge data-testid="empty-badge"></Badge>)
    expect(screen.getByTestId('empty-badge')).toBeInTheDocument()
  })

  it('is a function component', () => {
    expect(typeof Badge).toBe('function')
    expect(Badge.name).toBe('Badge')
  })
})

describe('badgeVariants', () => {
  it('returns correct classes for default variant', () => {
    const classes = badgeVariants()
    expect(classes).toContain('border-transparent')
    expect(classes).toContain('bg-primary')
    expect(classes).toContain('text-primary-foreground')
  })

  it('returns correct classes for secondary variant', () => {
    const classes = badgeVariants({ variant: 'secondary' })
    expect(classes).toContain('bg-secondary')
    expect(classes).toContain('text-secondary-foreground')
  })

  it('returns correct classes for destructive variant', () => {
    const classes = badgeVariants({ variant: 'destructive' })
    expect(classes).toContain('bg-destructive')
    expect(classes).toContain('text-white')
  })

  it('returns correct classes for outline variant', () => {
    const classes = badgeVariants({ variant: 'outline' })
    expect(classes).toContain('text-foreground')
  })

  it('returns base classes for all variants', () => {
    const classes = badgeVariants()
    expect(classes).toContain('inline-flex')
    expect(classes).toContain('items-center')
    expect(classes).toContain('justify-center')
    expect(classes).toContain('rounded-md')
    expect(classes).toContain('border')
    expect(classes).toContain('px-2')
    expect(classes).toContain('py-0.5')
    expect(classes).toContain('text-xs')
    expect(classes).toContain('font-medium')
  })

  it('handles undefined variant (uses default)', () => {
    const classes = badgeVariants({ variant: undefined })
    expect(classes).toContain('bg-primary')
    expect(classes).toContain('text-primary-foreground')
  })
})

describe('Badge Integration', () => {
  it('renders badge with icon', () => {
    render(
      <Badge data-testid="icon-badge">
        <svg data-testid="badge-icon">
          <path />
        </svg>
        New
      </Badge>
    )
    expect(screen.getByTestId('icon-badge')).toBeInTheDocument()
    expect(screen.getByTestId('badge-icon')).toBeInTheDocument()
    expect(screen.getByText('New')).toBeInTheDocument()
  })

  it('renders different badge variants together', () => {
    render(
      <div>
        <Badge data-testid="default">Default</Badge>
        <Badge variant="secondary" data-testid="secondary">Secondary</Badge>
        <Badge variant="destructive" data-testid="destructive">Destructive</Badge>
        <Badge variant="outline" data-testid="outline">Outline</Badge>
      </div>
    )
    
    expect(screen.getByTestId('default')).toHaveClass('bg-primary')
    expect(screen.getByTestId('secondary')).toHaveClass('bg-secondary')
    expect(screen.getByTestId('destructive')).toHaveClass('bg-destructive')
    expect(screen.getByTestId('outline')).toHaveClass('text-foreground')
  })

  it('works as link with proper styling', () => {
    render(
      <Badge variant="secondary" asChild>
        <a href="/profile" data-testid="profile-link">
          Profile Badge
        </a>
      </Badge>
    )
    
    const link = screen.getByTestId('profile-link')
    expect(link.tagName).toBe('A')
    expect(link).toHaveAttribute('href', '/profile')
    expect(link).toHaveClass('bg-secondary', 'text-secondary-foreground')
    expect(screen.getByText('Profile Badge')).toBeInTheDocument()
  })

  it('maintains accessibility with asChild', () => {
    render(
      <Badge asChild>
        <button 
          aria-label="Close notification"
          data-testid="close-badge"
        >
          ×
        </button>
      </Badge>
    )
    
    const button = screen.getByTestId('close-badge')
    expect(button).toHaveAttribute('aria-label', 'Close notification')
    expect(button).toHaveClass('focus-visible:border-ring')
  })
})