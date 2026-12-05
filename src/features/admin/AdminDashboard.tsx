import { useState, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  Bus, AlertTriangle, CheckCircle2, RefreshCw, Send,
  Star, Users, Clock, MapPin, Navigation, Ticket, ArrowRight
} from 'lucide-react'
import { useAppStore } from '@/store/appStore'
import { useNotificationStore } from '@/store/notificationStore'
import { initialShuttles } from '@/data/fleet'
import { cn } from '@/lib/utils'

const hourlyFlow = [
  { time: '07:00', val: 40, label: '1.2k' },
  { time: '08:00', val: 88, label: '3.8k' },
  { time: '09:00', val: 96, label: '4.2k' },
  { time: '11:00', val: 45, label: '1.5k' },
  { time: '13:00', val: 70, label: '2.6k' },
  { time: '15:00', val: 55, label: '1.9k' },
  { time: '17:00', val: 100, label: '4.5k' },
  { time: '19:00', val: 78, label: '3.1k' },
  { time: '21:00', val: 30, label: '0.9k' },
]

export default function AdminDashboard() {
  const {
    currentUser,
    fleetOverrides,
    updateShuttleStatus,
    resetFleet,
    bookings,
    updateBookingStatus,
    issueReports,
    toggleReportStatus,
    feedbackList,
  } = useAppStore()
  const { addNotification } = useNotificationStore()

  const [announcementTitle, setAnnouncementTitle] = useState('')
  const [announcementMsg, setAnnouncementMsg] = useState('')
  const [broadcastSent, setBroadcastSent] = useState(false)

  // Merge initial shuttles with any live admin/driver overrides
  const liveFleet = initialShuttles.map((s) => ({
    ...s,
    ...(fleetOverrides[s.id] || {}),
  }))

  const activeCount = liveFleet.filter((s) => s.dutyStatus !== 'off-duty').length
  const openReportsCount = issueReports.filter((r) => r.status === 'open').length
  const avgRating = feedbackList.length
    ? (feedbackList.reduce((sum, f) => sum + f.rating, 0) / feedbackList.length).toFixed(1)
    : '4.8'

  const handleBroadcast = (e: FormEvent) => {
    e.preventDefault()
    if (!announcementTitle.trim() || !announcementMsg.trim()) return
    addNotification({
      type: 'announcement',
      title: announcementTitle.trim(),
      message: announcementMsg.trim(),
      timestamp: new Date(),
      audience: 'all',
    })
    setAnnouncementTitle('')
    setAnnouncementMsg('')
    setBroadcastSent(true)
    setTimeout(() => setBroadcastSent(false), 3000)
  }

  const handleFleetAction = (
    shuttleId: string,
    shuttleCode: string,
    routeId: string,
    patch: Parameters<typeof updateShuttleStatus>[1],
    alertTitle?: string,
    alertMessage?: string
  ) => {
    updateShuttleStatus(shuttleId, patch)
    if (alertTitle && alertMessage) {
      addNotification({
        type: 'delay',
        title: alertTitle,
        message: alertMessage,
        routeId,
        audience: 'all',
      })
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-900 text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>ADMIN & DRIVER DISPATCH • {currentUser?.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Campus Fleet & Operations Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Control live shuttle duty status, monitor student issue reports, and broadcast campus alerts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/tracking"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20"
          >
            <Navigation className="w-3.5 h-3.5" />
            Open Live Campus Map
          </Link>
          <button
            onClick={resetFleet}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Fleet
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            <span>ACTIVE FLEET</span>
            <Bus className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">
            {activeCount} / {liveFleet.length}
          </div>
          <div className="text-xs text-emerald-600 font-semibold mt-1">Shuttles on campus loops</div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            <span>OPEN ISSUE REPORTS</span>
            <AlertTriangle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-3xl font-black text-amber-600">{openReportsCount}</div>
          <div className="text-xs text-slate-500 font-semibold mt-1">
            {issueReports.length} total logged
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            <span>STUDENT RATING</span>
            <Star className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">{avgRating} / 5</div>
          <div className="text-xs text-blue-600 font-semibold mt-1">
            From {feedbackList.length} reviews
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            <span>DAILY RIDERS</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-black text-blue-600">35,420</div>
          <div className="text-xs text-emerald-600 font-semibold mt-1">Avg wait: 3.2 mins</div>
        </div>
      </div>

      {/* Live Fleet & Driver Control Panel */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Live Driver & Fleet Status Controls
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Updates here sync immediately to the Student Live Shuttle Radar.
            </p>
          </div>
          <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full self-start">
            ● Synced with Student Map
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {liveFleet.map((shuttle) => {
            const isPacked = shuttle.occupiedSeats / shuttle.capacity >= 0.85
            return (
              <div
                key={shuttle.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-sm text-slate-900 dark:text-white">
                        {shuttle.code}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        • {shuttle.driverName}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {shuttle.routeName}
                    </p>
                  </div>
                  <span
                    className={cn(
                      'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase',
                      shuttle.dutyStatus === 'on-duty'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : shuttle.dutyStatus === 'delayed'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                    )}
                  >
                    {shuttle.dutyStatus}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                  <span>
                    Seats: <strong>{shuttle.occupiedSeats}/{shuttle.capacity}</strong>{' '}
                    {isPacked && <span className="text-red-500 font-bold">(Packed)</span>}
                  </span>
                  <span>
                    {shuttle.delayMinutes > 0 ? `+${shuttle.delayMinutes}m delay` : 'On time'}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1.5 pt-1">
                  <button
                    onClick={() =>
                      handleFleetAction(
                        shuttle.id,
                        shuttle.code,
                        shuttle.routeId,
                        {
                          dutyStatus: 'on-duty',
                          delayMinutes: 0,
                          delayReason: 'Operating normally on schedule',
                          occupiedSeats: Math.min(shuttle.occupiedSeats, Math.floor(shuttle.capacity * 0.5)),
                        },
                        `${shuttle.code} Back On Schedule`,
                        `${shuttle.code} is active and accepting passengers.`
                      )
                    }
                    className="py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold"
                  >
                    On Duty
                  </button>
                  <button
                    onClick={() =>
                      handleFleetAction(
                        shuttle.id,
                        shuttle.code,
                        shuttle.routeId,
                        {
                          dutyStatus: 'delayed',
                          delayMinutes: 5,
                          delayReason: 'Heavy class-change traffic reported by driver',
                        },
                        `${shuttle.code} Delayed +5m`,
                        `Heavy class-change traffic reported by driver on ${shuttle.routeName}.`
                      )
                    }
                    className="py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-bold"
                  >
                    Delay +5m
                  </button>
                  <button
                    onClick={() =>
                      handleFleetAction(
                        shuttle.id,
                        shuttle.code,
                        shuttle.routeId,
                        {
                          dutyStatus: 'on-duty',
                          occupiedSeats: shuttle.capacity,
                        },
                        `${shuttle.code} Full / Packed`,
                        `${shuttle.code} is currently at full capacity. Consider the next cart or walking.`
                      )
                    }
                    className="py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold"
                  >
                    Mark Full
                  </button>
                  <button
                    onClick={() =>
                      handleFleetAction(
                        shuttle.id,
                        shuttle.code,
                        shuttle.routeId,
                        {
                          dutyStatus: 'off-duty',
                          delayMinutes: 0,
                          delayReason: 'Driver on scheduled break / charging',
                        },
                        `${shuttle.code} Off-Duty`,
                        `${shuttle.code} is temporarily off-duty for charging / shift break.`
                      )
                    }
                    className="py-1.5 rounded-lg bg-slate-600 hover:bg-slate-700 text-white text-[10px] font-bold"
                  >
                    Off Duty
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Middle Row: Hourly Chart + Broadcast Alert */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Peak Commute Hourly Flow
              </h3>
              <p className="text-xs text-slate-400">Passengers transported across campus routes A–E</p>
            </div>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded-lg flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Peak: 8–10 AM & 5–7 PM
            </span>
          </div>

          <div className="flex items-end justify-between h-52 pt-6 pb-2 gap-3">
            {hourlyFlow.map((col, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1.5">
                <span className="text-[10px] font-bold text-slate-400">{col.label}</span>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl h-36 flex items-end p-0.5">
                  <div
                    className={cn(
                      'w-full rounded-lg transition-all',
                      col.val > 80 ? 'bg-blue-600' : 'bg-blue-400/80 dark:bg-blue-500/60'
                    )}
                    style={{ height: `${col.val}%` }}
                  />
                </div>
                <span className="text-[10px] font-semibold text-slate-500">{col.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Broadcast Announcement */}
        <form
          onSubmit={handleBroadcast}
          className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4"
        >
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Broadcast Alert to Students
            </h3>
            <p className="text-xs text-slate-400">
              Sends an instant notice to the student Notification Bell.
            </p>
          </div>

          <input
            type="text"
            value={announcementTitle}
            onChange={(e) => setAnnouncementTitle(e.target.value)}
            placeholder="Alert title (e.g. Rain Advisory at Main Gate)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
          />

          <textarea
            rows={3}
            value={announcementMsg}
            onChange={(e) => setAnnouncementMsg(e.target.value)}
            placeholder="Write message for campus commuters..."
            className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium"
          />

          {broadcastSent && (
            <p className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Announcement broadcast to students!
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-600/20"
          >
            <Send className="w-3.5 h-3.5" />
            Send Campus Notification
          </button>
        </form>
      </div>

      {/* Student Seat Bookings & Boarding Verification */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Ticket className="w-5 h-5 text-blue-600" />
              Student Seat Bookings & Boarding Verification ({bookings.length})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Verify student boarding PINs, mark riders boarded/completed, and release seats automatically.
            </p>
          </div>
          <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/50 px-3 py-1 rounded-full self-start">
            {bookings.filter((b) => b.status === 'confirmed' || b.status === 'boarded').length} Active Passes
          </span>
        </div>

        {bookings.length === 0 ? (
          <p className="text-xs text-slate-400 py-4 text-center">No student seat bookings yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {bookings.map((b) => (
              <div
                key={b.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-[11px] font-black">
                      {b.shuttleCode}
                    </span>
                    <span className="text-xs font-black text-slate-900 dark:text-white">
                      {b.studentName}
                    </span>
                    <span className="text-[11px] text-slate-400">({b.studentId})</span>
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

                <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 flex-wrap">
                  <span>{b.originStopName}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
                  <span>{b.destStopName}</span>
                  <span className="text-slate-400 ml-auto">
                    {b.seats} seat(s) • PIN <strong className="font-mono text-blue-600 dark:text-blue-400">{b.ticketCode}</strong>
                  </span>
                </div>

                {(b.status === 'confirmed' || b.status === 'boarded') && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {b.status === 'confirmed' && (
                      <button
                        onClick={() => {
                          updateBookingStatus(b.id, 'boarded')
                          addNotification({
                            type: 'trip',
                            title: `Boarded ${b.shuttleCode}`,
                            message: `${b.studentName} (${b.id}) checked in for ${b.originStopName} → ${b.destStopName}.`,
                            audience: 'student',
                          })
                        }}
                        className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold"
                      >
                        Mark Boarded
                      </button>
                    )}
                    <button
                      onClick={() => {
                        updateBookingStatus(b.id, 'completed')
                        addNotification({
                          type: 'trip',
                          title: `Trip Completed (${b.shuttleCode})`,
                          message: `Ride ${b.originStopName} → ${b.destStopName} completed. Rate your ride in Report & Feedback!`,
                          audience: 'student',
                        })
                      }}
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold"
                    >
                      Complete Trip
                    </button>
                    <button
                      onClick={() => {
                        updateBookingStatus(b.id, 'cancelled')
                        addNotification({
                          type: 'system',
                          title: `Booking Cancelled (${b.id})`,
                          message: `Admin/Driver cancelled pass ${b.id} on ${b.shuttleCode}.`,
                          audience: 'student',
                        })
                      }}
                      className="px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-red-600 text-[11px] font-bold hover:bg-red-50"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Row: Student Reports & Feedback Inbox */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Student Issue Reports ({issueReports.length})
          </h3>
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {issueReports.map((rep) => (
              <div
                key={rep.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-black text-slate-900 dark:text-white">
                      {rep.type}
                    </span>
                    <span className="text-[11px] text-slate-500 ml-2">
                      by {rep.studentName} ({rep.studentId})
                    </span>
                  </div>
                  <span
                    className={cn(
                      'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase',
                      rep.priority === 'high'
                        ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                    )}
                  >
                    {rep.priority}
                  </span>
                </div>

                <p className="text-[11px] text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {rep.location}
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-200">{rep.description}</p>

                <div className="flex items-center justify-between pt-1">
                  <span
                    className={cn(
                      'text-[11px] font-bold uppercase',
                      rep.status === 'resolved' ? 'text-emerald-600' : 'text-amber-600'
                    )}
                  >
                    Status: {rep.status}
                  </span>
                  <button
                    onClick={() => {
                      toggleReportStatus(rep.id)
                      addNotification({
                        type: 'system',
                        title: rep.status === 'open' ? `Issue Resolved (${rep.id})` : `Issue Reopened (${rep.id})`,
                        message: `${rep.type} at ${rep.location} marked ${rep.status === 'open' ? 'resolved' : 'open'}.`,
                        audience: 'student',
                      })
                    }}
                    className="px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    {rep.status === 'open' ? 'Mark Resolved' : 'Reopen'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Student Feedback & Ratings ({feedbackList.length})
          </h3>
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {feedbackList.map((fb) => (
              <div
                key={fb.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-900 dark:text-white">
                    {fb.studentName}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {fb.rating}/5
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{fb.comment}</p>
                {fb.chips.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {fb.chips.map((c) => (
                      <span
                        key={c}
                        className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-semibold"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
