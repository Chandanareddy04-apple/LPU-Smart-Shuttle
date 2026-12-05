import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold leading-none border',
  {
    variants: {
      variant: {
        default: 'bg-[var(--surface-muted)] text-[var(--text-secondary)] border-[var(--border)]',
        primary: 'bg-[rgba(37,99,235,0.1)] text-[#2563EB] border-[rgba(37,99,235,0.2)]',
        secondary: 'bg-[rgba(79,70,229,0.1)] text-[#4F46E5] border-[rgba(79,70,229,0.2)]',
        success: 'status-on-time',
        warning: 'status-delayed',
        danger: 'status-cancelled',
        info: 'status-arriving',
        muted: 'status-completed',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  dot?: boolean
}

export default function Badge({ className, variant, dot, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot && (
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{
            background: variant === 'success' ? '#10B981'
              : variant === 'warning' ? '#F59E0B'
              : variant === 'danger' ? '#EF4444'
              : variant === 'info' ? '#2563EB'
              : 'currentColor',
          }}
        />
      )}
      {children}
    </span>
  )
}

export function StatusBadge({ status }: { status: 'on-time' | 'delayed' | 'arriving' | 'completed' | 'cancelled' | 'active' | 'scheduled' }) {
  const map: Record<string, { variant: BadgeProps['variant']; label: string }> = {
    'on-time': { variant: 'success', label: 'On Time' },
    'delayed': { variant: 'warning', label: 'Delayed' },
    'arriving': { variant: 'info', label: 'Arriving' },
    'completed': { variant: 'muted', label: 'Completed' },
    'cancelled': { variant: 'danger', label: 'Cancelled' },
    'active': { variant: 'primary', label: 'Active' },
    'scheduled': { variant: 'secondary', label: 'Scheduled' },
  }
  const { variant, label } = map[status] ?? map['completed']
  return <Badge variant={variant} dot>{label}</Badge>
}

export function CrowdBadge({ level }: { level: number }) {
  const variant = level < 40 ? 'success' : level < 70 ? 'warning' : 'danger'
  const label = level < 40 ? 'Low' : level < 70 ? 'Medium' : 'High'
  return <Badge variant={variant} dot>{label} crowd</Badge>
}
