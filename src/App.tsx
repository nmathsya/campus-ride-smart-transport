import React, { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TransportProvider } from './context/TransportContext';
import { Header } from './components/common/Header';
import { BottomNav } from './components/common/BottomNav';
import { StudentHomeScreen } from './components/home/StudentHomeScreen';
import { DashboardRole, DashboardSwitcher } from './components/common/DashboardSwitcher';
import { StakeholderDashboard } from './components/operations/StakeholderDashboard';
import { BusPassModal } from './components/home/BusPassModal';
import { RoutesModal } from './components/home/RoutesModal';
import { ScheduleModal } from './components/home/ScheduleModal';
import { LoginPage } from './components/auth/LoginPage';
import { Bell, X, CheckCircle2, AlertCircle } from 'lucide-react';

const AppContent: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [dashboardRole, setDashboardRole] = useState<DashboardRole>('student');
  const [activeTab, setActiveTab] = useState<'home' | 'track' | 'routes' | 'pass' | 'schedule'>('home');
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [showPassModal, setShowPassModal] = useState(false);
  const [showRoutesModal, setShowRoutesModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  useEffect(() => {
    if (user?.role === 'driver') setDashboardRole('driver');
    else if (user?.role === 'admin') setDashboardRole('admin');
    else if (user?.role === 'staff') setDashboardRole('fleet');
    else if (user?.role === 'student') setDashboardRole('student');
  }, [user?.id, user?.role]);

  const handleSelectTab = (tab: 'home' | 'track' | 'routes' | 'pass' | 'schedule') => {
    setActiveTab(tab);
    if (tab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'track') {
      const mapElem = document.getElementById('campus-map-section');
      if (mapElem) {
        mapElem.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (tab === 'routes') {
      setShowRoutesModal(true);
    } else if (tab === 'pass') {
      setShowPassModal(true);
    } else if (tab === 'schedule') {
      setShowScheduleModal(true);
    }
  };

  if (!isAuthenticated) return <LoginPage />;

  return (
    <div className="min-h-screen bg-campus-bg text-campus-text flex flex-col selection:bg-campus-secondary selection:text-campus-primary">
      {/* Top Application Header */}
      <Header
        onOpenNotifications={() => setShowNotificationsModal(true)}
        onOpenPass={() => setShowPassModal(true)}
      />

      <DashboardSwitcher role={dashboardRole} onChange={setDashboardRole} />

      {/* Main Content Area */}
      <div className="flex-1">
        {dashboardRole === 'student' ? <StudentHomeScreen /> : <StakeholderDashboard role={dashboardRole} />}
      </div>

      {/* Clean Bottom Navigation Bar on Mobile */}
      <BottomNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
      />

      {/* Notifications Drawer / Modal */}
      {showNotificationsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="fixed inset-0" onClick={() => setShowNotificationsModal(false)} />
          <div className="relative z-10 w-full max-w-md bg-white rounded-card-lg border border-campus-border shadow-modal overflow-hidden p-6">
            <div className="flex items-center justify-between pb-3 border-b border-campus-border">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-campus-primary" />
                <h3 className="font-bold text-base text-campus-text">Transit Notifications</h3>
              </div>
              <button
                onClick={() => setShowNotificationsModal(false)}
                className="p-1.5 rounded-lg text-campus-muted hover:text-campus-text hover:bg-gray-100 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="p-3 rounded-xl bg-campus-primary-light border border-campus-primary/20 text-xs">
                <div className="flex items-center justify-between font-bold text-campus-primary">
                  <span>Demo Bus 12 Approaching Demo Stop #3</span>
                  <span className="text-[10px] text-campus-muted">2 mins ago</span>
                </div>
                <p className="text-campus-text mt-1">
                  Demonstration Bus 12 is roughly 1.4 km from the illustrative boarding stop. This is simulated telemetry, not a live location.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-gray-50 border border-campus-border text-xs">
                <div className="flex items-center justify-between font-semibold text-campus-text">
                  <span>Semester Pass Validated</span>
                  <span className="text-[10px] text-campus-muted">Yesterday</span>
                </div>
                <p className="text-campus-muted mt-1">
                  Your demonstration student pass has been confirmed for the proposed demo corridors. No student ID is stored in this preview.
                </p>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-campus-border flex justify-end">
              <button
                onClick={() => setShowNotificationsModal(false)}
                className="py-1.5 px-4 rounded-xl bg-campus-primary text-white text-xs font-semibold hover:bg-campus-primary-hover transition"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Modals for Bottom Nav & Header */}
      <BusPassModal
        isOpen={showPassModal}
        onClose={() => {
          setShowPassModal(false);
          setActiveTab('home');
        }}
      />
      <RoutesModal
        isOpen={showRoutesModal}
        onClose={() => {
          setShowRoutesModal(false);
          setActiveTab('home');
        }}
      />
      <ScheduleModal
        isOpen={showScheduleModal}
        onClose={() => {
          setShowScheduleModal(false);
          setActiveTab('home');
        }}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <TransportProvider>
        <AppContent />
      </TransportProvider>
    </AuthProvider>
  );
};

export default App;
