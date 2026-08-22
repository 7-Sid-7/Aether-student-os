import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../../context/AppContext';
import {
  Sparkles,
  X,
  Send,
  Mic,
  Trash2,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Bot,
  User as UserIcon,
  Play
} from 'lucide-react';

export const AIAssistantDrawer: React.FC = () => {
  const {
    isAIDrawerOpen,
    setIsAIDrawerOpen,
    aiMessages,
    isAILoading,
    sendAIMessage,
    clearAIHistory,
    setIsVoiceModalOpen,
    profile
  } = useApp();

  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isAIDrawerOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, isAIDrawerOpen]);

  if (!isAIDrawerOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isAILoading) return;
    const text = inputVal;
    setInputVal('');
    await sendAIMessage(text);
  };

  const samplePrompts = [
    "What do I have today?",
    "Plan my preparation for VLSI exam",
    "Start a 25 minute focus session",
    "How much have I spent this month?",
    "Add task: Solve DSP assignment 2",
    "Record $12 expense for cafeteria"
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fade-in pointer-events-none">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm pointer-events-auto transition-opacity"
        onClick={() => setIsAIDrawerOpen(false)}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-lg bg-slate-900 border-l border-slate-800 shadow-2xl h-full flex flex-col pointer-events-auto z-10">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-500 flex items-center justify-center shadow-glow">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-1.5">
                Gemini OS Assistant
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {profile.geminiApiKey ? '3.7 Flash Live' : 'Active Local Engine'}
                </span>
              </h3>
              <p className="text-xs text-slate-400">Context-aware tool-calling agent</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={clearAIHistory}
              title="Clear History"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsAIDrawerOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-4 sm:p-5 overflow-y-auto custom-scrollbar space-y-4">
          {aiMessages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/30 text-purple-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-indigo-600 text-white rounded-br-none'
                      : 'bg-slate-800/80 border border-slate-700/70 text-slate-200 rounded-bl-none shadow-soft'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.content}</div>

                  {/* Action Execution Result Pill */}
                  {msg.actionExecuted && (
                    <div className={`mt-3 p-2.5 rounded-xl border flex items-center gap-2 text-xs font-semibold ${
                      msg.actionExecuted.success
                        ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                        : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                    }`}>
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{msg.actionExecuted.details}</span>
                    </div>
                  )}

                  <span className="block text-[10px] text-slate-400 mt-2 text-right">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    {profile.name.charAt(0)}
                  </div>
                )}
              </div>
            );
          })}

          {isAILoading && (
            <div className="flex gap-3 justify-start items-center">
              <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/30 text-purple-300 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700/70 text-xs text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-pink-400 animate-bounce [animation-delay:0.4s]" />
                <span className="ml-1 font-semibold text-slate-300">Gemini is thinking...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 border-t border-slate-800/60 bg-slate-950/40 flex items-center gap-2 overflow-x-auto custom-scrollbar no-scrollbar">
          {samplePrompts.map((p, i) => (
            <button
              key={i}
              onClick={() => sendAIMessage(p)}
              disabled={isAILoading}
              className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 hover:text-white border border-slate-700/80 whitespace-nowrap transition-all shrink-0"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-800 bg-slate-900">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsAIDrawerOpen(false);
                setIsVoiceModalOpen(true);
              }}
              title="Speak with Voice Assistant"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-indigo-400 border border-slate-700 transition-colors"
            >
              <Mic className="w-4 h-4" />
            </button>

            <input
              type="text"
              placeholder="Ask anything or command your OS..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              disabled={isAILoading}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            />

            <button
              type="submit"
              disabled={!inputVal.trim() || isAILoading}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white shadow-soft transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
