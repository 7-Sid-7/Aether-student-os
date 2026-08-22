import React from 'react';
import { useApp } from '../../../context/AppContext';
import { BarChart3, GraduationCap, CheckSquare, Activity, Wallet } from 'lucide-react';
import { ProgressBar } from '../../common/ProgressBar';

export const ProgressSummaryWidget: React.FC = () => {
  const { tasks, habits, assessments, transactions, profile } = useApp();

  const todayStr = new Date().toISOString().split('T')[0];

  // 1. Task progress
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const taskPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 100;

  // 2. Habit progress today
  const totalHabits = habits.length;
  const completedHabitsToday = habits.filter(h => !!h.completions[todayStr]).length;
  const habitPercent = totalHabits > 0 ? Math.round((completedHabitsToday / totalHabits) * 100) : 100;

  // 3. Academic assessment progress
  const gradedAssessments = assessments.filter(a => a.status === 'graded' && a.scoreObtained !== undefined);
  const avgAcademicScore = gradedAssessments.length > 0
    ? Math.round(gradedAssessments.reduce((sum, a) => sum + ((a.scoreObtained || 0) / a.maxScore) * 100, 0) / gradedAssessments.length)
    : 85;

  // 4. Budget health
  const currentMonthStr = todayStr.substring(0, 7);
  const spentMonth = transactions
    .filter(t => t.type === 'expense' && t.date.startsWith(currentMonthStr))
    .reduce((sum, t) => sum + t.amount, 0);
  const budgetHealth = Math.max(0, 100 - Math.round((spentMonth / profile.budget.monthlyLimit) * 100));

  const progressItems = [
    { label: 'Tasks Completed', value: taskPercent, color: 'indigo' as const, icon: CheckSquare, subtext: `${completedTasks}/${totalTasks} tasks` },
    { label: 'Habit Consistency', value: habitPercent, color: 'amber' as const, icon: Activity, subtext: `${completedHabitsToday}/${totalHabits} done today` },
    { label: 'Academic Standing', value: avgAcademicScore, color: 'cyan' as const, icon: GraduationCap, subtext: `Avg: ${avgAcademicScore}% (GPA ${profile.currentGpa})` },
    { label: 'Budget Reserves', value: budgetHealth, color: 'emerald' as const, icon: Wallet, subtext: `${budgetHealth}% budget remaining` },
  ];

  return (
    <div className="glass-card rounded-3xl p-6 border border-slate-800/80 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center gap-2.5 mb-4">
          <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">OS Life Progress</h3>
            <p className="text-xs text-slate-400">Holistic student balance tracker</p>
          </div>
        </div>

        <div className="space-y-3.5">
          {progressItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                    <Icon className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.label}</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">{item.subtext}</span>
                </div>
                <ProgressBar
                  value={item.value}
                  max={100}
                  color={item.color}
                  size="sm"
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
        <span>Target GPA: <strong className="text-white">{profile.targetGpa}</strong></span>
        <span>Semester: <strong className="text-white">{profile.semester}th Sem</strong></span>
      </div>
    </div>
  );
};
