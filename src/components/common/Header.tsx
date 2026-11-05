import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTransport } from '../../context/TransportContext';
import { Bell, Bus, CheckCircle2, LogOut, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenNotifications?: () => void;
  onOpenPass?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenNotifications,
  onOpenPass,
}) => {
  const { user, studentData, logout } = useAuth();
  const { unreadNotificationsCount } = useTransport();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const firstName = user?.full_name?.split(' ')[0] || 'Mathsya';
  const roleLabel = user?.role === 'driver' ? 'Driver' : user?.role === 'admin' ? 'Transport Admin' : user?.role === 'staff' ? 'Fleet / Management' : 'Verified Student';
  const initials = user?.role === 'student' ? 'MN' : (user?.full_name || roleLabel).split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  const profileSubtitle = user?.role === 'student' ? (studentData?.student_id || 'Student ID not provided') : roleLabel;

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F2]/90 backdrop-blur-md border-b border-campus-border px-4 lg:px-8 py-3 transition-all">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        {/* Left: Branding & Student Greeting */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-campus-primary flex items-center justify-center text-white shadow-primary-glow flex-shrink-0 transition-transform hover:scale-105">
            <Bus className="w-5 h-5 text-white stroke-[2.2]" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-campus-text">CAMPUS RIDE</span>
              <span className="hidden xs:inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-campus-secondary text-campus-primary border border-campus-primary/10">
                <Sparkles className="w-2.5 h-2.5" />
                Smart Mobility
              </span>
            </div>
            <div className="text-xs text-campus-muted flex items-center gap-1.5 mt-0.5">
              <span>
                {getGreeting()}, <strong className="text-campus-text font-semibold">{firstName}</strong>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-campus-mint-dark bg-campus-mint-light px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3 text-campus-mint" />
                {roleLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Right Actions: Notification bell & Student Profile pill */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Notification Bell */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2.5 rounded-xl bg-white border border-campus-border hover:border-campus-primary/30 text-campus-text shadow-subtle transition active:scale-95"
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4 text-campus-text" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-campus-primary text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white animate-pulse">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* Student Profile Quick Pill */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 p-1.5 pl-2.5 rounded-xl bg-white border border-campus-border hover:border-campus-primary/40 shadow-subtle transition active:scale-95"
            >
              <div className="text-right hidden md:block">
                <div className="text-xs font-bold text-campus-text">{user?.full_name || 'Mathsya N'}</div>
                <div className="text-[10px] text-campus-muted">{profileSubtitle}</div>
              </div>
              <div className="w-8 h-8 rounded-lg bg-campus-primary text-white flex items-center justify-center text-[11px] font-extrabold ring-1 ring-campus-border" aria-label="Mathsya N initials avatar">
                {initials}
              </div>
            </button>

            {/* Profile Dropdown */}
            {showProfileMenu && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setShowProfileMenu(false)} />
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-campus-border shadow-card z-40 p-3 animate-fade-in">
                  <div className="flex items-center gap-3 pb-3 border-b border-campus-border">
                    <div className="w-10 h-10 rounded-xl bg-campus-primary text-white flex items-center justify-center text-xs font-extrabold" aria-label="Mathsya N initials avatar">
                      {initials}
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-bold text-campus-text truncate">{user?.full_name || 'Mathsya N'}</p>
                      <p className="text-xs text-campus-muted truncate">{user?.email || 'student@campus.edu'}</p>
                      <span className="inline-block mt-1 text-[10px] font-semibold text-campus-mint-dark bg-campus-mint-light px-2 py-0.5 rounded-full">
                        {profileSubtitle}
                      </span>
                    </div>
                  </div>

                  {user?.role === 'student' && <div className="py-2 space-y-1 text-xs">
                    <div className="flex justify-between py-1 text-campus-muted">
                      <span>Department:</span>
                      <span className="font-medium text-campus-text">{studentData?.department || 'Student profile'}</span>
                    </div>
                    <div className="flex justify-between py-1 text-campus-muted">
                      <span>Batch:</span>
                      <span className="font-medium text-campus-text">{studentData?.batch || 'Not provided'}</span>
                    </div>
                    <div className="flex justify-between py-1 text-campus-muted">
                      <span>Pass Status:</span>
                      <span className="font-semibold text-campus-mint-dark">Active Semester Pass</span>
                    </div>
                  </div>}

                  {user?.role === 'student' && onOpenPass && (
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        onOpenPass();
                      }}
                      className="w-full mt-2 py-2 px-3 rounded-xl bg-campus-primary text-white text-xs font-semibold hover:bg-campus-primary-hover transition text-center shadow-primary-glow"
                    >
                      View Digital ID & Bus Pass
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      logout();
                    }}
                    className="w-full mt-2 py-2 px-3 rounded-xl border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-50 transition flex items-center justify-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
