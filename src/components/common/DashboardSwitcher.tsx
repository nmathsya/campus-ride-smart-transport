import React from 'react';
import { Bus, ShieldAlert, UserRound, Wrench } from 'lucide-react';

export type DashboardRole = 'student' | 'driver' | 'admin' | 'fleet';

interface DashboardSwitcherProps {
  role: DashboardRole;
  onChange: (role: DashboardRole) => void;
}

const roles: Array<{ id: DashboardRole; label: string; icon: React.ReactNode }> = [
  { id: 'student', label: 'Student', icon: <UserRound className="w-3.5 h-3.5" /> },
  { id: 'driver', label: 'Driver', icon: <Bus className="w-3.5 h-3.5" /> },
  { id: 'admin', label: 'Transport Admin', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
  { id: 'fleet', label: 'Fleet / Management', icon: <Wrench className="w-3.5 h-3.5" /> },
];

export const DashboardSwitcher: React.FC<DashboardSwitcherProps> = ({ role, onChange }) => (
  <div className="sticky top-[73px] z-30 border-b border-campus-border bg-[#F8F7F2]/95 backdrop-blur-md px-4 lg:px-8 py-2">
    <div className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto">
      <span className="text-[10px] uppercase tracking-[0.16em] font-bold text-campus-muted whitespace-nowrap mr-1">Demo dashboard</span>
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white border border-campus-border shadow-subtle min-w-max">
        {roles.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            aria-pressed={role === item.id}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
              role === item.id
                ? 'bg-campus-primary text-white shadow-primary-glow'
                : 'text-campus-muted hover:text-campus-text hover:bg-campus-bg'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>
    </div>
  </div>
);
