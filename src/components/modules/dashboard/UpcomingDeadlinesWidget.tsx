import React from 'react';
import { useApp } from '../../../context/AppContext';
import { AlertCircle, Calendar, ArrowRight, BookOpen } from 'lucide-react';
import { Badge } from '../../common/Badge';

export const UpcomingDeadlinesWidget: React.FC = () => {
  const { assessments, courses, setActiveTab, openQuickAdd } = useApp();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Filter pending assessments sorted by due date
  const pendingDeadlines = assessments
    .filter(a => a.status === 'pending')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 4);

  const getDaysDiff = (dateStr: string): { text: string; isUrgent: boolean } => {
    const target = new Date(dateStr);
    target.setHours(0, 0, 0, 0);
    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { text: 'Overdue', isUrgent: true };
    if (diffDays === 0) return { text: 'Due Today', isUrgent: true };
    if (diffDays === 1) return { text: 'Tomorrow', isUrgent: true };
    return { text: `in ${diffDays} days`, isUrgent: diffDays <= 3 };
  };

  return (
    <div className="glass-card rounded-3xl p-6 border border-slate-800/80 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-rose-500/15 text-rose-400">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">Upcoming Deadlines</h3>
            <p className="text-xs text-slate-400">Exams & assignment submissions</p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('academics')}
          className="text-xs font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1"
        >
          View All <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {pendingDeadlines.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-slate-900/40 rounded-2xl border border-dashed border-slate-800">
          <p className="text-sm text-slate-400">No upcoming assessment deadlines!</p>
          <button
            onClick={() => openQuickAdd('assignment')}
            className="mt-3 px-3 py-1.5 rounded-xl bg-rose-600/80 text-white text-xs font-semibold hover:bg-rose-600 transition-all"
          >
            + Add Assessment
          </button>
        </div>
      ) : (
        <div className="space-y-2.5 flex-1 overflow-y-auto custom-scrollbar pr-1 max-h-[380px]">
          {pendingDeadlines.map((item) => {
            const course = courses.find(c => c.id === item.courseId);
            const countdown = getDaysDiff(item.dueDate);
            const isExam = item.type.includes('exam');

            return (
              <div
                key={item.id}
                onClick={() => setActiveTab('academics')}
                className="p-3.5 rounded-2xl bg-slate-800/50 border border-slate-700/60 hover:bg-slate-800/80 transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: course?.color || '#ec4899' }}
                    />
                    <span className="text-xs font-semibold text-slate-300">
                      {course ? course.code : 'General'}
                    </span>
                    <Badge variant={isExam ? 'amber' : 'purple'} size="sm">
                      {item.type.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>

                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                      countdown.isUrgent
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                        : 'bg-slate-700/60 text-slate-300 border-slate-600'
                    }`}
                  >
                    {countdown.text}
                  </span>
                </div>

                <h4 className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
                  {item.title}
                </h4>

                <div className="flex items-center justify-between text-xs text-slate-400 mt-2">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{item.dueDate} {item.dueTime ? `at ${item.dueTime}` : ''}</span>
                  </div>
                  <span className="font-semibold text-slate-300">
                    Weight: {item.weightagePercent}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
