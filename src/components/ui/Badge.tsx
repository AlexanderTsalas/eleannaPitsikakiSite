import { cn } from '@/lib/utils'

type BadgeVariant = 'gold' | 'outline' | 'muted'

interface BadgeProps {
  variant?: BadgeVariant
  className?: string
  children: React.ReactNode
}

const variantClasses: Record<BadgeVariant, string> = {
  gold: 'bg-gold/20 text-gold border border-gold/30',
  outline: 'bg-transparent text-cream border border-border',
  muted: 'bg-surface text-muted border border-border',
}

export function Badge({ variant = 'gold', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 text-xs font-mono uppercase tracking-widest',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
