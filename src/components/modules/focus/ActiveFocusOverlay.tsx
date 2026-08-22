import React from 'react';
import { useApp } from '../../../context/AppContext';
import {
  Pause,
  Play,
  Square,
  Volume2,
  VolumeX,
  Sparkles,
  AlertTriangle,
  Coffee,
  CheckCircle2
} from 'lucide-react';
import { ambientAudio, AmbientSoundType } from '../../../services/ambientAudio';

export const ActiveFocusOverlay: React.FC = () => {
  const {
    activeFocusState,
    pauseFocusSession,
    resumeFocusSession,
    endFocusSession,
    recordDistraction,
    dismissCheckin,
    dismissBreakPrompt,
    setFocusSound
  } = useApp();

  if (!activeFocusState.isRunning) return null;

  const minutes = Math.floor(activeFocusState.remainingSeconds / 60);
  const seconds = activeFocusState.remainingSeconds % 60;
  const timeFormatted = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const progressPercent = Math.min(
    100,
    Math.round(((activeFocusState.totalSeconds - activeFocusState.remainingSeconds) / activeFocusState.totalSeconds) * 100)
  );

  const soundOptions: { id: AmbientSoundType; label: string }[] = [
    { id: 'none', label: 'Mute' },
    { id: 'binaural_40hz', label: '40Hz Gamma Focus' },
    { id: 'rain', label: 'Rain' },
    { id: 'whitenoise', label: 'White Noise' },
    { id: 'cafe', label: 'Cafe Murmur' },
    { id: 'binaural_theta', label: 'Theta Waves' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#070913] text-white flex flex-col justify-between p-6 sm:p-12 animate-fade-in select-none">
      {/* Top Header Strip */}
      <div className="flex items-center justify-between max-w-4xl mx-auto w-full">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-widest font-bold">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          <span>Active Deep Focus Mode</span>
        </div>

        {/* Ambient Sound Selector */}
        <div className="flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
          <Volume2 className="w-4 h-4 text-indigo-400 ml-2 mr-1" />
          {soundOptions.map((s) => (
            <button
              key={s.id}
              onClick={() => setFocusSound(s.id, activeFocusState.soundVolume)}
              className={`px-2.5 py-1 rounded-xl text-xs font-semibold transition-all ${
                activeFocusState.soundType === s.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Focus Center */}
      <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto w-full my-auto space-y-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold block mb-2">
            Current Single-Task Commitment
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {activeFocusState.taskTitle}
          </h2>
        </div>

        {/* Large Minimal Timer */}
        <div className="relative">
          <div className="text-7xl sm:text-9xl font-mono font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-400 drop-shadow-2xl">
            {timeFormatted}
          </div>

          {activeFocusState.isPaused && (
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse">
              Timer Paused
            </span>
          )}
        </div>

        {/* Minimal Progress Line */}
        <div className="w-full max-w-md space-y-2">
          <div className="w-full h-2 rounded-full bg-slate-800/80 overflow-hidden border border-slate-700/50">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-1000 ease-linear"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-slate-500 font-mono">
            <span>{progressPercent}% Complete</span>
            <span>{activeFocusState.distractionsCount} Distractions Logged</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4 pt-4">
          {activeFocusState.isPaused ? (
            <button
              onClick={resumeFocusSession}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-glow transition-all"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Resume Session</span>
            </button>
          ) : (
            <button
              onClick={pauseFocusSession}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 transition-all"
            >
              <Pause className="w-4 h-4" />
              <span>Pause Timer</span>
            </button>
          )}

          <button
            onClick={() => endFocusSession('completed')}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 font-bold text-sm transition-all"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Finish Early</span>
          </button>

          <button
            onClick={() => endFocusSession('abandoned')}
            className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/20 font-semibold text-xs transition-all"
          >
            <Square className="w-3.5 h-3.5" />
            <span>Cancel</span>
          </button>
        </div>
      </div>

      {/* Periodic Distraction Check-in Modal */}
      {activeFocusState.showCheckin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in">
          <div className="max-w-md w-full p-6 rounded-3xl bg-slate-900 border border-indigo-500/40 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Attention Check-In</h3>
            <p className="text-xs text-slate-300">
              Are you still actively focused on <strong>"{activeFocusState.taskTitle}"</strong>?
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={recordDistraction}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
              >
                I got distracted (+1)
              </button>
              <button
                onClick={dismissCheckin}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-soft transition-colors"
              >
                Yes, still in the zone!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Break Detection Prompt */}
      {activeFocusState.showBreakPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in">
          <div className="max-w-md w-full p-6 rounded-3xl bg-slate-900 border border-amber-500/40 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
              <Coffee className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">90-Minute Focus Milestone</h3>
            <p className="text-xs text-slate-300">
              You've been studying intensively for 90 minutes. Taking a 5–10 minute break to stretch and drink water improves memory retention.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  dismissBreakPrompt();
                  endFocusSession('completed');
                }}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors"
              >
                Take a 10m Break
              </button>
              <button
                onClick={dismissBreakPrompt}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
              >
                Keep Going
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer minimal instruction */}
      <div className="text-center text-xs text-slate-500">
        Press [Pause] to step away • Browser notifications silenced
      </div>
    </div>
  );
};
