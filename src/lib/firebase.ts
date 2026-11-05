import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';

export interface FirebaseWebConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export const FIREBASE_CONFIG_STORAGE_KEY = 'campus_ride_firebase_web_config';

const env = import.meta.env;
const emptyConfig: FirebaseWebConfig = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
};

const readStoredConfig = (): Partial<FirebaseWebConfig> => {
  if (typeof window === 'undefined') return {};
  try {
    const stored = window.localStorage.getItem(FIREBASE_CONFIG_STORAGE_KEY);
    return stored ? JSON.parse(stored) as Partial<FirebaseWebConfig> : {};
  } catch {
    return {};
  }
};

export const getFirebaseWebConfig = (): FirebaseWebConfig => {
  const stored = readStoredConfig();
  return {
    apiKey: stored.apiKey || env.VITE_FIREBASE_API_KEY || '',
    authDomain: stored.authDomain || env.VITE_FIREBASE_AUTH_DOMAIN || '',
    projectId: stored.projectId || env.VITE_FIREBASE_PROJECT_ID || '',
    storageBucket: stored.storageBucket || env.VITE_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: stored.messagingSenderId || env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: stored.appId || env.VITE_FIREBASE_APP_ID || '',
  };
};

export const saveFirebaseWebConfig = (config: FirebaseWebConfig): void => {
  if (typeof window === 'undefined') return;
  const sanitizedConfig: FirebaseWebConfig = {
    apiKey: config.apiKey.trim(),
    authDomain: config.authDomain.trim(),
    projectId: config.projectId.trim(),
    storageBucket: config.storageBucket.trim(),
    messagingSenderId: config.messagingSenderId.trim(),
    appId: config.appId.trim(),
  };
  window.localStorage.setItem(FIREBASE_CONFIG_STORAGE_KEY, JSON.stringify(sanitizedConfig));
};

export const clearFirebaseWebConfig = (): void => {
  if (typeof window !== 'undefined') window.localStorage.removeItem(FIREBASE_CONFIG_STORAGE_KEY);
};

export const firebaseConfig = getFirebaseWebConfig();
const isComplete = (config: FirebaseWebConfig) => Object.values(config).every(Boolean);
export const isFirebaseConfigured = isComplete(firebaseConfig);
export const dataProviderMode: 'firebase' | 'local-demo' = isFirebaseConfigured ? 'firebase' : 'local-demo';

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let firestore: Firestore | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps()[0] || initializeApp(firebaseConfig);
    auth = getAuth(app);
    firestore = getFirestore(app);
  } catch (error) {
    console.error('Firebase initialization failed. Falling back to local demo mode.', error);
    app = null;
    auth = null;
    firestore = null;
  }
}

export { app, auth, firestore };

export const firebaseStatus = {
  configured: isFirebaseConfigured,
  connected: Boolean(firestore && auth),
  mode: dataProviderMode,
  message: isFirebaseConfigured && firestore && auth
    ? 'Firebase Authentication and Firestore are enabled.'
    : 'Local demo mode is active. Add Firebase Web App configuration to enable Firebase.',
};

export const defaultFirebaseWebConfig = emptyConfig;
