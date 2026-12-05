import { ReactNode } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import LoginPage from '@/features/auth/LoginPage'
import HomePage from '@/features/landing/HomePage'
import LiveTracking from '@/features/tracking/LiveTracking'
import SchedulePage from '@/features/schedule/SchedulePage'
import RoutesPage from '@/features/routes/RoutesPage'
import BookingsPage from '@/features/bookings/BookingsPage'
import SupportPage from '@/features/support/SupportPage'
import AdminDashboard from '@/features/admin/AdminDashboard'
import { useAppStore, type UserRole } from '@/store/appStore'

function RequireAuth({
  children,
  allowedRoles,
}: {
  children: ReactNode
  allowedRoles?: UserRole[]
}) {
  const { currentUser } = useAppStore()
  if (!currentUser) {
    return <Navigate to="/login" replace />
  }
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to={currentUser.role === 'admin' ? '/admin' : '/'} replace />
  }
  return <>{children}</>
}

function LoginRedirect() {
  const { currentUser } = useAppStore()
  if (currentUser) {
    return <Navigate to={currentUser.role === 'admin' ? '/admin' : '/'} replace />
  }
  return <LoginPage />
}

function DefaultFallback() {
  const { currentUser } = useAppStore()
  if (!currentUser) return <Navigate to="/login" replace />
  return <Navigate to={currentUser.role === 'admin' ? '/admin' : '/'} replace />
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginRedirect />} />

        <Route
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          {/* Student Routes (all core project features) */}
          <Route
            path="/"
            element={
              <RequireAuth allowedRoles={['student']}>
                <HomePage />
              </RequireAuth>
            }
          />
          <Route
            path="/routes"
            element={
              <RequireAuth allowedRoles={['student']}>
                <RoutesPage />
              </RequireAuth>
            }
          />
          <Route
            path="/schedule"
            element={
              <RequireAuth allowedRoles={['student']}>
                <SchedulePage />
              </RequireAuth>
            }
          />
          <Route
            path="/bookings"
            element={
              <RequireAuth allowedRoles={['student']}>
                <BookingsPage />
              </RequireAuth>
            }
          />
          <Route
            path="/support"
            element={
              <RequireAuth allowedRoles={['student']}>
                <SupportPage />
              </RequireAuth>
            }
          />

          {/* Live Map (Student primary feature, also viewable by Admin/Driver) */}
          <Route
            path="/tracking"
            element={
              <RequireAuth allowedRoles={['student', 'admin']}>
                <LiveTracking />
              </RequireAuth>
            }
          />

          {/* Admin / Driver Dashboard */}
          <Route
            path="/admin"
            element={
              <RequireAuth allowedRoles={['admin']}>
                <AdminDashboard />
              </RequireAuth>
            }
          />
        </Route>

        <Route path="*" element={<DefaultFallback />} />
      </Routes>
    </BrowserRouter>
  )
}
