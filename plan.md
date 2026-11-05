# CAMPUS RIDE improvement plan

Preserve the uploaded React 18 + TypeScript + Vite + Tailwind + Leaflet application. Keep the existing dashboard, modal navigation, route polyline, bus marker, stops panel, and simulator controls. Correct the seeded demonstration geography to the SJBIT campus anchor (12.89905, 77.49631), add a responsive equal-prominence Our Team section, and make route/bulletin language explicitly illustrative. Continue using public OpenStreetMap tiles with attribution and no required API key. Serve the existing single-page dashboard at `/` with a static route manifest.

The existing project structure remains the source of truth: `src/context` owns transport/auth state, `src/lib/storage.ts` owns local demo seed data, `src/components/map` owns Leaflet rendering, and `src/components/home` owns the student dashboard sections.
