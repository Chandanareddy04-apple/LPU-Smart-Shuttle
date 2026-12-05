import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Calendar, Clock, Navigation, Bus, Shield, Zap, Search,
  ArrowRight, CheckCircle2, AlertTriangle, Users, MapPin
} from 'lucide-react'
import { routes } from '@/data/routes'
import { stops } from '@/data/stops'

// Real LPU Golf Cart schedule rows based on 5 campus routes
const scheduleRows = [
  {
    id: 'GC-01', code: 'GC-01', vehicle: 'Electric Golf Cart',
    battery: '84%', routeId: 'route-a',
    origin: 'Main Gate (GT Road)', destination: 'Uni Mall',
    via: 'Block 32, Block 34', dep: '08:00 AM', eta: '08:18 AM',
    status: 'ON TIME', statusColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    occupancy: 60, seats: '5/8', barColor: 'bg-blue-500',
  },
  {
    id: 'GC-04', code: 'GC-04', vehicle: 'Electric Golf Cart',
    battery: '91%', routeId: 'route-b',
    origin: 'Main Gate (GT Road)', destination: 'Girls Hostel',
    via: 'Uni Mall', dep: '08:05 AM', eta: '08:21 AM',
    status: 'DELAYED +3m', statusColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    occupancy: 37, seats: '3/8', barColor: 'bg-amber-500',
  },
  {
    id: 'S-08', code: 'S-08', vehicle: 'Campus Shuttle Bus',
    battery: 'Diesel', routeId: 'route-c',
    origin: 'Main Gate (GT Road)', destination: 'Block 60 (MBA)',
    via: 'Uni Mall, School of Design, Block 40', dep: '08:10 AM', eta: '08:25 AM',
    status: 'PACKED', statusColor: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300',
    occupancy: 96, seats: '23/24', barColor: 'bg-red-500',
  },
  {
    id: 'GC-11', code: 'GC-11', vehicle: 'Electric Golf Cart',
    battery: '76%', routeId: 'route-d',
    origin: 'Main Gate (GT Road)', destination: 'Sports Complex',
    via: 'Central Library, Medical Centre', dep: '08:15 AM', eta: '08:29 AM',
    status: 'ON TIME', statusColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    occupancy: 25, seats: '2/8', barColor: 'bg-emerald-500',
  },
  {
    id: 'GC-22', code: 'GC-22', vehicle: 'Electric Golf Cart',
    battery: '68%', routeId: 'route-e',
    origin: 'Main Gate (GT Road)', destination: 'Central Library',
    via: 'Chancellory, Block 34, Block 32, Research Ctr', dep: '08:20 AM', eta: '08:42 AM',
    status: 'ON TIME', statusColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    occupancy: 75, seats: '6/8', barColor: 'bg-blue-500',
  },
  {
    id: 'GC-01-R', code: 'GC-01', vehicle: 'Electric Golf Cart',
    battery: '74%', routeId: 'route-a',
    origin: 'Main Gate (GT Road)', destination: 'Medical Centre',
    via: 'Block 32, Block 34, Uni Mall, Library', dep: '08:30 AM', eta: '08:48 AM',
    status: 'ON TIME', statusColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    occupancy: 50, seats: '4/8', barColor: 'bg-blue-500',
  },
]

// Real stop ETAs from Main Gate for schedule display
const stopETAFromGate: Record<string, number> = {
  'stop-01': 0, 'stop-02': 4, 'stop-03': 7, 'stop-04': 10,
  'stop-05': 3, 'stop-06': 5, 'stop-07': 15, 'stop-08': 12,
  'stop-09': 8, 'stop-10': 9, 'stop-11': 10, 'stop-12': 13,
  'stop-13': 12, 'stop-14': 10,
}

export default function SchedulePage() {
  const [activeRoute, setActiveRoute] = useState('all')
  const [selectedShift, setSelectedShift] = useState('morning')

  const shiftLabels: Record<string, string> = {
    morning: '06:00 – 10:00 AM (Peak)',
    afternoon: '10:00 AM – 4:00 PM',
    evening: '4:00 PM – 8:00 PM (Peak)',
    night: '8:00 PM – 11:00 PM',
  }

  const filteredRows = scheduleRows.filter(r =>
    activeRoute === 'all' || r.routeId === activeRoute
  )

  const routeForId = (id: string) => routes.find(r => r.id === id)

  return (
    <div className="space-y-6">

      {/* ══ HEADER ══ */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-wider text-blue-600">
              LPU Campus Transit Schedule
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Stops & ETAs
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Live departure schedule for all 5 campus golf cart routes starting from Main Gate
          </p>
        </div>
        <Link
          to="/tracking"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all"
        >
          <Navigation className="w-4 h-4" />
          Track Live on Map
        </Link>
      </div>

      {/* ══ SHIFT SELECTOR ══ */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-4">
        <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-3">Service Hours</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {Object.entries(shiftLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSelectedShift(key)}
              className={`p-3 rounded-xl text-left border transition-all ${
                selectedShift === key
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-300'
              }`}
            >
              <div className="text-xs font-bold capitalize">{key}</div>
              <div className={`text-[10px] mt-0.5 ${selectedShift === key ? 'text-blue-100' : 'text-slate-400'}`}>{label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* ══ ROUTE FILTER ══ */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveRoute('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
            activeRoute === 'all'
              ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-sm'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-400'
          }`}
        >
          All Routes
        </button>
        {routes.map(r => (
          <button
            key={r.id}
            onClick={() => setActiveRoute(r.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
              activeRoute === r.id
                ? 'text-white border-transparent shadow-sm'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-400'
            }`}
            style={{ backgroundColor: activeRoute === r.id ? r.color : undefined }}
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: r.color }} />
            {r.shortName}
          </button>
        ))}
      </div>

      {/* ══ SCHEDULE TABLE ══ */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
                <th className="py-3 px-4 font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">Cart / Vehicle</th>
                <th className="py-3 px-4 font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">Route</th>
                <th className="py-3 px-4 font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">From → To</th>
                <th className="py-3 px-4 font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">Departs</th>
                <th className="py-3 px-4 font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">ETA</th>
                <th className="py-3 px-4 font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">Occupancy</th>
                <th className="py-3 px-4 font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredRows.map(row => {
                const route = routeForId(row.routeId)
                return (
                  <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white flex-shrink-0"
                          style={{ backgroundColor: route?.color || '#2563EB' }}>
                          <Bus className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-black text-slate-900 dark:text-white">{row.code}</div>
                          <div className="text-[10px] text-slate-400 flex items-center gap-1">
                            <Zap className="w-2.5 h-2.5 text-emerald-500" />
                            {row.vehicle} • {row.battery}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                        style={{ backgroundColor: route?.color }}>
                        {route?.shortName}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-semibold text-slate-900 dark:text-white truncate max-w-[200px]">
                        {row.origin}
                      </div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <ArrowRight className="w-2.5 h-2.5" />
                        <span className="truncate max-w-[180px]">{row.destination} via {row.via}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-black text-slate-900 dark:text-white whitespace-nowrap">{row.dep}</td>
                    <td className="py-4 px-4 font-black text-blue-600 dark:text-blue-400 whitespace-nowrap">{row.eta}</td>
                    <td className="py-4 px-4">
                      <div className="text-[10px] font-bold text-slate-600 dark:text-slate-300 mb-1">{row.seats} seats</div>
                      <div className="w-20 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${row.barColor}`}
                          style={{ width: `${row.occupancy}%` }} />
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-1 rounded-lg text-[10px] font-black ${row.statusColor}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <Link
                        to="/tracking"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all"
                      >
                        <Navigation className="w-3 h-3" />
                        Track
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ══ STOP ETA DIRECTORY ══ */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4 text-blue-600" />
          <h2 className="text-sm font-black text-slate-900 dark:text-white">Campus Stop ETA Directory</h2>
          <span className="text-[10px] text-slate-400">— estimated travel time from Main Gate</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {stops.map(stop => {
            const eta = stopETAFromGate[stop.id] ?? 10
            const hasShelter = stop.facilities.includes('Shelter')
            const hasCCTV = stop.facilities.includes('CCTV')
            const hasEmergency = stop.facilities.includes('Emergency Phone')
            return (
              <div key={stop.id} className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{stop.name}</div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                    <span>{hasShelter ? '☂️ Shelter' : '☀️ Open'}</span>
                    {hasCCTV && <span>• 💡 CCTV</span>}
                    {hasEmergency && <span>• 🆘</span>}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-black text-blue-600 dark:text-blue-400">{eta} min</div>
                  <div className="text-[9px] text-slate-400">{stop.zone} zone</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}
