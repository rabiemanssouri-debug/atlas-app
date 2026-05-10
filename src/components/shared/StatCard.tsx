import { cn } from '@/lib/utils'

interface StatCardProps {
  title: string
  value: string
  change?: string
  changeType?: 'up' | 'down' | 'neutral'
  icon?: React.ReactNode
  sub?: string
}

export function StatCard({ title, value, change, changeType = 'neutral', icon, sub }: StatCardProps) {
  return (
    <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide">{title}</p>
        {icon && (
          <div className="w-8 h-8 rounded-lg bg-[var(--color-muted)] flex items-center justify-center text-[var(--color-muted-foreground)]">
            {icon}
          </div>
        )}
      </div>
      <p className="text-2xl font-semibold text-[var(--foreground)] mb-1">{value}</p>
      {(change || sub) && (
        <div className="flex items-center gap-1">
          {change && (
            <span className={cn(
              'text-xs font-medium',
              changeType === 'up'   && 'text-green-600',
              changeType === 'down' && 'text-red-600',
              changeType === 'neutral' && 'text-[var(--color-muted-foreground)]',
            )}>
              {changeType === 'up' && '↑ '}
              {changeType === 'down' && '↓ '}
              {change}
            </span>
          )}
          {sub && <span className="text-xs text-[var(--color-muted-foreground)]">{sub}</span>}
        </div>
      )}
    </div>
  )
}
