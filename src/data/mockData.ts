import type { Shuttle, Driver, Student, Trip, IssueReport, FeedbackEntry, HourlyDataPoint, AutoRickshaw } from './types'

// ============================================================
// SHUTTLES (8)
// ============================================================
export const shuttles: Shuttle[] = [
  {
    id: 'shuttle-01',
    registrationNo: 'PB-08-AB-2201',
    model: 'Tata Starbus',
    capacity: 42,
    currentPassengers: 28,
    driverId: 'driver-01',
    currentRouteId: 'route-a',
    currentStopId: 'stop-02',
    lat: 31.2545,
    lng: 75.7065,
    speed: 22,
    status: 'active',
    lastUpdated: new Date(),
  },
  {
    id: 'shuttle-02',
    registrationNo: 'PB-08-CD-3345',
    model: 'Tata Starbus',
    capacity: 42,
    currentPassengers: 15,
    driverId: 'driver-02',
    currentRouteId: 'route-b',
    currentStopId: 'stop-04',
    lat: 31.2518,
    lng: 75.7055,
    speed: 18,
    status: 'active',
    lastUpdated: new Date(),
  },
  {
    id: 'shuttle-03',
    registrationNo: 'PB-08-EF-4489',
    model: 'Ashok Leyland Viking',
    capacity: 52,
    currentPassengers: 40,
    driverId: 'driver-03',
    currentRouteId: 'route-c',
    currentStopId: 'stop-10',
    lat: 31.2538,
    lng: 75.7092,
    speed: 25,
    status: 'active',
    lastUpdated: new Date(),
  },
  {
    id: 'shuttle-04',
    registrationNo: 'PB-08-GH-5523',
    model: 'Mahindra Cruzio',
    capacity: 35,
    currentPassengers: 8,
    driverId: 'driver-04',
    currentRouteId: 'route-d',
    currentStopId: 'stop-07',
    lat: 31.2477,
    lng: 75.7008,
    speed: 15,
    status: 'active',
    lastUpdated: new Date(),
  },
  {
    id: 'shuttle-05',
    registrationNo: 'PB-08-IJ-6678',
    model: 'Tata Starbus EV',
    capacity: 40,
    currentPassengers: 22,
    driverId: 'driver-05',
    currentRouteId: 'route-e',
    currentStopId: 'stop-01',
    lat: 31.2559,
    lng: 75.7049,
    speed: 20,
    status: 'active',
    lastUpdated: new Date(),
    batteryLevel: 78,
  },
  {
    id: 'shuttle-06',
    registrationNo: 'PB-08-KL-7712',
    model: 'Tata Starbus EV',
    capacity: 40,
    currentPassengers: 0,
    driverId: 'driver-06',
    currentRouteId: null,
    currentStopId: 'stop-01',
    lat: 31.2560,
    lng: 75.7050,
    speed: 0,
    status: 'idle',
    lastUpdated: new Date(),
    batteryLevel: 95,
  },
  {
    id: 'shuttle-07',
    registrationNo: 'PB-08-MN-8834',
    model: 'Ashok Leyland Viking',
    capacity: 52,
    currentPassengers: 0,
    driverId: 'driver-01',
    currentRouteId: null,
    currentStopId: null,
    lat: 31.2558,
    lng: 75.7048,
    speed: 0,
    status: 'maintenance',
    lastUpdated: new Date(),
  },
  {
    id: 'shuttle-08',
    registrationNo: 'PB-08-OP-9956',
    model: 'Mahindra Cruzio',
    capacity: 35,
    currentPassengers: 0,
    driverId: 'driver-02',
    currentRouteId: null,
    currentStopId: null,
    lat: 31.2557,
    lng: 75.7051,
    speed: 0,
    status: 'off-duty',
    lastUpdated: new Date(),
  },
]

// ============================================================
// DRIVERS (6)
// ============================================================
export const drivers: Driver[] = [
  {
    id: 'driver-01',
    name: 'Rajan Kumar',
    employeeId: 'EMP-2019-04',
    phone: '+91 98765 43210',
    avatar: 'RK',
    licenseNo: 'PB0320190098765',
    experience: 7,
    rating: 4.8,
    totalTrips: 1842,
    shuttleId: 'shuttle-01',
    status: 'on-duty',
  },
  {
    id: 'driver-02',
    name: 'Suresh Verma',
    employeeId: 'EMP-2020-07',
    phone: '+91 87654 32109',
    avatar: 'SV',
    licenseNo: 'PB0320200087654',
    experience: 5,
    rating: 4.6,
    totalTrips: 1234,
    shuttleId: 'shuttle-02',
    status: 'on-duty',
  },
  {
    id: 'driver-03',
    name: 'Harpreet Singh',
    employeeId: 'EMP-2018-02',
    phone: '+91 76543 21098',
    avatar: 'HS',
    licenseNo: 'PB0320180076543',
    experience: 9,
    rating: 4.9,
    totalTrips: 2341,
    shuttleId: 'shuttle-03',
    status: 'on-duty',
  },
  {
    id: 'driver-04',
    name: 'Amit Patel',
    employeeId: 'EMP-2021-11',
    phone: '+91 65432 10987',
    avatar: 'AP',
    licenseNo: 'PB0320210065432',
    experience: 3,
    rating: 4.5,
    totalTrips: 876,
    shuttleId: 'shuttle-04',
    status: 'on-duty',
  },
  {
    id: 'driver-05',
    name: 'Deepak Sharma',
    employeeId: 'EMP-2022-03',
    phone: '+91 54321 09876',
    avatar: 'DS',
    licenseNo: 'PB0320220054321',
    experience: 2,
    rating: 4.4,
    totalTrips: 543,
    shuttleId: 'shuttle-05',
    status: 'on-duty',
  },
  {
    id: 'driver-06',
    name: 'Gurpreet Mann',
    employeeId: 'EMP-2017-09',
    phone: '+91 43210 98765',
    avatar: 'GM',
    licenseNo: 'PB0320170043210',
    experience: 11,
    rating: 4.9,
    totalTrips: 3012,
    shuttleId: 'shuttle-06',
    status: 'break',
  },
]

// ============================================================
// STUDENTS (sample 24 – showing first 10 for brevity; services will paginate)
// ============================================================
export const students: Student[] = [
  { id: 'stu-01', name: 'Arjun Sharma', registrationNo: '12308765', hostel: 'CH-7 (Boys)', phone: '+91 99887 76655', email: 'arjun.sharma@lpu.in', department: 'CSE', year: 3, favouriteStops: ['stop-01', 'stop-03'], totalTrips: 142, carbonSaved: 18.6 },
  { id: 'stu-02', name: 'Priya Singh', registrationNo: '12309012', hostel: 'GH-2 (Girls)', phone: '+91 88776 65544', email: 'priya.singh@lpu.in', department: 'ECE', year: 2, favouriteStops: ['stop-07', 'stop-04'], totalTrips: 198, carbonSaved: 24.3 },
  { id: 'stu-03', name: 'Rohit Nair', registrationNo: '12307654', hostel: 'CH-5 (Boys)', phone: '+91 77665 54433', email: 'rohit.nair@lpu.in', department: 'MBA', year: 1, favouriteStops: ['stop-10', 'stop-01'], totalTrips: 87, carbonSaved: 11.2 },
  { id: 'stu-04', name: 'Ananya Gupta', registrationNo: '12310234', hostel: 'GH-4 (Girls)', phone: '+91 66554 43322', email: 'ananya.gupta@lpu.in', department: 'BCA', year: 2, favouriteStops: ['stop-05', 'stop-07'], totalTrips: 213, carbonSaved: 27.8 },
  { id: 'stu-05', name: 'Karan Mehta', registrationNo: '12306543', hostel: 'CH-3 (Boys)', phone: '+91 55443 32211', email: 'karan.mehta@lpu.in', department: 'CSE', year: 4, favouriteStops: ['stop-01', 'stop-05'], totalTrips: 320, carbonSaved: 41.6 },
  { id: 'stu-06', name: 'Sneha Reddy', registrationNo: '12311456', hostel: 'GH-1 (Girls)', phone: '+91 44332 21100', email: 'sneha.reddy@lpu.in', department: 'Pharma', year: 3, favouriteStops: ['stop-06', 'stop-04'], totalTrips: 165, carbonSaved: 21.5 },
  { id: 'stu-07', name: 'Vikram Joshi', registrationNo: '12305432', hostel: 'CH-7 (Boys)', phone: '+91 33221 10099', email: 'vikram.joshi@lpu.in', department: 'Mech', year: 2, favouriteStops: ['stop-02', 'stop-04'], totalTrips: 112, carbonSaved: 14.6 },
  { id: 'stu-08', name: 'Divya Krishnan', registrationNo: '12312678', hostel: 'GH-3 (Girls)', phone: '+91 22110 09988', email: 'divya.k@lpu.in', department: 'CSE', year: 1, favouriteStops: ['stop-07', 'stop-05'], totalTrips: 54, carbonSaved: 7.0 },
  { id: 'stu-09', name: 'Rahul Bhat', registrationNo: '12304321', hostel: 'CH-2 (Boys)', phone: '+91 11009 98877', email: 'rahul.bhat@lpu.in', department: 'Civil', year: 3, favouriteStops: ['stop-01', 'stop-09'], totalTrips: 189, carbonSaved: 24.6 },
  { id: 'stu-10', name: 'Meera Pillai', registrationNo: '12313890', hostel: 'GH-5 (Girls)', phone: '+91 90123 45678', email: 'meera.pillai@lpu.in', department: 'Architecture', year: 2, favouriteStops: ['stop-11', 'stop-04'], totalTrips: 143, carbonSaved: 18.6 },
  { id: 'stu-11', name: 'Tanvi Mehta', registrationNo: '12314567', hostel: 'GH-6 (Girls)', phone: '+91 91234 56789', email: 'tanvi.mehta@lpu.in', department: 'CSE', year: 2, favouriteStops: ['stop-03', 'stop-05'], totalTrips: 176, carbonSaved: 22.9 },
  { id: 'stu-12', name: 'Ayush Kumar', registrationNo: '12303456', hostel: 'CH-1 (Boys)', phone: '+91 92345 67890', email: 'ayush.kumar@lpu.in', department: 'ECE', year: 3, favouriteStops: ['stop-02', 'stop-06'], totalTrips: 234, carbonSaved: 30.4 },
  { id: 'stu-13', name: 'Pooja Nair', registrationNo: '12315678', hostel: 'GH-3 (Girls)', phone: '+91 93456 78901', email: 'pooja.nair@lpu.in', department: 'BBA', year: 1, favouriteStops: ['stop-07', 'stop-08'], totalTrips: 68, carbonSaved: 8.8 },
  { id: 'stu-14', name: 'Siddharth Jain', registrationNo: '12302345', hostel: 'CH-4 (Boys)', phone: '+91 94567 89012', email: 'siddharth.j@lpu.in', department: 'CSE', year: 4, favouriteStops: ['stop-01', 'stop-11'], totalTrips: 389, carbonSaved: 50.6 },
  { id: 'stu-15', name: 'Neha Sharma', registrationNo: '12316789', hostel: 'GH-1 (Girls)', phone: '+91 95678 90123', email: 'neha.sharma@lpu.in', department: 'MBA', year: 2, favouriteStops: ['stop-04', 'stop-10'], totalTrips: 121, carbonSaved: 15.7 },
  { id: 'stu-16', name: 'Kabir Singh', registrationNo: '12301234', hostel: 'CH-6 (Boys)', phone: '+91 96789 01234', email: 'kabir.singh@lpu.in', department: 'Mech', year: 3, favouriteStops: ['stop-02', 'stop-03'], totalTrips: 207, carbonSaved: 26.9 },
  { id: 'stu-17', name: 'Rhea Pillai', registrationNo: '12317890', hostel: 'GH-4 (Girls)', phone: '+91 97890 12345', email: 'rhea.pillai@lpu.in', department: 'Architecture', year: 1, favouriteStops: ['stop-09', 'stop-05'], totalTrips: 45, carbonSaved: 5.9 },
  { id: 'stu-18', name: 'Ishita Banerjee', registrationNo: '12318901', hostel: 'GH-2 (Girls)', phone: '+91 98901 23456', email: 'ishita.b@lpu.in', department: 'Pharma', year: 2, favouriteStops: ['stop-06', 'stop-11'], totalTrips: 155, carbonSaved: 20.2 },
  { id: 'stu-19', name: 'Yash Verma', registrationNo: '12300123', hostel: 'CH-8 (Boys)', phone: '+91 99012 34567', email: 'yash.verma@lpu.in', department: 'CSE', year: 3, favouriteStops: ['stop-01', 'stop-07'], totalTrips: 268, carbonSaved: 34.8 },
  { id: 'stu-20', name: 'Sakshi Agarwal', registrationNo: '12319012', hostel: 'GH-5 (Girls)', phone: '+91 90123 11223', email: 'sakshi.a@lpu.in', department: 'BCA', year: 4, favouriteStops: ['stop-03', 'stop-08'], totalTrips: 312, carbonSaved: 40.6 },
  { id: 'stu-21', name: 'Nikhil Reddy', registrationNo: '12299876', hostel: 'CH-9 (Boys)', phone: '+91 91122 33445', email: 'nikhil.reddy@lpu.in', department: 'Civil', year: 2, favouriteStops: ['stop-05', 'stop-09'], totalTrips: 98, carbonSaved: 12.7 },
  { id: 'stu-22', name: 'Meenakshi Rao', registrationNo: '12320123', hostel: 'GH-6 (Girls)', phone: '+91 92233 44556', email: 'meenakshi.r@lpu.in', department: 'ECE', year: 3, favouriteStops: ['stop-04', 'stop-06'], totalTrips: 183, carbonSaved: 23.8 },
  { id: 'stu-23', name: 'Pranav Chandra', registrationNo: '12298765', hostel: 'CH-3 (Boys)', phone: '+91 93344 55667', email: 'pranav.c@lpu.in', department: 'CSE', year: 1, favouriteStops: ['stop-10', 'stop-02'], totalTrips: 37, carbonSaved: 4.8 },
  { id: 'stu-24', name: 'Aishwarya Patel', registrationNo: '12321234', hostel: 'GH-3 (Girls)', phone: '+91 94455 66778', email: 'aishwarya.p@lpu.in', department: 'MBA', year: 4, favouriteStops: ['stop-01', 'stop-12'], totalTrips: 341, carbonSaved: 44.3 },
]

// ============================================================
// TRIPS (40 – last 7 days)
// ============================================================
const now = new Date()
const daysAgo = (d: number, h: number, m: number) => {
  const date = new Date(now)
  date.setDate(date.getDate() - d)
  date.setHours(h, m, 0, 0)
  return date
}

export const trips: Trip[] = [
  { id: 'trip-01', shuttleId: 'shuttle-01', routeId: 'route-a', driverId: 'driver-01', startStopId: 'stop-01', endStopId: 'stop-06', departureTime: daysAgo(0, 7, 0), arrivalTime: daysAgo(0, 7, 20), status: 'completed', passengerCount: 32, delayMinutes: 0 },
  { id: 'trip-02', shuttleId: 'shuttle-02', routeId: 'route-b', driverId: 'driver-02', startStopId: 'stop-01', endStopId: 'stop-09', departureTime: daysAgo(0, 7, 15), arrivalTime: daysAgo(0, 7, 32), status: 'completed', passengerCount: 24, delayMinutes: 2 },
  { id: 'trip-03', shuttleId: 'shuttle-03', routeId: 'route-c', driverId: 'driver-03', startStopId: 'stop-01', endStopId: 'stop-12', departureTime: daysAgo(0, 7, 30), arrivalTime: daysAgo(0, 7, 46), status: 'completed', passengerCount: 41, delayMinutes: 0 },
  { id: 'trip-04', shuttleId: 'shuttle-04', routeId: 'route-d', driverId: 'driver-04', startStopId: 'stop-05', endStopId: 'stop-09', departureTime: daysAgo(0, 8, 0), arrivalTime: daysAgo(0, 8, 14), status: 'completed', passengerCount: 18, delayMinutes: 0 },
  { id: 'trip-05', shuttleId: 'shuttle-05', routeId: 'route-e', driverId: 'driver-05', startStopId: 'stop-01', endStopId: 'stop-05', departureTime: daysAgo(0, 8, 30), arrivalTime: daysAgo(0, 8, 52), status: 'completed', passengerCount: 29, delayMinutes: 2 },
  { id: 'trip-06', shuttleId: 'shuttle-01', routeId: 'route-a', driverId: 'driver-01', startStopId: 'stop-01', endStopId: 'stop-06', departureTime: daysAgo(0, 9, 0), arrivalTime: daysAgo(0, 9, 24), status: 'completed', passengerCount: 38, delayMinutes: 4 },
  { id: 'trip-07', shuttleId: 'shuttle-02', routeId: 'route-b', driverId: 'driver-02', startStopId: 'stop-01', endStopId: 'stop-09', departureTime: daysAgo(0, 9, 15), arrivalTime: daysAgo(0, 9, 32), status: 'completed', passengerCount: 35, delayMinutes: 0 },
  { id: 'trip-08', shuttleId: 'shuttle-01', routeId: 'route-a', driverId: 'driver-01', startStopId: 'stop-01', endStopId: 'stop-06', departureTime: daysAgo(0, 10, 0), arrivalTime: null, status: 'active', passengerCount: 28, delayMinutes: 0 },
  { id: 'trip-09', shuttleId: 'shuttle-02', routeId: 'route-b', driverId: 'driver-02', startStopId: 'stop-01', endStopId: 'stop-09', departureTime: daysAgo(0, 10, 30), arrivalTime: null, status: 'scheduled', passengerCount: 0, delayMinutes: 0 },
  { id: 'trip-10', shuttleId: 'shuttle-03', routeId: 'route-c', driverId: 'driver-03', startStopId: 'stop-01', endStopId: 'stop-12', departureTime: daysAgo(0, 11, 0), arrivalTime: null, status: 'scheduled', passengerCount: 0, delayMinutes: 0 },
  // Days ago trips (abbreviated)
  ...Array.from({ length: 30 }, (_, i) => ({
    id: `trip-${11 + i}`,
    shuttleId: `shuttle-0${(i % 5) + 1}`,
    routeId: `route-${['a', 'b', 'c', 'd', 'e'][i % 5]}`,
    driverId: `driver-0${(i % 6) + 1}`,
    startStopId: 'stop-01',
    endStopId: ['stop-06', 'stop-09', 'stop-12', 'stop-09', 'stop-05'][i % 5],
    departureTime: daysAgo(Math.ceil((i + 1) / 5), 7 + (i % 10), (i * 15) % 60),
    arrivalTime: daysAgo(Math.ceil((i + 1) / 5), 7 + (i % 10), ((i * 15) % 60) + 18),
    status: 'completed' as const,
    passengerCount: 15 + (i % 25),
    delayMinutes: [0, 0, 2, 5, 0, 8, 0, 0, 3, 1][i % 10],
  })),
]

// ============================================================
// ISSUE REPORTS (15)
// ============================================================
export const reports: IssueReport[] = [
  { id: 'rep-01', studentId: 'stu-01', type: 'overcrowding', location: 'Main Gate Stop', description: 'Shuttle was full and I had to wait for the next one. Missed my 9 AM class.', priority: 'high', status: 'in-progress', createdAt: daysAgo(1, 9, 15), resolvedAt: null, shuttleId: 'shuttle-01', routeId: 'route-a' },
  { id: 'rep-02', studentId: 'stu-02', type: 'delay', location: 'Route B – Uni Mall', description: 'Shuttle was 20 minutes late. No announcement was made.', priority: 'medium', status: 'resolved', createdAt: daysAgo(2, 10, 30), resolvedAt: daysAgo(2, 15, 0), shuttleId: 'shuttle-02', routeId: 'route-b' },
  { id: 'rep-03', studentId: 'stu-03', type: 'vehicle-condition', location: 'Block 60 Stop', description: 'Air conditioning not working in shuttle PB-08-EF-4489. Very uncomfortable.', priority: 'medium', status: 'in-progress', createdAt: daysAgo(1, 14, 0), resolvedAt: null, shuttleId: 'shuttle-03', routeId: 'route-c' },
  { id: 'rep-04', studentId: 'stu-04', type: 'route-issue', location: 'Girls Hostel Stop', description: 'Route B shuttle skipped the Girls Hostel stop without warning.', priority: 'high', status: 'open', createdAt: daysAgo(0, 8, 45), resolvedAt: null, routeId: 'route-b' },
  { id: 'rep-05', studentId: 'stu-05', type: 'driver-behaviour', location: 'Medical Centre Stop', description: 'Driver was rude when asked about the delay. Needs attention.', priority: 'high', status: 'in-progress', createdAt: daysAgo(3, 16, 20), resolvedAt: null, shuttleId: 'shuttle-04', routeId: 'route-d' },
  { id: 'rep-06', studentId: 'stu-06', type: 'overcrowding', location: 'Main Gate Stop', description: 'More than 50 people waiting at Main Gate during morning peak hours.', priority: 'critical', status: 'in-progress', createdAt: daysAgo(0, 9, 5), resolvedAt: null, routeId: 'route-a' },
  { id: 'rep-07', studentId: 'stu-07', type: 'delay', location: 'Block 32 Stop', description: 'Route A shuttle delayed by 15 minutes. No real-time info available.', priority: 'medium', status: 'resolved', createdAt: daysAgo(4, 11, 0), resolvedAt: daysAgo(4, 16, 0), routeId: 'route-a' },
  { id: 'rep-08', studentId: 'stu-08', type: 'vehicle-condition', location: 'Sports Complex Stop', description: 'Windshield wiper on shuttle-04 not working properly. Safety concern.', priority: 'critical', status: 'resolved', createdAt: daysAgo(5, 13, 30), resolvedAt: daysAgo(5, 18, 0), shuttleId: 'shuttle-04' },
  { id: 'rep-09', studentId: 'stu-09', type: 'other', location: 'Central Library Stop', description: 'Shelter at Library stop is damaged. Needs repair before monsoon.', priority: 'low', status: 'open', createdAt: daysAgo(6, 10, 0), resolvedAt: null },
  { id: 'rep-10', studentId: 'stu-10', type: 'route-issue', location: 'Research Centre Stop', description: 'Route C frequency insufficient – only one shuttle every 25 minutes.', priority: 'medium', status: 'open', createdAt: daysAgo(2, 14, 15), resolvedAt: null, routeId: 'route-c' },
  { id: 'rep-11', studentId: 'stu-01', type: 'delay', location: 'Route E – Cross Campus', description: 'Route E shuttle delayed by 30 minutes with no information provided to students.', priority: 'high', status: 'resolved', createdAt: daysAgo(3, 8, 20), resolvedAt: daysAgo(3, 12, 0), routeId: 'route-e' },
  { id: 'rep-12', studentId: 'stu-02', type: 'overcrowding', location: 'Boys Hostel Stop', description: 'Huge rush during 7–8 AM slot. Need additional shuttle on Route B.', priority: 'high', status: 'open', createdAt: daysAgo(1, 7, 30), resolvedAt: null, routeId: 'route-b' },
  { id: 'rep-13', studentId: 'stu-03', type: 'vehicle-condition', location: 'Uni Mall Stop', description: 'Broken seat on shuttle PB-08-CD-3345. Front row, left side.', priority: 'low', status: 'resolved', createdAt: daysAgo(7, 9, 0), resolvedAt: daysAgo(6, 14, 0), shuttleId: 'shuttle-02' },
  { id: 'rep-14', studentId: 'stu-04', type: 'driver-behaviour', location: 'Block 34 Stop', description: 'Shuttle departed 2 minutes early, leaving waiting students behind.', priority: 'medium', status: 'in-progress', createdAt: daysAgo(1, 12, 0), resolvedAt: null, routeId: 'route-a' },
  { id: 'rep-15', studentId: 'stu-05', type: 'other', location: 'Lovely Zone Gate', description: 'Route C shuttle does not announce stop names. Hard for new students.', priority: 'low', status: 'open', createdAt: daysAgo(5, 15, 0), resolvedAt: null, routeId: 'route-c' },
]

// ============================================================
// FEEDBACK ENTRIES
// ============================================================
export const feedbackEntries: FeedbackEntry[] = [
  { id: 'fb-01', studentId: 'stu-01', studentName: 'Arjun Sharma', routeId: 'route-a', rating: 4, chips: ['On time', 'Clean shuttle', 'Friendly driver'], comment: 'Great service overall! The app integration would be amazing.', createdAt: daysAgo(0, 11, 0) },
  { id: 'fb-02', studentId: 'stu-02', studentName: 'Priya Singh', routeId: 'route-b', rating: 3, chips: ['Overcrowded', 'On time'], comment: 'Route B needs more shuttles during morning peak. Very crowded.', createdAt: daysAgo(1, 9, 30) },
  { id: 'fb-03', studentId: 'stu-03', studentName: 'Rohit Nair', routeId: 'route-c', rating: 5, chips: ['On time', 'Smooth ride', 'Comfortable'], comment: 'Best route on campus. Driver was very professional and punctual.', createdAt: daysAgo(1, 14, 15) },
  { id: 'fb-04', studentId: 'stu-04', studentName: 'Ananya Gupta', routeId: 'route-d', rating: 2, chips: ['Delayed', 'Needs improvement'], comment: 'Waited 25 minutes for a shuttle that was supposed to come in 10. Please improve.', createdAt: daysAgo(2, 8, 45) },
  { id: 'fb-05', studentId: 'stu-05', studentName: 'Karan Mehta', routeId: 'route-e', rating: 4, chips: ['Real-time tracking needed', 'Good driver'], comment: 'The service is decent but we really need live tracking. Would save so much waiting time!', createdAt: daysAgo(2, 16, 0) },
  { id: 'fb-06', studentId: 'stu-06', studentName: 'Sneha Reddy', routeId: 'route-a', rating: 5, chips: ['On time', 'Clean shuttle', 'Air-conditioned'], comment: 'Excellent! Route A is very reliable. Never missed a class because of it.', createdAt: daysAgo(3, 10, 0) },
  { id: 'fb-07', studentId: 'stu-07', studentName: 'Vikram Joshi', routeId: 'route-b', rating: 3, chips: ['Overcrowded', 'Needs more stops'], comment: 'More stops between Main Gate and Uni Mall would be helpful.', createdAt: daysAgo(4, 12, 0) },
  { id: 'fb-08', studentId: 'stu-08', studentName: 'Divya Krishnan', routeId: 'route-c', rating: 4, chips: ['On time', 'Friendly driver', 'Real-time tracking needed'], comment: 'Route C timing is good. Would love a tracking feature on mobile.', createdAt: daysAgo(5, 15, 0) },
]

// ============================================================
// HOURLY DATA (Ridership + Waiting Time + Crowd Level)
// ============================================================
export const hourlyData: HourlyDataPoint[] = [
  { hour: '06:00', ridership: 45, waitingTime: 8, crowdLevel: 30 },
  { hour: '07:00', ridership: 182, waitingTime: 14, crowdLevel: 72 },
  { hour: '08:00', ridership: 310, waitingTime: 22, crowdLevel: 95 },
  { hour: '09:00', ridership: 278, waitingTime: 18, crowdLevel: 85 },
  { hour: '10:00', ridership: 198, waitingTime: 10, crowdLevel: 60 },
  { hour: '11:00', ridership: 145, waitingTime: 7, crowdLevel: 42 },
  { hour: '12:00', ridership: 220, waitingTime: 12, crowdLevel: 68 },
  { hour: '13:00', ridership: 195, waitingTime: 9, crowdLevel: 58 },
  { hour: '14:00', ridership: 160, waitingTime: 7, crowdLevel: 48 },
  { hour: '15:00', ridership: 130, waitingTime: 6, crowdLevel: 38 },
  { hour: '16:00', ridership: 180, waitingTime: 10, crowdLevel: 55 },
  { hour: '17:00', ridership: 290, waitingTime: 20, crowdLevel: 88 },
  { hour: '18:00', ridership: 325, waitingTime: 24, crowdLevel: 98 },
  { hour: '19:00', ridership: 240, waitingTime: 15, crowdLevel: 73 },
  { hour: '20:00', ridership: 165, waitingTime: 9, crowdLevel: 50 },
  { hour: '21:00', ridership: 95, waitingTime: 6, crowdLevel: 28 },
  { hour: '22:00', ridership: 48, waitingTime: 5, crowdLevel: 15 },
]

// ============================================================
// AUTO RICKSHAWS
// ============================================================
export const autoRickshaws: AutoRickshaw[] = [
  { id: 'auto-01', driverName: 'Balwinder Singh', phone: '+91 94170 23456', pickupPoint: 'Main Gate (Outside)', lat: 31.2561, lng: 75.7047, available: true, estimatedWait: 2, farePerKm: 12, rating: 4.7 },
  { id: 'auto-02', driverName: 'Manjeet Kumar', phone: '+91 98720 34567', pickupPoint: 'Main Gate (Outside)', lat: 31.2562, lng: 75.7046, available: true, estimatedWait: 5, farePerKm: 11, rating: 4.5 },
  { id: 'auto-03', driverName: 'Ramesh Lal', phone: '+91 93160 45678', pickupPoint: 'Uni Mall Gate', lat: 31.2516, lng: 75.7053, available: false, estimatedWait: 12, farePerKm: 12, rating: 4.3 },
  { id: 'auto-04', driverName: 'Jasvinder Kaur', phone: '+91 97290 56789', pickupPoint: 'Lovely Zone Gate', lat: 31.2510, lng: 75.7120, available: true, estimatedWait: 3, farePerKm: 10, rating: 4.8 },
  { id: 'auto-05', driverName: 'Santosh Yadav', phone: '+91 96190 67890', pickupPoint: 'Block 60 Junction', lat: 31.2540, lng: 75.7090, available: true, estimatedWait: 7, farePerKm: 12, rating: 4.4 },
]
