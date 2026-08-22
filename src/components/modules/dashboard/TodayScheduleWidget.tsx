import React from 'react';
import { useApp } from '../../../context/AppContext';
import {
  Clock,
  CheckCircle2,
  Circle,
  GraduationCap,
  Activity,
  ArrowRight,
  Plus
} from 'lucide-react';
import { Badge } from '../../common/Badge';

export const TodayScheduleWidget: React.FC = () => {
  const {
    tasks,
    courses,
    habits,
    toggleTaskComplete,
    toggleHabitDay,
    openQuickAdd,
    setActiveTab
  } = useApp();

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const dayOfWeek = today.getDay(); // 0-6

  // 1. Classes scheduled today
  const todayClasses = courses.flatMap(course =>
    course.schedule
      .filter(slot => slot.dayOfWeek === dayOfWeek)
      .map(slot => ({
        id: `class_${course.id}_${slot.startTime}`,
        type: 'class' as const,
        time: slot.startTime,
        endTime: slot.endTime,
        title: `${course.code} - ${course.name}`,
        subtitle: `${slot.room || course.room || 'Campus'} • ${slot.type?.toUpperCase() || 'LECTURE'}`,
        color: course.color,
        completed: false
      }))
  );

  // 2. Tasks due today
  const todayTasks = tasks
    .filter(t => t.dueDate === todayStr)
    .map(t => ({
      id: t.id,
      type: 'task' as const,
      time: t.dueTime || '18:00',
      title: t.title,
      subtitle: t.category.toUpperCase(),
      priority: t.priority,
      completed: t.status === 'completed'
    }));

  // 3. Habits for today
  const todayHabits = habits.map(h => ({
    id: h.id,
    type: 'habit' as const,
    time: h.preferredTime || '08:00',
    title: h.title,
    subtitle: `${h.streak} day streak • ${h.durationMinutes || 30} mins`,
    completed: !!h.completions[todayStr]
  }));

  // Combine and sort by time
  const timelineItems = [...todayClasses, ...todayTasks, ...todayHabits].sort((a, b) =>
    a.time.localeCompare(b.time)
  );

  return (
    <div className="glass-card rounded-3xl p-6 border border-slate-800/80 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-400">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">Today's Schedule</h3>
            <p className="text-xs text-slate-400">Classes, tasks & daily habits</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => openQuickAdd('task')}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Add Task"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActiveTab('calendar')}
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
          >
            Full Calendar <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {timelineItems.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-900/40 rounded-2xl border border-dashed border-slate-800">
          <p className="text-sm text-slate-400">No events or tasks scheduled for today.</p>
          <button
            onClick={() => openQuickAdd('task')}
            className="mt-3 px-3 py-1.5 rounded-xl bg-indigo-600/80 text-white text-xs font-semibold hover:bg-indigo-600 transition-all"
          >
            + Add Task for Today
          </button>
        </div>
      ) : (
        <div className="space-y-2.5 overflow-y-auto custom-scrollbar flex-1 pr-1 max-h-[380px]">
          {timelineItems.map((item) => (
            <div
              key={item.id}
              className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                item.completed
                  ? 'bg-slate-900/40 border-slate-800/60 opacity-60'
                  : 'bg-slate-800/50 border-slate-700/60 hover:bg-slate-800/80'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Checkbox for tasks and habits */}
                {item.type === 'task' && (
                  <button
                    onClick={() => toggleTaskComplete(item.id)}
                    className="text-slate-400 hover:text-emerald-400 transition-colors shrink-0"
                  >
                    {item.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500" />
                    )}
                  </button>
                )}

                {item.type === 'habit' && (
                  <button
                    onClick={() => toggleHabitDay(item.id, todayStr)}
                    className="text-slate-400 hover:text-emerald-400 transition-colors shrink-0"
                  >
                    {item.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500" />
                    )}
                  </button>
                )}

                {item.type === 'class' && (
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color || '#6366f1' }}
                  />
                )}

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm font-semibold truncate ${
                        item.completed ? 'line-through text-slate-400' : 'text-white'
                      }`}
                    >
                      {item.title}
                    </span>
                    {item.type === 'task' && (item as any).priority === 'urgent' && (
                      <Badge variant="rose" size="sm">Urgent</Badge>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 truncate mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              {/* Time Tag */}
              <div className="text-right shrink-0">
                <span className="text-xs font-mono font-medium text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20">
                  {item.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
