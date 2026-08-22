import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import {
  Settings,
  Moon,
  Sun,
  Sparkles,
  Database,
  Download,
  Upload,
  RefreshCw,
  Key,
  Shield,
  Save,
  CheckCircle2
} from 'lucide-react';
import { firebaseService } from '../../../services/firebase';

export const SettingsView: React.FC = () => {
  const {
    profile,
    updateProfile,
    theme,
    setTheme,
    resetAllData,
    exportDataJSON,
    importDataJSON,
    showToast
  } = useApp();

  const [apiKey, setApiKey] = useState(profile.geminiApiKey || '');
  const [firebaseJson, setFirebaseJson] = useState(
    profile.firebaseConfig ? JSON.stringify(profile.firebaseConfig, null, 2) : ''
  );
  const [importJsonText, setImportJsonText] = useState('');
  const [isImportOpen, setIsImportOpen] = useState(false);

  const handleSaveApiKeys = (e: React.FormEvent) => {
    e.preventDefault();
    let parsedFbConfig = undefined;
    if (firebaseJson.trim()) {
      try {
        parsedFbConfig = JSON.parse(firebaseJson);
        firebaseService.init(parsedFbConfig);
      } catch (err) {
        showToast({
          type: 'error',
          title: 'Invalid Firebase Config',
          message: 'Firebase configuration must be valid JSON.'
        });
        return;
      }
    }

    updateProfile({
      geminiApiKey: apiKey.trim() || undefined,
      firebaseConfig: parsedFbConfig
    });

    showToast({
      type: 'success',
      title: 'Settings Saved',
      message: 'API and Cloud configurations updated successfully.'
    });
  };

  const handleExport = () => {
    const json = exportDataJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student_life_os_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    showToast({
      type: 'success',
      title: 'Backup Downloaded',
      message: 'Full JSON archive saved to your device.'
    });
  };

  const handleImport = () => {
    if (!importJsonText.trim()) return;
    const success = importDataJSON(importJsonText);
    if (success) {
      setIsImportOpen(false);
      setImportJsonText('');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-indigo-400" />
          Operating System Settings
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Configure appearance, cloud sync, Gemini intelligence keys, and data sovereignty
        </p>
      </div>

      {/* 1. Theme Configuration */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800/80 space-y-4">
        <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
          <Moon className="w-5 h-5 text-indigo-400" />
          Appearance & Aesthetic Theme
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { id: 'midnight', name: 'Midnight Navy (Default)', desc: 'High-contrast dark OLED aesthetic', bg: 'bg-[#070913]' },
            { id: 'dark', name: 'Slate Dark', desc: 'Calm modern slate interface', bg: 'bg-[#0f172a]' },
            { id: 'light', name: 'Clean Light', desc: 'Crisp daylight paper theme', bg: 'bg-[#f8fafc]' },
          ].map((th) => {
            const isSelected = theme === th.id;
            return (
              <div
                key={th.id}
                onClick={() => setTheme(th.id as any)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-950/20 shadow-glow'
                    : 'border-slate-800 hover:border-slate-700 bg-slate-900/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-white">{th.name}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
                  </div>
                  <p className="text-xs text-slate-400">{th.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. AI & Cloud Sync Configuration */}
      <form onSubmit={handleSaveApiKeys} className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800/80 space-y-5">
        <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          Gemini Intelligence & Firebase Cloud Sync
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Google Gemini API Key (Optional)
            </label>
            <input
              type="password"
              placeholder="AIzaSy... (Leave empty to use built-in local intent engine)"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs sm:text-sm font-mono focus:outline-none focus:border-indigo-500"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              When configured, Student Life OS connects directly to <code>gemini-3.7-flash</code>.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Firebase Configuration JSON (Optional)
            </label>
            <textarea
              rows={4}
              placeholder={`{\n  "apiKey": "...",\n  "authDomain": "...",\n  "projectId": "..."\n}`}
              value={firebaseJson}
              onChange={(e) => setFirebaseJson(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs font-mono focus:outline-none focus:border-indigo-500 custom-scrollbar"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Connect your Firebase Cloud Firestore instance for real-time cloud sync across devices.
            </p>
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-soft transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Cloud & AI Keys</span>
          </button>
        </div>
      </form>

      {/* 3. Data Sovereignty & Backup */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800/80 space-y-4">
        <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
          <Database className="w-5 h-5 text-emerald-400" />
          Data Sovereignty, Backups & Reset
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={handleExport}
            className="p-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 text-left transition-all space-y-1"
          >
            <Download className="w-5 h-5 text-emerald-400 mb-2" />
            <span className="text-sm font-bold text-white block">Export JSON Backup</span>
            <span className="text-xs text-slate-400 block">Download all tasks, grades, and finance history</span>
          </button>

          <button
            onClick={() => setIsImportOpen(true)}
            className="p-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/40 text-left transition-all space-y-1"
          >
            <Upload className="w-5 h-5 text-indigo-400 mb-2" />
            <span className="text-sm font-bold text-white block">Import JSON Archive</span>
            <span className="text-xs text-slate-400 block">Restore a previously saved student life backup</span>
          </button>

          <button
            onClick={() => {
              if (window.confirm('Reset database to initial sample dataset?')) {
                resetAllData();
              }
            }}
            className="p-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-rose-500/40 text-left transition-all space-y-1"
          >
            <RefreshCw className="w-5 h-5 text-rose-400 mb-2" />
            <span className="text-sm font-bold text-white block">Reset to Sample Seed</span>
            <span className="text-xs text-slate-400 block">Reload standard VLSI, DSP, Gym & Budget demo data</span>
          </button>
        </div>

        {isImportOpen && (
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 mt-4 animate-fade-in">
            <label className="block text-xs font-semibold text-slate-300">
              Paste JSON Backup Content
            </label>
            <textarea
              rows={4}
              value={importJsonText}
              onChange={(e) => setImportJsonText(e.target.value)}
              placeholder='{"profile": {...}, "courses": [...]}'
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:outline-none focus:border-indigo-500"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsImportOpen(false)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleImport}
                className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
              >
                Restore Now
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
