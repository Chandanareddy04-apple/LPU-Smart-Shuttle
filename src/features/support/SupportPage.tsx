import { useState, FormEvent } from 'react'
import {
  AlertTriangle, MessageSquare, Star, CheckCircle2, Clock, Send, MapPin
} from 'lucide-react'
import { useAppStore } from '@/store/appStore'
import { useNotificationStore } from '@/store/notificationStore'
import { routes } from '@/data/routes'
import { stops } from '@/data/stops'
import { cn } from '@/lib/utils'

const issueTypes = [
  'Overcrowding',
  'Route Delay',
  'Vehicle Issue',
  'Driver Behaviour',
  'Stop Condition',
  'Other',
]

const experienceChips = [
  'On Time',
  'Clean Cart',
  'Friendly Driver',
  'Smooth Ride',
  'Overcrowded',
  'Arrived Late',
]

export default function SupportPage() {
  const { currentUser, issueReports, feedbackList, submitReport, submitFeedback } = useAppStore()
  const { addNotification } = useNotificationStore()
  const [activeTab, setActiveTab] = useState<'report' | 'feedback'>('report')

  // Report state
  const [issueType, setIssueType] = useState(issueTypes[0])
  const [location, setLocation] = useState(stops[0].name)
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium')
  const [description, setDescription] = useState('')
  const [reportError, setReportError] = useState('')
  const [reportSuccess, setReportSuccess] = useState(false)

  // Feedback state
  const [rating, setRating] = useState(5)
  const [routeId, setRouteId] = useState(routes[0].id)
  const [selectedChips, setSelectedChips] = useState<string[]>(['On Time'])
  const [comment, setComment] = useState('')
  const [feedbackSuccess, setFeedbackSuccess] = useState(false)

  const handleReportSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (description.trim().length < 10) {
      setReportError('Please enter at least 10 characters describing the issue.')
      return
    }
    setReportError('')
    submitReport({
      studentName: currentUser?.name || 'Student',
      studentId: currentUser?.id || 'STU-001',
      type: issueType,
      location,
      priority,
      description: description.trim(),
    })
    addNotification({
      type: 'system',
      title: `Issue Reported: ${issueType}`,
      message: `Your report for ${location} has been sent to Campus Dispatch.`,
      audience: 'student',
    })
    addNotification({
      type: 'system',
      title: `New ${priority.toUpperCase()} Report: ${issueType}`,
      message: `${currentUser?.name || 'Student'} reported an issue at ${location}.`,
      audience: 'admin',
    })
    setDescription('')
    setReportSuccess(true)
    setTimeout(() => setReportSuccess(false), 3500)
  }

  const handleFeedbackSubmit = (e: FormEvent) => {
    e.preventDefault()
    submitFeedback({
      studentName: currentUser?.name || 'Student',
      routeId,
      rating,
      chips: selectedChips,
      comment: comment.trim() || 'Rated via LPU Smart Shuttle',
    })
    addNotification({
      type: 'trip',
      title: 'Feedback Submitted',
      message: `Thanks for rating your ride ${rating}/5!`,
      audience: 'student',
      routeId,
    })
    addNotification({
      type: 'trip',
      title: `New ${rating}/5 Ride Rating`,
      message: `${currentUser?.name || 'Student'} rated ${routeId.toUpperCase()}: "${comment.trim() || 'Rated via app'}"`,
      audience: 'admin',
      routeId,
    })
    setComment('')
    setFeedbackSuccess(true)
    setTimeout(() => setFeedbackSuccess(false), 3500)
  }

  const toggleChip = (chip: string) => {
    setSelectedChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-blue-600">
            Student Support & Feedback
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-0.5">
            Report Issues & Rate Your Ride
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Submissions appear live on the Admin & Driver Dispatch Dashboard.
          </p>
        </div>

        {/* Tabs */}
        <div className="inline-flex p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 self-start">
          <button
            onClick={() => setActiveTab('report')}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all',
              activeTab === 'report'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            )}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Report Issue
          </button>
          <button
            onClick={() => setActiveTab('feedback')}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all',
              activeTab === 'feedback'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            )}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Ride Feedback
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form Column */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          {activeTab === 'report' ? (
            <form onSubmit={handleReportSubmit} className="space-y-4">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Submit a Transit Issue
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1.5">
                    Issue Category
                  </label>
                  <select
                    value={issueType}
                    onChange={(e) => setIssueType(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                  >
                    {issueTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1.5">
                    Campus Stop / Location
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                  >
                    {stops.map((s) => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1.5">
                  Urgency Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['low', 'medium', 'high'] as const).map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => setPriority(p)}
                      className={cn(
                        'py-2 rounded-xl text-xs font-bold capitalize border transition-all',
                        priority === p
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1.5">
                  Description
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the overcrowding, delay, stop lighting, or cart issue..."
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              {reportError && (
                <p className="text-xs font-semibold text-red-600">{reportError}</p>
              )}

              {reportSuccess && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Issue report sent to Admin & Dispatch Desk!
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20"
              >
                <Send className="w-3.5 h-3.5" />
                Submit Report
              </button>
            </form>
          ) : (
            <form onSubmit={handleFeedbackSubmit} className="space-y-5">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Rate Your Shuttle Experience
              </h2>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-400 block mb-2">
                  Rating ({rating}/5)
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <Star
                        className={cn(
                          'w-7 h-7',
                          star <= rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-300 dark:text-slate-700'
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1.5">
                  Route Taken
                </label>
                <select
                  value={routeId}
                  onChange={(e) => setRouteId(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
                >
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-400 block mb-2">
                  Quick Tags
                </label>
                <div className="flex flex-wrap gap-2">
                  {experienceChips.map((chip) => (
                    <button
                      type="button"
                      key={chip}
                      onClick={() => toggleChip(chip)}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-xs font-bold border transition-all',
                        selectedChips.includes(chip)
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      )}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-400 block mb-1.5">
                  Comments (Optional)
                </label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share suggestions to improve wait times or comfort..."
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              {feedbackSuccess && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Thank you! Your feedback has been recorded.
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20"
              >
                <Send className="w-3.5 h-3.5" />
                Submit Feedback
              </button>
            </form>
          )}
        </div>

        {/* Right Live History Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-500">
              Recent Campus Issue Reports ({issueReports.length})
            </h3>
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {issueReports.map((rep) => (
                <div
                  key={rep.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-slate-900 dark:text-white">
                      {rep.type}
                    </span>
                    <span
                      className={cn(
                        'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase',
                        rep.status === 'resolved'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      )}
                    >
                      {rep.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {rep.location}
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-200">{rep.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-500">
              Recent Student Ratings ({feedbackList.length})
            </h3>
            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
              {feedbackList.slice(0, 4).map((fb) => (
                <div
                  key={fb.id}
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {fb.studentName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {fb.rating}/5
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{fb.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
