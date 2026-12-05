import { useRef, useState } from 'react'
import { Bell, CheckCheck, Trash2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNotificationStore } from '@/store/notificationStore'
import { useAppStore } from '@/store/appStore'
import { useClickOutside } from '@/hooks/useClickOutside'
import { formatRelativeTime, cn } from '@/lib/utils'

const typeMeta: Record<string, { dot: string; label: string }> = {
  delay: { dot: 'bg-amber-500', label: 'Delay' },
  announcement: { dot: 'bg-blue-600', label: 'Notice' },
  trip: { dot: 'bg-emerald-500', label: 'Trip' },
  system: { dot: 'bg-indigo-500', label: 'Alert' },
}

export default function NotificationBell() {
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState<'all' | 'unread'>('all')
  const { notifications, markRead, markAllRead, clearAll } = useNotificationStore()
  const { currentUser } = useAppStore()
  const ref = useRef<HTMLDivElement>(null)
  useClickOutside(ref, () => setOpen(false))

  const role = currentUser?.role
  const roleNotifications = notifications.filter(
    (n) => !n.audience || n.audience === 'all' || n.audience === role
  )
  const unreadCount = roleNotifications.filter((n) => !n.read).length
  const visible =
    filter === 'unread' ? roleNotifications.filter((n) => !n.read) : roleNotifications

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
        aria-label={`Notifications – ${unreadCount} unread`}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span
            className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full text-[10px] font-bold text-white bg-red-500 flex items-center justify-center leading-none"
            aria-live="polite"
            aria-atomic="true"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute right-0 top-full mt-2 w-80 sm:w-96 rounded-2xl overflow-hidden z-50 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl"
            role="dialog"
            aria-label="Notifications panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  Notifications
                </span>
                {unreadCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold text-white bg-red-500">
                    {unreadCount}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={() => markAllRead(role)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Mark read
                  </button>
                )}
                {roleNotifications.length > 0 && (
                  <button
                    type="button"
                    onClick={() => clearAll(role)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-red-500"
                    title="Clear all notifications"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center gap-1.5 bg-slate-50/70 dark:bg-slate-800/40">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors',
                  filter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                )}
              >
                All ({roleNotifications.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('unread')}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors',
                  filter === 'unread'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                )}
              >
                Unread ({unreadCount})
              </button>
            </div>

            {/* Notification Items */}
            <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {visible.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400">
                  {filter === 'unread' ? 'All caught up — no unread alerts.' : 'No notifications yet.'}
                </div>
              ) : (
                visible.map((n) => {
                  const meta = typeMeta[n.type] || typeMeta.system
                  return (
                    <button
                      type="button"
                      key={n.id}
                      onClick={() => markRead(n.id)}
                      className={cn(
                        'w-full text-left flex gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors',
                        !n.read && 'bg-blue-50/40 dark:bg-blue-950/20'
                      )}
                    >
                      <div
                        className={cn(
                          'w-2 h-2 rounded-full mt-1.5 flex-shrink-0',
                          n.read ? 'bg-slate-300 dark:bg-slate-700' : meta.dot
                        )}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={cn(
                              'text-xs leading-snug truncate',
                              n.read
                                ? 'font-medium text-slate-600 dark:text-slate-300'
                                : 'font-bold text-slate-900 dark:text-white'
                            )}
                          >
                            {n.title}
                          </p>
                          <span className="text-[10px] font-semibold text-slate-400 whitespace-nowrap">
                            {formatRelativeTime(n.timestamp)}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                          {n.message}
                        </p>
                      </div>
                    </button>
                  )
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
