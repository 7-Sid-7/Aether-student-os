import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { CalendarEvent } from '../../../types';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  MapPin,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { Badge } from '../../common/Badge';

export const CalendarView: React.FC = () => {
  const { events, courses, tasks, assessments, openQuickAdd } = useApp();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewType, setViewType] = useState<'month' | 'week' | 'day' | 'agenda'>('month');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  // Navigate Date
  const handlePrev = () => {
    const d = new Date(currentDate);
    if (viewType === 'month') d.setMonth(d.getMonth() - 1);
    else if (viewType === 'week') d.setDate(d.getDate() - 7);
    else d.setDate(d.getDate() - 1);
    setCurrentDate(d);
  };

  const handleNext = () => {
    const d = new Date(currentDate);
    if (viewType === 'month') d.setMonth(d.getMonth() + 1);
    else if (viewType === 'week') d.setDate(d.getDate() + 7);
    else d.setDate(d.getDate() + 1);
    setCurrentDate(d);
  };

  const handleToday = () => setCurrentDate(new Date());

  // Aggregate all events, task deadlines, exams, and class slots
  const allEvents: CalendarEvent[] = [...events];

  // Helper for Month Grid
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 = Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(currentDate);

  // Month days array
  const calendarDays = [];
  // Leading empty slots
  for (let i = 0; i < firstDayIndex; i++) {
    calendarDays.push(null);
  }
  // Days of month
  for (let d = 1; d <= daysInMonth; d++) {
    calendarDays.push(d);
  }

  // Filtered Events
  const filteredEvents = allEvents.filter(e => {
    if (categoryFilter !== 'all' && e.category !== categoryFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Calendar Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-indigo-400" />
            Unified Master Calendar
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Synchronized timeline of lectures, exams, task deadlines, and fitness
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View switcher */}
          <div className="p-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center">
            {(['month', 'agenda'] as const).map((vt) => (
              <button
                key={vt}
                onClick={() => setViewType(vt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                  viewType === vt
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {vt}
              </button>
            ))}
          </div>

          <button
            onClick={() => openQuickAdd('event')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-soft hover:shadow-glow transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Event</span>
          </button>
        </div>
      </div>

      {/* Date Navigation & Category Filter Strip */}
      <div className="glass-card rounded-2xl p-4 border border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <button
              onClick={handlePrev}
              className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleToday}
              className="px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
            >
              Today
            </button>
            <button
              onClick={handleNext}
              className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            {monthName}
          </h3>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: 'All' },
            { id: 'class', label: 'Classes', color: 'indigo' },
            { id: 'exam', label: 'Exams', color: 'amber' },
            { id: 'assignment', label: 'Assignments', color: 'rose' },
            { id: 'task', label: 'Tasks', color: 'purple' },
            { id: 'personal', label: 'Personal', color: 'cyan' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-2.5 py-1 rounded-xl text-xs font-medium transition-all ${
                categoryFilter === cat.id
                  ? 'bg-indigo-600 text-white font-bold'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* View Modes */}
      {viewType === 'month' ? (
        /* Month Grid */
        <div className="glass-card rounded-3xl p-4 sm:p-6 border border-slate-800/80">
          {/* Day Names Header */}
          <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-semibold text-slate-400 uppercase tracking-wider py-2 border-b border-slate-800">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Calendar Day Grid */}
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((dayNum, idx) => {
              if (!dayNum) {
                return <div key={`empty_${idx}`} className="h-28 sm:h-32 rounded-2xl bg-slate-950/20" />;
              }

              const dateFormatted = `${year}-${(month + 1).toString().padStart(2, '0')}-${dayNum.toString().padStart(2, '0')}`;
              const isToday = dateFormatted === todayStr;

              // Events for this day
              const dayEvents = filteredEvents.filter(e => e.startTime.startsWith(dateFormatted));

              return (
                <div
                  key={`day_${dayNum}`}
                  className={`h-28 sm:h-32 rounded-2xl p-2 sm:p-2.5 border flex flex-col justify-between transition-all overflow-hidden ${
                    isToday
                      ? 'bg-indigo-950/30 border-indigo-500/50 shadow-glow'
                      : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                        isToday
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-300'
                      }`}
                    >
                      {dayNum}
                    </span>
                    {dayEvents.length > 0 && (
                      <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
                        {dayEvents.length} item{dayEvents.length > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>

                  {/* Day Events Chips */}
                  <div className="space-y-1 overflow-y-auto custom-scrollbar flex-1 my-1">
                    {dayEvents.slice(0, 3).map((ev) => (
                      <div
                        key={ev.id}
                        title={ev.title}
                        className="text-[10px] sm:text-xs font-medium px-1.5 py-0.5 rounded-md truncate border text-slate-200"
                        style={{
                          backgroundColor: `${ev.color || '#6366f1'}25`,
                          borderColor: `${ev.color || '#6366f1'}40`
                        }}
                      >
                        {ev.title}
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <span className="text-[10px] text-indigo-400 font-semibold pl-1">
                        +{dayEvents.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Agenda View */
        <div className="glass-card rounded-3xl p-6 border border-slate-800/80 space-y-4">
          <h3 className="text-base font-bold text-white tracking-tight mb-2">
            Chronological Agenda & Deadlines
          </h3>

          {filteredEvents.length === 0 ? (
            <p className="text-xs text-slate-400 text-center py-8">No scheduled events found.</p>
          ) : (
            <div className="space-y-3">
              {filteredEvents
                .sort((a, b) => a.startTime.localeCompare(b.startTime))
                .map((ev) => {
                  const dateStr = ev.startTime.split('T')[0];
                  const timeStr = ev.startTime.split('T')[1] || 'All Day';
                  return (
                    <div
                      key={ev.id}
                      className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-4 hover:bg-slate-800/60 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: ev.color || '#6366f1' }}
                        />
                        <div>
                          <h4 className="text-sm font-bold text-white">{ev.title}</h4>
                          {ev.description && (
                            <p className="text-xs text-slate-400 mt-0.5">{ev.description}</p>
                          )}
                          {ev.location && (
                            <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-1">
                              <MapPin className="w-3 h-3" />
                              <span>{ev.location}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-white block">{dateStr}</span>
                        <span className="text-[11px] font-mono text-indigo-300">{timeStr}</span>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
