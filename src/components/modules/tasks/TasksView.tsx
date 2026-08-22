import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { TaskCard } from './TaskCard';
import {
  CheckSquare,
  Search,
  Plus,
  Filter,
  Columns,
  List,
  Calendar,
  Layers,
  Sparkles
} from 'lucide-react';
import { Badge } from '../../common/Badge';

export const TasksView: React.FC = () => {
  const { tasks, courses, openQuickAdd, setIsAIDrawerOpen } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState<'all' | 'today' | 'upcoming' | 'overdue' | 'completed'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [courseFilter, setCourseFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');

  const todayStr = new Date().toISOString().split('T')[0];

  // Filtering Logic
  const filteredTasks = tasks.filter((t) => {
    // Search query match
    if (searchQuery.trim()) {
      const match =
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      if (!match) return false;
    }

    // Category filter
    if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;

    // Course filter
    if (courseFilter !== 'all' && t.courseId !== courseFilter) return false;

    // Time filter
    if (timeFilter === 'today') return t.dueDate === todayStr;
    if (timeFilter === 'upcoming') return t.dueDate > todayStr && t.status !== 'completed';
    if (timeFilter === 'overdue') return t.dueDate < todayStr && t.status !== 'completed';
    if (timeFilter === 'completed') return t.status === 'completed';

    return true;
  });

  const counts = {
    all: tasks.length,
    today: tasks.filter(t => t.dueDate === todayStr).length,
    upcoming: tasks.filter(t => t.dueDate > todayStr && t.status !== 'completed').length,
    overdue: tasks.filter(t => t.dueDate < todayStr && t.status !== 'completed').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };

  const kanbanColumns = [
    { id: 'todo', title: 'To Do', items: filteredTasks.filter(t => t.status === 'todo') },
    { id: 'in_progress', title: 'In Progress', items: filteredTasks.filter(t => t.status === 'in_progress') },
    { id: 'completed', title: 'Completed', items: filteredTasks.filter(t => t.status === 'completed') },
    { id: 'postponed', title: 'Postponed', items: filteredTasks.filter(t => t.status === 'postponed') },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-indigo-400" />
            Task & Project Central
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Organize assignments, lab work, study blocks, and personal goals
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="p-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'list'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">List</span>
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'kanban'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Columns className="w-4 h-4" />
              <span className="hidden sm:inline">Kanban</span>
            </button>
          </div>

          <button
            onClick={() => setIsAIDrawerOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 text-xs font-bold transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden sm:inline">AI Study Plan</span>
          </button>

          <button
            onClick={() => openQuickAdd('task')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-soft hover:shadow-glow transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Create Task</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-card rounded-2xl p-4 border border-slate-800/80 space-y-3">
        {/* Search and Dropdowns */}
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search tasks, descriptions, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            {/* Category Select */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="flex-1 md:w-40 px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700/80 text-slate-300 text-xs focus:outline-none focus:border-indigo-500"
            >
              <option value="all">All Categories</option>
              <option value="academic">Academic</option>
              <option value="project">Project</option>
              <option value="personal">Personal</option>
              <option value="fitness">Fitness</option>
              <option value="finance">Finance</option>
            </select>

            {/* Course Select */}
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="flex-1 md:w-44 px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-700/80 text-slate-300 text-xs focus:outline-none focus:border-indigo-500"
            >
              <option value="all">All Courses</option>
              {courses.map(c => (
                <option key={c.id} value={c.id}>{c.code} ({c.name.substring(0, 14)}...)</option>
              ))}
            </select>
          </div>
        </div>

        {/* Time Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/60">
          {[
            { id: 'all', label: 'All Tasks', count: counts.all },
            { id: 'today', label: 'Today', count: counts.today },
            { id: 'upcoming', label: 'Upcoming', count: counts.upcoming },
            { id: 'overdue', label: 'Overdue', count: counts.overdue, isAlert: counts.overdue > 0 },
            { id: 'completed', label: 'Completed', count: counts.completed },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setTimeFilter(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                timeFilter === tab.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              } ${tab.isAlert && timeFilter !== tab.id ? 'text-rose-400 bg-rose-500/10 border border-rose-500/20' : ''}`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${timeFilter === tab.id ? 'bg-indigo-800' : 'bg-slate-800'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Task Content: List vs Kanban */}
      {filteredTasks.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center border border-dashed border-slate-800">
          <CheckSquare className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white">No tasks found matching your filters</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Try adjusting your search criteria or add a new task to your plan.
          </p>
          <button
            onClick={() => openQuickAdd('task')}
            className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition-all shadow-soft"
          >
            + Create New Task
          </button>
        </div>
      ) : viewMode === 'list' ? (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      ) : (
        /* Kanban Columns */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kanbanColumns.map((col) => (
            <div
              key={col.id}
              className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col h-full min-h-[500px]"
            >
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  {col.title}
                </h4>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 font-mono text-slate-400 font-bold">
                  {col.items.length}
                </span>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto custom-scrollbar pr-1">
                {col.items.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
