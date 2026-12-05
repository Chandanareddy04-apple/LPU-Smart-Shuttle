import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bus, Shield, GraduationCap, ArrowRight, Lock, User, Sparkles } from 'lucide-react'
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
    name: 'Balwinder Singh (Dispatch / Driver)',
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
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between p-6">
      {/* Top Bar */}
      <header className="max-w-6xl w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/30">
            <Bus className="w-5 h-5" />
          </div>
          <div>
            <span className="text-base font-black tracking-tight block leading-tight">
              LPU Smart Shuttle
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Campus Transit Platform
            </span>
          </div>
        </div>
        <ThemeToggle />
      </header>

      {/* Center Login Card */}
      <main className="max-w-md w-full mx-auto my-8">
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xl p-7 space-y-6">
          <div className="text-center space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-900 text-[11px] font-bold text-blue-700 dark:text-blue-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Lovely Professional University
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white pt-1">
              Sign In to Continue
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Choose Student access for live tracking & ETAs, or Admin / Driver for fleet dispatch.
            </p>
          </div>

          {/* Role Toggle */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800">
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

          {/* Form */}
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
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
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
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                />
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
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span className="font-bold uppercase tracking-wider flex items-center gap-1 text-blue-600 dark:text-blue-400">
                <Sparkles className="w-3.5 h-3.5" /> Quick Demo Access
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
      </main>

      <footer className="text-center text-xs text-slate-400">
        LPU Smart Shuttle • Wait Less, Ride Smart
      </footer>
    </div>
  )
}
