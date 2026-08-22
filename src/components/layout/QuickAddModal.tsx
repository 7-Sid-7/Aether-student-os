import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import {
  CheckSquare,
  BookOpen,
  Calendar,
  Activity,
  Wallet,
  Plus,
  Trash2
} from 'lucide-react';

export const QuickAddModal: React.FC = () => {
  const {
    isQuickAddOpen,
    closeQuickAdd,
    quickAddType,
    courses,
    createTask,
    createAssessment,
    createEvent,
    createHabit,
    createTransaction,
    showToast
  } = useApp();

  const [activeType, setActiveType] = useState(quickAddType);

  // Common Date default
  const todayStr = new Date().toISOString().split('T')[0];

  // Task Form State
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskCategory, setTaskCategory] = useState<'academic' | 'project' | 'personal' | 'fitness' | 'finance' | 'other'>('academic');
  const [taskCourseId, setTaskCourseId] = useState(courses[0]?.id || '');
  const [taskPriority, setTaskPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('high');
  const [taskDueDate, setTaskDueDate] = useState(todayStr);
  const [taskDueTime, setTaskDueTime] = useState('18:00');
  const [subtasks, setSubtasks] = useState<string[]>(['']);

  // Assignment / Exam Form State
  const [asgTitle, setAsgTitle] = useState('');
  const [asgType, setAsgType] = useState<'assignment' | 'internal_exam' | 'quiz' | 'lab' | 'project' | 'final_exam'>('assignment');
  const [asgCourseId, setAsgCourseId] = useState(courses[0]?.id || '');
  const [asgDueDate, setAsgDueDate] = useState(todayStr);
  const [asgDueTime, setAsgDueTime] = useState('23:59');
  const [asgMaxScore, setAsgMaxScore] = useState(25);
  const [asgWeight, setAsgWeight] = useState(15);
  const [asgVenue, setAsgVenue] = useState('');
  const [asgNotes, setAsgNotes] = useState('');

  // Event Form State
  const [evTitle, setEvTitle] = useState('');
  const [evCategory, setEvCategory] = useState<'class' | 'exam' | 'assignment' | 'task' | 'fitness' | 'habit' | 'personal'>('personal');
  const [evDate, setEvDate] = useState(todayStr);
  const [evStartTime, setEvStartTime] = useState('14:00');
  const [evEndTime, setEvEndTime] = useState('15:30');
  const [evLocation, setEvLocation] = useState('');

  // Habit Form State
  const [habitTitle, setHabitTitle] = useState('');
  const [habitCategory, setHabitCategory] = useState<'fitness' | 'health' | 'learning' | 'mindset' | 'routine'>('learning');
  const [habitFreq, setHabitFreq] = useState<'daily' | 'weekdays' | 'specific_days'>('daily');
  const [habitTime, setHabitTime] = useState('07:00');
  const [habitMins, setHabitMins] = useState(30);
  const [habitGoal, setHabitGoal] = useState('');

  // Finance Form State
  const [txType, setTxType] = useState<'expense' | 'income'>('expense');
  const [txAmount, setTxAmount] = useState('');
  const [txCategory, setTxCategory] = useState<any>('food');
  const [txDate, setTxDate] = useState(todayStr);
  const [txDesc, setTxDesc] = useState('');

  const handleSubtaskChange = (index: number, val: string) => {
    const updated = [...subtasks];
    updated[index] = val;
    setSubtasks(updated);
  };

  const addSubtaskField = () => setSubtasks(prev => [...prev, '']);
  const removeSubtaskField = (index: number) => setSubtasks(prev => prev.filter((_, i) => i !== index));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeType === 'task') {
      if (!taskTitle.trim()) return;
      const validSubs = subtasks
        .filter(st => st.trim())
        .map((st, i) => ({ id: `sub_${Date.now()}_${i}`, title: st.trim(), completed: false }));

      createTask({
        title: taskTitle.trim(),
        description: taskDesc.trim(),
        category: taskCategory,
        courseId: taskCourseId || undefined,
        priority: taskPriority,
        status: 'todo',
        dueDate: taskDueDate,
        dueTime: taskDueTime,
        subtasks: validSubs,
        tags: [taskCategory]
      });

      showToast({
        type: 'success',
        title: 'Task Created',
        message: `"${taskTitle}" added to your list.`
      });
    } else if (activeType === 'assignment' || activeType === 'exam') {
      if (!asgTitle.trim()) return;
      createAssessment({
        title: asgTitle.trim(),
        courseId: asgCourseId || courses[0]?.id || 'course_default',
        type: asgType,
        dueDate: asgDueDate,
        dueTime: asgDueTime,
        maxScore: Number(asgMaxScore) || 25,
        weightagePercent: Number(asgWeight) || 10,
        status: 'pending',
        venue: asgVenue.trim() || undefined,
        syllabusNotes: asgNotes.trim() || undefined
      });

      showToast({
        type: 'success',
        title: asgType.includes('exam') ? 'Exam Scheduled' : 'Assignment Added',
        message: `"${asgTitle}" due ${asgDueDate}.`
      });
    } else if (activeType === 'event') {
      if (!evTitle.trim()) return;
      createEvent({
        title: evTitle.trim(),
        category: evCategory,
        startTime: `${evDate}T${evStartTime}`,
        endTime: `${evDate}T${evEndTime}`,
        location: evLocation.trim() || undefined,
        color: '#6366f1'
      });

      showToast({
        type: 'success',
        title: 'Event Scheduled',
        message: `"${evTitle}" on ${evDate}.`
      });
    } else if (activeType === 'habit') {
      if (!habitTitle.trim()) return;
      createHabit({
        title: habitTitle.trim(),
        category: habitCategory,
        frequency: habitFreq,
        preferredTime: habitTime,
        durationMinutes: Number(habitMins) || 30,
        goalDescription: habitGoal.trim() || undefined,
        streak: 0,
        bestStreak: 0,
        completions: {},
        reminderEnabled: true
      });

      showToast({
        type: 'success',
        title: 'Habit Started',
        message: `Tracking "${habitTitle}". Let's build a streak!`
      });
    } else if (activeType === 'expense') {
      if (!txAmount || isNaN(Number(txAmount))) return;
      createTransaction({
        type: txType,
        amount: Math.abs(Number(txAmount)),
        category: txCategory,
        date: txDate,
        description: txDesc.trim() || (txType === 'expense' ? 'Expense' : 'Income')
      });

      showToast({
        type: 'success',
        title: txType === 'expense' ? 'Expense Logged' : 'Income Logged',
        message: `$${Number(txAmount).toFixed(2)} recorded.`
      });
    }

    closeQuickAdd();
  };

  const navTypes = [
    { id: 'task', label: 'Task', icon: CheckSquare },
    { id: 'assignment', label: 'Assessment', icon: BookOpen },
    { id: 'event', label: 'Event', icon: Calendar },
    { id: 'habit', label: 'Habit', icon: Activity },
    { id: 'expense', label: 'Finance', icon: Wallet },
  ];

  return (
    <Modal
      isOpen={isQuickAddOpen}
      onClose={closeQuickAdd}
      title="Quick Create"
      subtitle="Add items to your Student Life OS in seconds"
      maxWidth="xl"
    >
      <div>
        {/* Type Selector Tabs */}
        <div className="flex items-center gap-2 mb-6 p-1.5 rounded-xl bg-slate-950/60 border border-slate-800">
          {navTypes.map((t) => {
            const Icon = t.icon;
            const isSelected = activeType === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveType(t.id as any)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* TASK FORM */}
          {activeType === 'task' && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Task Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Finish VLSI DRC verification"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Category</label>
                  <select
                    value={taskCategory}
                    onChange={(e) => setTaskCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  >
                    <option value="academic">Academic</option>
                    <option value="project">Project</option>
                    <option value="personal">Personal</option>
                    <option value="fitness">Fitness</option>
                    <option value="finance">Finance</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Course (Optional)</label>
                  <select
                    value={taskCourseId}
                    onChange={(e) => setTaskCourseId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  >
                    <option value="">None / General</option>
                    {courses.map(c => (
                      <option key={c.id} value={c.id}>{c.code} - {c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={(e) => setTaskPriority(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent 🔥</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Due Date</label>
                  <input
                    type="date"
                    value={taskDueDate}
                    onChange={(e) => setTaskDueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Due Time</label>
                  <input
                    type="time"
                    value={taskDueTime}
                    onChange={(e) => setTaskDueTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Subtasks checklist */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Subtasks Checklist</label>
                <div className="space-y-2">
                  {subtasks.map((st, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder={`Subtask #${i + 1}`}
                        value={st}
                        onChange={(e) => handleSubtaskChange(i, e.target.value)}
                        className="flex-1 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                      />
                      {subtasks.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSubtaskField(i)}
                          className="text-slate-400 hover:text-rose-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addSubtaskField}
                    className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 mt-1 font-semibold"
                  >
                    <Plus className="w-3 h-3" /> Add subtask
                  </button>
                </div>
              </div>
            </>
          )}

          {/* ASSESSMENT / EXAM FORM */}
          {activeType === 'assignment' && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Midterm Examination or Lab Practicum"
                  value={asgTitle}
                  onChange={(e) => setAsgTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Assessment Type</label>
                  <select
                    value={asgType}
                    onChange={(e) => setAsgType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  >
                    <option value="assignment">Assignment</option>
                    <option value="internal_exam">Internal / Midterm Exam</option>
                    <option value="quiz">Quiz</option>
                    <option value="lab">Lab Practicum</option>
                    <option value="project">Project Milestone</option>
                    <option value="final_exam">End-Semester Final</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Course</label>
                  <select
                    value={asgCourseId}
                    onChange={(e) => setAsgCourseId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  >
                    {courses.map(c => (
                      <option key={c.id} value={c.id}>{c.code} - {c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Date</label>
                  <input
                    type="date"
                    value={asgDueDate}
                    onChange={(e) => setAsgDueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Time</label>
                  <input
                    type="time"
                    value={asgDueTime}
                    onChange={(e) => setAsgDueTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Max Score</label>
                  <input
                    type="number"
                    value={asgMaxScore}
                    onChange={(e) => setAsgMaxScore(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Weightage (%)</label>
                  <input
                    type="number"
                    value={asgWeight}
                    onChange={(e) => setAsgWeight(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Venue / Syllabus Notes</label>
                <input
                  type="text"
                  placeholder="e.g. Hall 2 • Modules 1 to 3"
                  value={asgNotes}
                  onChange={(e) => setAsgNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </>
          )}

          {/* CALENDAR EVENT FORM */}
          {activeType === 'event' && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Robotics Club Workshop"
                  value={evTitle}
                  onChange={(e) => setEvTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Date</label>
                  <input
                    type="date"
                    value={evDate}
                    onChange={(e) => setEvDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Start Time</label>
                  <input
                    type="time"
                    value={evStartTime}
                    onChange={(e) => setEvStartTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">End Time</label>
                  <input
                    type="time"
                    value={evEndTime}
                    onChange={(e) => setEvEndTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Location / Room</label>
                <input
                  type="text"
                  placeholder="e.g. Auditorium Hall C"
                  value={evLocation}
                  onChange={(e) => setEvLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </>
          )}

          {/* HABIT FORM */}
          {activeType === 'habit' && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Habit Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 5K Evening Run, 20-min Reading"
                  value={habitTitle}
                  onChange={(e) => setHabitTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Category</label>
                  <select
                    value={habitCategory}
                    onChange={(e) => setHabitCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  >
                    <option value="fitness">Fitness</option>
                    <option value="learning">Learning</option>
                    <option value="mindset">Mindset</option>
                    <option value="health">Health</option>
                    <option value="routine">Routine</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Preferred Time</label>
                  <input
                    type="time"
                    value={habitTime}
                    onChange={(e) => setHabitTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Duration (Mins)</label>
                  <input
                    type="number"
                    value={habitMins}
                    onChange={(e) => setHabitMins(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Why does this habit matter to you?</label>
                <input
                  type="text"
                  placeholder="e.g. Build cardiovascular stamina and clear mental fatigue"
                  value={habitGoal}
                  onChange={(e) => setHabitGoal(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </>
          )}

          {/* FINANCE FORM */}
          {activeType === 'expense' && (
            <>
              <div className="flex items-center gap-3 mb-2">
                <button
                  type="button"
                  onClick={() => setTxType('expense')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                    txType === 'expense'
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                      : 'bg-slate-800/40 text-slate-400 border-slate-700'
                  }`}
                >
                  Expense (−)
                </button>
                <button
                  type="button"
                  onClick={() => setTxType('income')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                    txType === 'income'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-slate-800/40 text-slate-400 border-slate-700'
                  }`}
                >
                  Income (+)
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Amount ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="0.00"
                    value={txAmount}
                    onChange={(e) => setTxAmount(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Category</label>
                  <select
                    value={txCategory}
                    onChange={(e) => setTxCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  >
                    {txType === 'expense' ? (
                      <>
                        <option value="food">Food & Dining</option>
                        <option value="college">College & Supplies</option>
                        <option value="books">Books & Subscriptions</option>
                        <option value="transport">Transport</option>
                        <option value="entertainment">Entertainment</option>
                        <option value="shopping">Shopping</option>
                        <option value="bills">Bills & Utilities</option>
                        <option value="other">Other Expense</option>
                      </>
                    ) : (
                      <>
                        <option value="allowance">Allowance / Family</option>
                        <option value="stipend">University Stipend</option>
                        <option value="freelance">Freelance / Gig</option>
                        <option value="salary">Part-time Job</option>
                        <option value="other">Other Income</option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Description</label>
                <input
                  type="text"
                  placeholder="e.g. Cafeteria lunch with study group"
                  value={txDesc}
                  onChange={(e) => setTxDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800 mt-6">
            <button
              type="button"
              onClick={closeQuickAdd}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-soft hover:shadow-glow transition-all"
            >
              Create Item
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};
