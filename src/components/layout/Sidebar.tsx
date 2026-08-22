import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  GraduationCap,
  Award,
  Activity,
  Wallet,
  Timer,
  BarChart3,
  User,
  Settings,
  Sparkles
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    tasks,
    assessments,
    activeFocusState,
    setIsAIDrawerOpen
  } = useApp();

  const pendingTasksCount = tasks.filter(t => t.status !== 'completed').length;
  const pendingDeadlinesCount = assessments.filter(a => a.status === 'pending').length;

  const navItems = [
    { id: 'dashboard', label: 'Home Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'Tasks & Projects', icon: CheckSquare, badge: pendingTasksCount > 0 ? pendingTasksCount : undefined },
    { id: 'calendar', label: 'Calendar & Schedule', icon: Calendar },
    { id: 'academics', label: 'Courses & Exams', icon: GraduationCap, badge: pendingDeadlinesCount > 0 ? pendingDeadlinesCount : undefined },
    { id: 'grades', label: 'Grades & GPA', icon: Award },
    { id: 'habits', label: 'Habits & Fitness', icon: Activity },
    { id: 'finance', label: 'Personal Finance', icon: Wallet },
    { id: 'focus', label: 'Focus & Anti-Doomscroll', icon: Timer, isHighlight: activeFocusState.isRunning },
    { id: 'analytics', label: 'Insights & Balance', icon: BarChart3 },
  ];

  const secondaryNavItems = [
    { id: 'profile', label: 'Student Profile', icon: User },
    { id: 'settings', label: 'OS Settings', icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 glass-panel border-r border-slate-800/80 p-4 h-[calc(100vh-61px)] sticky top-[61px] justify-between">
      {/* Primary Navigation */}
      <div className="space-y-1.5 overflow-y-auto custom-scrollbar pr-1">
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
          Core Operating System
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                isActive
                  ? 'bg-indigo-600/90 text-white shadow-glow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              } ${item.isHighlight && !isActive ? 'ring-1 ring-rose-500/40 text-rose-300' : ''}`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-white' : item.isHighlight ? 'text-rose-400' : 'text-slate-400 group-hover:text-indigo-400'}`} />
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                    isActive
                      ? 'bg-indigo-800 text-white'
                      : 'bg-slate-800 text-slate-300 border border-slate-700/60'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        <div className="pt-4 text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
          Account & Engine
        </div>

        {secondaryNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                isActive
                  ? 'bg-indigo-600/90 text-white shadow-glow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* AI Assistant Banner Card */}
      <div className="mt-4 p-3.5 rounded-2xl bg-gradient-to-br from-indigo-950/60 via-purple-950/40 to-slate-900 border border-indigo-500/20">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="p-1 rounded-lg bg-indigo-500/20 text-indigo-300">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold text-indigo-200">Gemini Intelligence</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed mb-2.5">
          Need a study plan or want to schedule tasks hands-free?
        </p>
        <button
          onClick={() => setIsAIDrawerOpen(true)}
          className="w-full py-1.5 px-3 rounded-xl bg-indigo-600/70 hover:bg-indigo-600 text-white text-xs font-semibold shadow-sm transition-all"
        >
          Ask Assistant
        </button>
      </div>
    </aside>
  );
};
