import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Ticket } from 'lucide-react'
import { useAppStore } from '@/store/appStore'
import { findBestRoute, getWalkingMetrics, getMatchingShuttles } from '@/lib/transit'
import {
  Bus, Navigation, Clock, Shield, Users, Sun, CloudRain,
  Moon, CheckCircle2, ArrowRight, MapPin, TrendingDown,
  MessageSquare, AlertTriangle, Footprints, Search, BatteryCharging,
  Zap, Check, Compass, AlertCircle
} from 'lucide-react'
import LpuRealtimeMap from '@/components/map/LpuRealtimeMap'
import { stops } from '@/data/stops'
import { routes } from '@/data/routes'

export default function HomePage() {
  const { fleetOverrides } = useAppStore()
  const [quickOrigin, setQuickOrigin] = useState(stops[0].id) // Main Gate
  const [quickDest, setQuickDest] = useState(stops[2].id) // Block 34

  const originStop = stops.find(s => s.id === quickOrigin) || stops[0]
  const destStop = stops.find(s => s.id === quickDest) || stops[2]
  const { route: matchedRoute, travelTime } = findBestRoute(quickOrigin, quickDest)
  const { walkMinutes, distanceMeters } = getWalkingMetrics(quickOrigin, quickDest)
  const matchedShuttles = getMatchingShuttles(matchedRoute.id, fleetOverrides)
  const bestShuttle =
    matchedShuttles.find(s => s.dutyStatus !== 'off-duty' && s.capacity - s.occupiedSeats > 0) ||
    matchedShuttles[0]
  const freeSeats = bestShuttle ? Math.max(0, bestShuttle.capacity - bestShuttle.occupiedSeats) : 0
  const totalEta = bestShuttle ? bestShuttle.etaMinutes + travelTime + bestShuttle.delayMinutes : travelTime

  return (
    <div className="text-slate-900 dark:text-slate-100 selection:bg-blue-600 selection:text-white space-y-4">
      
      {/* ══════════════════════════════════════════════════════════════════════
          1. HERO SECTION + REAL LPU GOLF CART MOSAIC + QUICK ROUTE CHECKER
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="pt-4 pb-14 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy & Quick Stop Checker (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-black tracking-wider text-blue-700 dark:text-blue-300 uppercase">
                  LOVELY PROFESSIONAL UNIVERSITY • SMART MOBILITY
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                Real-Time Campus Golf Cart &{' '}
                <span className="text-blue-600 dark:text-blue-500">Shuttle Tracking</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Built to eliminate unpredictable waiting times, overcrowded rides, and missed classes across
                LPU&apos;s 600+ acre campus. Check live golf cart locations, exact arrival ETAs, seat occupancy,
                and smart walking alternatives before stepping out to a stop.
              </p>

              {/* Quick Destination & ETA Widget right in Hero */}
              <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-lg space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-black uppercase tracking-wider text-blue-600 flex items-center gap-1.5">
                    <Search className="w-3.5 h-3.5" />
                    Quick Trip & ETA Checker
                  </span>
                  <span className="text-emerald-600 font-bold">● Live Telemetry Connected</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">From Campus Stop</label>
                    <select
                      value={quickOrigin}
                      onChange={e => setQuickOrigin(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
                    >
                      {stops.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Destination Block / Stop</label>
                    <select
                      value={quickDest}
                      onChange={e => setQuickDest(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
                    >
                      {stops.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Live Instant Result Preview */}
                <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    <div className="font-black text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
                      <span>{bestShuttle?.code || 'GC-01'} • {matchedRoute.shortName}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        bestShuttle?.dutyStatus === 'off-duty'
                          ? 'bg-slate-200 text-slate-700'
                          : freeSeats === 0
                          ? 'bg-red-100 text-red-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {bestShuttle?.dutyStatus === 'off-duty'
                          ? 'Off-Duty'
                          : freeSeats === 0
                          ? 'Packed'
                          : `${freeSeats} Seats Free`}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {originStop.shortName} → {destStop.shortName} • Walking: ~{walkMinutes} mins ({distanceMeters}m)
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link
                      to={`/bookings?origin=${quickOrigin}&dest=${quickDest}&shuttle=${bestShuttle?.id || ''}`}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm transition-all whitespace-nowrap"
                    >
                      <Ticket className="w-3.5 h-3.5" />
                      Book Seat
                    </Link>
                    <Link
                      to={`/tracking?origin=${quickOrigin}&dest=${quickDest}`}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-md transition-all whitespace-nowrap"
                    >
                      ETA: {totalEta}m • Radar
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/tracking"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5"
                >
                  <Navigation className="w-4 h-4" />
                  Open Full Live Map Radar
                </Link>
                <Link
                  to="/routes"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm"
                >
                  <Bus className="w-4 h-4 text-blue-600" />
                  Explore All 5 Campus Routes
                </Link>
              </div>
            </div>

            {/* Right Real LPU Golf Cart Photo Mosaic (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {/* Large Main Photo */}
              <div className="col-span-2 relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800 group h-60">
                <img
                  src="/images/lpu-cart-1.jpg"
                  alt="LPU Electric Golf Cart at Block 30 Chancellory"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-[10px] font-black uppercase tracking-wider">
                    BLOCK 30 • CHANCELLORY LOOP
                  </span>
                  <div className="text-sm font-black mt-1">Official LPU Electric Golf Cart Fleet</div>
                </div>
              </div>

              {/* Sub Photo 1 */}
              <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 group h-44">
                <img
                  src="/images/lpu-cart-2.jpg"
                  alt="LPU Golf Cart on ThinkBIG Campus Pathway"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="text-[10px] font-bold text-blue-300 uppercase">Academic Corridor</div>
                  <div className="text-xs font-black">Zero-Emission Transit</div>
                </div>
              </div>

              {/* Sub Photo 2 */}
              <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 group h-44">
                <img
                  src="/images/lpu-cart-3.jpg"
                  alt="LPU Electric Golf Cart near Boys Hostel 1"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="text-[10px] font-bold text-emerald-300 uppercase">Hostel Express</div>
                  <div className="text-xs font-black">BH-1 to Academic Blocks</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          2. WHY THIS PROJECT? (THE REAL CAMPUS PROBLEM)
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="pt-16 space-y-10">
        <div className="max-w-3xl">
          <div className="text-xs font-black uppercase tracking-wider text-blue-600 mb-2">
            WHY THIS PROJECT EXISTS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
            Solving Daily Campus Transit Uncertainty at LPU
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
            Students and faculty navigating LPU&apos;s sprawling campus face persistent uncertainty in identifying
            genuine arrival timings and vehicle availability. Unannounced schedule adjustments, peak-hour bunching,
            full capacity overflows, and sudden driver break shifts force commuters to spend excessive time waiting at
            stops — relying on outdated printed timetables, physical guesswork, and informal WhatsApp group sightings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: Clock,
              color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40',
              title: 'Unpredictable Wait Times & Missed Classes',
              desc: 'Students cannot verify whether a shuttle has already departed, is delayed, or is on break — directly causing missed morning lecture attendance and lab exams.',
            },
            {
              icon: Users,
              color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/40',
              title: 'Peak-Hour Overcrowding & Bypassed Stops',
              desc: 'During rush hours between classes, golf carts and shuttles arrive completely packed and drive past waiting students without stopping.',
            },
            {
              icon: CloudRain,
              color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40',
              title: 'Harsh Weather Exposure at Stops',
              desc: 'Walking 8–12 minutes to unsheltered bus stands and standing in extreme afternoon heat, heavy rain, or winter cold causes severe physical fatigue.',
            },
            {
              icon: MessageSquare,
              color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/40',
              title: 'Unreliable Word-of-Mouth Coordination',
              desc: 'Commuters waste time checking multiple informal WhatsApp groups and calling peers for vehicle locations, which are often delayed or inaccurate.',
            },
            {
              icon: Compass,
              color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40',
              title: 'Missed Multi-Route Transfers',
              desc: 'Students travelling across distant campus wings miss connecting shuttles when inter-route schedules are not synchronized.',
            },
            {
              icon: Moon,
              color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40',
              title: 'Late-Night Safety & Dimly Lit Stops',
              desc: 'Hostellers and evening library researchers after 8:00 PM need verified night-service status and well-lit stop details so they are never stranded alone.',
            },
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3 hover:shadow-md transition-shadow"
              >
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-black text-base text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          3. HOW IT WORKS (THE 5 CORE PLATFORM CAPABILITIES)
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="pt-16 space-y-10">
        <div className="rounded-3xl p-8 sm:p-12 bg-slate-900 text-white shadow-2xl space-y-8">
          <div className="max-w-3xl">
            <div className="text-xs font-black uppercase tracking-wider text-blue-400 mb-2">
              HOW THIS PLATFORM WORKS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight">
              A Simple, Real-Time & Trustworthy Campus Transit System
            </h2>
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              Designed specifically for day scholars, daily inter-block commuters, and late-night hostellers.
              Everything you need to know before stepping out of your hostel or classroom:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              {
                step: '01',
                icon: Search,
                title: 'Enter Destination Stop or Route',
                desc: 'Select your boarding stop and target campus block or route line instantly.',
              },
              {
                step: '02',
                icon: MapPin,
                title: 'Live Location & Accurate ETAs',
                desc: 'Track golf carts and shuttles live on the LPU map with 1-second GPS countdowns.',
              },
              {
                step: '03',
                icon: AlertTriangle,
                title: 'Clear Warning Indicators',
                desc: 'Spot vehicle overcrowding, transit delays, and driver off-duty break status immediately.',
              },
              {
                step: '04',
                icon: Clock,
                title: 'Transparent ETA Breakdown',
                desc: 'See exact delay reasons, boarding rush bottlenecks, and real-time corridor speeds.',
              },
              {
                step: '05',
                icon: Footprints,
                title: 'Smart Walking & Next Cycles',
                desc: 'Compare walking route time vs waiting for the next shuttle cycle before heading out.',
              },
            ].map(item => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-blue-400">{item.step}</span>
                      <Icon className="w-4 h-4 text-blue-400" />
                    </div>
                    <h3 className="font-extrabold text-sm text-white leading-snug">{item.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="pt-2 border-t border-white/10 text-[10px] font-bold text-emerald-400">
                    ✓ Active Feature
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          4. REAL-TIME INTERACTIVE LPU CAMPUS MAP
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="pt-16 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-blue-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              LIVE LPU CAMPUS MAP
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Interactive Real-Time Shuttle & Golf Cart Radar
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Click any stop or moving cart to inspect live ETAs, seat capacity, driver duty status, and shelter availability.
            </p>
          </div>

          <Link
            to="/tracking"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md transition-all self-start sm:self-auto"
          >
            Open Full Radar Workspace →
          </Link>
        </div>

        <LpuRealtimeMap />
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          5. REAL LPU GOLF CART FLEET SHOWCASE & USER SCENARIOS
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="pt-16 space-y-8">
        <div>
          <div className="text-xs font-black uppercase tracking-wider text-blue-600 mb-1">
            ON-CAMPUS ELECTRIC FLEET
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Designed for Every LPU Student Commuter
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col">
            <div className="h-52 overflow-hidden relative">
              <img
                src="/images/lpu-cart-1.jpg"
                alt="LPU Golf Cart at Chancellory Block 30"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-blue-600 text-white text-[10px] font-black uppercase">
                Day Scholars • Morning Rush
              </span>
            </div>
            <div className="p-6 space-y-2 flex-1">
              <h3 className="font-black text-lg text-slate-900 dark:text-white">
                Punctual Lecture Commuters
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Verify exact shuttle departures from Main Gate to Block 30 Chancellory and Block 34 CSE so you arrive on time for 9:00 AM lectures without waiting 30 minutes early.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col">
            <div className="h-52 overflow-hidden relative">
              <img
                src="/images/lpu-cart-2.jpg"
                alt="LPU Golf Cart on Academic Corridor"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-black uppercase">
                Inter-Block • 4–6 Trips/Day
              </span>
            </div>
            <div className="p-6 space-y-2 flex-1">
              <h3 className="font-black text-lg text-slate-900 dark:text-white">
                Back-to-Back Class Riders
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Check real-time seat occupancy before heading to the stand. Avoid being bypassed by packed rush-hour carts and compare walking shortcuts across academic wings.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col">
            <div className="h-52 overflow-hidden relative">
              <img
                src="/images/lpu-cart-3.jpg"
                alt="LPU Electric Golf Cart near Boys Hostel 1"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[10px] font-black uppercase">
                Hostellers • After 8:00 PM
              </span>
            </div>
            <div className="p-6 space-y-2 flex-1">
              <h3 className="font-black text-lg text-slate-900 dark:text-white">
                Safe Evening & Hostel Transit
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Get early alerts for night-service availability, off-duty driver breaks, and well-lit stop verification between Central Library, Boys Hostels (BH-1–7), and Girls Hostels.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          6. KEY CAMPUS STOPS & INFRASTRUCTURE BOARD
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="pt-16 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-blue-600">
              CAMPUS INFRASTRUCTURE
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Campus Stops, Shelters & Night Lighting Status
            </h2>
          </div>
          <Link
            to="/schedule"
            className="text-xs font-black text-blue-600 hover:underline"
          >
            View Complete Stops & Timetables →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stops.slice(0, 8).map(stop => {
            const hasShelter = stop.facilities.includes('Shelter')
            const isNightSafe = stop.facilities.includes('CCTV') || stop.name.toLowerCase().includes('hostel')
            return (
              <div
                key={stop.id}
                className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">
                      {stop.zone} Zone
                    </span>
                    <span className="font-black text-blue-600 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded text-[11px]">
                      ETA: 2-4m
                    </span>
                  </div>
                  <h3 className="font-black text-sm text-slate-900 dark:text-white mb-2">
                    {stop.name}
                  </h3>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                  <span className={hasShelter ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>
                    {hasShelter ? '☂️ Sheltered' : '☀️ Unsheltered'}
                  </span>
                  <span className="text-indigo-600 font-bold">
                    {isNightSafe ? '💡 Well-Lit' : 'Standard'}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

    </div>
  )
}
