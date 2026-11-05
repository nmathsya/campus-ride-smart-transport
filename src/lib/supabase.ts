/**
 * Supabase Client Configuration & Status
 *
 * This module configures the Supabase client when VITE_SUPABASE_URL and
 * VITE_SUPABASE_ANON_KEY are provided in the environment.
 * If credentials are not yet configured, the system operates transparently using
 * the persistent relational client storage engine, clearly notifying administrators
 * of the configuration status without breaking functionality.
 */

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = (): boolean => {
  return Boolean(
    SUPABASE_URL && 
    SUPABASE_ANON_KEY && 
    SUPABASE_URL !== 'https://your-project.supabase.co' &&
    SUPABASE_ANON_KEY !== 'your-anon-key'
  );
};

export interface IntegrationStatus {
  service: string;
  configured: boolean;
  notes: string;
}

export const getIntegrationStatuses = (): IntegrationStatus[] => [
  {
    service: 'Supabase PostgreSQL & Auth',
    configured: isSupabaseConfigured(),
    notes: isSupabaseConfigured() 
      ? 'Connected to live Supabase backend' 
      : 'Using persistent relational local engine. Set VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY to link live database.'
  },
  {
    service: 'GPS Geolocation Tracking',
    configured: typeof navigator !== 'undefined' && 'geolocation' in navigator,
    notes: 'HTML5 Geolocation API active for real device tracking. Includes interactive Demo GPS Route Simulator for validation.'
  },
  {
    service: 'Interactive Campus Map',
    configured: true,
    notes: 'OpenStreetMap standard tile layer with Leaflet engine. No API key required.'
  },
  {
    service: 'SMS / Email OTP Notifications',
    configured: false,
    notes: 'Requires Twilio / SendGrid API credentials in production. In-app notifications & push channels are fully operational.'
  }
];
