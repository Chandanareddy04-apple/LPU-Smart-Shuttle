# LPU Smart Shuttle

**Wait Less, Ride Smart** — A real-time campus golf cart and shuttle tracking, ETA, and seat-booking web platform for Lovely Professional University (LPU). Built with React, TypeScript, Vite, Tailwind CSS, Zustand, and Leaflet.

---

## How to Run

> Requires **Node.js 18+** (Node 20+ recommended) and **npm**.

### Option 1: From `Pro/`
```bash
cd Pro
npm run dev
```

### Option 2: From `Pro/lpu-smart-shuttle/`
```bash
cd Pro/lpu-smart-shuttle

# Install dependencies (first time or after switching OS)
npm install

# Start development server (default http://localhost:3000, or next free port)
npm run dev

# Build for production
npm run build
```

---

## Login & Demo Accounts

Opening the app redirects to `/login`. Two roles are available with both form login and one-click demo buttons:

| Role | ID / Reg No | Password | Access |
|---|---|---|---|
| **Student** | `12518857` | `student123` | Home Trip Checker, Live Radar, Seat Booking & Passes, Routes, Timetable, Report & Feedback, SOS |
| **Admin / Driver** | `DRV-402` | `admin123` | Operations Dashboard, Live Fleet Status Controls, Booking Verification, Campus Broadcasts, Reports Inbox |

---

## How the Project Works

### 1. Student Flow
- **Home & Quick Trip Checker (`/`):** Select boarding and destination stops (across 14 verified LPU campus stops) to preview the matched route (`Routes A–E`), live free seats, estimated arrival time, and walking comparison.
- **Live Shuttle Radar (`/tracking`):** Interactive Leaflet map (OpenStreetMap & Satellite views) with 5 color-coded campus routes starting at Main Gate (GT Road) and 6 simulated moving vehicles (`GC-01`, `GC-04`, `S-08`, `GC-11`, `GC-15`, `GC-22`). Shows wait/ride/total ETA, seat occupancy, delay/off-duty warnings, walk-vs-shuttle recommendations, one-click seat booking, arrival alerts, and ETA sharing.
- **Seat Booking & Boarding Pass (`/bookings`):** Choose origin, destination, shuttle, and 1–2 seats. Booking validates capacity and duty status, decrements available seats on the vehicle, generates a Booking ID (`BK-XXXX`) and 4-digit **Boarding PIN**, and supports cancellation (which releases reserved seats).
- **Campus Routes (`/routes`) & Timetable (`/schedule`):** Browse full stop sequences, frequencies, operating hours, shift filters, and the 14-stop ETA directory.
- **Report & Feedback (`/support`) + SOS:** Submit campus transit issues or rate rides, and trigger the floating **SOS** button for emergency alerts.

### 2. Admin / Driver Flow (`/admin`)
- **Live Fleet Controls:** Switch any vehicle between `On Duty`, `Delay +5m`, `Mark Full`, and `Off Duty`—changes sync immediately to the Student Live Radar and Booking availability.
- **Seat Booking Verification:** View student bookings and 4-digit PINs, mark riders **Boarded** or **Completed** (releasing seats), or cancel passes.
- **Broadcast Alerts & Issue Inbox:** Send campus-wide announcements to the notification bell and resolve/reopen student issue reports.

### 3. Notifications
- Real-time notification bell and pop-up toast alerts notify **Students** of seat bookings, cancellations, arrival alerts, fleet delays, SOS acknowledgements, and admin broadcasts, while notifying **Admin / Driver** of new bookings, issue reports, ratings, and SOS triggers.

---

## Data Storage & Architecture

This is a **frontend-only** React + TypeScript application (no external backend or database required):

- **Static Campus Data (`src/data/`):** 14 GPS stops ([`stops.ts`](src/data/stops.ts)), 5 campus routes ([`routes.ts`](src/data/routes.ts)), and fleet seed data ([`fleet.ts`](src/data/fleet.ts)).
- **Shared Persistent State (`localStorage` via Zustand):**
  - `lpu-app` ([`src/store/appStore.ts`](src/store/appStore.ts)): Logged-in user session, live fleet status overrides, seat bookings/passes, issue reports, and ride feedback.
  - `lpu-notifications` ([`src/store/notificationStore.ts`](src/store/notificationStore.ts)): Role-scoped notifications and unread counts.
  - `lpu-theme` ([`src/store/themeStore.ts`](src/store/themeStore.ts)): Light/Dark theme preference.

---

## Project Structure

```text
lpu-smart-shuttle/
├── public/images/                 # LPU logo and electric golf cart photos
└── src/
    ├── app/
    │   ├── layouts/AppLayout.tsx  # Shared navbar, toast alerts, footer & SOS
    │   └── router.tsx             # Role-protected Student & Admin/Driver routes
    ├── components/
    │   ├── common/                # Navbar, NotificationBell, NotificationToast, SOSButton, ThemeToggle
    │   └── map/LpuRealtimeMap.tsx # Leaflet OSM/Satellite live map & route simulation
    ├── data/                      # stops.ts, routes.ts, fleet.ts, mockData.ts, types.ts
    ├── features/
    │   ├── auth/LoginPage.tsx     # Student & Admin/Driver login
    │   ├── landing/HomePage.tsx   # Quick Trip Checker & campus overview
    │   ├── tracking/LiveTracking.tsx # Minimal Live Radar dashboard
    │   ├── bookings/BookingsPage.tsx # Seat booking & boarding passes
    │   ├── routes/RoutesPage.tsx  # Campus routes A–E directory
    │   ├── schedule/SchedulePage.tsx # Shift timetable & 14-stop ETAs
    │   ├── support/SupportPage.tsx   # Issue reporting & ride feedback
    │   └── admin/AdminDashboard.tsx  # Admin/Driver fleet & operations dashboard
    ├── lib/
    │   ├── transit.ts             # Route matching, walking metrics & fleet merge helpers
    │   └── utils.ts               # Time formatting & Tailwind helpers
    └── store/                     # appStore.ts, notificationStore.ts, themeStore.ts
```
