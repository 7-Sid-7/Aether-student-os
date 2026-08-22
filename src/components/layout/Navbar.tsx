import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  Mic,
  Plus,
  Moon,
  Sun,
  Flame,
  Timer,
  Compass
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    profile,
    theme,
    setTheme,
    setIsAIDrawerOpen,
    setIsVoiceModalOpen,
    openQuickAdd,
    activeFocusState,
    setActiveTab,
    habits
  } = useApp();

  // Total current habit streak
  const bestStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0);

  const toggleTheme = () => {
    if (theme === 'dark') setTheme('midnight');
    else if (theme === 'midnight') setTheme('light');
    else setTheme('dark');
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 sm:px-8 py-3 flex items-center justify-between">
      {/* Brand & Focus Status */}
      <div className="flex items-center gap-3">
        <div
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-glow">
            <Compass className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white tracking-tight group-hover:text-indigo-400 transition-colors flex items-center gap-1.5">
              Aether
              <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                v1.0
              </span>
            </h1>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              {profile.degree.split('in ')[1] || profile.degree} • Sem {profile.semester}
            </p>
          </div>
        </div>

        {/* Active Focus Pill Indicator */}
        {activeFocusState.isRunning && (
          <div
            onClick={() => setActiveTab('focus')}
            className="cursor-pointer ml-2 sm:ml-4 flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-semibold animate-pulse"
          >
            <Timer className="w-3.5 h-3.5 text-rose-400" />
            <span>
              Focusing: {Math.floor(activeFocusState.remainingSeconds / 60)}:
              {(activeFocusState.remainingSeconds % 60).toString().padStart(2, '0')}
            </span>
          </div>
        )}
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Habit Streak Badge */}
        <div
          onClick={() => setActiveTab('habits')}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold cursor-pointer hover:bg-amber-500/20 transition-all"
        >
          <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span>{bestStreak}d Streak</span>
        </div>

        {/* Quick Add Button */}
        <button
          onClick={() => openQuickAdd('task')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-soft hover:shadow-glow transition-all"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Quick Add</span>
        </button>

        {/* Voice Assistant Trigger */}
        <button
          onClick={() => setIsVoiceModalOpen(true)}
          title="Voice Assistant"
          className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-indigo-400 border border-slate-700/60 transition-all relative group"
        >
          <Mic className="w-4 h-4" />
          <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-slate-900 text-[10px] text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-slate-700">
            Voice Command
          </span>
        </button>

        {/* AI Assistant Trigger */}
        <button
          onClick={() => setIsAIDrawerOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600/30 to-indigo-600/30 hover:from-purple-600/40 hover:to-indigo-600/40 text-purple-200 border border-purple-500/40 text-xs font-semibold shadow-soft transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span className="hidden sm:inline">Aether AI</span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          title={`Active Theme: ${theme.toUpperCase()} (Click to toggle Light / Dark / Midnight)`}
          className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-all flex items-center gap-1.5"
        >
          {theme === 'light' ? (
            <Sun className="w-4 h-4 text-amber-500" />
          ) : theme === 'midnight' ? (
            <Sparkles className="w-4 h-4 text-purple-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-400" />
          )}
          <span className="text-[10px] uppercase font-bold hidden sm:inline text-slate-400">
            {theme}
          </span>
        </button>

        {/* Profile Avatar Button */}
        <button
          onClick={() => setActiveTab('profile')}
          className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-indigo-500/50 transition-all"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-xs flex items-center justify-center border border-indigo-400/40 shadow-sm">
            {profile.name.charAt(0)}
          </div>
        </button>
      </div>
    </header>
  );
};
