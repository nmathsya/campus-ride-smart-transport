# CAMPUS RIDE — Smart College Transportation System

A premium, responsive, mobile-first campus transit management platform built with React 18, TypeScript, Vite, Tailwind CSS, Leaflet, and Lucide Icons.

---

## 🎨 Design System & Aesthetics
- **Warm off-white background**: `#F8F7F2`
- **Electric Blue Primary**: `#3563F6`
- **Mint-Green Status Indicators**: `#10B981` (with live pulsing rings)
- **Subtle Warm Borders**: `#EAE7DD`
- **White Rounded Cards**: `rounded-card` (`20px`) and `rounded-card-lg` (`24px`) with soft ambient shadows
- **Clean Modern Typography**: Inter font family with crisp font-feature settings

---

## 🗺️ Live Geographic Map & Tracking (Leaflet & OpenStreetMap)
1. **Real Geographic Mapping**:
   - Leaflet interactive map powered by CartoDB Voyager and OpenStreetMap tiles.
   - Includes official OpenStreetMap attribution in the map interface.
2. **Distinct Route & Marker Styling**:
   - Electric-blue route polyline (`#3563F6`) with subtle ambient glow.
   - Animated bus marker with real-time heading orientation and pulsing blue aura.
   - High-contrast Boarding Stop marker with mint-green pulsing ring and floating "Your Boarding Stop" badge.
   - Distinct Terminal / Destination marker with checkered flag icon.
   - Clean numbered intermediate stops preventing label overlapping.
3. **Interactive Controls**:
   - **Zoom Controls**: Dedicated custom `+` and `-` buttons.
   - **Recenter on Bus**: Smooth animated fly-to centering on the moving bus.
   - **Fit Route Bounds**: Auto-calculates bounding box to view all stops on the active corridor.
   - **Fullscreen / Expand**: Seamlessly expands map height to `75vh` with automatic viewport invalidation.
   - **Stop Selection**: Clicking any stop marker or corridor stop row sets it as the boarding stop and dynamically recalculates arrival ETA.
4. **Synchronized Upcoming Stops Corridor**:
   - Side-by-side on desktop, mobile-responsive tab on handheld devices.
   - Real-time status for every stop: `Passed`, `Bus Here`, `Your Boarding Stop`, `Upcoming`.
5. **Offline & Tile Failure Fallback**:
   - Listens for browser network status and tile error events.
   - Graceful fallback notice with a "Retry Connection" button without halting bus telemetry simulation.

---

## 🛡️ Demonstration Data Transparency
- Live vehicle GPS hardware and production Supabase backend instances are operating in simulated demonstration mode.
- All vehicle coordinates, arrival ETAs, and passenger occupancy figures are explicitly tagged:
  - `SIMULATED DEMO GPS`
  - `DEMO TELEMETRY`
  - `DEMO BUS 12`
- Simulated data is never presented as real hardware GPS feeds.

---

## 📦 How to Run

1. Open your terminal in the project directory:
   ```powershell
   cd C:\Users\Admin\.gemini\antigravity\scratch\campus-ride
   ```
2. Start the development server:
   ```powershell
   npm run dev
   ```
3. Open in your browser:
   👉 **`http://localhost:3000`**
