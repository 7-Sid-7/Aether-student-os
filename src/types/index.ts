// Unified Type Definitions for Student Life OS

export type ThemeMode = 'light' | 'dark' | 'midnight';

export type TaskCategory = 'academic' | 'project' | 'personal' | 'fitness' | 'finance' | 'other';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'todo' | 'in_progress' | 'completed' | 'postponed';
export type RecurrenceType = 'none' | 'daily' | 'weekly' | 'weekdays';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface StudentTask {
  id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  courseId?: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string; // YYYY-MM-DD
  dueTime?: string; // HH:mm
  estimatedMinutes?: number;
  recurrence?: RecurrenceType;
  subtasks: Subtask[];
  tags: string[];
  completedAt?: string;
  createdAt: string;
}

export interface ScheduleSlot {
  dayOfWeek: number; // 0 (Sun) - 6 (Sat)
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  room?: string;
  type?: 'lecture' | 'lab' | 'tutorial';
}

export interface GradingComponent {
  id: string;
  name: string;
  weightagePercent: number; // e.g. 25
  maxScore: number;         // e.g. 25 or 100
  scoreObtained?: number;   // e.g. 21
}

export interface Course {
  id: string;
  code: string;       // e.g. ECE401
  name: string;       // e.g. VLSI Design
  instructor: string;
  credits: number;
  semester: number;
  color: string;
  room?: string;
  notes?: string;
  schedule: ScheduleSlot[];
  gradingComponents: GradingComponent[];
}

export type AssessmentType = 'assignment' | 'internal_exam' | 'quiz' | 'lab' | 'project' | 'final_exam';
export type AssessmentStatus = 'pending' | 'submitted' | 'graded';

export interface Assessment {
  id: string;
  courseId: string;
  title: string;
  type: AssessmentType;
  dueDate: string;      // YYYY-MM-DD
  dueTime?: string;     // HH:mm
  maxScore: number;
  scoreObtained?: number;
  weightagePercent: number;
  status: AssessmentStatus;
  syllabusNotes?: string;
  venue?: string;
  topics?: string[];
  completedTopics?: string[];
}

export type EventCategory = 'class' | 'exam' | 'assignment' | 'task' | 'fitness' | 'habit' | 'personal';

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  category: EventCategory;
  startTime: string; // YYYY-MM-DDTHH:mm
  endTime: string;   // YYYY-MM-DDTHH:mm
  allDay?: boolean;
  courseId?: string;
  color?: string;
  location?: string;
  linkedItemId?: string;
  recurrence?: RecurrenceType;
}

export type HabitCategory = 'fitness' | 'health' | 'learning' | 'mindset' | 'routine';
export type HabitFrequency = 'daily' | 'weekdays' | 'specific_days';

export interface Habit {
  id: string;
  title: string;
  category: HabitCategory;
  frequency: HabitFrequency;
  targetDays?: number[]; // [0-6]
  preferredTime?: string; // e.g. "06:30"
  durationMinutes?: number;
  streak: number;
  bestStreak: number;
  completions: Record<string, boolean>; // 'YYYY-MM-DD' -> true
  reminderEnabled?: boolean;
  icon?: string;
  goalDescription?: string;
}

export type TransactionType = 'income' | 'expense';
export type ExpenseCategory = 'food' | 'transport' | 'college' | 'books' | 'entertainment' | 'shopping' | 'bills' | 'other';
export type IncomeCategory = 'allowance' | 'salary' | 'freelance' | 'stipend' | 'other';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: ExpenseCategory | IncomeCategory;
  date: string; // YYYY-MM-DD
  description: string;
  note?: string;
}

export interface BudgetConfig {
  monthlyLimit: number;
  categoryLimits: Record<string, number>;
}

export type FocusSessionStatus = 'completed' | 'abandoned' | 'interrupted';

export interface FocusSession {
  id: string;
  taskTitle: string;
  taskId?: string;
  courseId?: string;
  durationMinutes: number;
  completedMinutes: number;
  startedAt: string; // ISO string
  endedAt?: string;   // ISO string
  status: FocusSessionStatus;
  distractionsCount: number;
  notes?: string;
}

export interface FocusSettings {
  defaultDurationMinutes: number;
  breakDurationMinutes: number;
  soundType: 'none' | 'rain' | 'whitenoise' | 'cafe' | 'binaural_40hz' | 'binaural_theta';
  soundVolume: number;
  checkinIntervalMinutes: number;
  autoBreakPrompt: boolean;
  blockedWebsites: string[];
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  degree: string;
  institution: string;
  semester: number;
  targetGpa: number;
  currentGpa: number;
  interests: string[];
  skills: string[];
  goals: string[];
  theme: ThemeMode;
  geminiApiKey?: string;
  firebaseConfig?: {
    apiKey: string;
    authDomain: string;
    projectId: string;
    storageBucket: string;
    messagingSenderId: string;
    appId: string;
  };
  widgetSettings: Record<string, boolean>; // widgetId -> visible
  widgetOrder: string[];
  focusSettings: FocusSettings;
  budget: BudgetConfig;
}

export interface ToastNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  durationMs?: number;
  actionLabel?: string;
  onAction?: () => void;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  actionExecuted?: {
    type: string;
    details: string;
    success: boolean;
  };
}

export interface AIActionPayload {
  action: string;
  parameters: Record<string, any>;
  confirmationRequired?: boolean;
  description: string;
}
