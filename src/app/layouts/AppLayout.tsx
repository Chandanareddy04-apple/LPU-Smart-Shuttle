import { Outlet } from 'react-router-dom'
import Navbar from '@/components/common/Navbar'
import SOSButton from '@/components/common/SOSButton'
import NotificationToast from '@/components/common/NotificationToast'
import { useAppStore } from '@/store/appStore'

export default function AppLayout() {
  const { currentUser } = useAppStore()

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <NotificationToast />
      <main id="main-content" className="flex-1 pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
      <footer className="border-t border-slate-200/80 dark:border-slate-800 py-5 px-6 text-center text-xs text-slate-400 bg-white/50 dark:bg-slate-900/50">
        LPU Smart Shuttle • Lovely Professional University • Wait Less, Ride Smart
      </footer>
      {currentUser?.role === 'student' && <SOSButton />}
    </div>
  )
}
