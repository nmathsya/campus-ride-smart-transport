# CAMPUS RIDE Firebase integration

CAMPUS RIDE now contains an optional Firebase provider while preserving the existing localStorage-backed demonstration mode.

## Current mode

With no `.env.local` Firebase values, the application intentionally runs in **Local Demo Mode**. Existing login, dashboards, SOS workflow, route data, simulated GPS, and trip controls continue to use the current local state implementation.

Firebase is considered configured only when all six Web App values are present:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

Copy `.env.example` to `.env.local` and add the Firebase Web App values. Never commit `.env.local`, service-account JSON, Admin SDK keys, or private credentials.

## Configure from the UI

The login screen includes a collapsible **Firebase configuration** panel. It accepts the six Firebase Web App client values, validates that they are present, saves them under a browser-local storage key, and reloads the application so the Firebase provider can initialize. Use **Clear browser config** to return to local demo mode.

Only Firebase Web App client configuration is accepted. Never paste a service-account JSON file, private key, Admin SDK credential, or database secret into the panel. Browser-local configuration is useful for demonstrations, but environment variables or a managed deployment secret are preferable for a shared/public deployment.

`VITE_USE_FIREBASE_AUTH=false` keeps the current predefined demo login active. Firebase Authentication helper functions are included in `src/lib/firebaseAuth.ts`; enable that flag only after Firebase Auth users and matching `users/{uid}` profile documents have been provisioned.

## Optional Firestore synchronization

When Firebase is configured, `TransportContext` subscribes to:

- `incidents`, ordered by `created_at` descending
- `busLocations`

New and updated incidents, started-trip locations, simulated GPS locations, and browser device-GPS locations are also written to Firestore. If Firebase is not configured, these calls are no-ops and localStorage remains the source of truth.

The current UI deliberately labels simulator output as demo data. Device GPS is only used after the driver enables it and grants browser permission.

## Collections

The rules and client adapter are prepared for these collections:

- `users`
- `buses`
- `routes`
- `trips`
- `busLocations`
- `busPasses`
- `boardingRecords`
- `incidents`
- `sosAlerts`
- `notifications`
- `maintenanceRecords`

Field names align with the existing TypeScript model where possible. The existing local model uses snake_case; new Firebase documents should keep the same names for incidents and bus locations until a dedicated migration is performed.

## Security

`firestore.rules` is included and uses Firebase Auth role claims. Before production use:

1. Deploy rules and indexes with the Firebase CLI.
2. Provision users through Firebase Authentication.
3. Set custom claims such as `role: student`, `role: driver`, `role: staff`, or `role: admin` from a trusted server or Cloud Function.
4. Create matching `users/{uid}` documents.
5. Review the rules against the final document schema and test them with the Firestore emulator.

Do not allow clients to set their own admin or staff claims. Privileged role assignment must happen through a trusted server-side process.

## Firebase CLI setup

After installing and authenticating the Firebase CLI:

```bash
firebase login
firebase use <your-firebase-project-id>
firebase deploy --only firestore:rules,firestore:indexes
```

The current sandbox does not have a Firebase project ID or credentials, so no cloud deployment has been performed.

## Remaining work before production

The existing prototype still needs a complete data migration and server-side workflows before it can be called production-ready:

- Replace predefined local demo login with Firebase Auth profile lookup and registration flow.
- Migrate routes, buses, trips, passes, schedules, maintenance, announcements, and user profiles to Firestore.
- Add trusted Cloud Functions for role claims, QR pass validation, duplicate-scan prevention, SOS notifications, and administrative writes.
- Add Firebase Cloud Messaging service-worker setup and browser permission handling.
- Add emulator/rules tests and an explicit migration/import script for current demo records.
- Configure Firebase Storage only if profile or document uploads are required.
