import React from 'react';
import { useApp } from '../../../context/AppContext';
import { Modal } from '../../common/Modal';
import { Check, Eye, EyeOff } from 'lucide-react';

interface WidgetConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WidgetConfigModal: React.FC<WidgetConfigModalProps> = ({ isOpen, onClose }) => {
  const { profile, toggleWidget } = useApp();

  const widgets = [
    { id: 'greeting', name: 'Greeting & Daily Quote', description: 'Student welcome, date, and inspirational thought' },
    { id: 'today_schedule', name: "Today's Schedule", description: 'Hourly timeline of classes, tasks, and habits' },
    { id: 'upcoming_deadlines', name: 'Upcoming Deadlines', description: 'Countdown to exam dates and assignment submissions' },
    { id: 'focus_snapshot', name: 'Focus & Anti-Procrastination', description: 'Focus timer launcher and daily deep work hours' },
    { id: 'finance_snapshot', name: 'Finance Snapshot', description: 'Monthly budget burn rate and quick expense logger' },
    { id: 'habit_streak', name: 'Habits & Streaks', description: 'Daily habit check-in and streak records' },
    { id: 'progress_summary', name: 'OS Life Progress', description: 'Holistic indicators across academic, tasks, and budget' },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Customize Home Dashboard"
      subtitle="Choose which modules and widgets appear on your Home Dashboard"
      maxWidth="md"
    >
      <div className="space-y-3">
        {widgets.map((widget) => {
          const isVisible = profile.widgetSettings[widget.id] !== false;
          return (
            <div
              key={widget.id}
              onClick={() => toggleWidget(widget.id)}
              className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                isVisible
                  ? 'bg-indigo-600/10 border-indigo-500/30 text-white'
                  : 'bg-slate-900/50 border-slate-800 text-slate-400 opacity-60'
              }`}
            >
              <div>
                <h4 className="text-sm font-semibold">{widget.name}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{widget.description}</p>
              </div>

              <button
                type="button"
                className={`p-2 rounded-xl transition-colors ${
                  isVisible ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-500'
                }`}
              >
                {isVisible ? <Check className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
            </div>
          );
        })}

        <div className="pt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-soft transition-all"
          >
            Save Layout
          </button>
        </div>
      </div>
    </Modal>
  );
};
