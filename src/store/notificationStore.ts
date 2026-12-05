import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type NotificationAudience = 'all' | 'student' | 'admin'

export interface Notification {
  id: string
  type: 'delay' | 'announcement' | 'trip' | 'system'
  title: string
  message: string
  timestamp: string
  read: boolean
  routeId?: string
  audience?: NotificationAudience
}

interface AddNotificationInput {
  type: Notification['type']
  title: string
  message: string
  timestamp?: Date | string
  routeId?: string
  audience?: NotificationAudience
}

interface NotificationStore {
  notifications: Notification[]
  unreadCount: number
  latestToast: Notification | null
  addNotification: (n: AddNotificationInput) => void
  dismissToast: () => void
  markRead: (id: string) => void
  markAllRead: (role?: 'student' | 'admin') => void
  clearAll: (role?: 'student' | 'admin') => void
}

const initialNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'delay',
    title: 'GC-04 Delayed (+3m)',
    message: 'Route B shuttle near Uni-Mall is delayed due to class-change rush.',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    read: false,
    routeId: 'route-b',
    audience: 'all',
  },
  {
    id: 'n2',
    type: 'announcement',
    title: 'Saturday Reduced Frequency',
    message: 'All campus golf carts run every 12 mins between 11 AM and 4 PM this Saturday.',
    timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    read: false,
    audience: 'all',
  },
  {
    id: 'n3',
    type: 'trip',
    title: 'Route A Running On Time',
    message: 'Main Gate → Block 34 → Uni Mall express carts are operating normally.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    read: true,
    routeId: 'route-a',
    audience: 'student',
  },
]

export const useNotificationStore = create<NotificationStore>()(
  persist(
    (set) => ({
      notifications: initialNotifications,
      unreadCount: initialNotifications.filter((n) => !n.read).length,
      latestToast: null,

      addNotification: (n) => {
        const ts =
          n.timestamp instanceof Date
            ? n.timestamp.toISOString()
            : typeof n.timestamp === 'string'
            ? n.timestamp
            : new Date().toISOString()

        const notification: Notification = {
          id: `n-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          type: n.type,
          title: n.title,
          message: n.message,
          timestamp: ts,
          read: false,
          routeId: n.routeId,
          audience: n.audience ?? 'all',
        }

        set((state) => {
          const updated = [notification, ...state.notifications].slice(0, 30)
          return {
            notifications: updated,
            unreadCount: updated.filter((item) => !item.read).length,
            latestToast: notification,
          }
        })
      },

      dismissToast: () => set({ latestToast: null }),

      markRead: (id) => {
        set((state) => {
          const updated = state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          )
          return {
            notifications: updated,
            unreadCount: updated.filter((item) => !item.read).length,
          }
        })
      },

      markAllRead: (role) => {
        set((state) => {
          const updated = state.notifications.map((n) => {
            if (!role || !n.audience || n.audience === 'all' || n.audience === role) {
              return { ...n, read: true }
            }
            return n
          })
          return {
            notifications: updated,
            unreadCount: updated.filter((item) => !item.read).length,
          }
        })
      },

      clearAll: (role) => {
        set((state) => {
          const remaining = role
            ? state.notifications.filter(
                (n) => n.audience && n.audience !== 'all' && n.audience !== role
              )
            : []
          return {
            notifications: remaining,
            unreadCount: remaining.filter((item) => !item.read).length,
            latestToast: null,
          }
        })
      },
    }),
    {
      name: 'lpu-notifications',
      partialize: (state) => ({ notifications: state.notifications }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.notifications = (state.notifications || []).map((n) => ({
            ...n,
            timestamp:
              typeof n.timestamp === 'string'
                ? n.timestamp
                : new Date(n.timestamp || Date.now()).toISOString(),
          }))
          state.unreadCount = state.notifications.filter((n) => !n.read).length
          state.latestToast = null
        }
      },
    }
  )
)
