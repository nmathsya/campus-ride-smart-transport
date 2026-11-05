import React from 'react';
import { Home, Navigation, Milestone, QrCode, Calendar } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onSelectTab: (tab: 'home' | 'track' | 'routes' | 'pass' | 'schedule') => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  const tabs = [
    { id: 'home' as const, label: 'Home', icon: Home },
    { id: 'track' as const, label: 'Track', icon: Navigation },
    { id: 'routes' as const, label: 'Routes', icon: Milestone },
    { id: 'pass' as const, label: 'Pass', icon: QrCode },
    { id: 'schedule' as const, label: 'Schedule', icon: Calendar },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-campus-border px-2 py-1 shadow-card pb-safe">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-150 active:scale-90 ${
                isActive
                  ? 'text-campus-primary font-bold'
                  : 'text-campus-muted hover:text-campus-text font-medium'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-campus-primary" />
                )}
              </div>
              <span className="text-[10px] mt-1">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
