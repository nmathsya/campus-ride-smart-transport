import React, { useState } from 'react';
import { useTransport } from '../../context/TransportContext';
import { X, Calendar, Clock, Bus, CheckCircle2, AlertCircle } from 'lucide-react';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({ isOpen, onClose }) => {
  const { routes, selectedRoute } = useTransport();
  const [activeTab, setActiveTab] = useState<'weekday' | 'saturday'>('weekday');

  if (!isOpen) return null;

  const currentRoute = selectedRoute || routes[0];

  const weekdayTimes = [
    { time: '07:30 AM', bus: 'Bus 04', status: 'Departed' },
    { time: '08:15 AM', bus: 'Bus 08', status: 'Departed' },
    { time: '08:42 AM', bus: 'Bus 12', status: 'Approaching (Demo)', isNext: true },
    { time: '09:15 AM', bus: 'Bus 04', status: 'Scheduled' },
    { time: '10:00 AM', bus: 'Bus 10', status: 'Scheduled' },
    { time: '11:30 AM', bus: 'Bus 12', status: 'Scheduled' },
    { time: '01:15 PM', bus: 'Bus 04', status: 'Scheduled' },
    { time: '03:30 PM', bus: 'Bus 08', status: 'Scheduled' },
    { time: '05:15 PM', bus: 'Bus 12', status: 'Peak Evening' },
    { time: '06:30 PM', bus: 'Bus 04', status: 'Scheduled' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-lg bg-white rounded-card-lg border border-campus-border shadow-modal overflow-hidden p-6 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-campus-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-amber-700">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-campus-text">Campus Bus Schedule</h3>
              <p className="text-[11px] text-campus-muted">{currentRoute?.route_name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-campus-muted hover:text-campus-text hover:bg-gray-100 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Operating Days Toggle */}
        <div className="mt-4 flex items-center bg-campus-bg p-1 rounded-xl border border-campus-border text-xs">
          <button
            onClick={() => setActiveTab('weekday')}
            className={`flex-1 py-1.5 rounded-lg font-semibold transition ${
              activeTab === 'weekday'
                ? 'bg-white text-campus-text shadow-sm'
                : 'text-campus-muted hover:text-campus-text'
            }`}
          >
            Monday – Friday Regular
          </button>
          <button
            onClick={() => setActiveTab('saturday')}
            className={`flex-1 py-1.5 rounded-lg font-semibold transition ${
              activeTab === 'saturday'
                ? 'bg-white text-campus-text shadow-sm'
                : 'text-campus-muted hover:text-campus-text'
            }`}
          >
            Saturday Reduced Service
          </button>
        </div>

        {/* Timetable List */}
        <div className="mt-4 space-y-2 overflow-y-auto pr-1 flex-1">
          {weekdayTimes.map((item, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-xl border flex items-center justify-between text-xs transition ${
                item.isNext
                  ? 'bg-campus-primary-light border-campus-primary/30 ring-1 ring-campus-primary/20'
                  : 'bg-white border-campus-border'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 font-bold text-sm text-campus-text">
                  <Clock className="w-3.5 h-3.5 text-campus-primary" />
                  <span>{item.time}</span>
                </div>
                <span className="text-campus-muted">&middot;</span>
                <span className="font-semibold text-campus-text">{item.bus}</span>
              </div>

              <div>
                {item.isNext ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-campus-mint-light text-campus-mint-dark">
                    <span className="w-1.5 h-1.5 rounded-full bg-campus-mint mint-live-pulse" />
                    NEXT BUS (~7m)
                  </span>
                ) : (
                  <span className={`text-[11px] font-medium ${
                    item.status === 'Departed' ? 'text-gray-400' : 'text-campus-muted'
                  }`}>
                    {item.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-campus-border flex justify-between items-center text-xs text-campus-muted">
          <span>Frequency: Every 15-20 mins in peak hours</span>
          <button
            onClick={onClose}
            className="py-1.5 px-4 rounded-xl bg-campus-primary text-white font-semibold hover:bg-campus-primary-hover transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
