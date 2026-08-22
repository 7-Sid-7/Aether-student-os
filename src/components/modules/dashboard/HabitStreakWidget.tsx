import React from 'react';
import { useApp } from '../../../context/AppContext';
import { Activity, Flame, CheckCircle2, Circle, ArrowRight } from 'lucide-react';

export const HabitStreakWidget: React.FC = () => {
  const { habits, toggleHabitDay, setActiveTab } = useApp();
  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div className="glass-card rounded-3xl p-6 border border-slate-800/80 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">Habits & Streaks</h3>
              <p className="text-xs text-slate-400">Daily consistency building</p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('habits')}
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
          >
            All Habits <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Habit List */}
        <div className="space-y-2.5">
          {habits.slice(0, 3).map((habit) => {
            const isCompletedToday = !!habit.completions[todayStr];
            return (
              <div
                key={habit.id}
                onClick={() => toggleHabitDay(habit.id, todayStr)}
                className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  isCompletedToday
                    ? 'bg-amber-500/10 border-amber-500/30'
                    : 'bg-slate-800/50 border-slate-700/60 hover:bg-slate-800/80'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="shrink-0 text-amber-400">
                    {isCompletedToday ? (
                      <CheckCircle2 className="w-5 h-5 text-amber-400 fill-amber-400/20" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h5 className={`text-xs sm:text-sm font-semibold truncate ${isCompletedToday ? 'text-amber-200' : 'text-white'}`}>
                      {habit.title}
                    </h5>
                    <p className="text-[11px] text-slate-400 truncate">
                      {habit.goalDescription || `${habit.frequency} • ${habit.durationMinutes || 30} mins`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/20 text-amber-300 text-xs font-bold shrink-0">
                  <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{habit.streak}d</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-3 border-t border-slate-800/60 text-center">
        <span className="text-[11px] text-slate-400">
          Tap any habit above to mark done for today!
        </span>
      </div>
    </div>
  );
};
