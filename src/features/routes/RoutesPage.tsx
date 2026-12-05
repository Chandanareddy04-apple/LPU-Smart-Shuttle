import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Route as RouteIcon, Bus, Clock, MapPin, ArrowRight,
  Shield, CheckCircle2, ChevronRight, Navigation, Users, Moon
} from 'lucide-react'
import { routes } from '@/data/routes'
import { stops } from '@/data/stops'
import type { Route } from '@/data/types'

export default function RoutesPage() {
  const [selectedRouteId, setSelectedRouteId] = useState<string>('route-a')

  const selectedRoute = routes.find(r => r.id === selectedRouteId) || routes[0]

  return (
    <div className="space-y-8">
      
      {/* ── TOP HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-wider text-blue-600">
              OFFICIAL LPU TRANSIT DIRECTORY
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Campus Shuttle Routes & Timetables
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            5 synchronized lines connecting academic blocks, hostel residential quads, and sports complexes across 600+ acres.
          </p>
        </div>

        <Link
          to="/tracking"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/30 transition-all self-start md:self-auto"
        >
          <Navigation className="w-4 h-4" />
          Track Live on Campus Map →
        </Link>
      </div>

      {/* ── ROUTE SELECTION CARDS ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {routes.map(r => {
          const isSelected = r.id === selectedRouteId
          return (
            <button
              key={r.id}
              onClick={() => setSelectedRouteId(r.id)}
              className={`text-left p-5 rounded-3xl border transition-all relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'bg-white dark:bg-slate-900 border-2 shadow-lg ring-2 ring-blue-500/20'
                  : 'bg-white/70 dark:bg-slate-900/50 border-slate-200/80 dark:border-slate-800 hover:border-slate-300'
              }`}
              style={{
                borderColor: isSelected ? r.color : undefined,
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-xs shadow-sm"
                    style={{ backgroundColor: r.color }}
                  >
                    <Bus className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {r.frequency}m Freq
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-sm text-slate-900 dark:text-white leading-tight">
                    {r.name}
                  </h3>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {r.stops.length} Campus Stops
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <span className="text-slate-500">{r.operatingHours.start} - {r.operatingHours.end}</span>
                <span className="font-extrabold" style={{ color: r.color }}>
                  {r.distanceKm} km
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {/* ── SELECTED ROUTE DEEP DIVE ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Route Metadata & Stats (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md font-black"
                style={{ backgroundColor: selectedRoute.color }}
              >
                <Bus className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white leading-tight">
                  {selectedRoute.name}
                </h2>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">
                  Operating Daily • {selectedRoute.operatingHours.start} to {selectedRoute.operatingHours.end}
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedRoute.description}
            </p>

            {/* Metric Grid */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Distance</div>
                <div className="text-sm font-black text-slate-900 dark:text-white mt-0.5">
                  {selectedRoute.distanceKm} km
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Avg Trip</div>
                <div className="text-sm font-black text-blue-600 mt-0.5">
                  {selectedRoute.estimatedMinutes} mins
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Interval</div>
                <div className="text-sm font-black text-emerald-600 mt-0.5">
                  Every {selectedRoute.frequency}m
                </div>
              </div>
            </div>

            {/* Synchronized Multi-Route Transfers */}
            <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 text-xs text-blue-800 dark:text-blue-300">
              <div className="font-extrabold mb-1">🔗 Synchronized Multi-Route Transfers</div>
              <p className="text-[11px] opacity-90 leading-relaxed">
                Coordinated Transfer Hubs: This line synchronizes departure times at Uni-Mall and Block 32 to ensure students connecting across distant wings never miss transfer shuttles.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Sequential Stops Timeline (7 cols) */}
        <div className="lg:col-span-7">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="text-xs font-black uppercase tracking-wider text-slate-400">
                STOP SEQUENCE & AMENITIES
              </div>
              <span className="text-xs font-bold text-emerald-600">
                ● Live GPS Tracking Active
              </span>
            </div>

            <div className="space-y-4 relative pl-6">
              <div
                className="absolute left-2.5 top-3 bottom-3 w-1 rounded-full opacity-30"
                style={{ backgroundColor: selectedRoute.color }}
              />

              {selectedRoute.stops.map((stopId, idx) => {
                const stopObj = stops.find(s => s.id === stopId)
                const isStart = idx === 0
                const isEnd = idx === selectedRoute.stops.length - 1
                const hasShelter = stopObj?.facilities.includes('Shelter')
                const isNightLit = stopObj?.facilities.includes('CCTV') || stopObj?.name.toLowerCase().includes('hostel')

                return (
                  <div key={stopId} className="relative flex items-start gap-4">
                    {/* Bullet */}
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center -ml-[21px] mt-1 border-2 border-white dark:border-slate-900 shadow-sm flex-shrink-0 text-[10px] font-black text-white`}
                      style={{ backgroundColor: selectedRoute.color }}
                    >
                      {idx + 1}
                    </div>

                    {/* Content Box */}
                    <div className="flex-1 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                            {stopObj?.name || stopId}
                          </span>
                          {isStart && (
                            <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                              ORIGIN
                            </span>
                          )}
                          {isEnd && (
                            <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                              TERMINAL
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 mt-1 text-[10px] text-slate-500">
                          <span>{stopObj?.zone} Zone</span>
                          <span>•</span>
                          <span className={hasShelter ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>
                            {hasShelter ? '☂️ Sheltered Stop' : '☀️ Unsheltered'}
                          </span>
                          <span>•</span>
                          <span className="text-indigo-600 font-bold">
                            {isNightLit ? '💡 Well-Lit' : 'Standard Lighting'}
                          </span>
                        </div>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <div className="text-xs font-black text-blue-600">
                          +{idx * 3} mins
                        </div>
                        <div className="text-[9px] text-slate-400">from origin</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

      </div>

    </div>
  )
}
