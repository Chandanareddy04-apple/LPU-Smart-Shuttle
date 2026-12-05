/**
 * Service layer – wraps mock data with async interfaces.
 * Replace these functions with real API calls when backend is ready.
 */
import { stops } from '@/data/stops'
import { routes } from '@/data/routes'
import { shuttles, drivers, students, trips, reports, feedbackEntries, hourlyData, autoRickshaws } from '@/data/mockData'
import type { Stop, Route, Shuttle, Driver, Student, Trip, IssueReport, FeedbackEntry, AutoRickshaw } from '@/data/types'

const delay = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms))

// ── Stops ──────────────────────────────────────────────────
export const stopService = {
  getAll: async (): Promise<Stop[]> => { await delay(); return stops },
  getById: async (id: string): Promise<Stop | undefined> => { await delay(200); return stops.find(s => s.id === id) },
}

// ── Routes ─────────────────────────────────────────────────
export const routeService = {
  getAll: async (): Promise<Route[]> => { await delay(); return routes },
  getById: async (id: string): Promise<Route | undefined> => { await delay(200); return routes.find(r => r.id === id) },
}

// ── Shuttles ───────────────────────────────────────────────
export const shuttleService = {
  getAll: async (): Promise<Shuttle[]> => { await delay(); return shuttles },
  getActive: async (): Promise<Shuttle[]> => { await delay(); return shuttles.filter(s => s.status === 'active') },
  getById: async (id: string): Promise<Shuttle | undefined> => { await delay(200); return shuttles.find(s => s.id === id) },
  getByRoute: async (routeId: string): Promise<Shuttle[]> => { await delay(); return shuttles.filter(s => s.currentRouteId === routeId) },
}

// ── Drivers ────────────────────────────────────────────────
export const driverService = {
  getAll: async (): Promise<Driver[]> => { await delay(); return drivers },
  getById: async (id: string): Promise<Driver | undefined> => { await delay(200); return drivers.find(d => d.id === id) },
}

// ── Students ───────────────────────────────────────────────
export const studentService = {
  getAll: async (): Promise<Student[]> => { await delay(); return students },
  getById: async (id: string): Promise<Student | undefined> => { await delay(200); return students.find(s => s.id === id) },
}

// ── Trips ──────────────────────────────────────────────────
export const tripService = {
  getAll: async (): Promise<Trip[]> => { await delay(); return trips },
  getActive: async (): Promise<Trip[]> => { await delay(); return trips.filter(t => t.status === 'active') },
  getScheduled: async (): Promise<Trip[]> => { await delay(); return trips.filter(t => t.status === 'scheduled') },
  getByRoute: async (routeId: string): Promise<Trip[]> => { await delay(); return trips.filter(t => t.routeId === routeId) },
  getToday: async (): Promise<Trip[]> => {
    await delay()
    const today = new Date()
    return trips.filter(t => t.departureTime.toDateString() === today.toDateString())
  },
}

// ── Reports ────────────────────────────────────────────────
export const reportService = {
  getAll: async (): Promise<IssueReport[]> => { await delay(); return reports },
  getOpen: async (): Promise<IssueReport[]> => { await delay(); return reports.filter(r => r.status === 'open' || r.status === 'in-progress') },
  submit: async (data: Partial<IssueReport>): Promise<IssueReport> => {
    await delay(800)
    const report: IssueReport = {
      id: `rep-${Date.now()}`,
      studentId: 'stu-01',
      type: data.type || 'other',
      location: data.location || '',
      description: data.description || '',
      priority: data.priority || 'medium',
      status: 'open',
      createdAt: new Date(),
      resolvedAt: null,
      ...data,
    }
    reports.push(report)
    return report
  },
}

// ── Feedback ───────────────────────────────────────────────
export const feedbackService = {
  getAll: async (): Promise<FeedbackEntry[]> => { await delay(); return feedbackEntries },
  submit: async (data: Partial<FeedbackEntry>): Promise<FeedbackEntry> => {
    await delay(600)
    const entry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      studentId: 'stu-01',
      studentName: 'Arjun Sharma',
      routeId: data.routeId || 'route-a',
      rating: data.rating || 5,
      chips: data.chips || [],
      comment: data.comment || '',
      createdAt: new Date(),
    }
    feedbackEntries.push(entry)
    return entry
  },
}

// ── Analytics ──────────────────────────────────────────────
export const analyticsService = {
  getHourlyData: async () => { await delay(); return hourlyData },
  getSummary: async () => {
    await delay(300)
    return {
      totalStudents: students.length,
      totalDrivers: drivers.length,
      totalShuttles: shuttles.length,
      activeShuttles: shuttles.filter(s => s.status === 'active').length,
      totalTripsToday: trips.filter(t => t.departureTime.toDateString() === new Date().toDateString()).length,
      avgWaitingTime: 11.4,
      openReports: reports.filter(r => r.status === 'open').length,
      avgRating: feedbackEntries.reduce((sum, f) => sum + f.rating, 0) / feedbackEntries.length,
      onTimePercentage: 87,
      co2Saved: students.reduce((sum, s) => sum + s.carbonSaved, 0),
    }
  },
}

// ── Transport Info ─────────────────────────────────────────
export const transportService = {
  getAutoRickshaws: async (): Promise<AutoRickshaw[]> => { await delay(); return autoRickshaws },
}
