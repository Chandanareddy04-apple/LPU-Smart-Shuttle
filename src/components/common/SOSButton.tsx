import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone } from 'lucide-react'
import { useNotificationStore } from '@/store/notificationStore'
import { useAppStore } from '@/store/appStore'

export default function SOSButton() {
  const [triggered, setTriggered] = useState(false)
  const { addNotification } = useNotificationStore()
  const { currentUser } = useAppStore()

  const handleSOS = () => {
    setTriggered(true)
    addNotification({
      type: 'system',
      title: 'SOS Alert Sent',
      message: 'Campus security and transit dispatch have been alerted. Stay at your current stop.',
      audience: 'student',
    })
    addNotification({
      type: 'system',
      title: `SOS Alert from ${currentUser?.name || 'Student'}`,
      message: `Student ID ${currentUser?.id || 'Unknown'} triggered Emergency SOS.`,
      audience: 'admin',
    })
    setTimeout(() => setTriggered(false), 4000)
  }

  return (
    <>
      <div className="fixed bottom-24 left-6 z-40 md:bottom-8">
        <button
          onClick={handleSOS}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold text-white shadow-elevation transition-all hover:scale-105 active:scale-95"
          style={{ background: '#EF4444' }}
          aria-label="Emergency SOS – Call campus security"
        >
          <Phone className="w-4 h-4" />
          SOS
        </button>
      </div>

      <AnimatePresence>
        {triggered && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-40 left-4 right-4 md:left-auto md:right-6 md:w-80 z-50 p-4 rounded-2xl"
            style={{
              background: 'var(--surface)',
              border: '1px solid rgba(239,68,68,0.3)',
              boxShadow: 'var(--shadow-glass)',
            }}
            role="alert"
            aria-live="assertive"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-red-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">SOS Alert Sent!</p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Campus security notified. Help is on the way. Stay calm at your location.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
