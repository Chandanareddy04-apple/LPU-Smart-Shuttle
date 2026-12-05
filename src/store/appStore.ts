import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { initialShuttles } from '@/data/fleet'

export type UserRole = 'student' | 'admin'

export interface AuthUser {
  role: UserRole
  name: string
  id: string
}

interface FavouriteStop {
  id: string
  name: string
  routeIds: string[]
}

export interface ShuttleOverride {
  dutyStatus?: 'on-duty' | 'delayed' | 'off-duty'
  delayMinutes?: number
  delayReason?: string
  occupiedSeats?: number
}

export interface SeatBooking {
  id: string
  ticketCode: string
  studentId: string
  studentName: string
  shuttleId: string
  shuttleCode: string
  routeId: string
  routeName: string
  originStopId: string
  originStopName: string
  destStopId: string
  destStopName: string
  seats: number
  etaMinutes: number
  status: 'confirmed' | 'boarded' | 'completed' | 'cancelled'
  createdAt: string
}

export interface StudentIssueReport {
  id: string
  studentName: string
  studentId: string
  type: string
  location: string
  priority: 'low' | 'medium' | 'high'
  description: string
  status: 'open' | 'resolved'
  createdAt: string
}

export interface StudentFeedback {
  id: string
  studentName: string
  routeId: string
  rating: number
  chips: string[]
  comment: string
  createdAt: string
}

interface BookSeatInput {
  shuttleId: string
  originStopId: string
  originStopName: string
  destStopId: string
  destStopName: string
  seats: number
  etaMinutes: number
}

interface AppStore {
  currentUser: AuthUser | null
  favouriteStops: FavouriteStop[]
  recentTrips: string[]
  fleetOverrides: Record<string, ShuttleOverride>
  bookings: SeatBooking[]
  issueReports: StudentIssueReport[]
  feedbackList: StudentFeedback[]

  login: (user: AuthUser) => void
  logout: () => void
  toggleFavourite: (stop: FavouriteStop) => void
  isFavourite: (stopId: string) => boolean
  addRecentTrip: (tripId: string) => void
  updateShuttleStatus: (shuttleId: string, patch: ShuttleOverride) => void
  resetFleet: () => void
  bookSeat: (input: BookSeatInput) => { ok: true; booking: SeatBooking } | { ok: false; error: string }
  cancelBooking: (bookingId: string) => void
  updateBookingStatus: (bookingId: string, status: SeatBooking['status']) => void
  submitReport: (report: Omit<StudentIssueReport, 'id' | 'status' | 'createdAt'>) => void
  toggleReportStatus: (id: string) => void
  submitFeedback: (entry: Omit<StudentFeedback, 'id' | 'createdAt'>) => void
}

const initialBookings: SeatBooking[] = [
  {
    id: 'BK-4102',
    ticketCode: '5824',
    studentId: '12517161',
    studentName: 'Aman Verma',
    shuttleId: 'shuttle-01',
    shuttleCode: 'GC-01',
    routeId: 'route-a',
    routeName: 'Route A: Main Gate → Academic Blocks → Uni Mall',
    originStopId: 'stop-01',
    originStopName: 'Main Gate (GT Road)',
    destStopId: 'stop-06',
    destStopName: 'Block 34 – CSE',
    seats: 1,
    etaMinutes: 5,
    status: 'confirmed',
    createdAt: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
  },
]

const initialReports: StudentIssueReport[] = [
  {
    id: 'rep-101',
    studentName: 'Aman Verma',
    studentId: '12517161',
    type: 'Overcrowding',
    location: 'Block 34 Station (Bay 2)',
    priority: 'high',
    description: '8:50 AM express loop golf carts were completely full at Block 34 during morning lecture change.',
    status: 'open',
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
  {
    id: 'rep-102',
    studentName: 'Priya Nair',
    studentId: '12518857',
    type: 'Stop Condition',
    location: 'Girls Hostel GH-2 Hub',
    priority: 'medium',
    description: 'Stop shelter floodlight near GH-2 bay flickers after 8:00 PM; needs maintenance check.',
    status: 'resolved',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
]

const initialFeedback: StudentFeedback[] = [
  {
    id: 'fb-201',
    studentName: 'Naveen Kumar',
    routeId: 'route-a',
    rating: 5,
    chips: ['On Time', 'Clean Cart', 'Friendly Driver'],
    comment: 'GC-01 arrived right on the 2-min countdown at Main Gate. Very smooth ride to Block 34.',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'fb-202',
    studentName: 'Chandana Reddy',
    routeId: 'route-c',
    rating: 4,
    chips: ['Smooth Ride'],
    comment: 'Walk-vs-shuttle suggestion saved me from waiting for a packed bus near Block 60.',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
]

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      currentUser: null,
      favouriteStops: [],
      recentTrips: [],
      fleetOverrides: {},
      bookings: initialBookings,
      issueReports: initialReports,
      feedbackList: initialFeedback,

      login: (user) => set({ currentUser: user }),

      logout: () => set({ currentUser: null }),

      toggleFavourite: (stop) => {
        set((state) => {
          const exists = state.favouriteStops.find((s) => s.id === stop.id)
          return {
            favouriteStops: exists
              ? state.favouriteStops.filter((s) => s.id !== stop.id)
              : [...state.favouriteStops, stop],
          }
        })
      },

      isFavourite: (stopId) => {
        return get().favouriteStops.some((s) => s.id === stopId)
      },

      addRecentTrip: (tripId) => {
        set((state) => ({
          recentTrips: [tripId, ...state.recentTrips.filter((t) => t !== tripId)].slice(0, 10),
        }))
      },

      updateShuttleStatus: (shuttleId, patch) => {
        set((state) => ({
          fleetOverrides: {
            ...state.fleetOverrides,
            [shuttleId]: {
              ...state.fleetOverrides[shuttleId],
              ...patch,
            },
          },
        }))
      },

      resetFleet: () => set({ fleetOverrides: {} }),

      bookSeat: (input) => {
        const state = get()
        const user = state.currentUser
        if (!user) {
          return { ok: false, error: 'Please sign in as a student to book a seat.' }
        }
        if (input.originStopId === input.destStopId) {
          return { ok: false, error: 'Origin and destination stops cannot be the same.' }
        }
        if (input.seats < 1 || input.seats > 2) {
          return { ok: false, error: 'You can book 1 or 2 seats per trip.' }
        }

        const base = initialShuttles.find((s) => s.id === input.shuttleId)
        if (!base) {
          return { ok: false, error: 'Selected shuttle was not found.' }
        }

        const override = state.fleetOverrides[base.id]
        const dutyStatus = override?.dutyStatus ?? base.dutyStatus
        const occupiedSeats = override?.occupiedSeats ?? base.occupiedSeats
        const freeSeats = Math.max(0, base.capacity - occupiedSeats)

        if (dutyStatus === 'off-duty') {
          return { ok: false, error: `${base.code} is currently Off-Duty. Choose another active cart.` }
        }
        if (freeSeats < input.seats) {
          return {
            ok: false,
            error:
              freeSeats === 0
                ? `${base.code} is completely full. Try another cart or wait for the next cycle.`
                : `Only ${freeSeats} seat(s) remaining on ${base.code}.`,
          }
        }

        const duplicate = state.bookings.find(
          (b) =>
            b.studentId === user.id &&
            b.shuttleId === base.id &&
            (b.status === 'confirmed' || b.status === 'boarded')
        )
        if (duplicate) {
          return {
            ok: false,
            error: `You already have an active booking (${duplicate.id}) on ${base.code}. Cancel or complete it first.`,
          }
        }

        const booking: SeatBooking = {
          id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
          ticketCode: `${Math.floor(1000 + Math.random() * 9000)}`,
          studentId: user.id,
          studentName: user.name,
          shuttleId: base.id,
          shuttleCode: base.code,
          routeId: base.routeId,
          routeName: base.routeName,
          originStopId: input.originStopId,
          originStopName: input.originStopName,
          destStopId: input.destStopId,
          destStopName: input.destStopName,
          seats: input.seats,
          etaMinutes: input.etaMinutes,
          status: 'confirmed',
          createdAt: new Date().toISOString(),
        }

        set({
          bookings: [booking, ...state.bookings],
          fleetOverrides: {
            ...state.fleetOverrides,
            [base.id]: {
              ...state.fleetOverrides[base.id],
              occupiedSeats: Math.min(base.capacity, occupiedSeats + input.seats),
            },
          },
        })

        return { ok: true, booking }
      },

      cancelBooking: (bookingId) => {
        get().updateBookingStatus(bookingId, 'cancelled')
      },

      updateBookingStatus: (bookingId, nextStatus) => {
        set((state) => {
          const target = state.bookings.find((b) => b.id === bookingId)
          if (!target) return state

          const wasOccupyingSeat = target.status === 'confirmed' || target.status === 'boarded'
          const willReleaseSeat = nextStatus === 'cancelled' || nextStatus === 'completed'
          let nextOverrides = state.fleetOverrides

          if (wasOccupyingSeat && willReleaseSeat) {
            const base = initialShuttles.find((s) => s.id === target.shuttleId)
            if (base) {
              const currentOccupied = state.fleetOverrides[base.id]?.occupiedSeats ?? base.occupiedSeats
              nextOverrides = {
                ...state.fleetOverrides,
                [base.id]: {
                  ...state.fleetOverrides[base.id],
                  occupiedSeats: Math.max(0, currentOccupied - target.seats),
                },
              }
            }
          }

          return {
            bookings: state.bookings.map((b) =>
              b.id === bookingId ? { ...b, status: nextStatus } : b
            ),
            fleetOverrides: nextOverrides,
          }
        })
      },

      submitReport: (report) => {
        const next: StudentIssueReport = {
          ...report,
          id: `rep-${Date.now().toString().slice(-4)}`,
          status: 'open',
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          issueReports: [next, ...state.issueReports],
        }))
      },

      toggleReportStatus: (id) => {
        set((state) => ({
          issueReports: state.issueReports.map((r) =>
            r.id === id ? { ...r, status: r.status === 'open' ? 'resolved' : 'open' } : r
          ),
        }))
      },

      submitFeedback: (entry) => {
        const next: StudentFeedback = {
          ...entry,
          id: `fb-${Date.now().toString().slice(-4)}`,
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          feedbackList: [next, ...state.feedbackList],
        }))
      },
    }),
    {
      name: 'lpu-app',
    }
  )
)
