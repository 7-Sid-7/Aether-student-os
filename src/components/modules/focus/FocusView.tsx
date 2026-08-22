import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import {
  Timer,
  Play,
  Zap,
  Coffee,
  Sparkles,
  ShieldAlert,
  Headphones,
  CheckCircle2,
  Lock,
  Clock
} from 'lucide-react';
import { AmbientSoundType } from '../../../services/ambientAudio';
import { Badge } from '../../common/Badge';

export const FocusView: React.FC = () => {
  const {
    focusSessions,
    startFocusSession,
    tasks,
    courses,
    profile,
    activeFocusState
  } = useApp();

  const [sessionTitle, setSessionTitle] = useState('');
  const [selectedTaskId, setSelectedTaskId] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [selectedDuration, setSelectedDuration] = useState<number>(25);
  const [customDuration, setCustomDuration] = useState<string>('');

  const [socialCommitment, setSocialCommitment] = useState(false);

  const presets = [
    { duration: 15, label: '15m Quick Sprint', subtitle: 'Rapid task or inbox clearing', icon: Zap, color: 'indigo' },
    { duration: 25, label: '25m Pomodoro', subtitle: 'Standard single-task interval', icon: Timer, color: 'purple' },
    { duration: 45, label: '45m Deep Work', subtitle: 'Complex coding & derivations', icon: Sparkles, color: 'emerald' },
    { duration: 60, label: '60m Exam Prep', subtitle: 'Intensive syllabus coverage', icon: Coffee, color: 'amber' },
  ];

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    const duration = customDuration ? Number(customDuration) : selectedDuration;
    const title = sessionTitle.trim() || (selectedTaskId ? tasks.find(t => t.id === selectedTaskId)?.title : 'Deep Study Session') || 'Single-Task Focus';

    startFocusSession(title, duration || 25, selectedCourseId || undefined, selectedTaskId || undefined);
  };

  const handleTaskSelect = (taskId: string) => {
    setSelectedTaskId(taskId);
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      setSessionTitle(task.title);
      if (task.courseId) setSelectedCourseId(task.courseId);
    }
  };

  const totalFocusAllTime = focusSessions.reduce((sum, s) => sum + s.completedMinutes, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Timer className="w-6 h-6 text-rose-400" />
            Anti-Procrastination & Focus Suite
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Protect your attention with single-task commitments, ambient audio, and distraction barriers
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-400" />
            <span>Total Logged Focus: <strong className="text-white">{Math.round(totalFocusAllTime / 60)}h {totalFocusAllTime % 60}m</strong></span>
          </div>
        </div>
      </div>

      {/* Main Grid: Launcher + Anti-Doomscroll Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Launcher Form */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 border border-slate-800/80 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">Configure Your Focus Session</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Choose what you are working on and the target duration.
            </p>
          </div>

          <form onSubmit={handleStart} className="space-y-5">
            {/* Task or Goal Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                What are you focusing on right now? *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. CMOS Inverter Stick Diagram or DSP FFT Derivations"
                value={sessionTitle}
                onChange={(e) => setSessionTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-slate-900/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors shadow-inner"
              />
            </div>

            {/* Link to Open Task */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Link to Open Task (Optional)
                </label>
                <select
                  value={selectedTaskId}
                  onChange={(e) => handleTaskSelect(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                >
                  <option value="">None / Custom Session</option>
                  {tasks.filter(t => t.status !== 'completed').map(t => (
                    <option key={t.id} value={t.id}>{t.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Course Association
                </label>
                <select
                  value={selectedCourseId}
                  onChange={(e) => setSelectedCourseId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                >
                  <option value="">General / Personal</option>
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>{c.code} - {c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Duration Presets */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Select Session Duration
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {presets.map((preset) => {
                  const Icon = preset.icon;
                  const isSelected = selectedDuration === preset.duration && !customDuration;
                  return (
                    <div
                      key={preset.duration}
                      onClick={() => {
                        setSelectedDuration(preset.duration);
                        setCustomDuration('');
                      }}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-glow'
                          : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-indigo-400' : 'text-slate-500'}`} />
                        <span className="text-xs font-mono font-bold">{preset.duration}m</span>
                      </div>
                      <div>
                        <span className="text-xs font-bold block">{preset.label.split(' ')[1]}</span>
                        <span className="text-[10px] text-slate-400">{preset.subtitle}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Launch Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-indigo-600 to-purple-600 hover:from-rose-500 hover:via-indigo-500 hover:to-purple-500 text-white font-extrabold text-sm shadow-soft hover:shadow-glow transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>Enter Distraction-Free Focus Room</span>
            </button>
          </form>
        </div>

        {/* Right: Anti-Doomscrolling Friction Barrier */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card rounded-3xl p-6 border border-slate-800/80 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">Social Media Friction Shield</h3>
                <p className="text-xs text-slate-400">Intention commitment before opening feeds</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Before checking Instagram, YouTube Shorts, or X, verify your intention:
            </p>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5 text-xs text-slate-300">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={socialCommitment}
                  onChange={(e) => setSocialCommitment(e.target.checked)}
                  className="mt-0.5 rounded accent-indigo-500"
                />
                <span>I have completed my scheduled tasks for this block and I am consciously taking a planned 10-minute break.</span>
              </label>
            </div>

            <div className="space-y-1 text-xs text-slate-400">
              <span className="font-semibold text-slate-300 block mb-1">Configured Distraction Blocklist:</span>
              {profile.focusSettings?.blockedWebsites.map((site) => (
                <span key={site} className="inline-block px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700/60 text-[11px] text-slate-400 mr-1.5 mb-1.5 font-mono">
                  {site}
                </span>
              ))}
            </div>
          </div>

          {/* Recent Focus History */}
          <div className="glass-card rounded-3xl p-6 border border-slate-800/80 space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Recent Completed Focus Sessions
            </h4>

            <div className="space-y-2 max-h-[220px] overflow-y-auto custom-scrollbar pr-1">
              {focusSessions.slice(0, 4).map((session) => (
                <div
                  key={session.id}
                  className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="min-w-0 pr-2">
                    <span className="font-semibold text-white block truncate">{session.taskTitle}</span>
                    <span className="text-[10px] text-slate-400">
                      {session.startedAt.split('T')[0]} • {session.distractionsCount} distractions
                    </span>
                  </div>

                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 font-mono font-bold text-[11px] shrink-0 border border-emerald-500/30">
                    {session.completedMinutes} mins
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
