import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, X } from 'lucide-react'
import { useNotificationStore } from '@/store/notificationStore'
import { useAppStore } from '@/store/appStore'

export default function NotificationToast() {
  const { latestToast, dismissToast } = useNotificationStore()
  const { currentUser } = useAppStore()

  const shouldShow =
    latestToast &&
    (!latestToast.audience ||
      latestToast.audience === 'all' ||
      latestToast.audience === currentUser?.role)

  useEffect(() => {
    if (!shouldShow) return
    const timer = setTimeout(() => dismissToast(), 4000)
    return () => clearTimeout(timer)
  }, [latestToast?.id, shouldShow, dismissToast])

  return (
    <div className="fixed top-20 right-4 sm:right-6 z-50 pointer-events-none max-w-sm w-full pl-8 sm:pl-0">
      <AnimatePresence>
        {shouldShow && latestToast && (
          <motion.div
            key={latestToast.id}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl flex items-start gap-3"
            role="status"
            aria-live="polite"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
              <Bell className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {latestToast.title}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                {latestToast.message}
              </p>
            </div>
            <button
              type="button"
              onClick={dismissToast}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
