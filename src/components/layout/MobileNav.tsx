import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  GraduationCap,
  Timer,
  MoreHorizontal
} from 'lucide-react';

export const MobileNav: React.FC = () => {
  const { activeTab, setActiveTab, openQuickAdd } = useApp();

  const primaryTabs = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'academics', label: 'Academics', icon: GraduationCap },
    { id: 'focus', label: 'Focus', icon: Timer },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass-panel border-t border-slate-800/80 px-2 py-1.5 flex items-center justify-around">
      {primaryTabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
              isActive ? 'text-indigo-400 font-semibold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
            <span className="text-[10px]">{tab.label}</span>
          </button>
        );
      })}

      <button
        onClick={() => openQuickAdd('task')}
        className="flex flex-col items-center justify-center py-1 px-3 rounded-xl text-slate-400 hover:text-slate-200"
      >
        <MoreHorizontal className="w-5 h-5 mb-0.5" />
        <span className="text-[10px]">More</span>
      </button>
    </nav>
  );
};
