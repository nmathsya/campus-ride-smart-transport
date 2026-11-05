import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Route, Stop, Vehicle, Trip, TripHistoryEntry, BusLocation, BusPass, PassApplication, Notification, Incident, Announcement, MaintenanceRecord } from '../types';
import { db, subscribeToDatabaseChanges } from '../lib/storage';
import { useAuth } from './AuthContext';
import { firebaseStatus } from '../lib/firebase';
import {
  subscribeToFirestoreBusLocations,
  subscribeToFirestoreIncidents,
  writeFirestoreBusLocation,
  writeFirestoreIncident,
} from '../lib/firebaseSync';

interface TransportContextType {
  routes: Route[];
  vehicles: Vehicle[];
  trips: Trip[];
  tripHistory: TripHistoryEntry[];
  busLocations: BusLocation[];
  announcements: Announcement[];
  notifications: Notification[];
  incidents: Incident[];
  maintenanceRecords: MaintenanceRecord[];
  activePass: BusPass | null;
  passApplications: PassApplication[];
  selectedRouteId: string;
  selectedStopId: string;
  setSelectedRouteId: (id: string) => void;
  setSelectedStopId: (id: string) => void;
  // Calculations
  selectedRoute: Route | undefined;
  selectedStop: Stop | undefined;
  trackedBusLocation: BusLocation | undefined;
  calculatedEtaMinutes: number | null;
  calculatedDistanceKm: number | null;
  busStatus: 'on_time' | 'approaching' | 'delayed' | 'stale' | 'offline';
  // Driver Operations
  activeDriverTrip: Trip | undefined;
  isSimulatingGps: boolean;
  isUsingDeviceGps: boolean;
  startDriverTrip: (routeId: string, vehicleId: string) => void;
  endDriverTrip: (tripId: string) => void;
  reportDriverDelay: (tripId: string, minutes: number, reason: string) => void;
  toggleGpsSimulator: () => void;
  toggleDeviceGps: () => void;
  // Actions
  refreshData: () => void;
  unreadNotificationsCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  createIncident: (incident: Omit<Incident, 'id' | 'reference_number' | 'status' | 'created_at'>) => Incident;
  updateIncidentStatus: (id: string, status: Incident['status'], response?: string) => void;
  clearResolvedIncident: (id: string) => boolean;
}

const TransportContext = createContext<TransportContextType | undefined>(undefined);

// Haversine formula to compute distance between two lat/lng coordinates in km
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Number((R * c).toFixed(2));
}

// Calculate bearing in degrees
function calculateBearing(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const y = Math.sin((lon2 - lon1) * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180));
  const x =
    Math.cos(lat1 * (Math.PI / 180)) * Math.sin(lat2 * (Math.PI / 180)) -
    Math.sin(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.cos((lon2 - lon1) * (Math.PI / 180));
  const brng = Math.atan2(y, x) * (180 / Math.PI);
  return (brng + 360) % 360;
}

export const TransportProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();

  const [routes, setRoutes] = useState<Route[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [tripHistory, setTripHistory] = useState<TripHistoryEntry[]>([]);
  const [busLocations, setBusLocations] = useState<BusLocation[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [maintenanceRecords, setMaintenanceRecords] = useState<MaintenanceRecord[]>([]);
  const [passApplications, setPassApplications] = useState<PassApplication[]>([]);
  const [activePass, setActivePass] = useState<BusPass | null>(null);

  const [selectedRouteId, setSelectedRouteId] = useState<string>('route-1');
  const [selectedStopId, setSelectedStopId] = useState<string>('stop-1-3');
  
  const [isSimulatingGps, setIsSimulatingGps] = useState<boolean>(true);
  const [isUsingDeviceGps, setIsUsingDeviceGps] = useState<boolean>(false);
  const [deviceWatchId, setDeviceWatchId] = useState<number | null>(null);
  const simulationProgress = useRef({ tripId: '', fromIndex: 0, progress: 0 });

  const refreshData = useCallback(() => {
    setRoutes(db.getRoutes());
    setVehicles(db.getVehicles());
    setTrips(db.getTrips());
    setTripHistory(db.getTripHistory());
    setBusLocations(db.getBusLocations());
    setAnnouncements(db.getAnnouncements());
    setIncidents(db.getIncidents());
    setMaintenanceRecords(db.getMaintenanceRecords());
    setPassApplications(db.getPassApplications());
    
    if (user) {
      setNotifications(db.getNotifications(user.id));
      const pass = db.getPassForStudent(user.id);
      setActivePass(pass || null);
    }
  }, [user]);

  // Initial load and db subscription
  useEffect(() => {
    refreshData();
    const unsubscribe = subscribeToDatabaseChanges(() => {
      refreshData();
    });
    return unsubscribe;
  }, [refreshData]);

  // Firebase is optional during development. If configured, Firestore becomes
  // the live source for shared incidents and bus locations. Without it, the
  // existing localStorage-backed mock state remains the active provider.
  useEffect(() => {
    if (!firebaseStatus.connected) return;

    const unsubscribeIncidents = subscribeToFirestoreIncidents((remoteIncidents) => {
      setIncidents(remoteIncidents);
    });
    const unsubscribeLocations = subscribeToFirestoreBusLocations((remoteLocations) => {
      setBusLocations(remoteLocations);
    });

    return () => {
      unsubscribeIncidents?.();
      unsubscribeLocations?.();
    };
  }, []);

  // Find active driver trip if current user is driver
  const activeDriverTrip = useMemo(() => {
    if (user?.role !== 'driver') return undefined;
    return trips.find(t => t.driver_id === user.id && t.status === 'in_progress');
  }, [user, trips]);

  // Selected route and stop objects
  const selectedRoute = useMemo(() => {
    return routes.find(r => r.id === selectedRouteId) || routes[0];
  }, [routes, selectedRouteId]);

  const selectedStop = useMemo(() => {
    if (!selectedRoute) return undefined;
    const rStop = selectedRoute.stops.find(s => s.id === selectedStopId) || selectedRoute.stops[0];
    if (!rStop) return undefined;
    return {
      id: rStop.id,
      stop_name: rStop.stop_name,
      landmark: 'Campus Way',
      latitude: rStop.latitude,
      longitude: rStop.longitude,
      zone: 'Zone 1'
    };
  }, [selectedRoute, selectedStopId]);

  // Currently tracked bus location for selected route
  const trackedBusLocation = useMemo(() => {
    const loc = busLocations.find(l => l.route_id === selectedRouteId && l.is_active);
    return loc || busLocations[0];
  }, [busLocations, selectedRouteId]);

  // Calculate ETA and Distance
  const { calculatedDistanceKm, calculatedEtaMinutes, busStatus } = useMemo(() => {
    if (!trackedBusLocation || !selectedStop) {
      return { calculatedDistanceKm: null, calculatedEtaMinutes: null, busStatus: 'offline' as const };
    }

    // Check if location is stale (> 3 minutes without update)
    const updateTime = new Date(trackedBusLocation.timestamp).getTime();
    const now = Date.now();
    const isStale = (now - updateTime) > (3 * 60 * 1000);

    if (isStale || !trackedBusLocation.is_active) {
      return { 
        calculatedDistanceKm: null, 
        calculatedEtaMinutes: null, 
        busStatus: isStale ? ('stale' as const) : ('offline' as const) 
      };
    }

    const dist = calculateDistance(
      trackedBusLocation.latitude,
      trackedBusLocation.longitude,
      selectedStop.latitude,
      selectedStop.longitude
    );

    // Approximate campus bus speed: 22 km/h average in campus traffic
    const avgSpeed = trackedBusLocation.speed_kmh > 5 ? trackedBusLocation.speed_kmh : 22;
    const travelTimeMins = Math.round((dist / avgSpeed) * 60) + (trackedBusLocation.delay_minutes || 0);

    let status: 'on_time' | 'approaching' | 'delayed' = 'on_time';
    if (dist <= 0.4 || travelTimeMins <= 3) {
      status = 'approaching';
    } else if (trackedBusLocation.delay_minutes > 4) {
      status = 'delayed';
    }

    return {
      calculatedDistanceKm: dist,
      calculatedEtaMinutes: Math.max(1, travelTimeMins),
      busStatus: status
    };
  }, [trackedBusLocation, selectedStop]);

  // Driver Trip Actions
  const startDriverTrip = (routeId: string, vehicleId: string) => {
    if (!user) return;
    const targetRoute = routes.find(r => r.id === routeId);
    const targetVehicle = vehicles.find(v => v.id === vehicleId);

    const newTrip = db.startTrip({
      route_id: routeId,
      vehicle_id: vehicleId,
      driver_id: user.id,
      current_stop_id: targetRoute?.stops[0]?.id,
      next_stop_id: targetRoute?.stops[1]?.id,
    });

    // Seed location at route origin
    if (targetRoute && targetRoute.stops.length > 0) {
      const firstStop = targetRoute.stops[0];
      db.updateBusLocation({
        trip_id: newTrip.id,
        vehicle_id: vehicleId,
        bus_number: targetVehicle?.bus_number || 'Campus Bus',
        route_id: routeId,
        route_name: targetRoute.route_name,
        latitude: firstStop.latitude,
        longitude: firstStop.longitude,
        speed_kmh: 24,
        heading: 180,
        status: 'on_time',
        delay_minutes: 0,
        current_stop_index: 0
      });
      const seededLocation = db.getBusLocations().find((location) => location.vehicle_id === vehicleId);
      if (firebaseStatus.connected && seededLocation) void writeFirestoreBusLocation(seededLocation);
      if (seededLocation) {
        db.recordTripMovement(newTrip.id, {
          timestamp: seededLocation.timestamp,
          latitude: seededLocation.latitude,
          longitude: seededLocation.longitude,
          speed_kmh: seededLocation.speed_kmh,
          heading: seededLocation.heading,
          current_stop_index: seededLocation.current_stop_index,
        });
      }
    }

    refreshData();
  };

  const endDriverTrip = (tripId: string) => {
    db.endTrip(tripId);
    refreshData();
  };

  const reportDriverDelay = (tripId: string, minutes: number, reason: string) => {
    const active = trips.find(t => t.id === tripId);
    if (!active) return;

    const tripsAll = db.getTrips().map(t => 
      t.id === tripId ? { ...t, delay_minutes: minutes, delay_reason: reason } : t
    );
    localStorage.setItem('campus_ride_trips', JSON.stringify(tripsAll));

    if (trackedBusLocation) {
      db.updateBusLocation({
        vehicle_id: active.vehicle_id,
        delay_minutes: minutes,
        status: 'delayed'
      });
    }

    // Broadcast delay announcement
    db.createNotification({
      user_id: 'all',
      title: `Service Delay Advisory: ${trackedBusLocation?.bus_number || 'Campus Bus'}`,
      message: `Delay of ~${minutes} min on ${selectedRoute?.route_name || 'Service'} due to: ${reason}`,
      type: 'delay'
    });

    refreshData();
  };

  // GPS Simulator: interpolates a simulated vehicle between route stops so the
  // marker moves continuously instead of jumping from stop to stop.
  useEffect(() => {
    if (!isSimulatingGps) return;

    const interval = setInterval(() => {
      const activeTrip = db.getTrips().find(t => t.status === 'in_progress');
      if (!activeTrip) return;

      const activeRoute = db.getRoutes().find(r => r.id === activeTrip.route_id);
      if (!activeRoute || activeRoute.stops.length < 2) return;

      const currentLoc = db.getBusLocations().find(l => l.vehicle_id === activeTrip.vehicle_id);
      const stops = activeRoute.stops;

      const progress = simulationProgress.current;
      if (progress.tripId !== activeTrip.id) {
        progress.tripId = activeTrip.id;
        progress.fromIndex = currentLoc?.current_stop_index ?? 0;
        progress.progress = 0;
      }

      const fromIndex = progress.fromIndex % stops.length;
      const nextIndex = (fromIndex + 1) % stops.length;
      const fromStop = stops[fromIndex];
      const targetStop = stops[nextIndex];
      progress.progress = Math.min(1, progress.progress + 0.08);
      const segmentProgress = progress.progress;
      const latitude = fromStop.latitude + ((targetStop.latitude - fromStop.latitude) * segmentProgress);
      const longitude = fromStop.longitude + ((targetStop.longitude - fromStop.longitude) * segmentProgress);
      const heading = calculateBearing(fromStop.latitude, fromStop.longitude, targetStop.latitude, targetStop.longitude);
      const simulatedSpeed = Math.floor(22 + ((Math.sin(Date.now() / 5000) + 1) * 3));
      const hasReachedStop = segmentProgress >= 1;
      if (hasReachedStop) {
        progress.fromIndex = nextIndex;
        progress.progress = 0;
      }

      db.updateBusLocation({
        trip_id: activeTrip.id,
        vehicle_id: activeTrip.vehicle_id,
        bus_number: 'Bus 12',
        route_id: activeRoute.id,
        route_name: activeRoute.route_name,
        latitude: Number(latitude.toFixed(6)),
        longitude: Number(longitude.toFixed(6)),
        speed_kmh: simulatedSpeed,
        heading: Math.round(heading),
        status: (currentLoc?.delay_minutes ?? 0) > 4 ? 'delayed' : segmentProgress > 0.65 ? 'approaching' : 'on_time',
        current_stop_index: progress.fromIndex
      });
      const simulatedLocation = db.getBusLocations().find((location) => location.vehicle_id === activeTrip.vehicle_id);
    if (firebaseStatus.connected && simulatedLocation) void writeFirestoreBusLocation(simulatedLocation);
      db.recordTripMovement(activeTrip.id, {
        timestamp: simulatedLocation?.timestamp || new Date().toISOString(),
        latitude: simulatedLocation?.latitude || latitude,
        longitude: simulatedLocation?.longitude || longitude,
        speed_kmh: simulatedLocation?.speed_kmh || simulatedSpeed,
        heading: simulatedLocation?.heading || Math.round(heading),
        current_stop_index: simulatedLocation?.current_stop_index,
      });

      refreshData();
    }, 1000); // Update simulated coordinates every second

    return () => clearInterval(interval);
  }, [isSimulatingGps, refreshData]);

  // Real Device Geolocation Support (HTML5 navigator.geolocation)
  const toggleDeviceGps = () => {
    if (isUsingDeviceGps) {
      if (deviceWatchId !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(deviceWatchId);
        setDeviceWatchId(null);
      }
      setIsUsingDeviceGps(false);
    } else {
      if (!('geolocation' in navigator)) {
        alert('Geolocation is not supported by your browser.');
        return;
      }

      setIsSimulatingGps(false); // Disable simulator when device GPS is on
      const id = navigator.geolocation.watchPosition(
        (position) => {
          setIsUsingDeviceGps(true);
          const activeTrip = db.getTrips().find(t => t.status === 'in_progress');
          if (activeTrip) {
            db.updateBusLocation({
              vehicle_id: activeTrip.vehicle_id,
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              speed_kmh: Math.round((position.coords.speed || 0) * 3.6),
              heading: Math.round(position.coords.heading || 0),
              status: 'on_time'
            });
            const deviceLocation = db.getBusLocations().find((location) => location.vehicle_id === activeTrip.vehicle_id);
            if (firebaseStatus.connected && deviceLocation) void writeFirestoreBusLocation(deviceLocation);
            if (deviceLocation) {
              db.recordTripMovement(activeTrip.id, {
                timestamp: deviceLocation.timestamp,
                latitude: deviceLocation.latitude,
                longitude: deviceLocation.longitude,
                speed_kmh: deviceLocation.speed_kmh,
                heading: deviceLocation.heading,
                current_stop_index: deviceLocation.current_stop_index,
              });
            }
            refreshData();
          }
        },
        (error) => {
          console.warn('Geolocation access error:', error.message);
          alert(`GPS Permission Notice: ${error.message}. Returning to Demo Simulator mode.`);
          setIsUsingDeviceGps(false);
          setIsSimulatingGps(true);
        },
        { enableHighAccuracy: true, maximumAge: 3000, timeout: 10000 }
      );
      setDeviceWatchId(id);
    }
  };

  const toggleGpsSimulator = () => {
    if (isUsingDeviceGps && deviceWatchId !== null) {
      navigator.geolocation.clearWatch(deviceWatchId);
      setDeviceWatchId(null);
      setIsUsingDeviceGps(false);
    }
    setIsSimulatingGps(prev => !prev);
  };

  const unreadNotificationsCount = notifications.filter(n => !n.is_read).length;

  const markNotificationAsRead = (id: string) => {
    db.markNotificationAsRead(id);
    refreshData();
  };

  const markAllNotificationsRead = () => {
    if (user) {
      db.markAllNotificationsRead(user.id);
      refreshData();
    }
  };

  const createIncident = (incident: Omit<Incident, 'id' | 'reference_number' | 'status' | 'created_at'>) => {
    const created = db.createIncident(incident);
    if (firebaseStatus.connected) void writeFirestoreIncident(created);
    refreshData();
    return created;
  };

  const updateIncidentStatus = (id: string, status: Incident['status'], response?: string) => {
    db.updateIncidentStatus(id, status, response, 'demo-operator@campus.edu');
    const updated = db.getIncidents().find((incident) => incident.id === id);
    if (firebaseStatus.connected && updated) void writeFirestoreIncident(updated);
    refreshData();
  };

  const clearResolvedIncident = (id: string) => {
    const cleared = db.clearResolvedIncident(id, 'mathsya.demo@campus.edu');
    refreshData();
    return cleared;
  };

  return (
    <TransportContext.Provider
      value={{
        routes,
        vehicles,
        trips,
        tripHistory,
        busLocations,
        announcements,
        notifications,
        incidents,
        maintenanceRecords,
        activePass,
        passApplications,
        selectedRouteId,
        selectedStopId,
        setSelectedRouteId,
        setSelectedStopId,
        selectedRoute,
        selectedStop,
        trackedBusLocation,
        calculatedEtaMinutes,
        calculatedDistanceKm,
        busStatus,
        activeDriverTrip,
        isSimulatingGps,
        isUsingDeviceGps,
        startDriverTrip,
        endDriverTrip,
        reportDriverDelay,
        toggleGpsSimulator,
        toggleDeviceGps,
        refreshData,
        unreadNotificationsCount,
        markNotificationAsRead,
        markAllNotificationsRead,
        createIncident,
        updateIncidentStatus,
        clearResolvedIncident,
      }}
    >
      {children}
    </TransportContext.Provider>
  );
};

export const useTransport = () => {
  const context = useContext(TransportContext);
  if (!context) {
    throw new Error('useTransport must be used within a TransportProvider');
  }
  return context;
};
