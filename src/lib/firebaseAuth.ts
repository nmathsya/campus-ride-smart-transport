import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  UserCredential,
} from 'firebase/auth';
import { auth } from './firebase';

export const useFirebaseAuth = import.meta.env.VITE_USE_FIREBASE_AUTH === 'true';

export const signInWithFirebase = async (email: string, password: string): Promise<UserCredential> => {
  if (!auth) throw new Error('Firebase Authentication is not configured. Local demo login remains active.');
  return signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
};

export const registerWithFirebase = async (email: string, password: string): Promise<UserCredential> => {
  if (!auth) throw new Error('Firebase Authentication is not configured.');
  return createUserWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
};

export const signOutOfFirebase = async (): Promise<void> => {
  if (auth) await signOut(auth);
};
