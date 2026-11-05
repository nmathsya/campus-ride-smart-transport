import React, { useState } from 'react';
import { useTransport } from '../../context/TransportContext';
import { CampusMap } from '../map/CampusMap';
import { 
  Sparkles, 
  Code2, 
  MapPin, 
  Check, 
  Bus, 
  Clock, 
  ArrowRight, 
  ChevronRight, 
  Radio, 
  Layers,
  Info
} from 'lucide-react';

interface CampusMapSectionProps {
  onSelectRoute?: (routeId: string) => void;
}

export const CampusMapSection: React.FC<CampusMapSectionProps> = ({ onSelectRoute }) => {
  const {
    routes,
    selectedRouteId,
    selectedRoute,
    selectedStop,
    setSelectedRouteId,
    setSelectedStopId,
    trackedBusLocation,
    calculatedEtaMinutes,
    busStatus,
  } = useTransport();

  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [showArchitectureGuide, setShowArchitectureGuide] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'map' | 'stops'>('map');

  const currentRoute = selectedRoute || routes[0];
  const stops = currentRoute?.stops || [];
  const currentBusStopIndex = trackedBusLocation?.current_stop_index ?? 1;

  const handleStopClick = (stopId: string) => {
    setSelectedStopId(stopId);
  };

  return (
    <div className="bg-campus-card rounded-card-lg border border-campus-border p-4 sm:p-6 shadow-card my-6 transition-all">
      {/* 1. Header with Route Switcher & Demo Tag */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-campus-border">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-base sm:text-lg font-bold text-campus-text">
              Live Campus Transit Map
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-900 border border-amber-200">
              <Sparkles className="w-3 h-3 text-amber-600" />
              SIMULATED DEMO GPS · DEMO ROUTES
            </span>
          </div>
          <p className="text-xs text-campus-muted mt-0.5">
            SJBIT campus-centered OpenStreetMap map with simulated demo telemetry; route geometry and ETAs are illustrative
          </p>
        </div>

        {/* Route Selector & Architecture Toggle */}
        <div className="flex items-center gap-2 self-start md:self-center flex-wrap">
          <select
            value={selectedRouteId}
            onChange={(e) => {
              setSelectedRouteId(e.target.value);
              onSelectRoute?.(e.target.value);
            }}
            aria-label="Select Campus Transit Corridor"
            className="text-xs font-semibold bg-campus-bg border border-campus-border rounded-xl px-3 py-2 text-campus-text hover:border-campus-primary/40 transition focus:outline-none focus:ring-2 focus:ring-campus-primary/20 shadow-2xs"
          >
            {routes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.route_number}: {r.route_name}
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowArchitectureGuide(!showArchitectureGuide)}
            title="Inspect real GPS and backend integration architecture"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition shadow-2xs ${
              showArchitectureGuide
                ? 'bg-campus-primary text-white border-campus-primary'
                : 'bg-white text-campus-text border-campus-border hover:bg-gray-50'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Integration Guide</span>
          </button>
        </div>
      </div>

      {/* 2. Architecture & Real GPS Integration Blueprint (Collapsible) */}
      {showArchitectureGuide && (
        <div className="mt-4 p-4 rounded-2xl bg-[#1C2030] text-white text-xs border border-gray-700 space-y-3 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-campus-mint animate-pulse" />
              <span className="font-bold text-sm tracking-wide">Live GPS & Map Integration Blueprint</span>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
              Future Real Services
            </span>
          </div>

          <p className="text-gray-300 leading-relaxed text-[11px]">
            This tracking interface is completely decoupled from simulated data. When physical GPS hardware or live vehicle trackers are ready, connect them using these hooks:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1 text-[11px]">
            <div className="p-3 rounded-xl bg-gray-800/80 border border-gray-700">
              <span className="text-campus-mint font-semibold block mb-1">1. Tile Layer Provider</span>
              <p className="text-gray-300">
                Presently rendering standard OpenStreetMap tiles with attribution (no API key required). Can be switched to Mapbox GL vector tiles or Google Maps JavaScript API with an API key.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-gray-800/80 border border-gray-700">
              <span className="text-campus-mint font-semibold block mb-1">2. Hardware GPS Pipeline</span>
              <p className="text-gray-300">
                Accepts real vehicle telematics via <code>TransportContext.ts</code> over MQTT, WebSockets, or Supabase Realtime channel <code>bus_telemetry</code>.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-gray-800/80 border border-gray-700">
              <span className="text-campus-mint font-semibold block mb-1">3. Strict Transparency</span>
              <p className="text-gray-300">
                System safeguards prevent fabricated telemetry from being displayed as genuine GPS fixes when live satellite hardware is disconnected.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 3. Mobile Tab Switcher (Map vs. Stops List) */}
      <div className="flex md:hidden items-center bg-campus-bg p-1 rounded-xl border border-campus-border text-xs font-semibold my-3">
        <button
          onClick={() => setActiveTab('map')}
          className={`flex-1 py-1.5 rounded-lg transition ${
            activeTab === 'map'
              ? 'bg-white text-campus-primary shadow-2xs font-bold'
              : 'text-campus-muted'
          }`}
        >
          Interactive Map
        </button>
        <button
          onClick={() => setActiveTab('stops')}
          className={`flex-1 py-1.5 rounded-lg transition flex items-center justify-center gap-1.5 ${
            activeTab === 'stops'
              ? 'bg-white text-campus-primary shadow-2xs font-bold'
              : 'text-campus-muted'
          }`}
        >
          <span>Corridor Stops</span>
          <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-campus-primary-light text-campus-primary">
            {stops.length}
          </span>
        </button>
      </div>

      {/* 4. Main Responsive Content: Map + Synchronized Stops Timeline */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Real Geographic Leaflet Map */}
        <div className={`lg:col-span-8 ${activeTab === 'stops' ? 'hidden md:block' : 'block'}`}>
          <CampusMap
            height={isExpanded ? '75vh' : '440px'}
            isExpanded={isExpanded}
            onToggleExpand={() => setIsExpanded(!isExpanded)}
            showControls={true}
          />

          {/* Quick Simulation Telemetry Status Strip */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-campus-bg/80 border border-campus-border text-xs text-campus-muted">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-campus-mint mint-live-pulse" />
              <span>
                Simulated Vehicle: <strong className="text-campus-text">Bus 12</strong> &middot;{' '}
                <span className="text-campus-primary font-medium">Proposed Demo Route</span>
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px]">
              <span>Demo Speed: <strong className="text-campus-text">{trackedBusLocation?.speed_kmh || 24} km/h</strong></span>
              <span>&middot;</span>
              <span>Heading: <strong className="text-campus-text">{trackedBusLocation?.heading || 180}°</strong></span>
            </div>
          </div>
        </div>

        {/* Synchronized Upcoming Stops Corridor */}
        <div className={`lg:col-span-4 ${activeTab === 'map' ? 'hidden md:block' : 'block'}`}>
          <div className="bg-white rounded-2xl border border-campus-border p-4 shadow-subtle flex flex-col max-h-[500px]">
            {/* Panel Title */}
            <div className="flex items-center justify-between pb-3 border-b border-campus-border">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-campus-primary-light text-campus-primary flex items-center justify-center font-bold text-xs">
                  <MapPin className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-campus-text">Upcoming Stops</h3>
                  <p className="text-[10px] text-campus-muted">Synchronized with bus location</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-campus-secondary text-campus-primary">
                {stops.length} Stops
              </span>
            </div>

            {/* Stops Scrollable Timeline */}
            <div className="mt-3 overflow-y-auto space-y-2 pr-1 flex-1">
              {stops.map((stop, idx) => {
                const isSelected = selectedStop?.id === stop.id;
                const isPassed = idx < currentBusStopIndex;
                const isCurrentBusStop = idx === currentBusStopIndex;
                const isOrigin = idx === 0;
                const isDestination = idx === stops.length - 1;

                return (
                  <div
                    key={stop.id}
                    onClick={() => handleStopClick(stop.id)}
                    className={`p-3 rounded-xl border text-xs transition cursor-pointer relative ${
                      isSelected
                        ? 'border-campus-primary bg-campus-primary-light/60 shadow-2xs ring-1 ring-campus-primary/30'
                        : isCurrentBusStop
                        ? 'border-campus-mint/50 bg-campus-mint-light/40'
                        : isPassed
                        ? 'border-campus-border/60 bg-gray-50/70 opacity-75'
                        : 'border-campus-border bg-white hover:border-campus-primary/30 hover:bg-gray-50/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        {/* Sequence Pill / Icon */}
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5 ${
                            isSelected
                              ? 'bg-campus-primary text-white shadow-2xs'
                              : isCurrentBusStop
                              ? 'bg-campus-mint text-white mint-live-pulse'
                              : isPassed
                              ? 'bg-gray-200 text-gray-500'
                              : 'bg-campus-bg text-campus-text border border-campus-border'
                          }`}
                        >
                          {isCurrentBusStop ? (
                            <Bus className="w-3 h-3 text-white" />
                          ) : isPassed ? (
                            <Check className="w-3 h-3 text-gray-500" />
                          ) : (
                            idx + 1
                          )}
                        </div>

                        <div>
                          <div className="font-bold text-xs text-campus-text leading-tight">
                            {stop.stop_name}
                          </div>
                          <div className="text-[10px] text-campus-muted mt-0.5 flex items-center gap-1.5">
                            <Clock className="w-2.5 h-2.5 text-campus-muted" />
                            <span>+{stop.scheduled_offset_mins}m from origin</span>
                            {isDestination && (
                              <span className="font-semibold text-gray-700">&middot; Destination</span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Status Badges */}
                      <div className="flex-shrink-0 text-right">
                        {isSelected ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-campus-primary text-white shadow-2xs">
                            <Check className="w-2.5 h-2.5" />
                            Boarding
                          </span>
                        ) : isCurrentBusStop ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-campus-mint-light text-campus-mint-dark">
                            <Bus className="w-2.5 h-2.5" />
                            Bus Here
                          </span>
                        ) : isPassed ? (
                          <span className="text-[10px] text-gray-400 font-medium">Passed</span>
                        ) : (
                          <span className="text-[10px] text-campus-primary font-semibold hover:underline">
                            Select
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer Summary */}
            <div className="mt-3 pt-3 border-t border-campus-border flex items-center justify-between text-xs text-campus-muted">
              <span>Selected: <strong className="text-campus-text font-semibold">{selectedStop?.stop_name?.split('&')[0] || 'Stop #3'}</strong></span>
              <span className="text-[10px] text-campus-primary font-bold">Tap stop to board</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
