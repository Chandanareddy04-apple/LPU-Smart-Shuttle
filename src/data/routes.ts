import type { Route } from './types'

export const routes: Route[] = [
  {
    id: 'route-a',
    name: 'Route A: Main Gate → Academic Blocks → Uni Mall',
    shortName: 'Route A',
    color: '#2563EB',
    colorClass: 'route-badge-blue',
    // Main Gate → Block 32 → Block 34 → Uni Mall → Library → Medical → Back
    stops: ['stop-01', 'stop-05', 'stop-06', 'stop-03', 'stop-04', 'stop-10'],
    distanceKm: 3.4,
    estimatedMinutes: 18,
    frequency: 10,
    operatingHours: { start: '06:00', end: '22:00' },
    description: 'Main campus circular – Main Gate to Academic Blocks 32 & 34, Uni Mall, Central Library, and Medical Centre.',
  },
  {
    id: 'route-b',
    name: 'Route B: Main Gate → Hostel Express',
    shortName: 'Route B',
    color: '#4F46E5',
    colorClass: 'route-badge-purple',
    // Main Gate → Uni Mall → Girls Hostel → Boys Hostel → Sports Complex
    stops: ['stop-01', 'stop-03', 'stop-11', 'stop-12', 'stop-13'],
    distanceKm: 3.1,
    estimatedMinutes: 16,
    frequency: 12,
    operatingHours: { start: '06:00', end: '23:00' },
    description: 'Hostel express – Main Gate directly to Uni Mall, Girls Hostel, Boys Hostel (CH Block), and Sports Complex.',
  },
  {
    id: 'route-c',
    name: 'Route C: Main Gate → East Campus Research & MBA',
    shortName: 'Route C',
    color: '#06B6D4',
    colorClass: 'route-badge-cyan',
    // Main Gate → Uni Mall → School of Design → Block 40 → Research Ctr → Block 60
    stops: ['stop-01', 'stop-03', 'stop-09', 'stop-14', 'stop-08', 'stop-07'],
    distanceKm: 2.8,
    estimatedMinutes: 15,
    frequency: 15,
    operatingHours: { start: '07:00', end: '21:00' },
    description: 'East campus loop – Main Gate to Uni Mall, School of Design, Block 40, Research Centre, and MBA Block 60.',
  },
  {
    id: 'route-d',
    name: 'Route D: Main Gate → Library & Sports',
    shortName: 'Route D',
    color: '#10B981',
    colorClass: 'route-badge-green',
    // Main Gate → Library → Medical → Sports Complex → Boys Hostel
    stops: ['stop-01', 'stop-04', 'stop-10', 'stop-13', 'stop-12'],
    distanceKm: 2.6,
    estimatedMinutes: 14,
    frequency: 20,
    operatingHours: { start: '08:00', end: '20:00' },
    description: 'South campus shuttle – Main Gate to Central Library, Medical Centre, Sports Complex, and Boys Hostel.',
  },
  {
    id: 'route-e',
    name: 'Route E: Main Gate → Cross-Campus Express',
    shortName: 'Route E',
    color: '#F59E0B',
    colorClass: 'route-badge-orange',
    // Main Gate → Chancellory → Block 32 → Block 34 → Research Ctr → Uni Mall → Library
    stops: ['stop-01', 'stop-02', 'stop-05', 'stop-06', 'stop-08', 'stop-03', 'stop-04'],
    distanceKm: 4.0,
    estimatedMinutes: 22,
    frequency: 25,
    operatingHours: { start: '07:30', end: '19:30' },
    description: 'Full cross-campus express – Main Gate through Chancellory, all major academic blocks, Research Centre, Uni Mall, and Library.',
  },
]
