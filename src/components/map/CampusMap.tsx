import React, { useEffect, useRef, useState, useCallback } from 'react';
import L from 'leaflet';
import { useTransport } from '../../context/TransportContext';
import { 
  Maximize2, 
  Minimize2, 
  Navigation, 
  AlertCircle, 
  RotateCcw, 
  Radio, 
  Plus, 
  Minus, 
  Layers, 
  Sparkles,
  WifiOff,
  RefreshCw,
  MapPin,
  Flag
} from 'lucide-react';

interface CampusMapProps {
  height?: string;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  showControls?: boolean;
}

export const CampusMap: React.FC<CampusMapProps> = ({
  height = '420px',
  isExpanded = false,
  onToggleExpand,
  showControls = true
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const polylineLayerRef = useRef<L.Polyline | null>(null);
  const busMarkerRef = useRef<L.Marker | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  const {
    selectedRoute,
    selectedStop,
    trackedBusLocation,
    busStatus,
    isSimulatingGps,
    toggleGpsSimulator,
    setSelectedStopId,
  } = useTransport();

  const [tileErrorCount, setTileErrorCount] = useState<number>(0);
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);
  const [lastUpdatedSecs, setLastUpdatedSecs] = useState<number>(0);
  const [zoomLevel, setZoomLevel] = useState<number>(15);

  // Online / Offline listeners
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Seconds since last telemetry timestamp update
  useEffect(() => {
    const timer = setInterval(() => {
      if (trackedBusLocation?.timestamp) {
        const diff = Math.floor((Date.now() - new Date(trackedBusLocation.timestamp).getTime()) / 1000);
        setLastUpdatedSecs(Math.max(0, diff));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [trackedBusLocation?.timestamp]);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // SJBIT anchor: BGS Health & Education City, Kengeri, Bengaluru.
      const map = L.map(mapContainerRef.current, {
        center: [12.89905, 77.49631],
        zoom: 15,
        zoomControl: false, // We provide custom styled zoom controls
        attributionControl: true,
      });

      // OpenStreetMap standard tile layer (publicly accessible, no API key required)
      const tileLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      });

      tileLayer.on('tileerror', () => {
        setTileErrorCount((prev) => prev + 1);
      });

      tileLayer.on('tileload', () => {
        setTileErrorCount(0);
      });

      tileLayer.addTo(map);
      tileLayerRef.current = tileLayer;

      // Track zoom level changes
      map.on('zoomend', () => {
        setZoomLevel(map.getZoom());
      });

      markersLayerRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Invalidate map size on expand/collapse or height change
  useEffect(() => {
    if (mapInstanceRef.current) {
      const timer = setTimeout(() => {
        mapInstanceRef.current?.invalidateSize();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isExpanded, height]);

  // Recenter / Fit bounds helper
  const fitRouteBounds = useCallback(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedRoute || selectedRoute.stops.length === 0) return;

    const latLngs: L.LatLngTuple[] = selectedRoute.stops.map((s) => [s.latitude, s.longitude]);
    const bounds = L.latLngBounds(latLngs);
    map.fitBounds(bounds, { padding: [45, 45], maxZoom: 16 });
  }, [selectedRoute]);

  // Initial fit when route changes
  useEffect(() => {
    fitRouteBounds();
  }, [selectedRoute?.id, fitRouteBounds]);

  // Render Polylines, Stop Markers & Bus Position
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();
    if (polylineLayerRef.current) {
      polylineLayerRef.current.remove();
      polylineLayerRef.current = null;
    }

    if (!selectedRoute) return;

    // 1. Draw Electric Blue Route Polyline
    const latLngs: L.LatLngTuple[] = selectedRoute.stops.map((s) => [s.latitude, s.longitude]);

    // Outer subtle glow line
    const glowPolyline = L.polyline(latLngs, {
      color: '#3563F6',
      weight: 9,
      opacity: 0.18,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(markersLayer);

    // Main electric blue route line
    const polyline = L.polyline(latLngs, {
      color: '#3563F6',
      weight: 4.5,
      opacity: 0.95,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);
    polylineLayerRef.current = polyline;

    // 2. Add Stop Markers with Collision-Safe, High-Readability Badges
    const totalStops = selectedRoute.stops.length;

    selectedRoute.stops.forEach((stop, index) => {
      const isBoardingStop = selectedStop?.id === stop.id;
      const isOrigin = index === 0;
      const isDestination = index === totalStops - 1;

      // Smart label: Distinct markers for Boarding, Destination, and Origin
      let markerHtml = '';

      if (isBoardingStop) {
        // High-contrast Boarding Stop Badge with pulsing aura
        markerHtml = `
          <div class="relative flex items-center justify-center cursor-pointer group">
            <div class="absolute -inset-2 rounded-full bg-[#10B981]/25 animate-ping"></div>
            <div class="relative z-20 w-8 h-8 rounded-full bg-[#10B981] text-white flex items-center justify-center font-bold text-xs shadow-lg ring-3 ring-white border-2 border-[#10B981]">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
            </div>
            <!-- High-readability floating pill with offset to prevent overlap -->
            <div class="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#10B981] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-md whitespace-nowrap pointer-events-none">
              Your Boarding Stop
            </div>
          </div>
        `;
      } else if (isDestination) {
        // Destination Terminal Marker
        markerHtml = `
          <div class="relative flex items-center justify-center cursor-pointer group">
            <div class="relative z-10 w-7 h-7 rounded-full bg-[#191C21] text-white flex items-center justify-center font-bold text-xs shadow-md ring-2 ring-white">
              <svg class="w-3.5 h-3.5 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
                <line x1="4" y1="22" x2="4" y2="15" stroke="currentColor" stroke-width="2"/>
              </svg>
            </div>
            <div class="absolute -top-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-[#191C21] text-white text-[9px] font-bold uppercase tracking-wider shadow whitespace-nowrap pointer-events-none">
              Terminal
            </div>
          </div>
        `;
      } else if (isOrigin) {
        // Origin Marker
        markerHtml = `
          <div class="relative flex items-center justify-center cursor-pointer group">
            <div class="relative z-10 w-6 h-6 rounded-full bg-white text-[#3563F6] border-2 border-[#3563F6] flex items-center justify-center font-bold text-[11px] shadow-sm">
              1
            </div>
          </div>
        `;
      } else {
        // Clean Numbered Intermediate Stop
        markerHtml = `
          <div class="relative flex items-center justify-center cursor-pointer group">
            <div class="w-6 h-6 rounded-full bg-white text-[#191C21] border-2 border-[#D8D5CC] flex items-center justify-center font-bold text-[10px] shadow-sm transition-transform hover:scale-125 hover:border-[#3563F6] hover:text-[#3563F6]">
              ${index + 1}
            </div>
          </div>
        `;
      }

      const icon = L.divIcon({
        html: markerHtml,
        className: 'custom-stop-div-icon',
        iconSize: isBoardingStop ? [32, 32] : [24, 24],
        iconAnchor: isBoardingStop ? [16, 16] : [12, 12],
      });

      const marker = L.marker([stop.latitude, stop.longitude], { icon });

      // Clean, rich Leaflet popup
      marker.bindPopup(`
        <div class="p-3 max-w-[220px]">
          <div class="flex items-center justify-between gap-1 mb-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-[#667085]">
              Stop #${index + 1} of ${totalStops}
            </span>
            ${
              isBoardingStop
                ? '<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#E6F9F0] text-[#059669]">Selected</span>'
                : ''
            }
          </div>
          <div class="font-bold text-sm text-[#191C21] leading-snug">
            ${stop.stop_name}
          </div>
          <div class="text-xs text-[#667085] mt-1">
            +${stop.scheduled_offset_mins} mins from origin
          </div>
          ${
            !isBoardingStop
              ? `
            <button id="select-boarding-${stop.id}" class="mt-2.5 w-full py-1.5 px-3 bg-[#EEF3FF] hover:bg-[#3563F6] text-[#3563F6] hover:text-white text-xs font-semibold rounded-xl transition text-center shadow-2xs">
              Board At This Stop
            </button>
          `
              : `
            <div class="mt-2 text-[11px] font-medium text-[#059669] flex items-center gap-1">
              ✓ Set as your current boarding stop
            </div>
          `
          }
        </div>
      `);

      marker.on('popupopen', () => {
        const btn = document.getElementById(`select-boarding-${stop.id}`);
        if (btn) {
          btn.onclick = () => {
            setSelectedStopId(stop.id);
            marker.closePopup();
          };
        }
      });

      // Quick-select on pin click
      marker.on('click', () => {
        setSelectedStopId(stop.id);
      });

      marker.addTo(markersLayer);
    });

    // 3. Add Clear Bus Marker with Directional Heading & DEMO Badge
    if (trackedBusLocation && busStatus !== 'offline') {
      const heading = trackedBusLocation.heading || 0;
      const isApproaching = busStatus === 'approaching';

      const busIconHtml = `
        <div class="relative flex items-center justify-center cursor-pointer">
          <!-- Pulsing Aura -->
          <div class="absolute w-12 h-12 rounded-full bus-blue-pulse bg-[#3563F6]/20"></div>

          <!-- Bus Marker Icon Container -->
          <div class="relative z-20 w-11 h-11 rounded-full bg-[#3563F6] text-white flex items-center justify-center shadow-elevated ring-3 ring-white">
            <svg class="w-5 h-5 stroke-[2.2]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10z"/>
              <circle cx="7.5" cy="15.5" r="1.5" fill="currentColor"/>
              <circle cx="16.5" cy="15.5" r="1.5" fill="currentColor"/>
              <path d="M4 10h16"/>
            </svg>

            <!-- Directional Heading Arrow -->
            <div class="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow">
              <div style="transform: rotate(${heading}deg);" class="text-[#3563F6] transition-transform duration-500">
                <svg class="w-2.5 h-2.5" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="12,2 22,22 12,18 2,22"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- Floating DEMO BUS Label -->
          <div class="absolute -bottom-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#191C21] text-white text-[9px] font-extrabold uppercase tracking-wider shadow whitespace-nowrap">
            DEMO ${trackedBusLocation.bus_number}
          </div>
        </div>
      `;

      const busIcon = L.divIcon({
        html: busIconHtml,
        className: 'custom-live-bus-icon',
        iconSize: [44, 44],
        iconAnchor: [22, 22],
      });

      const busMarker = L.marker([trackedBusLocation.latitude, trackedBusLocation.longitude], {
        icon: busIcon,
        zIndexOffset: 1000,
      });

      busMarker.bindPopup(`
        <div class="p-3 min-w-[210px]">
          <div class="flex items-center justify-between gap-2 pb-2 border-b border-[#EAE7DD]">
            <div class="font-bold text-sm text-[#191C21]">${trackedBusLocation.bus_number}</div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
              DEMO SIMULATION
            </span>
          </div>

          <div class="text-xs text-[#667085] mt-2">
            Route: <strong class="text-[#191C21]">${trackedBusLocation.route_name}</strong>
          </div>

          <div class="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-[#EAE7DD] text-xs">
            <div>
              <span class="text-[#667085]">Speed:</span>
              <span class="font-semibold text-[#191C21] ml-1">${trackedBusLocation.speed_kmh} km/h</span>
            </div>
            <div>
              <span class="text-[#667085]">Heading:</span>
              <span class="font-semibold text-[#191C21] ml-1">${trackedBusLocation.heading}°</span>
            </div>
          </div>

          <div class="mt-2 text-[10px] text-[#667085] bg-[#F8F7F2] p-1.5 rounded-lg border border-[#EAE7DD]">
            Demo Coordinates: ${trackedBusLocation.latitude.toFixed(4)}° ${trackedBusLocation.latitude >= 0 ? 'N' : 'S'}, ${Math.abs(trackedBusLocation.longitude).toFixed(4)}° ${trackedBusLocation.longitude >= 0 ? 'E' : 'W'}
          </div>
        </div>
      `);

      busMarker.addTo(markersLayer);
      busMarkerRef.current = busMarker;
    }
  }, [selectedRoute, selectedStop, trackedBusLocation, busStatus, setSelectedStopId]);

  // Recenter smoothly on active bus
  const recenterOnBus = () => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (trackedBusLocation && busStatus !== 'offline') {
      map.flyTo([trackedBusLocation.latitude, trackedBusLocation.longitude], 16, {
        duration: 1.2,
      });
    } else {
      fitRouteBounds();
    }
  };

  // Zoom controls
  const handleZoomIn = () => {
    mapInstanceRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapInstanceRef.current?.zoomOut();
  };

  // Retry tile connection
  const handleRetryTiles = () => {
    setTileErrorCount(0);
    if (tileLayerRef.current) {
      tileLayerRef.current.redraw();
    }
  };

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden bg-[#F4F2EB] border border-campus-border shadow-subtle transition-all duration-300 ${
        isExpanded ? 'h-[75vh]' : ''
      }`}
      style={{ height: isExpanded ? '75vh' : height }}
    >
      {/* 1. Real Interactive Leaflet Map DOM Element */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* 2. Top-Left Floating Status & Demo Labels */}
      <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2 max-w-[85%] pointer-events-auto">
        {/* Live GPS Status Indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-campus-border shadow-subtle text-xs font-semibold text-campus-text">
          {busStatus === 'offline' ? (
            <>
              <span className="w-2 h-2 rounded-full bg-gray-400"></span>
              <span className="text-campus-muted">No Active Bus on Route</span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-campus-mint mint-live-pulse" />
              <span>
                Simulated GPS Moving &middot;{' '}
                <span className="text-campus-muted font-normal">{lastUpdatedSecs}s ago</span>
              </span>
            </>
          )}
        </div>

        {/* Explicit Demo Telemetry Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-amber-50/95 backdrop-blur-md border border-amber-200 text-amber-900 text-[11px] font-bold shadow-2xs">
          <Sparkles className="w-3 h-3 text-amber-600" />
          <span>REAL-TIME DEMO SIMULATION</span>
        </div>

        {/* Demo Simulator Pause/Resume Toggle */}
        <button
          onClick={toggleGpsSimulator}
          title={isSimulatingGps ? 'Click to pause simulated demo bus movement' : 'Click to resume demo bus movement'}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md hover:bg-gray-50 border border-campus-border text-campus-text text-[11px] font-bold shadow-2xs transition active:scale-95"
        >
          <RotateCcw className={`w-3 h-3 text-campus-primary ${isSimulatingGps ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
          <span>{isSimulatingGps ? 'Simulating' : 'Paused'}</span>
        </button>
      </div>

      {/* 3. Offline / Tile Error Fallback Notice */}
      {(isOffline || tileErrorCount > 3) && (
        <div className="absolute top-14 left-3 right-3 sm:right-auto sm:max-w-md z-20 bg-white/95 backdrop-blur-md border border-amber-200 rounded-2xl p-3 shadow-card animate-fade-in text-xs pointer-events-auto">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2">
              <WifiOff className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-campus-text">
                  {isOffline ? 'Network Offline' : 'Map Tiles Temporarily Unavailable'}
                </p>
                <p className="text-campus-muted text-[11px] mt-0.5 leading-relaxed">
                  OpenStreetMap tile connection is limited. Stop markers, route paths, and simulated bus telemetry continue working normally.
                </p>
              </div>
            </div>
            <button
              onClick={handleRetryTiles}
              className="p-1.5 rounded-lg text-campus-primary hover:bg-campus-primary-light transition flex-shrink-0"
              title="Retry tile loading"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 4. Bottom-Right Floating Controls (Zoom, Recenter, Fit, Fullscreen) */}
      {showControls && (
        <div className="absolute bottom-3 right-3 z-10 flex flex-col items-end gap-2 pointer-events-auto">
          {/* Zoom In & Zoom Out Buttons */}
          <div className="flex flex-col bg-white/95 backdrop-blur-md rounded-2xl border border-campus-border shadow-card overflow-hidden">
            <button
              onClick={handleZoomIn}
              title="Zoom in"
              className="p-2.5 text-campus-text hover:bg-campus-primary-light hover:text-campus-primary transition active:scale-95 border-b border-campus-border"
              aria-label="Zoom in"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              onClick={handleZoomOut}
              title="Zoom out"
              className="p-2.5 text-campus-text hover:bg-campus-primary-light hover:text-campus-primary transition active:scale-95"
              aria-label="Zoom out"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Fit Full Route Bounds */}
            <button
              onClick={fitRouteBounds}
              title="Fit Entire Route to Screen"
              className="p-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-campus-border shadow-card hover:bg-campus-primary-light text-campus-text hover:text-campus-primary transition active:scale-95"
              aria-label="Fit route"
            >
              <Layers className="w-4 h-4" />
            </button>

            {/* Recenter on Bus */}
            <button
              onClick={recenterOnBus}
              title="Center on Live Bus"
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-campus-border shadow-card hover:bg-campus-primary-light text-campus-primary text-xs font-bold transition active:scale-95"
              aria-label="Recenter on bus"
            >
              <Navigation className="w-4 h-4 text-campus-primary" />
              <span className="hidden sm:inline">Center Bus</span>
            </button>

            {/* Fullscreen / Expanded Toggle */}
            {onToggleExpand && (
              <button
                onClick={onToggleExpand}
                title={isExpanded ? 'Collapse Map' : 'Expand Fullscreen Map'}
                className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-campus-border shadow-card hover:bg-gray-50 text-campus-text text-xs font-semibold transition active:scale-95"
                aria-label="Toggle fullscreen"
              >
                {isExpanded ? (
                  <>
                    <Minimize2 className="w-4 h-4 text-campus-muted" />
                    <span className="hidden sm:inline">Collapse</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-4 h-4 text-campus-muted" />
                    <span className="hidden sm:inline">Expand</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}

      {/* 5. Bottom-Left Route Mini Details */}
      <div className="absolute bottom-3 left-3 z-10 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-campus-border shadow-subtle text-xs pointer-events-auto">
        <span className="w-2.5 h-2.5 rounded-full bg-campus-primary"></span>
        <span className="font-semibold text-campus-text">{selectedRoute?.route_name}</span>
        <span className="text-campus-muted">&middot;</span>
        <span className="text-campus-muted">{selectedRoute?.stops.length || 0} stops</span>
      </div>
    </div>
  );
};
