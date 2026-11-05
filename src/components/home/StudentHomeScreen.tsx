import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTransport } from '../../context/TransportContext';
import { DemoNoticeBanner } from '../common/DemoNoticeBanner';
import { BusArrivalCard } from './BusArrivalCard';
import { QuickActions } from './QuickActions';
import { CampusMapSection } from './CampusMapSection';
import { TeamSection } from './TeamSection';
import { BusPassModal } from './BusPassModal';
import { RoutesModal } from './RoutesModal';
import { ScheduleModal } from './ScheduleModal';
import { 
  Bell, 
  Sparkles, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  AlertCircle, 
  Info,
  Calendar,
  Bus,
  ShieldCheck
} from 'lucide-react';

export const StudentHomeScreen: React.FC = () => {
  const { user, studentData } = useAuth();
  const { announcements, incidents, createIncident, clearResolvedIncident, selectedRoute, trackedBusLocation } = useTransport();

  const [activeModal, setActiveModal] = useState<'pass' | 'routes' | 'schedule' | null>(null);
  const [showSosConfirm, setShowSosConfirm] = useState(false);
  const [showClearSosConfirm, setShowClearSosConfirm] = useState(false);
  const [sosMessage, setSosMessage] = useState<string | null>(null);
  const [hideClearedSos, setHideClearedSos] = useState(false);
  const mySosIncidents = incidents.filter((incident) => incident.category === 'sos' && incident.reporter_id === user?.id);
  const currentSos = hideClearedSos ? undefined : mySosIncidents[0];
  const activeSos = currentSos && (currentSos.status === 'open' || currentSos.status === 'investigating');

  const handleQuickAction = (actionId: 'track' | 'routes' | 'pass' | 'schedule') => {
    if (actionId === 'track') {
      // Smooth scroll to map section
      const mapElem = document.getElementById('campus-map-section');
      if (mapElem) {
        mapElem.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (actionId === 'routes') {
      setActiveModal('routes');
    } else if (actionId === 'pass') {
      setActiveModal('pass');
    } else if (actionId === 'schedule') {
      setActiveModal('schedule');
    }
  };

  const handleTrackOnMap = () => {
    const mapElem = document.getElementById('campus-map-section');
    if (mapElem) {
      mapElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSendSos = () => {
    if (activeSos || !user) return;
    const created = createIncident({
      reporter_id: user.id,
      reporter_name: user.full_name,
      reporter_role: 'student',
      category: 'sos',
      priority: 'critical',
      description: `Simulated SOS alert from the student dashboard. Demo bus: ${trackedBusLocation?.bus_number || 'Bus 12'}. This prototype alert does not contact emergency services.`,
      bus_id: trackedBusLocation?.vehicle_id,
      bus_number: trackedBusLocation?.bus_number || 'Bus 12',
      route_id: selectedRoute?.id,
      route_name: selectedRoute?.route_name || 'Proposed Demo Route A',
      latitude: trackedBusLocation?.latitude,
      longitude: trackedBusLocation?.longitude,
    });
    setHideClearedSos(false);
    setShowSosConfirm(false);
    setSosMessage(`Demo SOS ${created.reference_number} sent to the Driver and Transport Admin dashboards.`);
  };

  const handleClearResolvedSos = () => {
    if (!currentSos || currentSos.status !== 'resolved') return;
    const cleared = clearResolvedIncident(currentSos.id);
    if (cleared) {
      setHideClearedSos(true);
      setShowClearSosConfirm(false);
      setSosMessage(`Resolved demo alert ${currentSos.reference_number} was cleared from the shared dashboards. You can send a new SOS now.`);
    }
  };

  const todayDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  }).format(new Date());

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12">
      {/* 1. Transparent Demonstration Mode Banner */}
      <DemoNoticeBanner />

      <section className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 sm:p-5 shadow-subtle" aria-label="Simulated SOS emergency workflow">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2"><AlertCircle className="w-5 h-5 text-red-600" /><h2 className="font-extrabold text-red-900">SOS Emergency · Demo Workflow</h2></div>
            <p className="text-xs text-red-800/80 mt-1">Creates a simulated incident for this prototype only. It does not contact police, guardians, emergency services or mobile phones.</p>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2"><button type="button" disabled={Boolean(activeSos)} onClick={() => setShowSosConfirm(true)} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-600 text-white text-sm font-extrabold shadow-lg shadow-red-600/20 hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-300 whitespace-nowrap"><AlertCircle className="w-4 h-4" />{activeSos ? 'SOS Active' : 'SOS Emergency'}</button>{currentSos?.status === 'resolved' && <button type="button" onClick={() => setShowClearSosConfirm(true)} className="inline-flex items-center justify-center px-4 py-3 rounded-xl border border-red-300 bg-white text-red-700 text-xs font-extrabold hover:bg-red-100 whitespace-nowrap">Clear Resolved Alert</button>}</div>
        </div>
        {currentSos && <div className="mt-3 rounded-xl bg-white/80 border border-red-200 px-3 py-2 text-xs text-red-900"><strong>{currentSos.reference_number}</strong> · Status: <strong className="uppercase">{currentSos.status}</strong> · {currentSos.status === 'resolved' ? 'Resolved by a demo operator.' : 'Visible to Driver and Transport Admin.'}</div>}
        {sosMessage && <div role="status" className="mt-3 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800">{sosMessage}</div>}
      </section>

      {showSosConfirm && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"><div className="fixed inset-0" onClick={() => setShowSosConfirm(false)} /><div role="dialog" aria-modal="true" className="relative z-10 w-full max-w-md rounded-2xl bg-white border border-red-200 shadow-modal p-6"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center"><AlertCircle className="w-5 h-5" /></div><div><h3 className="font-extrabold text-lg">Send demo SOS alert?</h3><p className="text-xs text-campus-muted mt-1">This will create a simulated critical incident.</p></div></div><p className="text-sm text-campus-text mt-5 leading-relaxed">The alert will appear immediately in the Driver and Transport Admin dashboards with the current demo bus and proposed route details.</p><div className="flex justify-end gap-2 mt-6"><button type="button" onClick={() => setShowSosConfirm(false)} className="px-4 py-2.5 rounded-xl border border-campus-border text-xs font-bold text-campus-text hover:bg-campus-bg">Cancel</button><button type="button" onClick={handleSendSos} className="px-4 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700">Send SOS</button></div></div></div>}
      {showClearSosConfirm && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"><div className="fixed inset-0" onClick={() => setShowClearSosConfirm(false)} /><div role="dialog" aria-modal="true" className="relative z-10 w-full max-w-md rounded-2xl bg-white border border-red-200 shadow-modal p-6"><h3 className="font-extrabold text-lg text-campus-text">Clear resolved demo alert?</h3><p className="text-sm text-campus-muted mt-3 leading-relaxed">This removes the resolved SOS incident from the shared prototype dashboards and enables a fresh test alert. Open or acknowledged alerts cannot be cleared.</p><div className="flex justify-end gap-2 mt-6"><button type="button" onClick={() => setShowClearSosConfirm(false)} className="px-4 py-2.5 rounded-xl border border-campus-border text-xs font-bold text-campus-text hover:bg-campus-bg">Cancel</button><button type="button" onClick={handleClearResolvedSos} className="px-4 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700">Clear Resolved Alert</button></div></div></div>}

      {/* 2. Student Greeting & Quick Status Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-campus-text tracking-tight">
              Hello, {user?.full_name?.split(' ')[0] || 'Mathsya'} 👋
            </h1>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-campus-mint-light text-campus-mint-dark">
              <span className="w-1.5 h-1.5 rounded-full bg-campus-mint mint-live-pulse" />
              Active Pass
            </span>
          </div>
          <p className="text-xs sm:text-sm text-campus-muted mt-1">
            {todayDate} &middot; Regular Campus Transit Schedule in effect
          </p>
        </div>

        {/* Quick Student Badge */}
        <div className="flex items-center gap-2 self-start sm:self-center">
          <div className="px-3 py-1.5 rounded-xl bg-white border border-campus-border text-xs text-campus-muted shadow-subtle flex items-center gap-2">
            <span className="font-semibold text-campus-text">{studentData?.department || 'Student profile'}</span>
            <span>&middot;</span>
            <span className="text-campus-primary font-semibold">Student ID not provided</span>
          </div>
        </div>
      </div>

      {/* 3. Primary Bus Arrival Information Card */}
      <section aria-label="Upcoming Bus Arrival">
        <BusArrivalCard 
          onTrackOnMap={handleTrackOnMap}
          onOpenSchedule={() => setActiveModal('schedule')}
        />
      </section>

      {/* 4. Quick Actions Grid (Track Bus, Routes, Bus Pass, Schedule) */}
      <section aria-label="Quick Actions">
        <QuickActions onActionClick={handleQuickAction} />
      </section>

      {/* 5. Map Section Designed for Future Real Map Integration */}
      <section id="campus-map-section" aria-label="Campus Transit Map">
        <CampusMapSection />
      </section>

      <TeamSection />

      {/* 6. Campus Transit Service Bulletins & Announcements */}
      <section aria-label="Transit Announcements" className="my-6">
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-campus-text">Campus Service Bulletins</h2>
            <span className="text-[11px] font-semibold text-campus-primary bg-campus-primary-light px-2 py-0.5 rounded-full">
              Demo Updates
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <div className="bg-campus-card rounded-card border border-campus-border p-4 shadow-subtle flex items-start gap-3">
            <div className="p-2 rounded-xl bg-blue-50 text-campus-primary flex-shrink-0 mt-0.5">
              <Bus className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-xs sm:text-sm text-campus-text">Illustrative Corridor Frequency</h3>
                <span className="text-[10px] font-semibold px-2 py-0.2 rounded-full bg-blue-100/60 text-blue-800">
                  Demo
                </span>
              </div>
              <p className="text-xs text-campus-muted mt-1 leading-relaxed">
                This sample bulletin demonstrates how a campus transit update could appear once an operations feed is connected. It is not a live service claim.
              </p>
              <span className="text-[10px] text-campus-muted/80 mt-2 block">Demonstration content</span>
            </div>
          </div>

          <div className="bg-campus-card rounded-card border border-campus-border p-4 shadow-subtle flex items-start gap-3">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700 flex-shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-xs sm:text-sm text-campus-text">Transit Notice Example</h3>
                <span className="text-[10px] font-semibold px-2 py-0.2 rounded-full bg-amber-100 text-amber-800">
                  Demo
                </span>
              </div>
              <p className="text-xs text-campus-muted mt-1 leading-relaxed">
                No real college route, stop closure, or service alert is being claimed here. Connect an operations feed before publishing live notices.
              </p>
              <span className="text-[10px] text-campus-muted/80 mt-2 block">Demonstration content</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Modals */}
      <BusPassModal 
        isOpen={activeModal === 'pass'} 
        onClose={() => setActiveModal(null)} 
      />
      <RoutesModal 
        isOpen={activeModal === 'routes'} 
        onClose={() => setActiveModal(null)} 
      />
      <ScheduleModal 
        isOpen={activeModal === 'schedule'} 
        onClose={() => setActiveModal(null)} 
      />
    </main>
  );
};
