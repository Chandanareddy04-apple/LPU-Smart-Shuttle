import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Shield, GraduationCap, ArrowRight, Lock, User,
  Sparkles, Eye, EyeOff, MapPin, Clock, Ticket
} from 'lucide-react'
import { useAppStore, type UserRole } from '@/store/appStore'
import ThemeToggle from '@/components/common/ThemeToggle'

const DEMO_USERS: Record<UserRole, { id: string; name: string; password: string; hint: string }> = {
  student: {
    id: '12518857',
    name: 'Chandana Reddy',
    password: 'student123',
    hint: 'Reg No: 12518857 • Pass: student123',
  },
  admin: {
    id: 'DRV-402',
    name: 'Balwinder Singh',
    password: 'admin123',
    hint: 'Staff ID: DRV-402 • Pass: admin123',
  },
}

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAppStore()

  const [role, setRole] = useState<UserRole>('student')
  const [userId, setUserId] = useState(DEMO_USERS.student.id)
  const [name, setName] = useState(DEMO_USERS.student.name)
  const [password, setPassword] = useState(DEMO_USERS.student.password)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleRoleSwitch = (nextRole: UserRole) => {
    setRole(nextRole)
    setUserId(DEMO_USERS[nextRole].id)
    setName(DEMO_USERS[nextRole].name)
    setPassword(DEMO_USERS[nextRole].password)
    setError('')
  }

  const completeLogin = (targetRole: UserRole, idVal: string, nameVal: string) => {
    login({
      role: targetRole,
      id: idVal.trim(),
      name: nameVal.trim() || DEMO_USERS[targetRole].name,
    })
    navigate(targetRole === 'admin' ? '/admin' : '/', { replace: true })
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!userId.trim()) {
      setError(role === 'student' ? 'Please enter your Registration Number.' : 'Please enter your Staff / Driver ID.')
      return
    }
    if (password.trim().length < 4) {
      setError('Password must be at least 4 characters.')
      return
    }
    completeLogin(role, userId, name)
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 grid grid-cols-1 lg:grid-cols-12">
      {/* ── LEFT VISUAL CAMPUS SHOWCASE (7 COLS) ── */}
      <div className="relative lg:col-span-7 overflow-hidden bg-slate-900 text-white flex flex-col justify-between p-6 sm:p-10 min-h-[280px] lg:min-h-screen">
        {/* Background LPU Golf Cart Photo */}
        <img
          src="/images/lpu-cart-3.jpg"
          alt="LPU Electric Golf Cart on Campus Road"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/40" />

        {/* Top Brand Pill */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white p-1.5 shadow-lg flex items-center justify-center">
              <img
                src="/images/lpu-logo.png"
                alt="LPU Smart Shuttle"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="text-base font-black tracking-tight block leading-tight">
                LPU Smart Shuttle
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-300">
                Lovely Professional University
              </span>
            </div>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Campus Transit Live
          </div>
        </div>

        {/* Bottom Copy & Campus Fleet Photos */}
        <div className="relative z-10 space-y-6 mt-8 lg:mt-0">
          <div className="max-w-xl space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.08]">
              Wait Less.{' '}
              <span className="text-blue-400">Ride Smart</span> Across Campus.
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Live golf cart GPS tracking, exact arrival ETAs, seat occupancy alerts, instant seat booking, and smart walking comparisons across all 14 LPU stops.
            </p>
          </div>

          {/* 3 Feature Highlights */}
          <div className="grid grid-cols-3 gap-3 max-w-xl">
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
              <MapPin className="w-4 h-4 text-blue-400 mb-1" />
              <div className="text-sm font-black">14 Stops</div>
              <div className="text-[11px] text-slate-300">Main Gate to Hostels</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
              <Clock className="w-4 h-4 text-emerald-400 mb-1" />
              <div className="text-sm font-black">Live ETAs</div>
              <div className="text-[11px] text-slate-300">5 Main Gate Routes</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
              <Ticket className="w-4 h-4 text-amber-400 mb-1" />
              <div className="text-sm font-black">Seat Pass</div>
              <div className="text-[11px] text-slate-300">Instant Boarding PIN</div>
            </div>
          </div>

          {/* Real Fleet Photo Strip */}
          <div className="hidden sm:grid grid-cols-2 gap-3 max-w-xl">
            <div className="relative h-28 rounded-2xl overflow-hidden border border-white/15 shadow-lg">
              <img
                src="/images/lpu-cart-1.jpg"
                alt="LPU Electric Golf Cart at Chancellory Block 30"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
              <span className="absolute bottom-2.5 left-3 text-[11px] font-bold text-white">
                Chancellory &amp; Academic Loop
              </span>
            </div>
            <div className="relative h-28 rounded-2xl overflow-hidden border border-white/15 shadow-lg">
              <img
                src="/images/lpu-cart-2.jpg"
                alt="LPU Golf Cart on Campus Corridor"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
              <span className="absolute bottom-2.5 left-3 text-[11px] font-bold text-white">
                Zero-Emission Campus Fleet
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT SIGN IN FORM PANEL (5 COLS) ── */}
      <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Campus Portal Access
          </span>
          <ThemeToggle />
        </div>

        <div className="w-full max-w-md mx-auto my-8 space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Welcome Back
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Sign in as a Student for live tracking &amp; booking, or as Admin / Driver for fleet dispatch.
            </p>
          </div>

          {/* Role Toggle */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
            <button
              type="button"
              onClick={() => handleRoleSwitch('student')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
                role === 'student'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Student
            </button>
            <button
              type="button"
              onClick={() => handleRoleSwitch('admin')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
                role === 'admin'
                  ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Shield className="w-4 h-4" />
              Admin / Driver
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1.5">
                {role === 'student' ? 'Registration Number' : 'Staff / Driver ID'}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder={role === 'student' ? 'e.g. 12518857' : 'e.g. DRV-402'}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-2 rounded-xl border border-red-200 dark:border-red-900">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md shadow-blue-600/25 flex items-center justify-center gap-2 transition-all"
            >
              Sign In as {role === 'student' ? 'Student' : 'Admin / Driver'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* One-Click Demo Access */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2.5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="font-bold uppercase tracking-wider flex items-center gap-1 text-blue-600 dark:text-blue-400">
                <Sparkles className="w-3.5 h-3.5" /> Quick Demo Login
              </span>
              <span>{DEMO_USERS[role].hint}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => completeLogin('student', DEMO_USERS.student.id, DEMO_USERS.student.name)}
                className="py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
              >
                Demo Student
              </button>
              <button
                type="button"
                onClick={() => completeLogin('admin', DEMO_USERS.admin.id, DEMO_USERS.admin.name)}
                className="py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
              >
                Demo Admin / Driver
              </button>
            </div>
          </div>
        </div>

        <footer className="text-center lg:text-left text-xs text-slate-400">
          LPU Smart Shuttle • Wait Less, Ride Smart
        </footer>
      </div>
    </div>
  )
}
