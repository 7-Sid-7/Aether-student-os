import React, { useState, useEffect } from 'react';
import { useApp } from '../../../context/AppContext';
import { speechEngine } from '../../../services/speech';
import {
  Mic,
  MicOff,
  X,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Volume2
} from 'lucide-react';
import { AIActionPayload } from '../../../types';
import { askGeminiAssistant } from '../../../services/gemini';
import { AIActionDispatcher } from '../../../services/aiActionDispatcher';

export const VoiceAssistantModal: React.FC = () => {
  const {
    isVoiceModalOpen,
    setIsVoiceModalOpen,
    profile,
    tasks,
    courses,
    assessments,
    events,
    habits,
    transactions,
    createTask,
    updateTask,
    deleteTask,
    createEvent,
    createHabit,
    createTransaction,
    startFocusSession,
    showToast
  } = useApp();

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [statusMessage, setStatusMessage] = useState('Listening for your voice command...');
  const [pendingAction, setPendingAction] = useState<AIActionPayload | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  useEffect(() => {
    if (isVoiceModalOpen) {
      startListening();
    } else {
      stopListening();
    }
  }, [isVoiceModalOpen]);

  const startListening = () => {
    setTranscript('');
    setPendingAction(null);
    setStatusMessage('Listening for your command...');

    speechEngine.startListening({
      onStart: () => setIsListening(true),
      onResult: (text, isFinal) => {
        setTranscript(text);
        if (isFinal) {
          handleVoiceCommand(text);
        }
      },
      onError: (err) => {
        setIsListening(false);
        setStatusMessage(err);
      },
      onEnd: () => setIsListening(false),
    });
  };

  const stopListening = () => {
    speechEngine.stopListening();
    setIsListening(false);
  };

  const handleVoiceCommand = async (commandText: string) => {
    setStatusMessage('Analyzing intent with Gemini...');
    setIsExecuting(true);

    try {
      const todayStr = new Date().toISOString().split('T')[0];
      const spentMonth = transactions
        .filter(t => t.type === 'expense' && t.date.startsWith(todayStr.substring(0, 7)))
        .reduce((sum, t) => sum + t.amount, 0);

      const contextData = {
        studentName: profile.name,
        degree: profile.degree,
        semester: profile.semester,
        todayDate: todayStr,
        tasks,
        courses,
        assessments,
        events,
        habits,
        financialSummary: {
          monthlyLimit: profile.budget.monthlyLimit,
          totalSpentThisMonth: spentMonth,
          remainingBudget: Math.max(0, profile.budget.monthlyLimit - spentMonth)
        }
      };

      const result = await askGeminiAssistant(commandText, contextData, profile.geminiApiKey);

      if (result.action) {
        setPendingAction(result.action);
        setStatusMessage('Action prepared. Please confirm:');
        speechEngine.speak(result.text);
      } else {
        setStatusMessage(result.text);
        speechEngine.speak(result.text);
      }
    } catch (e: any) {
      setStatusMessage("Could not process voice command.");
    } finally {
      setIsExecuting(false);
    }
  };

  const confirmAction = () => {
    if (!pendingAction) return;

    const res = AIActionDispatcher.executeAction(pendingAction, {
      createTask,
      updateTask,
      deleteTask,
      createEvent,
      createHabit,
      createTransaction,
      startFocusSession,
      showToast,
      courses,
      tasks,
      assessments,
      events
    });

    speechEngine.speak(res.message);
    setPendingAction(null);
    setIsVoiceModalOpen(false);
  };

  if (!isVoiceModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md p-6 sm:p-8 rounded-3xl bg-slate-900 border border-indigo-500/40 shadow-2xl flex flex-col items-center text-center space-y-6">
        {/* Close Button */}
        <button
          onClick={() => {
            stopListening();
            setIsVoiceModalOpen(false);
          }}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Animated Mic Waveform */}
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-glow text-white">
            <Mic className="w-8 h-8" />
          </div>

          {/* Animated Waveform Bars */}
          {isListening && (
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1">
              <span className="w-1 bg-indigo-400 rounded-full animate-wave-1" />
              <span className="w-1 bg-purple-400 rounded-full animate-wave-2" />
              <span className="w-1 bg-pink-400 rounded-full animate-wave-3" />
              <span className="w-1 bg-indigo-400 rounded-full animate-wave-4" />
              <span className="w-1 bg-purple-400 rounded-full animate-wave-5" />
            </div>
          )}
        </div>

        <div>
          <h3 className="text-xl font-bold text-white tracking-tight">Voice Operating System</h3>
          <p className="text-xs text-slate-400 mt-1">{statusMessage}</p>
        </div>

        {/* Live Transcript Box */}
        <div className="w-full p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs sm:text-sm italic min-h-[60px] flex items-center justify-center">
          {transcript ? `"${transcript}"` : 'Say "What do I have today?", "Add gym tomorrow at 7", or "Start focus"'}
        </div>

        {/* Action Confirmation Card */}
        {pendingAction && (
          <div className="w-full p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/40 text-left space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-300 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Confirm Operation</span>
            </div>
            <p className="text-xs text-white font-medium">
              {pendingAction.description}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={confirmAction}
                className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-soft transition-all flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Confirm & Execute</span>
              </button>
              <button
                onClick={() => setPendingAction(null)}
                className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Voice Trigger Buttons */}
        <div className="flex items-center gap-3">
          {isListening ? (
            <button
              onClick={stopListening}
              className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <MicOff className="w-4 h-4" />
              <span>Stop Listening</span>
            </button>
          ) : (
            <button
              onClick={startListening}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-soft transition-all flex items-center gap-1.5"
            >
              <Mic className="w-4 h-4" />
              <span>Tap to Speak</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
