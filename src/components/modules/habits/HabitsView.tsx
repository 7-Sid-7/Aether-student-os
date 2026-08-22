import React from 'react';
import { useApp } from '../../../context/AppContext';
import {
  Activity,
  Flame,
  CheckCircle2,
  Circle,
  Plus,
  Dumbbell,
  BookOpen,
  Sparkles,
  Code,
  Calendar,
  Trash2
} from 'lucide-react';
import { Badge } from '../../common/Badge';

export const HabitsView: React.FC = () => {
  const { habits, toggleHabitDay, deleteHabit, openQuickAdd } = useApp();

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  // Helper to generate last 28 days array for heatmap
  const getHeatmapDays = () => {
    const days = [];
    for (let i = 27; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      days.push(d.toISOString().split('T')[0]);
    }
    return days;
  };

  const heatmapDays = getHeatmapDays();

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'fitness': return <Dumbbell className="w-4 h-4 text-rose-400" />;
      case 'learning': return <BookOpen className="w-4 h-4 text-indigo-400" />;
      case 'mindset': return <Sparkles className="w-4 h-4 text-purple-400" />;
      default: return <Activity className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Activity className="w-6 h-6 text-amber-400" />
            Habits, Fitness & Daily Discipline
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Build sustainable daily systems, physical endurance, and mental recovery habits
          </p>
        </div>

        <button
          onClick={() => openQuickAdd('habit')}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-soft hover:shadow-glow transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Track New Habit</span>
        </button>
      </div>

      {/* Habits List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {habits.map((habit) => {
          const isDoneToday = !!habit.completions[todayStr];
          const completedLast28 = heatmapDays.filter(d => habit.completions[d]).length;
          const consistencyRate = Math.round((completedLast28 / 28) * 100);

          return (
            <div
              key={habit.id}
              className="glass-card rounded-3xl p-6 border border-slate-800/80 flex flex-col justify-between space-y-4 hover:border-slate-700 transition-all"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                      {getCategoryIcon(habit.category)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-white">{habit.title}</h3>
                        <Badge variant="amber" size="sm">{habit.category.toUpperCase()}</Badge>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {habit.goalDescription || `${habit.frequency} • ${habit.durationMinutes || 30} mins`}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteHabit(habit.id)}
                    className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Streak Stats Banner */}
                <div className="grid grid-cols-3 gap-2 my-4 p-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-center text-xs">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Current Streak</span>
                    <span className="text-base font-black text-amber-400 flex items-center justify-center gap-1 mt-0.5">
                      <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {habit.streak} Days
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Best Streak</span>
                    <span className="text-base font-black text-slate-200 mt-0.5 block">
                      {habit.bestStreak} Days
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">28-Day Consistency</span>
                    <span className="text-base font-black text-emerald-400 mt-0.5 block">
                      {consistencyRate}%
                    </span>
                  </div>
                </div>

                {/* 28-Day Activity Heatmap */}
                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                    Recent 28-Day Heatmap
                  </span>
                  <div className="grid grid-cols-14 gap-1.5 sm:gap-2">
                    {heatmapDays.map((dateStr) => {
                      const completed = !!habit.completions[dateStr];
                      const isTodayDate = dateStr === todayStr;
                      return (
                        <div
                          key={dateStr}
                          onClick={() => toggleHabitDay(habit.id, dateStr)}
                          title={`${dateStr}: ${completed ? 'Completed' : 'Missed'}`}
                          className={`aspect-square rounded-lg border transition-all cursor-pointer ${
                            completed
                              ? 'bg-amber-400 border-amber-300 shadow-sm'
                              : 'bg-slate-800/40 border-slate-700/40 hover:bg-slate-700'
                          } ${isTodayDate ? 'ring-2 ring-indigo-400' : ''}`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Single Tap Toggle for Today */}
              <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Target Time: <strong>{habit.preferredTime || 'Anytime'}</strong>
                </span>

                <button
                  onClick={() => toggleHabitDay(habit.id, todayStr)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
                    isDoneToday
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-soft'
                  }`}
                >
                  {isDoneToday ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Completed Today</span>
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4" />
                      <span>Mark Done Today</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
