import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, LogOut, Shield, GraduationCap } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import NotificationBell from './NotificationBell'
import { useAppStore } from '@/store/appStore'
import { cn } from '@/lib/utils'

const studentLinks = [
  { label: 'Home', href: '/' },
  { label: 'Live Radar', href: '/tracking' },
  { label: 'Book Seat', href: '/bookings' },
  { label: 'Routes', href: '/routes' },
  { label: 'Timetable', href: '/schedule' },
  { label: 'Report & Feedback', href: '/support' },
]

const adminLinks = [
  { label: 'Operations Dashboard', href: '/admin' },
  { label: 'Live Campus Map', href: '/tracking' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { currentUser, logout } = useAppStore()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const navLinks = currentUser?.role === 'admin' ? adminLinks : studentLinks

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b',
        scrolled
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-slate-200/80 dark:border-slate-800 py-3 shadow-sm'
          : 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-slate-200/50 dark:border-slate-800/50 py-3.5'
      )}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to={currentUser?.role === 'admin' ? '/admin' : '/'}
          className="flex items-center gap-2.5"
          aria-label="LPU Smart Shuttle Home"
        >
          <img
            src="/images/lpu-logo.png"
            alt="LPU Smart Shuttle"
            className="h-9 w-auto object-contain"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
          <div>
            <span className="text-base font-black tracking-tight text-slate-900 dark:text-white leading-tight block">
              LPU Smart Shuttle
            </span>
            <span className="text-[9px] font-bold tracking-[0.16em] text-blue-600 dark:text-blue-400 uppercase block -mt-0.5">
              {currentUser?.role === 'admin' ? 'Admin & Driver Dispatch' : 'Campus Transit'}
            </span>
          </div>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                'px-3.5 py-2 rounded-xl text-xs font-bold transition-colors',
                location.pathname === link.href
                  ? 'text-white bg-blue-600 shadow-sm shadow-blue-600/25'
                  : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {currentUser && <NotificationBell />}

          {currentUser && (
            <div className="hidden sm:flex items-center gap-2 pl-2 ml-1 border-l border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                {currentUser.role === 'admin' ? (
                  <Shield className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                ) : (
                  <GraduationCap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                )}
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-900 dark:text-white block leading-none max-w-[110px] truncate">
                    {currentUser.name}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 capitalize">
                    {currentUser.role === 'admin' ? 'Admin / Driver' : 'Student'}
                  </span>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                title="Sign out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Logout</span>
              </button>
            </div>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                'block px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors',
                location.pathname === link.href
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              )}
            >
              {link.label}
            </Link>
          ))}
          {currentUser && (
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 mt-2 px-3.5 py-2.5 rounded-xl text-sm font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30"
            >
              <LogOut className="w-4 h-4" />
              Logout ({currentUser.name})
            </button>
          )}
        </div>
      )}
    </header>
  )
}
