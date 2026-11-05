import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  Timestamp,
  Unsubscribe,
} from 'firebase/firestore';
import { BusLocation, Incident, Notification } from '../types';
import { auth, firestore } from './firebase';

const toIsoString = (value: unknown): string => {
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'string') return value;
  return new Date().toISOString();
};

const normalizeDoc = <T extends Record<string, unknown>>(id: string, data: T): T & { id: string } => ({
  id,
  ...data,
  created_at: data.created_at ? toIsoString(data.created_at) : data.created_at,
  updated_at: data.updated_at ? toIsoString(data.updated_at) : data.updated_at,
});

export const subscribeToFirestoreIncidents = (onChange: (records: Incident[]) => void): Unsubscribe | null => {
  if (!firestore) return null;
  const incidentsQuery = query(collection(firestore, 'incidents'), orderBy('created_at', 'desc'));
  return onSnapshot(incidentsQuery, (snapshot) => {
    onChange(snapshot.docs.map((item) => normalizeDoc(item.id, item.data()) as Incident));
  }, (error) => console.error('Firestore incidents listener failed.', error));
};

export const subscribeToFirestoreBusLocations = (onChange: (records: BusLocation[]) => void): Unsubscribe | null => {
  if (!firestore) return null;
  return onSnapshot(collection(firestore, 'busLocations'), (snapshot) => {
    onChange(snapshot.docs.map((item) => normalizeDoc(item.id, item.data()) as BusLocation));
  }, (error) => console.error('Firestore bus locations listener failed.', error));
};

export const subscribeToFirestoreNotifications = (onChange: (records: Notification[]) => void): Unsubscribe | null => {
  if (!firestore) return null;
  const notificationsQuery = query(collection(firestore, 'notifications'), orderBy('created_at', 'desc'));
  return onSnapshot(notificationsQuery, (snapshot) => {
    onChange(snapshot.docs.map((item) => normalizeDoc(item.id, item.data()) as Notification));
  }, (error) => console.error('Firestore notifications listener failed.', error));
};

export const writeFirestoreIncident = async (incident: Incident): Promise<void> => {
  if (!firestore) return;
  await setDoc(doc(firestore, 'incidents', incident.id), {
    ...incident,
    created_at: Timestamp.fromDate(new Date(incident.created_at)),
    resolved_at: incident.resolved_at ? Timestamp.fromDate(new Date(incident.resolved_at)) : null,
  }, { merge: true });
};

export const writeFirestoreBusLocation = async (location: BusLocation): Promise<void> => {
  if (!firestore) return;
  await setDoc(doc(firestore, 'busLocations', location.id), {
    ...location,
    driver_id: auth?.currentUser?.uid || null,
    timestamp: Timestamp.fromDate(new Date(location.timestamp)),
  }, { merge: true });
};
