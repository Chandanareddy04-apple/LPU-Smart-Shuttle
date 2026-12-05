import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  title: string
  subtitle?: string
  icon?: LucideIcon
  iconColor?: string
  actions?: React.ReactNode
  breadcrumb?: { label: string; path?: string }[]
  className?: string
}

export default function PageHeader({
  title, subtitle, icon: Icon, iconColor = '#2563EB',
  actions, className,
}: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn('flex items-start justify-between gap-4 mb-6', className)}
    >
      <div className="flex items-center gap-4">
        {Icon && (
          <div
            className="hidden sm:flex w-11 h-11 rounded-xl items-center justify-center flex-shrink-0"
            style={{ background: `${iconColor}18` }}
          >
            <Icon className="w-5.5 h-5.5" style={{ color: iconColor }} />
          </div>
        )}
        <div>
          <h1 className="text-h3 font-semibold text-[var(--text-primary)]">{title}</h1>
          {subtitle && (
            <p className="mt-0.5 text-sm text-[var(--text-secondary)]">{subtitle}</p>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>
      )}
    </motion.div>
  )
}
