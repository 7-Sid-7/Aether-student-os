import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import confetti from 'canvas-confetti';
import {
  StudentProfile,
  Course,
  Assessment,
  StudentTask,
  CalendarEvent,
  Habit,
  Transaction,
  FocusSession,
  ToastNotification,
  AIMessage,
  ThemeMode,
  BudgetConfig
} from '../types';
import { StorageService, AppStateData } from '../services/storage';
import { ambientAudio, AmbientSoundType } from '../services/ambientAudio';
import { askGeminiAssistant } from '../services/gemini';
import { AIActionDispatcher } from '../services/aiActionDispatcher';

export interface ActiveFocusState {
  isRunning: boolean;
  isPaused: boolean;
  taskTitle: string;
  taskId?: string;
  courseId?: string;
  totalSeconds: number;
  remainingSeconds: number;
  soundType: AmbientSoundType;
  soundVolume: number;
  distractionsCount: number;
  elapsedSeconds: number;
  showCheckin: boolean;
  showBreakPrompt: boolean;
}

interface AppContextType {
  // Navigation & UI state
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toasts: ToastNotification[];
  showToast: (toast: Omit<ToastNotification, 'id'>) => void;
  dismissToast: (id: string) => void;
  isAIDrawerOpen: boolean;
  setIsAIDrawerOpen: (open: boolean) => void;
  isVoiceModalOpen: boolean;
  setIsVoiceModalOpen: (open: boolean) => void;
  isQuickAddOpen: boolean;
  quickAddType: 'task' | 'assignment' | 'exam' | 'event' | 'habit' | 'expense';
  openQuickAdd: (type?: 'task' | 'assignment' | 'exam' | 'event' | 'habit' | 'expense') => void;
  closeQuickAdd: () => void;

  // Domain Entities
  profile: StudentProfile;
  courses: Course[];
  assessments: Assessment[];
  tasks: StudentTask[];
  events: CalendarEvent[];
  habits: Habit[];
  transactions: Transaction[];
  focusSessions: FocusSession[];

  // Entity Mutators
  createTask: (task: Omit<StudentTask, 'id' | 'createdAt'>) => StudentTask;
  updateTask: (id: string, updates: Partial<StudentTask>) => void;
  deleteTask: (id: string) => void;
  toggleTaskComplete: (id: string) => void;
  toggleSubtask: (taskId: string, subtaskId: string) => void;

  createCourse: (course: Omit<Course, 'id'>) => Course;
  updateCourse: (id: string, updates: Partial<Course>) => void;
  deleteCourse: (id: string) => void;

  createAssessment: (assessment: Omit<Assessment, 'id'>) => Assessment;
  updateAssessment: (id: string, updates: Partial<Assessment>) => void;
  deleteAssessment: (id: string) => void;

  createEvent: (event: Omit<CalendarEvent, 'id'>) => CalendarEvent;
  updateEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;

  createHabit: (habit: Omit<Habit, 'id'>) => Habit;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  toggleHabitDay: (habitId: string, dateStr: string) => void;

  createTransaction: (tx: Omit<Transaction, 'id'>) => Transaction;
  deleteTransaction: (id: string) => void;
  updateBudget: (budget: BudgetConfig) => void;

  // Focus Session Controls
  activeFocusState: ActiveFocusState;
  startFocusSession: (taskTitle: string, durationMinutes: number, courseId?: string, taskId?: string) => void;
  pauseFocusSession: () => void;
  resumeFocusSession: () => void;
  endFocusSession: (status?: 'completed' | 'abandoned') => void;
  recordDistraction: () => void;
  dismissCheckin: () => void;
  dismissBreakPrompt: () => void;
  setFocusSound: (type: AmbientSoundType, volume?: number) => void;

  // Profile & Preferences
  updateProfile: (updates: Partial<StudentProfile>) => void;
  toggleWidget: (widgetId: string) => void;
  resetAllData: () => void;
  exportDataJSON: () => string;
  importDataJSON: (jsonStr: string) => boolean;

  // AI Chat & Assistant
  aiMessages: AIMessage[];
  isAILoading: boolean;
  sendAIMessage: (userText: string) => Promise<void>;
  clearAIHistory: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load initial local data
  const [initialData] = useState<AppStateData>(() => StorageService.loadInitialState());

  const [profile, setProfile] = useState<StudentProfile>(initialData.profile);
  const [courses, setCourses] = useState<Course[]>(initialData.courses);
  const [assessments, setAssessments] = useState<Assessment[]>(initialData.assessments);
  const [tasks, setTasks] = useState<StudentTask[]>(initialData.tasks);
  const [events, setEvents] = useState<CalendarEvent[]>(initialData.events);
  const [habits, setHabits] = useState<Habit[]>(initialData.habits);
  const [transactions, setTransactions] = useState<Transaction[]>(initialData.transactions);
  const [focusSessions, setFocusSessions] = useState<FocusSession[]>(initialData.focusSessions);

  // UI state
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [isAIDrawerOpen, setIsAIDrawerOpen] = useState<boolean>(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState<boolean>(false);
  const [isQuickAddOpen, setIsQuickAddOpen] = useState<boolean>(false);
  const [quickAddType, setQuickAddType] = useState<'task' | 'assignment' | 'exam' | 'event' | 'habit' | 'expense'>('task');

  // AI Assistant Chat Messages
  const [aiMessages, setAIMessages] = useState<AIMessage[]>([
    {
      id: 'ai_welcome',
      role: 'assistant',
      content: `Hello ${initialData.profile.name || 'there'}! I am **Aether AI**, your personal intelligence cockpit. How can I help you organize your classes, tasks, focus, or budget today?`,
      timestamp: new Date().toISOString()
    }
  ]);
  const [isAILoading, setIsAILoading] = useState<boolean>(false);

  // Focus Timer state
  const [activeFocusState, setActiveFocusState] = useState<ActiveFocusState>({
    isRunning: false,
    isPaused: false,
    taskTitle: '',
    totalSeconds: 25 * 60,
    remainingSeconds: 25 * 60,
    soundType: initialData.profile.focusSettings?.soundType || 'binaural_40hz',
    soundVolume: initialData.profile.focusSettings?.soundVolume ?? 0.5,
    distractionsCount: 0,
    elapsedSeconds: 0,
    showCheckin: false,
    showBreakPrompt: false
  });

  // Apply theme dynamically to HTML and Body
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark', 'midnight');
    
    if (profile.theme === 'light') {
      root.classList.add('light');
    } else if (profile.theme === 'midnight') {
      root.classList.add('dark', 'midnight');
    } else {
      root.classList.add('dark');
    }
  }, [profile.theme]);

  // Persist state updates to storage
  useEffect(() => { StorageService.saveProfile(profile); }, [profile]);
  useEffect(() => { StorageService.saveCourses(courses); }, [courses]);
  useEffect(() => { StorageService.saveAssessments(assessments); }, [assessments]);
  useEffect(() => { StorageService.saveTasks(tasks); }, [tasks]);
  useEffect(() => { StorageService.saveEvents(events); }, [events]);
  useEffect(() => { StorageService.saveHabits(habits); }, [habits]);
  useEffect(() => { StorageService.saveTransactions(transactions); }, [transactions]);
  useEffect(() => { StorageService.saveFocusSessions(focusSessions); }, [focusSessions]);

  // Toast System
  const showToast = useCallback((toast: Omit<ToastNotification, 'id'>) => {
    const id = `toast_${Date.now()}_${Math.random()}`;
    const newToast: ToastNotification = { ...toast, id };
    setToasts(prev => [...prev, newToast]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, toast.durationMs || 4000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Quick Add helper
  const openQuickAdd = useCallback((type: 'task' | 'assignment' | 'exam' | 'event' | 'habit' | 'expense' = 'task') => {
    setQuickAddType(type);
    setIsQuickAddOpen(true);
  }, []);

  const closeQuickAdd = useCallback(() => {
    setIsQuickAddOpen(false);
  }, []);

  // Theme mutator
  const setTheme = useCallback((newTheme: ThemeMode) => {
    setProfile(prev => ({ ...prev, theme: newTheme }));
  }, []);

  // Task Mutators
  const createTask = useCallback((taskData: Omit<StudentTask, 'id' | 'createdAt'>): StudentTask => {
    const newTask: StudentTask = {
      ...taskData,
      id: `task_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);

    // Also create a linked calendar event if due date is present
    if (newTask.dueDate) {
      const startTime = newTask.dueTime ? `${newTask.dueDate}T${newTask.dueTime}` : `${newTask.dueDate}T18:00`;
      setEvents(prev => [
        {
          id: `ev_task_${newTask.id}`,
          title: `Task: ${newTask.title}`,
          category: 'task',
          startTime,
          endTime: startTime,
          courseId: newTask.courseId,
          linkedItemId: newTask.id,
          color: newTask.priority === 'urgent' ? '#ef4444' : '#6366f1'
        },
        ...prev
      ]);
    }

    return newTask;
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<StudentTask>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    setEvents(prev => prev.filter(e => e.linkedItemId !== id));
  }, []);

  const toggleTaskComplete = useCallback((id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const isNowCompleted = t.status !== 'completed';
        if (isNowCompleted) {
          confetti({ particleCount: 35, spread: 60, origin: { y: 0.8 } });
        }
        return {
          ...t,
          status: isNowCompleted ? 'completed' : 'todo',
          completedAt: isNowCompleted ? new Date().toISOString() : undefined
        };
      }
      return t;
    }));
  }, []);

  const toggleSubtask = useCallback((taskId: string, subtaskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const updatedSubs = t.subtasks.map(st =>
          st.id === subtaskId ? { ...st, completed: !st.completed } : st
        );
        const allDone = updatedSubs.length > 0 && updatedSubs.every(st => st.completed);
        return {
          ...t,
          subtasks: updatedSubs,
          status: allDone ? 'completed' : (t.status === 'completed' ? 'in_progress' : t.status),
          completedAt: allDone ? new Date().toISOString() : undefined
        };
      }
      return t;
    }));
  }, []);

  // Course Mutators
  const createCourse = useCallback((courseData: Omit<Course, 'id'>): Course => {
    const newCourse: Course = {
      ...courseData,
      id: `course_${Date.now()}`
    };
    setCourses(prev => [...prev, newCourse]);
    return newCourse;
  }, []);

  const updateCourse = useCallback((id: string, updates: Partial<Course>) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);

  const deleteCourse = useCallback((id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  }, []);

  // Assessment Mutators
  const createAssessment = useCallback((assessmentData: Omit<Assessment, 'id'>): Assessment => {
    const newAssessment: Assessment = {
      ...assessmentData,
      id: `asg_${Date.now()}`
    };
    setAssessments(prev => [newAssessment, ...prev]);

    // Add to calendar
    const isExam = newAssessment.type.includes('exam');
    const startTime = newAssessment.dueTime ? `${newAssessment.dueDate}T${newAssessment.dueTime}` : `${newAssessment.dueDate}T10:00`;
    setEvents(prev => [
      {
        id: `ev_asg_${newAssessment.id}`,
        title: `${isExam ? 'Exam' : 'Due'}: ${newAssessment.title}`,
        category: isExam ? 'exam' : 'assignment',
        startTime,
        endTime: startTime,
        courseId: newAssessment.courseId,
        linkedItemId: newAssessment.id,
        color: isExam ? '#f59e0b' : '#ec4899'
      },
      ...prev
    ]);

    return newAssessment;
  }, []);

  const updateAssessment = useCallback((id: string, updates: Partial<Assessment>) => {
    setAssessments(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  }, []);

  const deleteAssessment = useCallback((id: string) => {
    setAssessments(prev => prev.filter(a => a.id !== id));
    setEvents(prev => prev.filter(e => e.linkedItemId !== id));
  }, []);

  // Calendar Event Mutators
  const createEvent = useCallback((eventData: Omit<CalendarEvent, 'id'>): CalendarEvent => {
    const newEvent: CalendarEvent = {
      ...eventData,
      id: `event_${Date.now()}`
    };
    setEvents(prev => [...prev, newEvent]);
    return newEvent;
  }, []);

  const updateEvent = useCallback((id: string, updates: Partial<CalendarEvent>) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  }, []);

  // Habit Mutators
  const createHabit = useCallback((habitData: Omit<Habit, 'id'>): Habit => {
    const newHabit: Habit = {
      ...habitData,
      id: `habit_${Date.now()}`
    };
    setHabits(prev => [...prev, newHabit]);
    return newHabit;
  }, []);

  const updateHabit = useCallback((id: string, updates: Partial<Habit>) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, ...updates } : h));
  }, []);

  const deleteHabit = useCallback((id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  }, []);

  const toggleHabitDay = useCallback((habitId: string, dateStr: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id === habitId) {
        const isDone = !!h.completions[dateStr];
        const newCompletions = { ...h.completions };
        if (isDone) {
          delete newCompletions[dateStr];
        } else {
          newCompletions[dateStr] = true;
          confetti({ particleCount: 20, spread: 50, origin: { y: 0.85 } });
        }

        // Recalculate streak
        let currentStreak = 0;
        const checkDate = new Date();
        while (true) {
          const key = checkDate.toISOString().split('T')[0];
          if (newCompletions[key]) {
            currentStreak++;
            checkDate.setDate(checkDate.getDate() - 1);
          } else {
            if (currentStreak === 0) {
              const yesterday = new Date();
              yesterday.setDate(yesterday.getDate() - 1);
              const yKey = yesterday.toISOString().split('T')[0];
              if (newCompletions[yKey]) {
                currentStreak++;
                checkDate.setDate(checkDate.getDate() - 2);
                continue;
              }
            }
            break;
          }
        }

        return {
          ...h,
          completions: newCompletions,
          streak: currentStreak,
          bestStreak: Math.max(h.bestStreak, currentStreak)
        };
      }
      return h;
    }));
  }, []);

  // Finance Mutators (in Rupees ₹)
  const createTransaction = useCallback((txData: Omit<Transaction, 'id'>): Transaction => {
    const newTx: Transaction = {
      ...txData,
      id: `tx_${Date.now()}`
    };
    setTransactions(prev => [newTx, ...prev]);
    return newTx;
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  const updateBudget = useCallback((budget: BudgetConfig) => {
    setProfile(prev => ({ ...prev, budget }));
  }, []);

  // Focus Session Management
  const startFocusSession = useCallback((
    taskTitle: string,
    durationMinutes: number,
    courseId?: string,
    taskId?: string
  ) => {
    const totalSecs = durationMinutes * 60;
    const sound = profile.focusSettings?.soundType || 'binaural_40hz';
    const volume = profile.focusSettings?.soundVolume ?? 0.5;

    setActiveFocusState({
      isRunning: true,
      isPaused: false,
      taskTitle,
      taskId,
      courseId,
      totalSeconds: totalSecs,
      remainingSeconds: totalSecs,
      soundType: sound,
      soundVolume: volume,
      distractionsCount: 0,
      elapsedSeconds: 0,
      showCheckin: false,
      showBreakPrompt: false
    });

    if (sound !== 'none') {
      ambientAudio.play(sound, volume);
    }
  }, [profile.focusSettings]);

  const pauseFocusSession = useCallback(() => {
    setActiveFocusState(prev => ({ ...prev, isPaused: true }));
    ambientAudio.stop();
  }, []);

  const resumeFocusSession = useCallback(() => {
    setActiveFocusState(prev => {
      if (prev.soundType !== 'none') {
        ambientAudio.play(prev.soundType, prev.soundVolume);
      }
      return { ...prev, isPaused: false };
    });
  }, []);

  const endFocusSession = useCallback((status: 'completed' | 'abandoned' = 'completed') => {
    ambientAudio.stop();
    setActiveFocusState(prev => {
      const completedMins = Math.round(prev.elapsedSeconds / 60);

      if (completedMins >= 1 || status === 'completed') {
        const sessionRecord: FocusSession = {
          id: `focus_${Date.now()}`,
          taskTitle: prev.taskTitle,
          taskId: prev.taskId,
          courseId: prev.courseId,
          durationMinutes: Math.round(prev.totalSeconds / 60),
          completedMinutes: Math.max(1, completedMins),
          startedAt: new Date(Date.now() - prev.elapsedSeconds * 1000).toISOString(),
          endedAt: new Date().toISOString(),
          status,
          distractionsCount: prev.distractionsCount
        };
        setFocusSessions(history => [sessionRecord, ...history]);
      }

      if (status === 'completed') {
        confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
        showToast({
          type: 'success',
          title: 'Focus Session Completed!',
          message: `Great job on "${prev.taskTitle}". You stayed focused for ${Math.round(prev.totalSeconds / 60)} minutes.`
        });
      }

      return {
        isRunning: false,
        isPaused: false,
        taskTitle: '',
        totalSeconds: 25 * 60,
        remainingSeconds: 25 * 60,
        soundType: 'none',
        soundVolume: 0.5,
        distractionsCount: 0,
        elapsedSeconds: 0,
        showCheckin: false,
        showBreakPrompt: false
      };
    });
  }, [showToast]);

  const recordDistraction = useCallback(() => {
    setActiveFocusState(prev => ({
      ...prev,
      distractionsCount: prev.distractionsCount + 1,
      showCheckin: false
    }));
  }, []);

  const dismissCheckin = useCallback(() => {
    setActiveFocusState(prev => ({ ...prev, showCheckin: false }));
  }, []);

  const dismissBreakPrompt = useCallback(() => {
    setActiveFocusState(prev => ({ ...prev, showBreakPrompt: false }));
  }, []);

  const setFocusSound = useCallback((type: AmbientSoundType, volume: number = 0.5) => {
    setActiveFocusState(prev => {
      if (prev.isRunning && !prev.isPaused) {
        ambientAudio.play(type, volume);
      }
      return { ...prev, soundType: type, soundVolume: volume };
    });
  }, []);

  // Timer Tick Engine
  useEffect(() => {
    let interval: any = null;
    if (activeFocusState.isRunning && !activeFocusState.isPaused) {
      interval = setInterval(() => {
        setActiveFocusState(prev => {
          if (prev.remainingSeconds <= 1) {
            endFocusSession('completed');
            return prev;
          }

          const newRemaining = prev.remainingSeconds - 1;
          const newElapsed = prev.elapsedSeconds + 1;

          const checkinSecs = (profile.focusSettings?.checkinIntervalMinutes || 20) * 60;
          const shouldCheckin = newElapsed > 0 && newElapsed % checkinSecs === 0 && !prev.showCheckin;
          const shouldBreak = profile.focusSettings?.autoBreakPrompt && newElapsed >= 5400 && !prev.showBreakPrompt;

          return {
            ...prev,
            remainingSeconds: newRemaining,
            elapsedSeconds: newElapsed,
            showCheckin: shouldCheckin ? true : prev.showCheckin,
            showBreakPrompt: shouldBreak ? true : prev.showBreakPrompt
          };
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeFocusState.isRunning, activeFocusState.isPaused, endFocusSession, profile.focusSettings]);

  // Profile & Widget updates
  const updateProfile = useCallback((updates: Partial<StudentProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  }, []);

  const toggleWidget = useCallback((widgetId: string) => {
    setProfile(prev => ({
      ...prev,
      widgetSettings: {
        ...prev.widgetSettings,
        [widgetId]: !prev.widgetSettings[widgetId]
      }
    }));
  }, []);

  // Reset / Import / Export
  const resetAllData = useCallback(() => {
    const fresh = StorageService.resetToSeedData();
    setProfile(fresh.profile);
    setCourses(fresh.courses);
    setAssessments(fresh.assessments);
    setTasks(fresh.tasks);
    setEvents(fresh.events);
    setHabits(fresh.habits);
    setTransactions(fresh.transactions);
    setFocusSessions(fresh.focusSessions);
    showToast({
      type: 'info',
      title: 'Database Reset',
      message: 'Restored initial student dataset.'
    });
  }, [showToast]);

  const exportDataJSON = useCallback((): string => {
    return StorageService.exportData();
  }, []);

  const importDataJSON = useCallback((jsonStr: string): boolean => {
    try {
      const imported = StorageService.importData(jsonStr);
      setProfile(imported.profile);
      setCourses(imported.courses);
      setAssessments(imported.assessments);
      setTasks(imported.tasks);
      setEvents(imported.events);
      setHabits(imported.habits);
      setTransactions(imported.transactions);
      setFocusSessions(imported.focusSessions);
      showToast({
        type: 'success',
        title: 'Data Imported',
        message: 'Your backup was restored successfully!'
      });
      return true;
    } catch (e) {
      showToast({
        type: 'error',
        title: 'Import Failed',
        message: 'Invalid JSON backup format.'
      });
      return false;
    }
  }, [showToast]);

  // AI Assistant Chat Handler
  const sendAIMessage = useCallback(async (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: AIMessage = {
      id: `msg_${Date.now()}_user`,
      role: 'user',
      content: userText,
      timestamp: new Date().toISOString()
    };

    setAIMessages(prev => [...prev, userMsg]);
    setIsAILoading(true);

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

      const result = await askGeminiAssistant(userText, contextData, profile.geminiApiKey);

      let actionExecuted = undefined;
      if (result.action) {
        const execResult = AIActionDispatcher.executeAction(result.action, {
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

        actionExecuted = {
          type: result.action.action,
          details: execResult.message,
          success: execResult.success
        };
      }

      const assistantMsg: AIMessage = {
        id: `msg_${Date.now()}_ai`,
        role: 'assistant',
        content: result.text,
        timestamp: new Date().toISOString(),
        actionExecuted
      };

      setAIMessages(prev => [...prev, assistantMsg]);
    } catch (e: any) {
      setAIMessages(prev => [
        ...prev,
        {
          id: `msg_${Date.now()}_err`,
          role: 'assistant',
          content: "I ran into an issue processing that request. Please try again.",
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setIsAILoading(false);
    }
  }, [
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
  ]);

  const clearAIHistory = useCallback(() => {
    setAIMessages([
      {
        id: `ai_reset_${Date.now()}`,
        role: 'assistant',
        content: `Chat history cleared. How can I help you today, ${profile.name}?`,
        timestamp: new Date().toISOString()
      }
    ]);
  }, [profile.name]);

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        theme: profile.theme,
        setTheme,
        toasts,
        showToast,
        dismissToast,
        isAIDrawerOpen,
        setIsAIDrawerOpen,
        isVoiceModalOpen,
        setIsVoiceModalOpen,
        isQuickAddOpen,
        quickAddType,
        openQuickAdd,
        closeQuickAdd,
        profile,
        courses,
        assessments,
        tasks,
        events,
        habits,
        transactions,
        focusSessions,
        createTask,
        updateTask,
        deleteTask,
        toggleTaskComplete,
        toggleSubtask,
        createCourse,
        updateCourse,
        deleteCourse,
        createAssessment,
        updateAssessment,
        deleteAssessment,
        createEvent,
        updateEvent,
        deleteEvent,
        createHabit,
        updateHabit,
        deleteHabit,
        toggleHabitDay,
        createTransaction,
        deleteTransaction,
        updateBudget,
        activeFocusState,
        startFocusSession,
        pauseFocusSession,
        resumeFocusSession,
        endFocusSession,
        recordDistraction,
        dismissCheckin,
        dismissBreakPrompt,
        setFocusSound,
        updateProfile,
        toggleWidget,
        resetAllData,
        exportDataJSON,
        importDataJSON,
        aiMessages,
        isAILoading,
        sendAIMessage,
        clearAIHistory
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
