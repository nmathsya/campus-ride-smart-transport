import React, { useState } from 'react';
import { useTransport } from '../../context/TransportContext';
import { Bus, Clock, MapPin, Users, Bell, BellRing, Navigation, ChevronRight, AlertCircle, Sparkles } from 'lucide-react';

interface BusArrivalCardProps {
  onTrackOnMap?: () => void;
  onOpenSchedule?: () => void;
}

export const BusArrivalCard: React.FC<BusArrivalCardProps> = ({
  onTrackOnMap,
  onOpenSchedule,
}) => {
  const {
    selectedRoute,
    selectedStop,
    trackedBusLocation,
    calculatedEtaMinutes,
    calculatedDistanceKm,
    busStatus,
  } = useTransport();

  const [reminderSet, setReminderSet] = useState(false);

  // Simulated fallback values if context is loading
  const etaMins = calculatedEtaMinutes ?? 7;
  const distanceKm = calculatedDistanceKm ?? 1.4;
  const busNumber = trackedBusLocation?.bus_number || 'Bus 12';
  const routeName = selectedRoute?.route_name || 'Proposed Demo Route A';
  const selectedStopIndex = (selectedRoute?.stops || []).findIndex(
    (s) => s.id === selectedStop?.id || s.stop_id === selectedStop?.id
  );
  const stopSequence = selectedStopIndex >= 0 ? selectedStopIndex + 1 : 3;
  const totalStopsCount = selectedRoute?.stops.length || 6;
  const stopName = selectedStop?.stop_name || 'Engineering Quad & Library';

  return (
    <div className="bg-campus-card rounded-card-lg border border-campus-border p-5 sm:p-6 shadow-card transition-all relative overflow-hidden">
      {/* Background Subtle Accent Pill */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-campus-primary/5 rounded-full blur-2xl pointer-events-none -mr-10 -mt-10" />

      {/* Card Header: Bus Identity & Demo Label */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-4 border-b border-campus-border/70">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-campus-primary-light border border-campus-primary/20 flex items-center justify-center text-campus-primary shadow-subtle flex-shrink-0">
            <Bus className="w-6 h-6 stroke-[2.2]" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-bold text-campus-text">{busNumber}</span>
              {/* Mint-Green Status Indicator */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-campus-mint-light text-campus-mint-dark border border-campus-mint/20">
                <span className="w-2 h-2 rounded-full bg-campus-mint mint-live-pulse"></span>
                <span>On Schedule</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-campus-muted font-medium mt-0.5 truncate max-w-xs sm:max-w-md">
              {routeName}
            </p>
          </div>
        </div>

        {/* Demo Data Tag */}
        <div className="flex items-center gap-1.5 self-start sm:self-center px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold">
          <Sparkles className="w-3 h-3 text-amber-600" />
          <span>SIMULATED DEMO ETA</span>
        </div>
      </div>

      {/* Main ETA & Metrics Section */}
      <div className="py-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Large Prominent Arrival Timer */}
        <div className="md:col-span-5 flex flex-col justify-center">
          <span className="text-xs font-bold text-campus-muted uppercase tracking-wider">
            Estimated Arrival
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-4xl sm:text-5xl font-extrabold text-campus-primary tracking-tight">
              ~{etaMins}
            </span>
            <span className="text-lg sm:text-xl font-bold text-campus-text">mins</span>
          </div>

          <div className="flex items-center gap-2 mt-2 text-xs text-campus-muted">
            <Clock className="w-3.5 h-3.5 text-campus-primary" />
            <span>Expected around <strong className="text-campus-text">08:42 AM</strong></span>
            <span>&middot;</span>
            <span>{distanceKm} km away</span>
          </div>
        </div>

        {/* Boarding Stop & Transit Timeline */}
        <div className="md:col-span-7 bg-campus-bg/70 rounded-2xl p-4 border border-campus-border/80">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-xs font-bold text-campus-text">
              <MapPin className="w-4 h-4 text-campus-primary" />
              <span>Boarding Stop:</span>
            </div>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white text-campus-primary border border-campus-border shadow-2xs">
              Stop #{stopSequence}
            </span>
          </div>

          <p className="text-sm font-semibold text-campus-text mb-3">
            {stopName}
          </p>

          {/* Micro Route Stop Progress Visualizer */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-campus-muted truncate">
              <span className="truncate max-w-[30%]">{selectedRoute?.origin || 'Origin'}</span>
              <span className="text-campus-primary font-bold truncate max-w-[38%]">{stopName.split('&')[0]}</span>
              <span className="truncate max-w-[30%] text-right">{selectedRoute?.destination?.split(' ')[0] || 'Terminal'}</span>
            </div>
            <div className="w-full bg-campus-border/70 h-2 rounded-full overflow-hidden flex">
              <div 
                className="bg-campus-primary h-full rounded-full transition-all duration-700" 
                style={{ 
                  width: `${Math.min(100, Math.max(15, ((stopSequence - 1) / Math.max(1, totalStopsCount - 1)) * 100))}%` 
                }} 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Capacity & Live Disclaimers */}
      <div className="pt-4 border-t border-campus-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        {/* Occupancy Indicator */}
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-campus-mint-light text-campus-mint-dark">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <span className="font-semibold text-campus-text">28 / 45 seats occupied</span>
            <span className="text-campus-muted ml-1.5 hidden xs:inline">(Seats Available)</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setReminderSet(!reminderSet)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition active:scale-95 ${
              reminderSet
                ? 'bg-campus-mint-light text-campus-mint-dark border-campus-mint/30'
                : 'bg-white text-campus-text border-campus-border hover:bg-gray-50'
            }`}
          >
            {reminderSet ? (
              <>
                <BellRing className="w-3.5 h-3.5 text-campus-mint" />
                <span>Alert Set (2m before)</span>
              </>
            ) : (
              <>
                <Bell className="w-3.5 h-3.5 text-campus-muted" />
                <span>Notify Me</span>
              </>
            )}
          </button>

          <button
            onClick={onTrackOnMap}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-campus-primary text-white text-xs font-semibold hover:bg-campus-primary-hover shadow-primary-glow transition active:scale-95"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Track on Map</span>
          </button>
        </div>
      </div>
    </div>
  );
};
