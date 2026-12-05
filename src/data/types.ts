// ============================================================
// TYPES
// ============================================================

export interface Stop {
  id: string
  name: string
  shortName: string
  lat: number
  lng: number
  zone: 'north' | 'south' | 'east' | 'west' | 'central'
  facilities: string[]
}

export interface Route {
  id: string
  name: string
  shortName: string
  color: string
  colorClass: string
  stops: string[] // stop IDs in order
  distanceKm: number
  estimatedMinutes: number
  frequency: number // minutes between shuttles
  operatingHours: { start: string; end: string }
  description: string
}

export interface Shuttle {
  id: string
  registrationNo: string
  model: string
  capacity: number
  currentPassengers: number
  driverId: string
  currentRouteId: string | null
  currentStopId: string | null
  lat: number
  lng: number
  speed: number
  status: 'active' | 'idle' | 'maintenance' | 'off-duty'
  lastUpdated: Date
  batteryLevel?: number // for e-shuttles
}

export interface Driver {
  id: string
  name: string
  employeeId: string
  phone: string
  avatar: string
  licenseNo: string
  experience: number // years
  rating: number
  totalTrips: number
  shuttleId: string
  status: 'on-duty' | 'off-duty' | 'break'
}

export interface Student {
  id: string
  name: string
  registrationNo: string
  hostel: string
  phone: string
  email: string
  department: string
  year: number
  favouriteStops: string[]
  totalTrips: number
  carbonSaved: number // kg
}

export interface Trip {
  id: string
  shuttleId: string
  routeId: string
  driverId: string
  startStopId: string
  endStopId: string
  departureTime: Date
  arrivalTime: Date | null
  status: 'scheduled' | 'active' | 'completed' | 'cancelled'
  passengerCount: number
  delayMinutes: number
}

export interface IssueReport {
  id: string
  studentId: string
  type: 'overcrowding' | 'delay' | 'vehicle-condition' | 'driver-behaviour' | 'route-issue' | 'other'
  location: string
  description: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'open' | 'in-progress' | 'resolved' | 'closed'
  createdAt: Date
  resolvedAt: Date | null
  shuttleId?: string
  routeId?: string
}

export interface FeedbackEntry {
  id: string
  studentId: string
  studentName: string
  routeId: string
  rating: number
  chips: string[]
  comment: string
  createdAt: Date
}

export interface HourlyDataPoint {
  hour: string
  ridership: number
  waitingTime: number
  crowdLevel: number
}

export interface AutoRickshaw {
  id: string
  driverName: string
  phone: string
  pickupPoint: string
  lat: number
  lng: number
  available: boolean
  estimatedWait: number // minutes
  farePerKm: number
  rating: number
}
