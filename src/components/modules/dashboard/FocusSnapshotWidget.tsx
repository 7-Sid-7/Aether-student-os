import React from 'react';
import { useApp } from '../../../context/AppContext';
import { Timer, Play, Zap, ArrowRight } from 'lucide-react';
import { ProgressBar } from '../../common/ProgressBar';

export const FocusSnapshotWidget: React.FC = () => {
  const { focusSessions, startFocusSession, setActiveTab, activeFocusState } = useApp();

  const todayStr = new Date().toISOString().split('T')[0];
  const todaySessions = focusSessions.filter(s => s.startedAt.startsWith(todayStr));
  const todayFocusMinutes = todaySessions.reduce((sum, s) => sum + s.completedMinutes, 0);
  const targetMinutes = 120; // 2 hours daily goal

  return (
    <div className="glass-card rounded-3xl p-6 border border-slate-800/80 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-500/15 text-purple-400">
              <Timer className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">Focus & Attention</h3>
              <p className="text-xs text-slate-400">Anti-procrastination tracker</p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('focus')}
            className="text-xs font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1"
          >
            Focus Room <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Focus Stats Meter */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 mb-4">
          <div className="flex items-baseline justify-between mb-2">
            <div>
              <span className="text-2xl font-bold text-white tracking-tight">{todayFocusMinutes}</span>
              <span className="text-xs text-slate-400 ml-1">/ {targetMinutes} mins today</span>
            </div>
            <span className="text-xs font-semibold text-purple-400">
              {todaySessions.length} session{todaySessions.length !== 1 ? 's' : ''}
            </span>
          </div>
          <ProgressBar
            value={todayFocusMinutes}
            max={targetMinutes}
            color="indigo"
            size="sm"
          />
        </div>
      </div>

      {/* Quick Launch Buttons */}
      <div className="space-y-2">
        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
          Quick Launch Session
        </span>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => {
              startFocusSession('25m Deep Work', 25);
              setActiveTab('focus');
            }}
            disabled={activeFocusState.isRunning}
            className="py-2.5 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>25m Pomodoro</span>
          </button>

          <button
            onClick={() => {
              startFocusSession('45m Deep Study', 45);
              setActiveTab('focus');
            }}
            disabled={activeFocusState.isRunning}
            className="py-2.5 px-3 rounded-xl bg-indigo-600/80 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-soft transition-all disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 text-white" />
            <span>45m Deep Work</span>
          </button>
        </div>
      </div>
    </div>
  );
};
