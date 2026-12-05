// Utility for merging Tailwind classes
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

function toDate(value: Date | string | number): Date {
  if (value instanceof Date) return value
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed
}

// Format time (HH:MM)
export function formatTime(date: Date | string | number): string {
  return toDate(date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
}

// Format date
export function formatDate(date: Date | string | number): string {
  return toDate(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

// Format relative time (e.g., "2 min ago", "in 5 min")
export function formatRelativeTime(date: Date | string | number): string {
  const now = new Date()
  const target = toDate(date)
  const diff = target.getTime() - now.getTime()
  const absDiff = Math.abs(diff)
  const mins = Math.floor(absDiff / 60000)
  const hours = Math.floor(absDiff / 3600000)

  if (absDiff < 60000) return 'Just now'
  if (diff < 0) {
    if (mins < 60) return `${mins} min ago`
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  } else {
    if (mins < 60) return `in ${mins} min`
    return `in ${hours}h`
  }
}

// ETA from minutes
export function etaLabel(minutes: number): string {
  if (minutes <= 0) return 'Arriving now'
  if (minutes === 1) return '1 min'
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

// Clamp value between min and max
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

// Get crowd level label
export function getCrowdLabel(level: number): 'Low' | 'Medium' | 'High' {
  if (level < 40) return 'Low'
  if (level < 70) return 'Medium'
  return 'High'
}

// Get crowd level color
export function getCrowdColor(level: number): string {
  if (level < 40) return '#10B981'
  if (level < 70) return '#F59E0B'
  return '#EF4444'
}

// Generate initials from name
export function getInitials(name: string): string {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
}

// Truncate text
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '…'
}
