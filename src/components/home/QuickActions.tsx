import React from 'react';
import { Navigation, Milestone, QrCode, Calendar, ArrowUpRight } from 'lucide-react';

interface QuickActionsProps {
  onActionClick: (actionId: 'track' | 'routes' | 'pass' | 'schedule') => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ onActionClick }) => {
  const actions = [
    {
      id: 'track' as const,
      title: 'Track Bus',
      subtitle: 'Live map & GPS radar',
      icon: Navigation,
      badge: 'Live Demo',
      colorClass: 'text-campus-primary bg-campus-primary-light border-campus-primary/20',
      badgeColor: 'bg-campus-mint-light text-campus-mint-dark',
    },
    {
      id: 'routes' as const,
      title: 'Routes',
      subtitle: '4 active campus lines',
      icon: Milestone,
      badge: '4 Corridors',
      colorClass: 'text-emerald-600 bg-emerald-50 border-emerald-200/60',
      badgeColor: 'bg-emerald-100 text-emerald-800',
    },
    {
      id: 'pass' as const,
      title: 'Bus Pass',
      subtitle: 'Digital QR & RFID verification',
      icon: QrCode,
      badge: 'Active ID',
      colorClass: 'text-indigo-600 bg-indigo-50 border-indigo-200/60',
      badgeColor: 'bg-indigo-100 text-indigo-800',
    },
    {
      id: 'schedule' as const,
      title: 'Schedule',
      subtitle: 'Daily departures & peak times',
      icon: Calendar,
      badge: 'Weekday / Sat',
      colorClass: 'text-amber-600 bg-amber-50 border-amber-200/60',
      badgeColor: 'bg-amber-100 text-amber-800',
    },
  ];

  return (
    <div className="my-6">
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="text-base font-bold text-campus-text">Quick Actions</h2>
        <span className="text-xs text-campus-muted font-medium">Smart Mobility Services</span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.id}
              onClick={() => onActionClick(act.id)}
              className="group relative text-left bg-campus-card rounded-card border border-campus-border p-4 shadow-subtle hover:shadow-card hover:border-campus-primary/30 transition-all duration-200 active:scale-[0.98] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${act.colorClass} transition-transform group-hover:scale-105`}>
                    <Icon className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${act.badgeColor}`}>
                    {act.badge}
                  </span>
                </div>

                <div className="font-bold text-sm sm:text-base text-campus-text group-hover:text-campus-primary transition-colors">
                  {act.title}
                </div>
                <p className="text-xs text-campus-muted mt-0.5 line-clamp-1">
                  {act.subtitle}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-campus-border/60 flex items-center justify-between text-[11px] font-semibold text-campus-muted group-hover:text-campus-primary transition-colors">
                <span>Open Service</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
