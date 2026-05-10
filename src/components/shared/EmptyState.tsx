interface EmptyStateProps {
  title: string
  description?: string
  action?: React.ReactNode
  icon?: React.ReactNode
}

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && (
        <div className="w-12 h-12 rounded-full bg-[var(--color-muted)] flex items-center justify-center mb-4 text-[var(--color-muted-foreground)]">
          {icon}
        </div>
      )}
      <h3 className="text-sm font-semibold text-[var(--foreground)] mb-1">{title}</h3>
      {description && <p className="text-sm text-[var(--color-muted-foreground)] mb-4 max-w-sm">{description}</p>}
      {action}
    </div>
  )
}
