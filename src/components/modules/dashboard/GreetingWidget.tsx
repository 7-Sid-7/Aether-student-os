import React, { useMemo } from 'react';
import { useApp } from '../../../context/AppContext';
import { STUDENT_QUOTES } from '../../../services/seedData';
import { Sparkles, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';

export const GreetingWidget: React.FC = () => {
  const { profile, tasks, assessments } = useApp();

  const todayStr = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter(t => t.dueDate === todayStr);
  const completedTodayTasks = todayTasks.filter(t => t.status === 'completed').length;
  const todayDeadlines = assessments.filter(a => a.dueDate === todayStr);

  const greetingInfo = useMemo(() => {
    const hour = new Date().getHours();
    let timeGreeting = 'Good evening';
    if (hour >= 5 && hour < 12) timeGreeting = 'Good morning';
    else if (hour >= 12 && hour < 17) timeGreeting = 'Good afternoon';

    // Random quote based on the day
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    const quoteObj = STUDENT_QUOTES[dayOfYear % STUDENT_QUOTES.length];

    const dateFormatted = new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    }).format(new Date());

    return { timeGreeting, quoteObj, dateFormatted };
  }, []);

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800/80 bg-gradient-to-br from-indigo-950/40 via-slate-900/60 to-slate-950 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>{greetingInfo.dateFormatted}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {greetingInfo.timeGreeting}, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400">{profile.name}</span>.
          </h2>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-3 text-xs sm:text-sm text-slate-300">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/60">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{completedTodayTasks} of {todayTasks.length} tasks completed today</span>
            </div>

            {todayDeadlines.length > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 font-medium">
                <AlertCircle className="w-4 h-4 text-rose-400" />
                <span>{todayDeadlines.length} deadline{todayDeadlines.length > 1 ? 's' : ''} due today!</span>
              </div>
            )}
          </div>
        </div>

        {/* Daily Quote Card */}
        <div className="max-w-md p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 shadow-soft flex items-start gap-3 shrink-0">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 shrink-0 mt-0.5">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs italic text-slate-300 leading-relaxed font-normal">
              "{greetingInfo.quoteObj.quote}"
            </p>
            <span className="block text-[10px] font-semibold text-slate-400 mt-1.5">
              — {greetingInfo.quoteObj.author}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
