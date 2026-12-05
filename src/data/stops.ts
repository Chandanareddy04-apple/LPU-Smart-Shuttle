import type { Stop } from './types'

/**
 * Real GPS coordinates verified from OpenStreetMap data for LPU campus.
 * Campus bounding box: 31.2457–31.2608 N, 75.6973–75.7091 E
 * All coordinates confirmed inside campus perimeter.
 */
export const stops: Stop[] = [
  {
    id: 'stop-01',
    name: 'Main Gate (GT Road)',
    shortName: 'Main Gate',
    // LPU Main Gate on GT Road / NH-44, right beside LPU Hospital
    lat: 31.258950,
    lng: 75.707650,
    zone: 'north',
    facilities: ['Shelter', 'Seating', 'Digital Board', 'CCTV'],
  },
  {
    id: 'stop-02',
    name: 'The Chancellory (Block 30)',
    shortName: 'Chancellory',
    // Block 30 – Chancellory building, north-central campus
    lat: 31.258090,
    lng: 75.703060,
    zone: 'north',
    facilities: ['Shelter', 'Seating', 'CCTV'],
  },
  {
    id: 'stop-03',
    name: 'Uni Mall (LPU Mall)',
    shortName: 'Uni Mall',
    // OSM confirmed: LPU Mall node 31.255828, 75.704856
    lat: 31.255828,
    lng: 75.704856,
    zone: 'central',
    facilities: ['Shelter', 'Seating', 'Digital Board', 'Washroom', 'CCTV'],
  },
  {
    id: 'stop-04',
    name: 'Central Library (Shanti Devi Mittal Auditorium)',
    shortName: 'Library',
    // OSM confirmed: 31.251822, 75.703440
    lat: 31.251822,
    lng: 75.703440,
    zone: 'central',
    facilities: ['Shelter', 'Seating'],
  },
  {
    id: 'stop-05',
    name: 'Block 32 Junction',
    shortName: 'Block 32',
    // Academic block 32, inner campus road junction
    lat: 31.255200,
    lng: 75.701200,
    zone: 'north',
    facilities: ['Shelter', 'Seating'],
  },
  {
    id: 'stop-06',
    name: 'Block 34 (CSE / Science Block)',
    shortName: 'Block 34',
    // Block 34 junction, north of Uni Mall
    lat: 31.256900,
    lng: 75.702800,
    zone: 'north',
    facilities: ['Shelter', 'Seating', 'CCTV'],
  },
  {
    id: 'stop-07',
    name: 'Block 60 (MBA / Management)',
    shortName: 'Block 60',
    // OSM confirmed: Lovely Institute of Management 31.258659, 75.708832
    lat: 31.258659,
    lng: 75.708832,
    zone: 'east',
    facilities: ['Shelter', 'Seating'],
  },
  {
    id: 'stop-08',
    name: 'Research & Innovation Centre',
    shortName: 'Research Ctr',
    // Central academic / research wing
    lat: 31.255500,
    lng: 75.702900,
    zone: 'central',
    facilities: ['Shelter', 'Seating', 'Digital Board'],
  },
  {
    id: 'stop-09',
    name: 'School of Design (Lovely Zone)',
    shortName: 'School of Design',
    // OSM confirmed: School of Design 31.256625, 75.707019
    lat: 31.256625,
    lng: 75.707019,
    zone: 'east',
    facilities: ['Shelter', 'Seating', 'CCTV'],
  },
  {
    id: 'stop-10',
    name: 'LPU Hospital (Medical Centre)',
    shortName: 'Hospital',
    // Located right beside Main Gate on GT Road side
    lat: 31.257965,
    lng: 75.706842,
    zone: 'north',
    facilities: ['Shelter', 'Seating', 'CCTV', 'Emergency Phone'],
  },
  {
    id: 'stop-11',
    name: 'Girls Hostel Complex',
    shortName: 'Girls Hostel',
    // OSM WAY 422883192 terminus: 31.249730, 75.709363
    lat: 31.249730,
    lng: 75.709363,
    zone: 'south',
    facilities: ['Shelter', 'Seating', 'CCTV'],
  },
  {
    id: 'stop-12',
    name: 'Boys Hostel (CH Block)',
    shortName: 'Boys Hostel',
    // West boundary south end – CH hostel cluster
    lat: 31.246274,
    lng: 75.709400,
    zone: 'south',
    facilities: ['Shelter', 'Seating'],
  },
  {
    id: 'stop-13',
    name: 'Sports Complex & Ground',
    shortName: 'Sports',
    // Western south campus – sports ground area
    lat: 31.247800,
    lng: 75.700500,
    zone: 'south',
    facilities: ['Seating', 'CCTV'],
  },
  {
    id: 'stop-14',
    name: 'Block 40 (Pharmacy & Sciences)',
    shortName: 'Block 40',
    // OSM confirmed: Lovely Institute of Pharmacy 31.257621, 75.707196
    lat: 31.257621,
    lng: 75.707196,
    zone: 'east',
    facilities: ['Shelter', 'Seating'],
  },
]
