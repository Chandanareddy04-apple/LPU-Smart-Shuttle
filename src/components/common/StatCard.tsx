import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCountUp } from '@/hooks/useCountUp'

interface StatCardProps {
  title: string
  value: number | string
  unit?: string
  icon: LucideIcon
  iconColor?: string
  iconBg?: string
  trend?: number // positive = up, negative = down
  trendLabel?: string
  description?: string
  className?: string
  animate?: boolean
}

export default function StatCard({
  title, value, unit, icon: Icon,
  iconColor = '#2563EB', iconBg = 'rgba(37,99,235,0.1)',
  trend, trendLabel, description, className, animate = true,
}: StatCardProps) {
  const numericValue = typeof value === 'number' ? value : parseFloat(String(value)) || 0
  const displayValue = animate && typeof value === 'number'
    ? useCountUp(numericValue, 1200) // eslint-disable-line react-hooks/rules-of-hooks
    : value

  const trendPositive = (trend ?? 0) > 0
  const trendNeutral = trend === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={cn('rounded-card p-5 hover-lift', className)}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Icon */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: iconBg }}
        >
          <Icon className="w-5 h-5" style={{ color: iconColor }} />
        </div>

        {/* Trend badge */}
        {trend !== undefined && (
          <div
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold',
              trendNeutral
                ? 'bg-[var(--surface-muted)] text-[var(--text-muted)]'
                : trendPositive
                ? 'bg-[rgba(16,185,129,0.1)] text-[#059669]'
                : 'bg-[rgba(239,68,68,0.1)] text-[#DC2626]'
            )}
          >
            {trendNeutral
              ? <Minus className="w-3 h-3" />
              : trendPositive
              ? <TrendingUp className="w-3 h-3" />
              : <TrendingDown className="w-3 h-3" />
            }
            {trend !== 0 && <span>{Math.abs(trend)}%</span>}
          </div>
        )}
      </div>

      {/* Value */}
      <div className="mt-4">
        <div className="flex items-baseline gap-1">
          <span
            className="text-[28px] font-700 leading-none tracking-tight stat-number"
            style={{ color: 'var(--text-primary)' }}
          >
            {displayValue}
          </span>
          {unit && (
            <span className="text-sm font-medium text-[var(--text-muted)]">{unit}</span>
          )}
        </div>
        <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">{title}</p>
        {(description || trendLabel) && (
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">{description || trendLabel}</p>
        )}
      </div>
    </motion.div>
  )
}
