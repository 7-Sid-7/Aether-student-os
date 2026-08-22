import React from 'react';
import { useApp } from '../../../context/AppContext';
import {
  BarChart3,
  PieChart,
  CheckCircle2,
  Clock,
  Flame,
  Scale,
  Sparkles,
  TrendingUp,
  Award
} from 'lucide-react';
import { ProgressBar } from '../../common/ProgressBar';

export const AnalyticsView: React.FC = () => {
  const { tasks, habits, focusSessions, assessments, profile } = useApp();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const taskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 100;

  const totalFocusMinutes = focusSessions.reduce((sum, s) => sum + s.completedMinutes, 0);

  // Pillar effort allocation
  const academicTasks = tasks.filter(t => t.category === 'academic').length;
  const projectTasks = tasks.filter(t => t.category === 'project').length;
  const fitnessHabits = habits.filter(h => h.category === 'fitness').length;
  const personalTasks = tasks.filter(t => t.category === 'personal').length;

  const totalEffortPoints = Math.max(1, academicTasks + projectTasks + fitnessHabits + personalTasks + 2);
  const academicPct = Math.round((academicTasks / totalEffortPoints) * 100);
  const projectPct = Math.round((projectTasks / totalEffortPoints) * 100);
  const fitnessPct = Math.round((fitnessHabits / totalEffortPoints) * 100);
  const personalPct = Math.round((personalTasks / totalEffortPoints) * 100);
  const restPct = Math.max(5, 100 - (academicPct + projectPct + fitnessPct + personalPct));

  const balancePillars = [
    { name: 'Academics (Coursework & Revision)', percent: academicPct, color: 'indigo' as const },
    { name: 'Technical Projects & Lab Work', percent: projectPct, color: 'cyan' as const },
    { name: 'Fitness & Physical Recovery', percent: fitnessPct, color: 'rose' as const },
    { name: 'Personal & Administration', percent: personalPct, color: 'amber' as const },
    { name: 'Rest, Sleep & Downtime', percent: restPct, color: 'emerald' as const },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-400" />
            Productivity Analytics & Work-Life Balance
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Objective, calm insights to help you reflect on where your time and attention were invested
          </p>
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Task Completion Rate</span>
          <span className="text-3xl font-black text-white mt-1 block">{taskCompletionRate}%</span>
          <span className="text-xs text-emerald-400 mt-0.5 block font-semibold">{completedTasks} of {totalTasks} finished</span>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Deep Work Logged</span>
          <span className="text-3xl font-black text-indigo-400 mt-1 block">{Math.round(totalFocusMinutes / 60)}h {totalFocusMinutes % 60}m</span>
          <span className="text-xs text-slate-400 mt-0.5 block">{focusSessions.length} total sessions</span>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Active Habits</span>
          <span className="text-3xl font-black text-amber-400 mt-1 block">{habits.length}</span>
          <span className="text-xs text-slate-400 mt-0.5 block">Consistent routines</span>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Current Academic GPA</span>
          <span className="text-3xl font-black text-emerald-400 mt-1 block">{profile.currentGpa}</span>
          <span className="text-xs text-slate-400 mt-0.5 block">Target: {profile.targetGpa}</span>
        </div>
      </div>

      {/* 2-Column Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Work-Life Balance Allocation Wheel */}
        <div className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 border border-slate-800/80 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-400">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">Work-Life Effort Balance</h3>
              <p className="text-xs text-slate-400">Relative allocation across 5 student pillars</p>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            {balancePillars.map((pillar) => (
              <div key={pillar.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-300">{pillar.name}</span>
                  <span className="text-white font-mono">{pillar.percent}%</span>
                </div>
                <ProgressBar
                  value={pillar.percent}
                  max={100}
                  color={pillar.color}
                  size="md"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Objective Weekly Reflection & Pattern Insights */}
        <div className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 border border-slate-800/80 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-500/15 text-purple-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">Automated Weekly Reflection</h3>
              <p className="text-xs text-slate-400">Actionable, non-judgmental pattern observations</p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-xs font-bold text-indigo-300">📈 Academic & Exam Preparedness</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                You have maintained an 85%+ weighted standing across VLSI and DSP internal assessments. Your next key milestone is the DSP Mid-Semester Exam due in 5 days.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-xs font-bold text-emerald-300">⚡ Focus Session Efficiency</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Your deep work sessions with 40Hz binaural audio averaged 0 distractions. You logged your longest uninterrupted sessions between 2 PM and 5 PM.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-xs font-bold text-amber-300">🔥 Habit Consistency</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Morning Gym currently has a 14-day streak. Evening reading and mindfulness habits are consistent on weekdays.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
