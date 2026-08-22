import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { GreetingWidget } from './GreetingWidget';
import { TodayScheduleWidget } from './TodayScheduleWidget';
import { UpcomingDeadlinesWidget } from './UpcomingDeadlinesWidget';
import { FocusSnapshotWidget } from './FocusSnapshotWidget';
import { FinanceSnapshotWidget } from './FinanceSnapshotWidget';
import { HabitStreakWidget } from './HabitStreakWidget';
import { ProgressSummaryWidget } from './ProgressSummaryWidget';
import { WidgetConfigModal } from './WidgetConfigModal';
import { SlidersHorizontal, Plus, Sparkles, CheckSquare, Calendar, Wallet, Timer } from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { profile, openQuickAdd, setIsAIDrawerOpen, startFocusSession, setActiveTab } = useApp();
  const [isConfigOpen, setIsConfigOpen] = useState(false);

  const { widgetSettings } = profile;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header & Customizer Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Student Life OS Command Center
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Your unified academic, personal, focus, and financial cockpit
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsConfigOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 text-xs font-semibold transition-all shadow-sm"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Customize Dashboard</span>
          </button>
          <button
            onClick={() => openQuickAdd('task')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-soft hover:shadow-glow transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Action</span>
          </button>
        </div>
      </div>

      {/* Greeting & Inspirational Thought */}
      {widgetSettings?.greeting !== false && <GreetingWidget />}

      {/* Quick Launch Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => openQuickAdd('task')}
          className="p-3.5 rounded-2xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-indigo-500/40 text-left transition-all flex items-center gap-3 group"
        >
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
            <CheckSquare className="w-4 h-4" />
          </div>
          <div>
            <span className="block text-xs font-bold text-white group-hover:text-indigo-300">Add Task</span>
            <span className="text-[10px] text-slate-400">Quick action item</span>
          </div>
        </button>

        <button
          onClick={() => {
            startFocusSession('25m Pomodoro Focus', 25);
            setActiveTab('focus');
          }}
          className="p-3.5 rounded-2xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-rose-500/40 text-left transition-all flex items-center gap-3 group"
        >
          <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 group-hover:bg-rose-600 group-hover:text-white transition-all">
            <Timer className="w-4 h-4" />
          </div>
          <div>
            <span className="block text-xs font-bold text-white group-hover:text-rose-300">Deep Focus</span>
            <span className="text-[10px] text-slate-400">25m distraction-free</span>
          </div>
        </button>

        <button
          onClick={() => openQuickAdd('expense')}
          className="p-3.5 rounded-2xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/40 text-left transition-all flex items-center gap-3 group"
        >
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-all">
            <Wallet className="w-4 h-4" />
          </div>
          <div>
            <span className="block text-xs font-bold text-white group-hover:text-emerald-300">Log Spend</span>
            <span className="text-[10px] text-slate-400">Food / Books / Cafe</span>
          </div>
        </button>

        <button
          onClick={() => setIsAIDrawerOpen(true)}
          className="p-3.5 rounded-2xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-purple-500/40 text-left transition-all flex items-center gap-3 group"
        >
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="block text-xs font-bold text-white group-hover:text-purple-300">Plan with AI</span>
            <span className="text-[10px] text-slate-400">Gemini study roadmap</span>
          </div>
        </button>
      </div>

      {/* Main 2-Column Primary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Schedule & Tasks */}
        <div className="lg:col-span-7 space-y-6">
          {widgetSettings?.today_schedule !== false && <TodayScheduleWidget />}
          {widgetSettings?.progress_summary !== false && <ProgressSummaryWidget />}
        </div>

        {/* Right Column: Deadlines, Focus, Finance, Habits */}
        <div className="lg:col-span-5 space-y-6">
          {widgetSettings?.upcoming_deadlines !== false && <UpcomingDeadlinesWidget />}
          {widgetSettings?.focus_snapshot !== false && <FocusSnapshotWidget />}
          {widgetSettings?.finance_snapshot !== false && <FinanceSnapshotWidget />}
          {widgetSettings?.habit_streak !== false && <HabitStreakWidget />}
        </div>
      </div>

      {/* Widget Layout Configuration Modal */}
      <WidgetConfigModal
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
      />
    </div>
  );
};
