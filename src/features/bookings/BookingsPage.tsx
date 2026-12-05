import { useState, useEffect, FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Ticket, Bus, MapPin, ArrowRight, CheckCircle2, AlertCircle,
  Clock, Users, XCircle, Navigation, Footprints, ShieldCheck
} from 'lucide-react'
import { stops } from '@/data/stops'
import { useAppStore } from '@/store/appStore'
import { useNotificationStore } from '@/store/notificationStore'
import { findBestRoute, getWalkingMetrics, getMatchingShuttles } from '@/lib/transit'
import { cn } from '@/lib/utils'

export default function BookingsPage() {
  const [searchParams] = useSearchParams()
  const { currentUser, fleetOverrides, bookings, bookSeat, cancelBooking } = useAppStore()
  const { addNotification } = useNotificationStore()

  const initialOrigin = searchParams.get('origin') || stops[0].id
  const initialDest = searchParams.get('dest') || stops[5].id
  const initialShuttle = searchParams.get('shuttle') || ''

  const [originId, setOriginId] = useState(
    stops.some((s) => s.id === initialOrigin) ? initialOrigin : stops[0].id
  )
  const [destId, setDestId] = useState(
    stops.some((s) => s.id === initialDest) ? initialDest : stops[5].id
  )
  const [seats, setSeats] = useState(1)
  const [selectedShuttleId, setSelectedShuttleId] = useState(initialShuttle)
  const [error, setError] = useState('')
  const [justBookedId, setJustBookedId] = useState<string | null>(null)

  const originStop = stops.find((s) => s.id === originId) || stops[0]
  const destStop = stops.find((s) => s.id === destId) || stops[5]

  const { route: bestRoute, travelTime } = findBestRoute(originId, destId)
  const { walkMinutes, distanceMeters } = getWalkingMetrics(originId, destId)
  const candidateShuttles = getMatchingShuttles(bestRoute.id, fleetOverrides)

  // Ensure a valid shuttle is selected when route changes
  useEffect(() => {
    if (
      !selectedShuttleId ||
      !candidateShuttles.some((s) => s.id === selectedShuttleId)
    ) {
      const preferred =
        candidateShuttles.find(
          (s) => s.dutyStatus !== 'off-duty' && s.capacity - s.occupiedSeats > 0
        ) || candidateShuttles[0]
      if (preferred) setSelectedShuttleId(preferred.id)
    }
  }, [bestRoute.id, candidateShuttles, selectedShuttleId])

  const selectedShuttle =
    candidateShuttles.find((s) => s.id === selectedShuttleId) || candidateShuttles[0]

  const myBookings = bookings.filter(
    (b) => !currentUser || b.studentId === currentUser.id
  )

  const handleBook = (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setJustBookedId(null)

    if (!selectedShuttle) {
      setError('Please select an active golf cart or shuttle.')
      return
    }

    const totalEta = (selectedShuttle.etaMinutes || 2) + travelTime + (selectedShuttle.delayMinutes || 0)
    const res = bookSeat({
      shuttleId: selectedShuttle.id,
      originStopId: originStop.id,
      originStopName: originStop.shortName,
      destStopId: destStop.id,
      destStopName: destStop.shortName,
      seats,
      etaMinutes: totalEta,
    })

    if (!res.ok) {
      setError(res.error)
      return
    }

    setJustBookedId(res.booking.id)
    addNotification({
      type: 'trip',
      title: `Seat Booked: ${res.booking.shuttleCode} (${res.booking.id})`,
      message: `${res.booking.seats} seat(s) reserved from ${originStop.shortName} to ${destStop.shortName}. Boarding PIN: ${res.booking.ticketCode}`,
      timestamp: new Date(),
      routeId: res.booking.routeId,
      audience: 'student',
    })
    addNotification({
      type: 'trip',
      title: `New Booking: ${res.booking.shuttleCode}`,
      message: `${res.booking.studentName} booked ${res.booking.seats} seat(s) (${originStop.shortName} → ${destStop.shortName}).`,
      timestamp: new Date(),
      routeId: res.booking.routeId,
      audience: 'admin',
    })
  }

  const handleCancel = (bookingId: string, shuttleCode: string) => {
    cancelBooking(bookingId)
    addNotification({
      type: 'system',
      title: `Booking Cancelled (${bookingId})`,
      message: `Your reserved seat on ${shuttleCode} has been released.`,
      audience: 'student',
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-blue-600">
            Seat Reservation & Boarding Pass
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-0.5">
            Book a Shuttle Seat
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Reserve a confirmed seat before stepping out to a campus stop and get an instant boarding PIN.
          </p>
        </div>

        <Link
          to={`/tracking?origin=${originId}&dest=${destId}`}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20 self-start sm:self-auto"
        >
          <Navigation className="w-3.5 h-3.5" />
          View on Live Radar
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Booking Form */}
        <form
          onSubmit={handleBook}
          className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Ticket className="w-5 h-5 text-blue-600" />
              1. Choose Stops & Route
            </h2>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
              Campus Pass • Free
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold uppercase text-slate-400 flex items-center gap-1 mb-1.5">
                <MapPin className="w-3 h-3 text-blue-600" /> Boarding Stop
              </label>
              <select
                value={originId}
                onChange={(e) => {
                  setOriginId(e.target.value)
                  setError('')
                }}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
              >
                {stops.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase text-slate-400 flex items-center gap-1 mb-1.5">
                <Navigation className="w-3 h-3 text-emerald-600" /> Destination Stop
              </label>
              <select
                value={destId}
                onChange={(e) => {
                  setDestId(e.target.value)
                  setError('')
                }}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
              >
                {stops.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Route & Walk Comparison Banner */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: bestRoute.color }}
              />
              <div>
                <div className="font-black text-slate-900 dark:text-white">{bestRoute.name}</div>
                <div className="text-[11px] text-slate-500">
                  Ride time: ~{travelTime} mins • Frequency: every {bestRoute.frequency} mins
                </div>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-600 dark:text-slate-300 self-start sm:self-auto">
              <Footprints className="w-3.5 h-3.5 text-emerald-600" />
              Walk: {walkMinutes}m ({distanceMeters}m)
            </div>
          </div>

          {/* 2. Select Available Shuttle / Golf Cart */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              2. Select Available Golf Cart / Shuttle
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {candidateShuttles.map((shuttle) => {
                const freeSeats = Math.max(0, shuttle.capacity - shuttle.occupiedSeats)
                const isOffDuty = shuttle.dutyStatus === 'off-duty'
                const isFull = freeSeats === 0
                const isSelected = selectedShuttle?.id === shuttle.id
                const isBestRoute = shuttle.routeId === bestRoute.id

                return (
                  <button
                    type="button"
                    key={shuttle.id}
                    onClick={() => {
                      setSelectedShuttleId(shuttle.id)
                      setError('')
                    }}
                    className={cn(
                      'text-left p-3.5 rounded-2xl border-2 transition-all space-y-2',
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/30 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700',
                      (isOffDuty || isFull) && 'opacity-70'
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: shuttle.routeColor }}
                        />
                        <span className="font-black text-sm text-slate-900 dark:text-white">
                          {shuttle.code}
                        </span>
                        {isBestRoute && (
                          <span className="px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-[9px] font-black uppercase">
                            Best Match
                          </span>
                        )}
                      </div>
                      <span
                        className={cn(
                          'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase',
                          isOffDuty
                            ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                            : isFull
                            ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                            : shuttle.dutyStatus === 'delayed'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        )}
                      >
                        {isOffDuty
                          ? 'Off-Duty'
                          : isFull
                          ? 'Full'
                          : shuttle.dutyStatus === 'delayed'
                          ? `Delayed +${shuttle.delayMinutes}m`
                          : `${freeSeats} Free`}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {shuttle.vehicleType} • Driver: {shuttle.driverName}
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 dark:text-slate-300 pt-1 border-t border-slate-200/60 dark:border-slate-700/50">
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" /> {shuttle.occupiedSeats}/{shuttle.capacity} occupied
                      </span>
                      <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
                        <Clock className="w-3 h-3" /> {isOffDuty ? 'Break' : `${shuttle.etaMinutes + travelTime}m total`}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 3. Seat Count + Submit */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Seats to Reserve:
              </span>
              <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                {[1, 2].map((count) => (
                  <button
                    type="button"
                    key={count}
                    onClick={() => setSeats(count)}
                    className={cn(
                      'px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all',
                      seats === count
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    )}
                  >
                    {count} {count === 1 ? 'Seat' : 'Seats'}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/25 transition-all"
            >
              Confirm Seat Booking
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs font-bold text-red-700 dark:text-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          {justBookedId && (
            <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              Seat booked! Your pass ({justBookedId}) is ready on the right. Show your 4-digit PIN to the driver.
            </div>
          )}
        </form>

        {/* Right: Active Boarding Passes & Booking History */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                My Boarding Passes ({myBookings.length})
              </h2>
            </div>

            {myBookings.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-dashed border-slate-200 dark:border-slate-700 text-xs text-slate-500">
                No seat bookings yet. Choose your stops and a cart on the left to reserve a seat.
              </div>
            ) : (
              <div className="space-y-3 max-h-[560px] overflow-y-auto pr-1">
                {myBookings.map((b) => {
                  const isActive = b.status === 'confirmed' || b.status === 'boarded'
                  return (
                    <div
                      key={b.id}
                      className={cn(
                        'p-4 rounded-2xl border space-y-3',
                        isActive
                          ? 'bg-gradient-to-br from-blue-50/80 to-indigo-50/50 dark:from-blue-950/30 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800'
                          : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 opacity-80'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-[11px] font-black">
                            {b.shuttleCode}
                          </span>
                          <span className="text-xs font-black text-slate-900 dark:text-white">
                            {b.id}
                          </span>
                        </div>
                        <span
                          className={cn(
                            'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase',
                            b.status === 'confirmed'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : b.status === 'boarded'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                              : b.status === 'completed'
                              ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                              : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                          )}
                        >
                          {b.status}
                        </span>
                      </div>

                      <div className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 flex-wrap">
                        <span>{b.originStopName}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
                        <span>{b.destStopName}</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center p-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/70 dark:border-slate-700">
                        <div>
                          <div className="text-[9px] font-bold uppercase text-slate-400">Boarding PIN</div>
                          <div className="text-sm font-black font-mono text-blue-600 dark:text-blue-400">
                            {b.ticketCode}
                          </div>
                        </div>
                        <div>
                          <div className="text-[9px] font-bold uppercase text-slate-400">Seats</div>
                          <div className="text-sm font-black text-slate-900 dark:text-white">
                            {b.seats}
                          </div>
                        </div>
                        <div>
                          <div className="text-[9px] font-bold uppercase text-slate-400">Est. Arrival</div>
                          <div className="text-sm font-black text-emerald-600">
                            {b.etaMinutes} min
                          </div>
                        </div>
                      </div>

                      {b.status === 'confirmed' && (
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[11px] text-slate-500">
                            Show PIN <strong>{b.ticketCode}</strong> when boarding
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCancel(b.id, b.shuttleCode)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
