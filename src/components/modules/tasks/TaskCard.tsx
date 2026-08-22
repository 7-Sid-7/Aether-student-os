import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { StudentTask } from '../../../types';
import { Badge } from '../../common/Badge';
import {
  CheckCircle2,
  Circle,
  Clock,
  Calendar,
  ChevronDown,
  ChevronUp,
  Trash2,
  Play,
  CheckSquare,
  AlertCircle
} from 'lucide-react';

interface TaskCardProps {
  task: StudentTask;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const {
    toggleTaskComplete,
    toggleSubtask,
    deleteTask,
    courses,
    startFocusSession,
    setActiveTab
  } = useApp();

  const [expanded, setExpanded] = useState(false);

  const course = courses.find(c => c.id === task.courseId);
  const isCompleted = task.status === 'completed';

  const priorityVariants = {
    urgent: 'rose' as const,
    high: 'amber' as const,
    medium: 'indigo' as const,
    low: 'slate' as const,
  };

  const totalSubs = task.subtasks.length;
  const completedSubs = task.subtasks.filter(s => s.completed).length;

  const todayStr = new Date().toISOString().split('T')[0];
  const isOverdue = !isCompleted && task.dueDate < todayStr;

  return (
    <div
      className={`glass-card rounded-2xl p-4 border transition-all duration-200 ${
        isCompleted
          ? 'bg-slate-900/40 border-slate-800/60 opacity-65'
          : isOverdue
          ? 'bg-rose-950/20 border-rose-500/40'
          : 'border-slate-800 hover:border-slate-700/80'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Checkbox and Title */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <button
            onClick={() => toggleTaskComplete(task.id)}
            className="mt-0.5 text-slate-400 hover:text-emerald-400 transition-colors shrink-0"
          >
            {isCompleted ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
            ) : (
              <Circle className="w-5 h-5 text-slate-500 hover:text-indigo-400" />
            )}
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h4
                className={`text-sm font-semibold leading-tight ${
                  isCompleted ? 'line-through text-slate-400' : 'text-white'
                }`}
              >
                {task.title}
              </h4>
              <Badge variant={priorityVariants[task.priority]} size="sm">
                {task.priority.toUpperCase()}
              </Badge>
              {course && (
                <span
                  className="text-[11px] font-semibold px-2 py-0.5 rounded-md border"
                  style={{
                    backgroundColor: `${course.color}20`,
                    borderColor: `${course.color}40`,
                    color: '#e2e8f0'
                  }}
                >
                  {course.code}
                </span>
              )}
            </div>

            {task.description && (
              <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                {task.description}
              </p>
            )}

            {/* Meta tags & info */}
            <div className="flex flex-wrap items-center gap-3 mt-2.5 text-xs text-slate-400">
              <div className={`flex items-center gap-1 font-mono ${isOverdue ? 'text-rose-400 font-semibold' : ''}`}>
                <Calendar className="w-3.5 h-3.5" />
                <span>{task.dueDate}</span>
                {task.dueTime && <span>• {task.dueTime}</span>}
                {isOverdue && <span className="ml-1 text-[10px] uppercase tracking-wider">[Overdue]</span>}
              </div>

              {task.estimatedMinutes && (
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{task.estimatedMinutes}m est</span>
                </div>
              )}

              {totalSubs > 0 && (
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  <CheckSquare className="w-3.5 h-3.5" />
                  <span>{completedSubs}/{totalSubs} subtasks</span>
                  {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1 shrink-0">
          {!isCompleted && (
            <button
              onClick={() => {
                startFocusSession(task.title, task.estimatedMinutes || 25, task.courseId, task.id);
                setActiveTab('focus');
              }}
              title="Start Focus Mode on this task"
              className="p-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 border border-indigo-500/30 transition-all text-xs flex items-center gap-1 font-semibold"
            >
              <Play className="w-3 h-3 text-indigo-300 fill-indigo-300" />
              <span className="hidden sm:inline">Focus</span>
            </button>
          )}

          <button
            onClick={() => deleteTask(task.id)}
            title="Delete Task"
            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800/80 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Expanded Subtasks List */}
      {expanded && totalSubs > 0 && (
        <div className="mt-3.5 pt-3 border-t border-slate-800/80 space-y-2 pl-8">
          {task.subtasks.map((st) => (
            <div
              key={st.id}
              onClick={() => toggleSubtask(task.id, st.id)}
              className="flex items-center gap-2 text-xs cursor-pointer group"
            >
              <div className="shrink-0">
                {st.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-500 group-hover:text-indigo-400" />
                )}
              </div>
              <span className={`flex-1 ${st.completed ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                {st.title}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
