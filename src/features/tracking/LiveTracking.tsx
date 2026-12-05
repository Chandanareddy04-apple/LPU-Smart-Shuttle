import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeftRight, Bell, CheckCircle2, Clock, Footprints,
  MapPin, Navigation, Share2, Shield, Ticket, AlertTriangle
} from 'lucide-react'
import LpuRealtimeMap, { LiveShuttle } from '@/components/map/LpuRealtimeMap'
import { stops } from '@/data/stops'
import { useNotificationStore } from '@/store/notificationStore'
import { useAppStore } from '@/store/appStore'
import { findBestRoute, getWalkingMetrics, getMergedFleet } from '@/lib/transit'
import type { Stop } from '@/data/types'
import { cn } from '@/lib/utils'

export default function LiveTracking() {
  const [searchParams] = useSearchParams()
  const { currentUser, fleetOverrides, bookSeat, updateShuttleStatus } = useAppStore()
  const { addNotification } = useNotificationStore()
  const isDriverOrAdmin = currentUser?.role === 'admin'

  const initialOrigin = stops.find((s) => s.id === searchParams.get('origin')) || stops[0]
  const initialDest = stops.find((s) => s.id === searchParams.get('dest')) || stops[2]

  const [selectedShuttleId, setSelectedShuttleId] = useState<string | null>(null)
  const [originStop, setOriginStop] = useState<Stop>(initialOrigin)
  const [destStop, setDestStop] = useState<Stop>(initialDest)
  const [boardingAlertActive, setBoardingAlertActive] = useState(false)
  const [copiedEta, setCopiedEta] = useState(false)
  const [bookingMsg, setBookingMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [liveTime, setLiveTime] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setLiveTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const mergedFleet = getMergedFleet(fleetOverrides)
  const { route: bestRoute, travelTime } = findBestRoute(originStop.id, destStop.id)
  const { walkMinutes, distanceMeters } = getWalkingMetrics(originStop.id, destStop.id)

  const activeCart: LiveShuttle =
    (selectedShuttleId && mergedFleet.find((s) => s.id === selectedShuttleId)) ||
    mergedFleet.find((s) => s.routeId === bestRoute.id && s.dutyStatus !== 'off-duty') ||
    mergedFleet.find((s) => s.routeId === bestRoute.id) ||
    mergedFleet[0]

  const waitMinutes = activeCart.dutyStatus === 'off-duty' ? 0 : activeCart.etaMinutes
  const delayMinutes = activeCart.delayMinutes || 0
  const totalEta = waitMinutes + travelTime + delayMinutes
  const freeSeats = Math.max(0, activeCart.capacity - activeCart.occupiedSeats)
  const occupancyPct = Math.round((activeCart.occupiedSeats / activeCart.capacity) * 100)
  const isOvercrowded = activeCart.occupiedSeats / activeCart.capacity >= 0.85
  const isDelayed = activeCart.dutyStatus === 'delayed'
  const isOffDuty = activeCart.dutyStatus === 'off-duty'
  const walkIsBetter = originStop.id !== destStop.id && (walkMinutes <= totalEta || isOvercrowded || isOffDuty)

  const hour = liveTime.getHours()
  const isNight = hour >= 20 || hour < 6
  const isPeak = (hour >= 8 && hour <= 10) || (hour >= 17 && hour <= 19)
  const hasShelter = originStop.facilities.includes('Shelter')
  const activeCount = mergedFleet.filter((s) => s.dutyStatus !== 'off-duty').length

  const handleSwapStops = () => {
    setOriginStop(destStop)
    setDestStop(originStop)
    setBookingMsg(null)
  }

  const handleQuickBook = () => {
    const res = bookSeat({
      shuttleId: activeCart.id,
      originStopId: originStop.id,
      originStopName: originStop.shortName,
      destStopId: destStop.id,
      destStopName: destStop.shortName,
      seats: 1,
      etaMinutes: totalEta,
    })

    if (!res.ok) {
      setBookingMsg({ ok: false, text: res.error })
      return
    }

    setBookingMsg({
      ok: true,
      text: `Booked on ${res.booking.shuttleCode} • Pass ${res.booking.id} • PIN ${res.booking.ticketCode}`,
    })
    addNotification({
      type: 'trip',
      title: `Seat Booked: ${res.booking.shuttleCode}`,
      message: `${originStop.shortName} → ${destStop.shortName} • PIN ${res.booking.ticketCode}`,
      timestamp: new Date(),
      routeId: res.booking.routeId,
      audience: 'student',
    })
    addNotification({
      type: 'trip',
      title: `New Booking: ${res.booking.shuttleCode}`,
      message: `${res.booking.studentName} booked 1 seat (${originStop.shortName} → ${destStop.shortName}).`,
      timestamp: new Date(),
      routeId: res.booking.routeId,
      audience: 'admin',
    })
  }

  const handleSetAlert = () => {
    setBoardingAlertActive(true)
    addNotification({
      type: 'trip',
      title: `Arrival Alert: ${activeCart.code}`,
      message: `We'll alert you when ${activeCart.code} approaches ${originStop.shortName} (ETA ~${waitMinutes} min).`,
      timestamp: new Date(),
      routeId: bestRoute.id,
      audience: 'student',
    })
  }

  const handleShareETA = () => {
    const text = `LPU Smart Shuttle (${activeCart.code} • ${bestRoute.shortName}): ${originStop.shortName} → ${destStop.shortName} in ~${totalEta} mins.`
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {})
    }
    setCopiedEta(true)
    setTimeout(() => setCopiedEta(false), 2500)
  }

  const handleDriverStatus = (
    patch: Parameters<typeof updateShuttleStatus>[1],
    title: string,
    message: string
  ) => {
    updateShuttleStatus(activeCart.id, patch)
    addNotification({
      type: 'delay',
      title,
      message,
      routeId: activeCart.routeId,
      audience: 'all',
    })
  }

  return (
    <div className="space-y-5">
      {/* ── COMPACT RADAR HEADER + ROUTE BAR ── */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Live Telemetry • {activeCount} Vehicles Active • {liveTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-0.5">
              {isDriverOrAdmin ? 'Live Fleet Radar' : 'Live Shuttle Radar'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isPeak && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-semibold">
                <AlertTriangle className="w-3.5 h-3.5" /> Peak Hours
              </span>
            )}
            {isNight && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
                <Shield className="w-3.5 h-3.5" /> Night Safety Active
              </span>
            )}
            <Link
              to={isDriverOrAdmin ? '/admin' : '/schedule'}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              {isDriverOrAdmin ? 'Operations Dashboard' : 'Full Timetable'}
            </Link>
          </div>
        </div>

        {/* Minimal Trip Selector Strip (Student only) */}
        {!isDriverOrAdmin && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="md:col-span-4">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-1">
              <MapPin className="w-3 h-3 text-blue-600" /> From
            </label>
            <select
              value={originStop.id}
              onChange={(e) => {
                const s = stops.find((st) => st.id === e.target.value)
                if (s) {
                  setOriginStop(s)
                  setBookingMsg(null)
                }
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              {stops.map((st) => (
                <option key={st.id} value={st.id}>{st.name}</option>
              ))}
            </select>
          </div>

          <div className="hidden md:flex md:col-span-1 justify-center pt-4">
            <button
              type="button"
              onClick={handleSwapStops}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-blue-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              title="Swap origin and destination"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="md:col-span-4">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-1">
              <Navigation className="w-3 h-3 text-emerald-600" /> To
            </label>
            <select
              value={destStop.id}
              onChange={(e) => {
                const s = stops.find((st) => st.id === e.target.value)
                if (s) {
                  setDestStop(s)
                  setBookingMsg(null)
                }
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              {stops.map((st) => (
                <option key={st.id} value={st.id}>{st.name}</option>
              ))}
            </select>
          </div>

          {/* Matched Route Summary Pill */}
          <div className="md:col-span-3 pt-1 md:pt-4">
            <div className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: bestRoute.color }} />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                  {bestRoute.shortName}
                </span>
              </div>
              <span className="text-xs font-black text-blue-600 dark:text-blue-400 whitespace-nowrap">
                {isOffDuty ? 'Off-Duty' : `${totalEta}m ETA`}
              </span>
            </div>
          </div>
        </div>
        )}
      </div>

      {/* ── MAIN WORKSPACE: MAP (8 COLS) + MINIMAL TELEMETRY SIDEBAR (4 COLS) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Interactive Campus Map */}
        <div className="lg:col-span-8">
          <LpuRealtimeMap
            onSelectShuttle={(shuttle) => {
              setSelectedShuttleId(shuttle.id)
              setBookingMsg(null)
            }}
            onSelectStop={(stop) => setOriginStop(stop)}
            selectedStopId={originStop.id}
            selectedShuttleId={activeCart.id}
          />
        </div>

        {/* Right Minimal Control & Telemetry Panel */}
        <div className="lg:col-span-4 space-y-4">
          {/* Selected Vehicle Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-5 space-y-4">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: activeCart.routeColor }}
                  />
                  <h2 className="text-base font-black text-slate-900 dark:text-white">
                    {activeCart.code}
                  </h2>
                  <span className="text-xs font-medium text-slate-400">
                    • {activeCart.vehicleType}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Driver: {activeCart.driverName} • Next: {activeCart.nextStopName}
                </p>
              </div>

              <span
                className={cn(
                  'px-2.5 py-1 rounded-full text-[10px] font-bold uppercase whitespace-nowrap',
                  isOffDuty
                    ? 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    : isDelayed
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                )}
              >
                {isOffDuty ? 'Off-Duty' : isDelayed ? `Delayed +${delayMinutes}m` : 'On Duty'}
              </span>
            </div>

            {/* 3 Clean Metrics */}
            {isDriverOrAdmin ? (
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[10px] font-semibold uppercase text-slate-400">Speed</div>
                  <div className="text-sm font-black text-slate-900 dark:text-white mt-0.5">
                    {isOffDuty ? '0 km/h' : `${activeCart.speed} km/h`}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[10px] font-semibold uppercase text-slate-400">Next Stop</div>
                  <div className="text-sm font-black text-slate-900 dark:text-white mt-0.5">
                    {isOffDuty ? '—' : `${waitMinutes} min`}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40">
                  <div className="text-[10px] font-semibold uppercase text-blue-600 dark:text-blue-400">Occupied</div>
                  <div className="text-sm font-black text-blue-600 dark:text-blue-400 mt-0.5">
                    {activeCart.occupiedSeats}/{activeCart.capacity}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[10px] font-semibold uppercase text-slate-400">Wait</div>
                  <div className="text-sm font-black text-slate-900 dark:text-white mt-0.5">
                    {isOffDuty ? '—' : `${waitMinutes} min`}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <div className="text-[10px] font-semibold uppercase text-slate-400">Ride</div>
                  <div className="text-sm font-black text-slate-900 dark:text-white mt-0.5">
                    {travelTime} min
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40">
                  <div className="text-[10px] font-semibold uppercase text-blue-600 dark:text-blue-400">Total</div>
                  <div className="text-sm font-black text-blue-600 dark:text-blue-400 mt-0.5">
                    {isOffDuty ? 'OFF' : `${totalEta} min`}
                  </div>
                </div>
              </div>
            )}

            {/* Seat Occupancy Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  Seat Availability
                </span>
                <span
                  className={cn(
                    'font-bold',
                    isOffDuty
                      ? 'text-slate-500'
                      : freeSeats === 0
                      ? 'text-red-600'
                      : isOvercrowded
                      ? 'text-amber-600'
                      : 'text-emerald-600'
                  )}
                >
                  {isOffDuty ? 'Unavailable' : `${freeSeats} of ${activeCart.capacity} free`}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className={cn(
                    'h-full rounded-full transition-all',
                    isOffDuty
                      ? 'bg-slate-400'
                      : occupancyPct >= 85
                      ? 'bg-red-500'
                      : 'bg-emerald-500'
                  )}
                  style={{ width: `${isOffDuty ? 0 : occupancyPct}%` }}
                />
              </div>
            </div>

            {/* Role-Specific Bottom Section */}
            {isDriverOrAdmin ? (
              <>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                  <div className="font-bold text-slate-800 dark:text-slate-100">
                    {activeCart.routeName}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {activeCart.delayReason}
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Update Live Shuttle Status
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleDriverStatus(
                          {
                            dutyStatus: 'on-duty',
                            delayMinutes: 0,
                            delayReason: 'Operating normally on schedule',
                            occupiedSeats: Math.min(activeCart.occupiedSeats, Math.floor(activeCart.capacity * 0.5)),
                          },
                          `${activeCart.code} On Duty`,
                          `${activeCart.code} is active and running on schedule.`
                        )
                      }
                      className="py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                    >
                      On Duty
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleDriverStatus(
                          {
                            dutyStatus: 'delayed',
                            delayMinutes: 5,
                            delayReason: 'Traffic / class-change delay reported',
                          },
                          `${activeCart.code} Delayed +5m`,
                          `Delay reported on ${activeCart.routeName}.`
                        )
                      }
                      className="py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white transition-colors"
                    >
                      Delay +5m
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleDriverStatus(
                          { dutyStatus: 'on-duty', occupiedSeats: activeCart.capacity },
                          `${activeCart.code} Full / Packed`,
                          `${activeCart.code} is currently at full capacity.`
                        )
                      }
                      className="py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white transition-colors"
                    >
                      Mark Full
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleDriverStatus(
                          {
                            dutyStatus: 'off-duty',
                            delayMinutes: 0,
                            delayReason: 'Scheduled shift break / charging',
                          },
                          `${activeCart.code} Off-Duty`,
                          `${activeCart.code} is temporarily off-duty.`
                        )
                      }
                      className="py-2 rounded-xl text-xs font-bold bg-slate-600 hover:bg-slate-700 text-white transition-colors"
                    >
                      Off Duty
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Concise Advisory / Walk-vs-Ride Guidance */}
                <div
                  className={cn(
                    'p-3 rounded-xl border text-xs space-y-1',
                    walkIsBetter
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  )}
                >
                  <div className="font-bold flex items-center gap-1.5">
                    <Footprints className="w-3.5 h-3.5 flex-shrink-0" />
                    {walkIsBetter
                      ? `Walking (~${walkMinutes}m, ${distanceMeters}m) is faster right now`
                      : `Shuttle saves ~${Math.max(1, walkMinutes - totalEta)} min vs walking (${walkMinutes}m)`}
                  </div>
                  <div className="text-[11px] opacity-80 flex flex-wrap gap-x-2">
                    <span>{hasShelter ? 'Sheltered boarding stop' : 'Unsheltered stop'}</span>
                    {isDelayed && <span>• {activeCart.delayReason}</span>}
                  </div>
                </div>

                {/* Booking & Alert Actions */}
                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={handleQuickBook}
                    disabled={isOffDuty || freeSeats === 0}
                    className="w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white shadow-sm transition-colors"
                  >
                    <Ticket className="w-4 h-4" />
                    {isOffDuty
                      ? 'Shuttle Off-Duty'
                      : freeSeats === 0
                      ? 'Shuttle Full'
                      : `Book 1 Seat on ${activeCart.code}`}
                  </button>

                  {bookingMsg && (
                    <div
                      className={cn(
                        'p-2.5 rounded-xl text-[11px] font-semibold flex items-start gap-2 border',
                        bookingMsg.ok
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300'
                          : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900 text-red-700 dark:text-red-300'
                      )}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                      <div>
                        {bookingMsg.text}{' '}
                        {bookingMsg.ok && (
                          <Link to="/bookings" className="underline font-bold ml-1">
                            Open Pass →
                          </Link>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleSetAlert}
                      className={cn(
                        'py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors',
                        boardingAlertActive
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                      )}
                    >
                      <Bell className="w-3.5 h-3.5" />
                      {boardingAlertActive ? 'Alert Active' : 'Notify Me'}
                    </button>

                    <button
                      type="button"
                      onClick={handleShareETA}
                      className="py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      {copiedEta ? 'Copied!' : 'Share ETA'}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Compact Live Fleet Switcher */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Campus Fleet ({mergedFleet.length})
              </h3>
              <span className="text-[11px] text-slate-400">Click to focus</span>
            </div>

            <div className="space-y-1.5 max-h-[210px] overflow-y-auto pr-1">
              {mergedFleet.map((shuttle) => {
                const free = Math.max(0, shuttle.capacity - shuttle.occupiedSeats)
                const isSelected = activeCart.id === shuttle.id
                return (
                  <button
                    type="button"
                    key={shuttle.id}
                    onClick={() => {
                      setSelectedShuttleId(shuttle.id)
                      setBookingMsg(null)
                    }}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-xl border transition-all flex items-center justify-between gap-2',
                      isSelected
                        ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-400 dark:border-blue-700'
                        : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    )}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: shuttle.routeColor }}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {shuttle.code} • {shuttle.nextStopName}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {shuttle.dutyStatus === 'off-duty'
                            ? 'Off-Duty'
                            : shuttle.dutyStatus === 'delayed'
                            ? `Delayed +${shuttle.delayMinutes}m`
                            : `${shuttle.etaMinutes}m ETA`}
                        </div>
                      </div>
                    </div>

                    <span
                      className={cn(
                        'text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap',
                        shuttle.dutyStatus === 'off-duty'
                          ? 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                          : free === 0
                          ? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                          : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      )}
                    >
                      {shuttle.dutyStatus === 'off-duty' ? 'OFF' : `${free} free`}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
