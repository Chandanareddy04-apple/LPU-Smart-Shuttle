import { stops } from '@/data/stops'
import { routes } from '@/data/routes'
import { initialShuttles, type LiveShuttle } from '@/data/fleet'
import type { ShuttleOverride } from '@/store/appStore'

export const routeETAs: Record<string, Record<string, number>> = {
  'route-a': { 'stop-01': 0, 'stop-05': 3, 'stop-06': 5, 'stop-03': 7, 'stop-04': 10, 'stop-10': 14 },
  'route-b': { 'stop-01': 0, 'stop-03': 5, 'stop-11': 10, 'stop-12': 13, 'stop-13': 16 },
  'route-c': { 'stop-01': 0, 'stop-03': 5, 'stop-09': 8, 'stop-14': 10, 'stop-08': 12, 'stop-07': 15 },
  'route-d': { 'stop-01': 0, 'stop-04': 6, 'stop-10': 9, 'stop-13': 12, 'stop-12': 15 },
  'route-e': { 'stop-01': 0, 'stop-02': 4, 'stop-05': 6, 'stop-06': 9, 'stop-08': 13, 'stop-03': 15, 'stop-04': 18 },
}

export function findBestRoute(originId: string, destId: string) {
  // Direct forward match on a route
  for (const route of routes) {
    const etas = routeETAs[route.id] || {}
    const oIdx = route.stops.indexOf(originId)
    const dIdx = route.stops.indexOf(destId)
    if (oIdx !== -1 && dIdx !== -1 && oIdx !== dIdx) {
      const travelTime = Math.abs((etas[destId] ?? 12) - (etas[originId] ?? 4))
      return { route, travelTime: Math.max(2, travelTime) }
    }
  }
  // Fallback: any route serving the destination
  for (const route of routes) {
    if (route.stops.includes(destId)) {
      return { route, travelTime: 9 }
    }
  }
  return { route: routes[0], travelTime: 10 }
}

export function getWalkingMetrics(originId: string, destId: string) {
  if (originId === destId) {
    return { walkMinutes: 0, distanceMeters: 0 }
  }
  const o = stops.find((s) => s.id === originId)
  const d = stops.find((s) => s.id === destId)
  if (!o || !d) return { walkMinutes: 10, distanceMeters: 750 }

  // Haversine approximation in meters
  const dLat = (d.lat - o.lat) * 111320
  const dLng = (d.lng - o.lng) * 111320 * Math.cos((o.lat * Math.PI) / 180)
  const distanceMeters = Math.max(120, Math.round(Math.hypot(dLat, dLng)))
  const walkMinutes = Math.max(2, Math.round(distanceMeters / 75)) // ~75m/min campus walk
  return { walkMinutes, distanceMeters }
}

export function getMergedFleet(overrides: Record<string, ShuttleOverride>): LiveShuttle[] {
  return initialShuttles.map((s) => {
    const ov = overrides[s.id]
    if (!ov) return s
    return {
      ...s,
      ...ov,
      speed: ov.dutyStatus === 'off-duty' ? 0 : s.speed,
      status: ov.dutyStatus === 'off-duty' ? 'stopped' : s.status,
    }
  })
}

export function getMatchingShuttles(
  routeId: string,
  overrides: Record<string, ShuttleOverride>
): LiveShuttle[] {
  const fleet = getMergedFleet(overrides)
  const primary = fleet.filter((s) => s.routeId === routeId)
  const others = fleet.filter((s) => s.routeId !== routeId)
  return [...primary, ...others]
}
