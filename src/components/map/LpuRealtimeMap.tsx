import React, { useState, useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, Tooltip, useMap } from 'react-leaflet'
import L from 'leaflet'
import {
  Bus, MapPin, Users, Clock, AlertTriangle, Shield,
  Navigation, Zap, Eye, CheckCircle2, ChevronRight, Layers,
  Compass, Play, Pause, RefreshCw, Sun, CloudRain, Moon
} from 'lucide-react'
import { stops } from '@/data/stops'
import { routes } from '@/data/routes'
import { initialShuttles, type LiveShuttle } from '@/data/fleet'
import type { Stop } from '@/data/types'
import { useAppStore } from '@/store/appStore'

export { initialShuttles, type LiveShuttle }

// LPU Campus Center coordinates (OSM verified: 31.2534, 75.7033)
export const LPU_CENTER: [number, number] = [31.2534, 75.7035]
export const LPU_BOUNDS: [[number, number], [number, number]] = [
  [31.2440, 75.6940],
  [31.2630, 75.7120],
]

/**
 * Real LPU campus road polylines.
 * All routes start from Main Gate (GT Road, beside LPU Hospital): 31.258950, 75.707650
 * LPU Hospital (Medical Centre): 31.257965, 75.706842
 * Campus bounding box: 31.2457–31.2608 N, 75.6973–75.7091 E
 */
export const routePolylines: Record<string, [number, number][]> = {
  /**
   * Route A: Main Gate → Hospital → Block 32 → Block 34 → Uni Mall → Library
   */
  'route-a': [
    [31.258950, 75.707650], // Main Gate (GT Road)
    [31.257965, 75.706842], // LPU Hospital
    [31.256625, 75.707019], // School of Design
    [31.255828, 75.704856], // Uni Mall
    [31.255200, 75.701200], // Block 32
    [31.256900, 75.702800], // Block 34 (CSE)
    [31.255500, 75.702900], // Research & Innovation Centre
    [31.253900, 75.704200],
    [31.251822, 75.703440], // Central Library
    [31.253900, 75.704200],
    [31.255828, 75.704856], // Uni Mall
    [31.257965, 75.706842], // LPU Hospital
    [31.258950, 75.707650], // Back to Main Gate
  ],

  /**
   * Route B: Main Gate → Uni Mall → Girls Hostel → Boys Hostel → Sports Complex
   */
  'route-b': [
    [31.258950, 75.707650], // Main Gate (GT Road)
    [31.257965, 75.706842], // LPU Hospital
    [31.255828, 75.704856], // Uni Mall
    [31.255200, 75.706000],
    [31.253800, 75.707200],
    [31.251200, 75.708800],
    [31.249730, 75.709363], // Girls Hostel Complex
    [31.248200, 75.709400],
    [31.246274, 75.709400], // Boys Hostel (CH Block)
    [31.246800, 75.703500],
    [31.247800, 75.700500], // Sports Complex
    [31.251822, 75.703440], // Central Library
    [31.255828, 75.704856], // Uni Mall
    [31.257965, 75.706842], // LPU Hospital
    [31.258950, 75.707650], // Back to Main Gate
  ],

  /**
   * Route C: Main Gate → Hospital → School of Design → Block 40 → Block 60 → Uni Mall
   */
  'route-c': [
    [31.258950, 75.707650], // Main Gate (GT Road)
    [31.257965, 75.706842], // LPU Hospital
    [31.258659, 75.708832], // Block 60 (MBA)
    [31.257621, 75.707196], // Block 40 (Pharmacy)
    [31.256625, 75.707019], // School of Design
    [31.255828, 75.704856], // Uni Mall
    [31.255500, 75.702900], // Research & Innovation Centre
    [31.255828, 75.704856], // Uni Mall
    [31.257965, 75.706842], // LPU Hospital
    [31.258950, 75.707650], // Back to Main Gate
  ],

  /**
   * Route D: Main Gate → Hospital → Library → Sports Complex → Boys Hostel
   */
  'route-d': [
    [31.258950, 75.707650], // Main Gate (GT Road)
    [31.257965, 75.706842], // LPU Hospital
    [31.255828, 75.704856], // Uni Mall
    [31.251822, 75.703440], // Central Library
    [31.249500, 75.701800],
    [31.247800, 75.700500], // Sports Complex
    [31.246800, 75.703500],
    [31.246274, 75.709400], // Boys Hostel (CH Block)
    [31.249730, 75.709363], // Girls Hostel Complex
    [31.255828, 75.704856], // Uni Mall
    [31.257965, 75.706842], // LPU Hospital
    [31.258950, 75.707650], // Back to Main Gate
  ],

  /**
   * Route E: Main Gate → Chancellory → Block 34 → Block 32 → Research → Uni Mall → Library
   */
  'route-e': [
    [31.258950, 75.707650], // Main Gate (GT Road)
    [31.258090, 75.703060], // Chancellory (Block 30)
    [31.256900, 75.702800], // Block 34
    [31.255200, 75.701200], // Block 32
    [31.255500, 75.702900], // Research & Innovation Centre
    [31.255828, 75.704856], // Uni Mall
    [31.251822, 75.703440], // Central Library
    [31.255828, 75.704856], // Uni Mall
    [31.257965, 75.706842], // LPU Hospital
    [31.258950, 75.707650], // Back to Main Gate
  ],
}

// Fleet types & seed data imported from @/data/fleet

// Custom Leaflet Icons Generator
function getShuttleDivIcon(shuttle: LiveShuttle) {
  const isCrowded = shuttle.occupiedSeats / shuttle.capacity >= 0.85
  const isNearlyFull = shuttle.occupiedSeats >= shuttle.capacity
  const badgeColor =
    shuttle.dutyStatus === 'off-duty'
      ? '#64748B'
      : isNearlyFull
      ? '#EF4444'
      : isCrowded
      ? '#F59E0B'
      : '#10B981'
  const freeSeats = Math.max(0, shuttle.capacity - shuttle.occupiedSeats)

  return L.divIcon({
    className: 'lpu-shuttle-marker',
    html: `
      <div style="position: relative; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; cursor: pointer;">
        <div style="position: absolute; inset: 0; border-radius: 9999px; background-color: ${shuttle.routeColor}; opacity: 0.25; animation: ${shuttle.dutyStatus === 'off-duty' ? 'none' : 'radarPing 2s cubic-bezier(0, 0, 0.2, 1) infinite'};"></div>
        <div style="position: relative; width: 34px; height: 34px; border-radius: 10px; background: white; border: 2.5px solid ${shuttle.routeColor}; box-shadow: 0 4px 12px rgba(0,0,0,0.22); display: flex; flex-direction: column; align-items: center; justify-content: center;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${shuttle.routeColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M8 6v6"></path>
            <path d="M15 6v6"></path>
            <path d="M2 12h19.6"></path>
            <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.2 6 18.2 6H5.8C4.8 6 3.9 6.8 3.6 7.8L2.2 12.8c-.1.4-.2.8-.2 1.2 0 .4.1.8.2 1.2.3 1.1.8 2.8.8 2.8h3"></path>
            <circle cx="7" cy="18" r="2"></circle>
            <circle cx="17" cy="18" r="2"></circle>
          </svg>
          <span style="font-size: 7.5px; font-weight: 900; color: #0f172a; line-height: 1;">${shuttle.code}</span>
        </div>
        <div style="position: absolute; top: -3px; right: -3px; width: 15px; height: 15px; border-radius: 9999px; background: ${badgeColor}; border: 2px solid white; display: flex; align-items: center; justify-content: center; font-size: 7.5px; font-weight: 800; color: white;">
          ${shuttle.dutyStatus === 'off-duty' ? '–' : freeSeats}
        </div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  })
}

function getStopDivIcon(stop: Stop, isSelected: boolean) {
  const hasShelter = stop.facilities.includes('Shelter')
  const isNightLit = stop.facilities.includes('CCTV') || stop.name.toLowerCase().includes('hostel') || stop.name.toLowerCase().includes('main gate')

  return L.divIcon({
    className: 'lpu-stop-marker',
    html: `
      <div style="position: relative; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; cursor: pointer;">
        <div style="width: ${isSelected ? '24px' : '18px'}; height: ${isSelected ? '24px' : '18px'}; border-radius: 9999px; background: ${isSelected ? '#2563EB' : '#0F172A'}; border: 2.5px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.35); display: flex; align-items: center; justify-content: center;">
          <div style="width: 6px; height: 6px; border-radius: 9999px; background: ${hasShelter ? '#10B981' : '#F59E0B'};"></div>
        </div>
        <div style="position: absolute; top: 25px; left: 50%; transform: translateX(-50%); padding: 1px 6px; background: rgba(15, 23, 42, 0.88); color: white; border-radius: 4px; font-size: 9px; font-weight: 700; white-space: nowrap; box-shadow: 0 1px 4px rgba(0,0,0,0.25); pointer-events: none;">
          ${stop.shortName}${hasShelter ? ' ☂️' : ''}${isNightLit ? ' 💡' : ''}
        </div>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  })
}

// Map Controller for flyTo + container resize alignment
function MapController({ selectedCoords }: { selectedCoords: [number, number] | null }) {
  const map = useMap()

  useEffect(() => {
    const timer = setTimeout(() => map.invalidateSize(), 150)
    const container = map.getContainer()
    const observer = new ResizeObserver(() => map.invalidateSize())
    observer.observe(container)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [map])

  useEffect(() => {
    if (selectedCoords) {
      map.flyTo(selectedCoords, 17, { duration: 1.0 })
    }
  }, [selectedCoords, map])

  return null
}

interface LpuRealtimeMapProps {
  onSelectShuttle?: (shuttle: LiveShuttle) => void
  onSelectStop?: (stop: Stop) => void
  selectedStopId?: string | null
  selectedShuttleId?: string | null
}

export default function LpuRealtimeMap({
  onSelectShuttle,
  onSelectStop,
  selectedStopId,
  selectedShuttleId,
}: LpuRealtimeMapProps) {
  const [shuttles, setShuttles] = useState<LiveShuttle[]>(initialShuttles)
  const [activeTileLayer, setActiveTileLayer] = useState<'osm' | 'satellite'>('osm')
  const [isSimulating, setIsSimulating] = useState(true)
  const [selectedRouteFilter, setSelectedRouteFilter] = useState<string>('all')
  const [flyTarget, setFlyTarget] = useState<[number, number] | null>(null)
  const [lastTick, setLastTick] = useState<Date>(new Date())
  const { fleetOverrides } = useAppStore()
  const waypointRef = useRef<Record<string, number>>({})

  // Sync admin/driver live status & booked seats into the map fleet
  useEffect(() => {
    setShuttles(prev =>
      prev.map(s => {
        const override = fleetOverrides[s.id]
        const base = initialShuttles.find(b => b.id === s.id) || s
        if (!override) {
          return {
            ...s,
            dutyStatus: base.dutyStatus,
            delayMinutes: base.delayMinutes,
            delayReason: base.delayReason,
            occupiedSeats: base.occupiedSeats,
          }
        }
        return {
          ...s,
          ...override,
          speed: override.dutyStatus === 'off-duty' ? 0 : s.speed,
          status: override.dutyStatus === 'off-duty' ? 'stopped' : s.status,
          lastUpdated: override.dutyStatus === 'off-duty' ? 'Off-Duty' : s.lastUpdated,
        }
      })
    )
  }, [fleetOverrides])

  // Real-time GPS movement simulation along LPU campus paths
  useEffect(() => {
    if (!isSimulating) return

    const interval = setInterval(() => {
      setShuttles(prevShuttles =>
        prevShuttles.map(shuttle => {
          if (shuttle.dutyStatus === 'off-duty') {
            return shuttle
          }
          const polyline = routePolylines[shuttle.routeId] || routePolylines['route-a']

          // Initialize sequential waypoint index once per shuttle
          if (waypointRef.current[shuttle.id] === undefined) {
            let closestIdx = 0
            let minDistance = Infinity
            polyline.forEach((pt, idx) => {
              const d = Math.hypot(pt[0] - shuttle.lat, pt[1] - shuttle.lng)
              if (d < minDistance) {
                minDistance = d
                closestIdx = idx
              }
            })
            waypointRef.current[shuttle.id] = (closestIdx + 1) % polyline.length
          }

          let targetIdx = waypointRef.current[shuttle.id] % polyline.length
          const target = polyline[targetIdx]
          const stepFactor = 0.00012
          const dLat = target[0] - shuttle.lat
          const dLng = target[1] - shuttle.lng
          const distance = Math.hypot(dLat, dLng)

          let newLat = shuttle.lat
          let newLng = shuttle.lng
          let newStatus: 'en-route' | 'approaching' | 'stopped' = 'en-route'

          if (distance > stepFactor) {
            newLat += (dLat / distance) * stepFactor
            newLng += (dLng / distance) * stepFactor
            if (distance < stepFactor * 3) newStatus = 'approaching'
          } else {
            newLat = target[0]
            newLng = target[1]
            waypointRef.current[shuttle.id] = (targetIdx + 1) % polyline.length
            newStatus = 'approaching'
          }

          return {
            ...shuttle,
            lat: newLat,
            lng: newLng,
            status: newStatus,
            speed: shuttle.dutyStatus === 'delayed' ? 12 : 20,
            lastUpdated: 'Live GPS',
          }
        })
      )
      setLastTick(new Date())
    }, 2000)

    return () => clearInterval(interval)
  }, [isSimulating])

  // Tile layers
  const tileConfig = {
    osm: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    },
    satellite: {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: '&copy; Esri, Maxar, Earthstar Geographics',
    },
  }

  // Filter shuttles based on user route selection
  const filteredShuttles = shuttles.filter(s => {
    if (selectedRouteFilter === 'all') return true
    return s.routeId === selectedRouteFilter
  })

  // Handle click on shuttle
  const handleShuttleClick = (shuttle: LiveShuttle) => {
    setFlyTarget([shuttle.lat, shuttle.lng])
    if (onSelectShuttle) onSelectShuttle(shuttle)
  }

  // Handle click on stop
  const handleStopClick = (stop: Stop) => {
    setFlyTarget([stop.lat, stop.lng])
    if (onSelectStop) onSelectStop(stop)
  }

  const activeShuttle = shuttles.find(s => s.id === selectedShuttleId) || shuttles[0]

  useEffect(() => {
    if (!selectedShuttleId) return
    const target = shuttles.find(s => s.id === selectedShuttleId)
    if (target) {
      setFlyTarget([target.lat, target.lng])
    }
  }, [selectedShuttleId])

  return (
    <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900 flex flex-col">
      
      {/* ── TOP CONTROLS BAR (Cleanly aligned above map) ── */}
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900 flex flex-wrap items-center justify-between gap-2.5">
        
        {/* Left: Route Filter Pills */}
        <div className="flex flex-wrap items-center gap-1">
          <button
            onClick={() => setSelectedRouteFilter('all')}
            className={`px-2.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
              selectedRouteFilter === 'all'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
            }`}
          >
            All ({shuttles.length})
          </button>
          {routes.map(r => (
            <button
              key={r.id}
              onClick={() => setSelectedRouteFilter(r.id)}
              className={`px-2.5 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                selectedRouteFilter === r.id
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: r.color }} />
              <span>{r.shortName}</span>
            </button>
          ))}
        </div>

        {/* Right: Map Layers & Live Simulation Toggle */}
        <div className="flex items-center gap-2 ml-auto">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 rounded-xl text-[11px] font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{filteredShuttles.length} Active</span>
          </div>

          <button
            onClick={() => setIsSimulating(!isSimulating)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            title={isSimulating ? 'Pause Movement Simulation' : 'Resume Live Movement'}
          >
            {isSimulating ? <Pause className="w-3.5 h-3.5 text-amber-500" /> : <Play className="w-3.5 h-3.5 text-emerald-500" />}
            <span>{isSimulating ? 'Pause' : 'Live'}</span>
          </button>

          <div className="flex items-center p-0.5 bg-slate-200/70 dark:bg-slate-800 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveTileLayer('osm')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                activeTileLayer === 'osm' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              OSM
            </button>
            <button
              onClick={() => setActiveTileLayer('satellite')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                activeTileLayer === 'satellite' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Satellite
            </button>
          </div>

          <button
            onClick={() => setFlyTarget([...LPU_CENTER])}
            className="p-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 hover:text-blue-600 transition-colors"
            title="Center on LPU Campus"
          >
            <Compass className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── LEAFLET MAP CANVAS ── */}
      <div className="relative w-full h-[460px] sm:h-[520px] bg-slate-200 dark:bg-slate-800">
        <MapContainer
          center={LPU_CENTER}
          zoom={16}
          minZoom={14}
          maxZoom={18}
          className="w-full h-full z-0"
          zoomControl={true}
        >
        <MapController selectedCoords={flyTarget} />
        
        {/* Dynamic Tile Layer */}
        <TileLayer
          url={tileConfig[activeTileLayer].url}
          attribution={tileConfig[activeTileLayer].attribution}
          maxZoom={19}
        />

        {/* Route Polylines on LPU roads */}
        {routes.map(r => {
          const poly = routePolylines[r.id]
          if (!poly) return null
          const isSelected = selectedRouteFilter === 'all' || selectedRouteFilter === r.id
          return (
            <Polyline
              key={r.id}
              positions={poly}
              pathOptions={{
                color: r.color,
                weight: isSelected ? 5 : 2,
                opacity: isSelected ? 0.85 : 0.25,
                dashArray: r.id === 'route-c' ? '6, 8' : undefined,
              }}
            >
              <Tooltip sticky>
                <span className="font-bold text-xs">{r.name}</span> • {r.frequency}m frequency
              </Tooltip>
            </Polyline>
          )
        })}

        {/* LPU Stops Markers */}
        {stops.map(stop => {
          const isSelected = selectedStopId === stop.id
          const hasShelter = stop.facilities.includes('Shelter')
          const isNightSafe = stop.facilities.includes('CCTV')

          return (
            <Marker
              key={stop.id}
              position={[stop.lat, stop.lng]}
              icon={getStopDivIcon(stop, isSelected)}
              eventHandlers={{
                click: () => handleStopClick(stop),
              }}
            >
              <Popup className="lpu-custom-popup">
                <div className="p-2 space-y-2 min-w-[210px] text-slate-900">
                  <div className="flex items-center justify-between border-b pb-1">
                    <span className="font-extrabold text-sm">{stop.name}</span>
                    <span className="text-[10px] uppercase font-bold text-slate-400">{stop.zone} Zone</span>
                  </div>

                  {/* Research POV Indicators (CP3) */}
                  <div className="grid grid-cols-2 gap-1 text-[10px]">
                    <div className={`p-1 rounded font-bold flex items-center gap-1 ${
                      hasShelter ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                    }`}>
                      {hasShelter ? '☂️ Sheltered Stop' : '☀️ Unsheltered'}
                    </div>
                    <div className={`p-1 rounded font-bold flex items-center gap-1 ${
                      isNightSafe ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {isNightSafe ? '💡 Well-Lit & Safe' : '⚠️ Low Night Light'}
                    </div>
                  </div>

                  {/* Approaching Shuttles to this stop */}
                  <div className="pt-1">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                      Approaching Shuttles
                    </div>
                    <div className="space-y-1">
                      {shuttles.slice(0, 2).map((s, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs bg-slate-50 p-1.5 rounded-lg border">
                          <span className="font-bold flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.routeColor }} />
                            {s.code}
                          </span>
                          <span className="font-extrabold text-blue-600">
                            {idx === 0 ? '2 mins' : '6 mins'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          )
        })}

        {/* Live Moving Shuttles Markers */}
        {filteredShuttles.map(shuttle => {
          const isSelected = selectedShuttleId === shuttle.id
          const freeSeats = Math.max(0, shuttle.capacity - shuttle.occupiedSeats)
          const isOvercrowded = shuttle.occupiedSeats / shuttle.capacity >= 0.85

          return (
            <Marker
              key={shuttle.id}
              position={[shuttle.lat, shuttle.lng]}
              icon={getShuttleDivIcon(shuttle)}
              eventHandlers={{
                click: () => handleShuttleClick(shuttle),
              }}
            >
              <Popup>
                <div className="p-1.5 space-y-2 min-w-[230px] text-slate-900">
                  <img
                    src={shuttle.image}
                    alt={shuttle.name}
                    className="w-full h-24 object-cover rounded-xl border border-slate-200"
                  />
                  <div className="flex items-center justify-between border-b pb-1">
                    <div>
                      <div className="font-black text-sm">{shuttle.code} • {shuttle.name}</div>
                      <div className="text-[10px] font-semibold text-slate-500">{shuttle.routeName}</div>
                    </div>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      shuttle.dutyStatus === 'off-duty'
                        ? 'bg-slate-200 text-slate-700'
                        : shuttle.dutyStatus === 'delayed'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {shuttle.dutyStatus === 'off-duty' ? 'OFF-DUTY' : `${shuttle.speed} km/h`}
                    </span>
                  </div>

                  {/* Seat Occupancy or Off-Duty Alert */}
                  {shuttle.dutyStatus === 'off-duty' ? (
                    <div className="p-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                      ⏸️ Driver Shift Break / Charging
                    </div>
                  ) : (
                    <div className={`p-2 rounded-xl text-xs font-bold border ${
                      isOvercrowded
                        ? 'bg-red-50 text-red-700 border-red-200'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}>
                      <div className="flex items-center justify-between">
                        <span>{isOvercrowded ? '⚠️ Overcrowded / Packed' : '✓ Seats Available'}</span>
                        <span>{freeSeats} / {shuttle.capacity} free</span>
                      </div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full mt-1.5 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${isOvercrowded ? 'bg-red-500' : 'bg-emerald-500'}`}
                          style={{ width: `${(shuttle.occupiedSeats / shuttle.capacity) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Delay Reason / Route Condition */}
                  <div className="text-[10px] bg-slate-50 p-1.5 rounded-lg border text-slate-600">
                    <strong>Status:</strong> {shuttle.delayReason}
                  </div>

                  {/* Next Stop & ETA */}
                  {shuttle.dutyStatus !== 'off-duty' && (
                    <div className="space-y-1 pt-0.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-semibold">Next Stop:</span>
                        <span className="font-extrabold text-slate-800">{shuttle.nextStopName}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-semibold">Arrival in:</span>
                        <span className="font-black text-blue-600">{shuttle.etaMinutes} mins</span>
                      </div>
                    </div>
                  )}

                  {/* Driver Contact */}
                  <div className="text-[10px] text-slate-400 pt-1 border-t flex items-center justify-between">
                    <span>Driver: {shuttle.driverName}</span>
                    <span className="font-mono">{shuttle.driverPhone}</span>
                  </div>
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>
      </div>

      {/* ── BOTTOM TELEMETRY STRIP (Cleanly aligned below map) ── */}
      <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          
          {/* Active Cart Quick Insight */}
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black shadow-sm flex-shrink-0"
              style={{ backgroundColor: activeShuttle.routeColor }}
            >
              <Bus className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-extrabold text-sm text-slate-900 dark:text-white truncate">
                  {activeShuttle.code} • {activeShuttle.routeName}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  activeShuttle.dutyStatus === 'off-duty'
                    ? 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    : activeShuttle.occupiedSeats / activeShuttle.capacity >= 0.85
                    ? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                    : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                }`}>
                  {activeShuttle.dutyStatus === 'off-duty'
                    ? 'Off-Duty'
                    : activeShuttle.occupiedSeats / activeShuttle.capacity >= 0.85
                    ? 'Packed (Overcrowded)'
                    : `${Math.max(0, activeShuttle.capacity - activeShuttle.occupiedSeats)} Seats Free`}
                </span>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2 mt-0.5">
                <span>Speed: {activeShuttle.speed} km/h</span>
                <span>•</span>
                <span>Next: {activeShuttle.nextStopName}</span>
                <span>•</span>
                <span>Updated {lastTick.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
              </div>
            </div>
          </div>

          {/* Quick CTA to focus shuttle */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100 dark:border-slate-800 flex-shrink-0">
            <div className="text-left sm:text-right">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Next Stop ETA</div>
              <div className="text-base font-black text-blue-600 dark:text-blue-400">
                {activeShuttle.dutyStatus === 'off-duty' ? 'OFF' : `${activeShuttle.etaMinutes} min`}
              </div>
            </div>
            <button
              onClick={() => handleShuttleClick(activeShuttle)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5"
            >
              <Navigation className="w-3.5 h-3.5" />
              Focus Cart
            </button>
          </div>
      </div>

    </div>
  )
}
