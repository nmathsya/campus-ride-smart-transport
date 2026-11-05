import React from 'react';
import { useTransport } from '../../context/TransportContext';
import { X, Milestone, MapPin, Clock, ArrowRight, Check } from 'lucide-react';

interface RoutesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RoutesModal: React.FC<RoutesModalProps> = ({ isOpen, onClose }) => {
  const { routes, selectedRouteId, setSelectedRouteId } = useTransport();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-lg bg-white rounded-card-lg border border-campus-border shadow-modal overflow-hidden p-6 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-campus-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-campus-mint-light flex items-center justify-center text-campus-mint-dark">
              <Milestone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-campus-text">Campus Transit Routes</h3>
              <p className="text-[11px] text-campus-muted">Select an active line to inspect stops and track</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-campus-muted hover:text-campus-text hover:bg-gray-100 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Routes List */}
        <div className="mt-4 space-y-3 overflow-y-auto pr-1 flex-1">
          {routes.map((route) => {
            const isSelected = selectedRouteId === route.id;
            return (
              <div
                key={route.id}
                onClick={() => setSelectedRouteId(route.id)}
                className={`p-4 rounded-2xl border transition cursor-pointer ${
                  isSelected
                    ? 'border-campus-primary bg-campus-primary-light/50 shadow-subtle ring-1 ring-campus-primary/30'
                    : 'border-campus-border bg-white hover:border-campus-primary/30 hover:bg-campus-bg/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span 
                      className="w-3 h-3 rounded-full flex-shrink-0" 
                      style={{ backgroundColor: route.color || '#3563F6' }} 
                    />
                    <span className="font-bold text-sm text-campus-text">{route.route_number}</span>
                    <span className="text-xs font-semibold text-campus-muted">&middot;</span>
                    <span className="text-xs font-semibold text-campus-text">{route.route_name}</span>
                  </div>

                  {isSelected && (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-campus-primary">
                      <Check className="w-3.5 h-3.5" />
                      Active
                    </span>
                  )}
                </div>

                <p className="text-xs text-campus-muted mt-1.5 line-clamp-1">
                  {route.description}
                </p>

                {/* Origin to Destination */}
                <div className="mt-3 pt-2.5 border-t border-campus-border/60 flex items-center justify-between text-xs text-campus-muted">
                  <div className="flex items-center gap-1.5 truncate max-w-[70%]">
                    <span className="font-medium text-campus-text truncate">{route.origin}</span>
                    <ArrowRight className="w-3 h-3 flex-shrink-0 text-campus-muted" />
                    <span className="font-medium text-campus-text truncate">{route.destination}</span>
                  </div>

                  <div className="flex items-center gap-1 text-campus-text font-semibold flex-shrink-0">
                    <Clock className="w-3 h-3 text-campus-primary" />
                    <span>~{route.estimated_duration_mins}m</span>
                  </div>
                </div>

                {/* Stops pill preview */}
                <div className="mt-2.5 flex flex-wrap gap-1 text-[10px]">
                  {route.stops.slice(0, 4).map((s, idx) => (
                    <span key={s.id} className="px-2 py-0.5 rounded-md bg-white border border-campus-border text-campus-muted">
                      {idx + 1}. {s.stop_name}
                    </span>
                  ))}
                  {route.stops.length > 4 && (
                    <span className="px-2 py-0.5 rounded-md bg-white border border-campus-border text-campus-muted font-semibold">
                      +{route.stops.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-campus-border flex justify-end">
          <button
            onClick={onClose}
            className="w-full sm:w-auto py-2 px-5 rounded-xl bg-campus-primary text-white text-xs font-semibold hover:bg-campus-primary-hover transition"
          >
            Apply Route Selection
          </button>
        </div>
      </div>
    </div>
  );
};
