import {
  StudentProfile,
  Course,
  Assessment,
  StudentTask,
  CalendarEvent,
  Habit,
  Transaction,
  FocusSession
} from '../types';
import {
  INITIAL_PROFILE,
  INITIAL_COURSES,
  INITIAL_ASSESSMENTS,
  INITIAL_TASKS,
  INITIAL_HABITS,
  INITIAL_TRANSACTIONS,
  INITIAL_FOCUS_SESSIONS,
  INITIAL_EVENTS
} from './seedData';

const STORAGE_KEYS = {
  PROFILE: 'student_life_os_profile_v1',
  COURSES: 'student_life_os_courses_v1',
  ASSESSMENTS: 'student_life_os_assessments_v1',
  TASKS: 'student_life_os_tasks_v1',
  HABITS: 'student_life_os_habits_v1',
  TRANSACTIONS: 'student_life_os_transactions_v1',
  FOCUS_SESSIONS: 'student_life_os_focus_v1',
  EVENTS: 'student_life_os_events_v1',
};

export interface AppStateData {
  profile: StudentProfile;
  courses: Course[];
  assessments: Assessment[];
  tasks: StudentTask[];
  habits: Habit[];
  transactions: Transaction[];
  focusSessions: FocusSession[];
  events: CalendarEvent[];
}

export class StorageService {
  private static load<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      if (!item) {
        localStorage.setItem(key, JSON.stringify(defaultValue));
        return defaultValue;
      }
      return JSON.parse(item) as T;
    } catch (e) {
      console.error(`Error loading key "${key}" from storage:`, e);
      return defaultValue;
    }
  }

  private static save<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Error saving key "${key}" to storage:`, e);
    }
  }

  // Load complete initial state
  public static loadInitialState(): AppStateData {
    return {
      profile: this.load<StudentProfile>(STORAGE_KEYS.PROFILE, INITIAL_PROFILE),
      courses: this.load<Course[]>(STORAGE_KEYS.COURSES, INITIAL_COURSES),
      assessments: this.load<Assessment[]>(STORAGE_KEYS.ASSESSMENTS, INITIAL_ASSESSMENTS),
      tasks: this.load<StudentTask[]>(STORAGE_KEYS.TASKS, INITIAL_TASKS),
      habits: this.load<Habit[]>(STORAGE_KEYS.HABITS, INITIAL_HABITS),
      transactions: this.load<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, INITIAL_TRANSACTIONS),
      focusSessions: this.load<FocusSession[]>(STORAGE_KEYS.FOCUS_SESSIONS, INITIAL_FOCUS_SESSIONS),
      events: this.load<CalendarEvent[]>(STORAGE_KEYS.EVENTS, INITIAL_EVENTS),
    };
  }

  // Individual persistence helpers
  public static saveProfile(profile: StudentProfile): void {
    this.save(STORAGE_KEYS.PROFILE, profile);
  }

  public static saveCourses(courses: Course[]): void {
    this.save(STORAGE_KEYS.COURSES, courses);
  }

  public static saveAssessments(assessments: Assessment[]): void {
    this.save(STORAGE_KEYS.ASSESSMENTS, assessments);
  }

  public static saveTasks(tasks: StudentTask[]): void {
    this.save(STORAGE_KEYS.TASKS, tasks);
  }

  public static saveHabits(habits: Habit[]): void {
    this.save(STORAGE_KEYS.HABITS, habits);
  }

  public static saveTransactions(transactions: Transaction[]): void {
    this.save(STORAGE_KEYS.TRANSACTIONS, transactions);
  }

  public static saveFocusSessions(focusSessions: FocusSession[]): void {
    this.save(STORAGE_KEYS.FOCUS_SESSIONS, focusSessions);
  }

  public static saveEvents(events: CalendarEvent[]): void {
    this.save(STORAGE_KEYS.EVENTS, events);
  }

  // Reset to default sample dataset
  public static resetToSeedData(): AppStateData {
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
    localStorage.removeItem(STORAGE_KEYS.COURSES);
    localStorage.removeItem(STORAGE_KEYS.ASSESSMENTS);
    localStorage.removeItem(STORAGE_KEYS.TASKS);
    localStorage.removeItem(STORAGE_KEYS.HABITS);
    localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
    localStorage.removeItem(STORAGE_KEYS.FOCUS_SESSIONS);
    localStorage.removeItem(STORAGE_KEYS.EVENTS);
    return this.loadInitialState();
  }

  // Export full JSON
  public static exportData(): string {
    const data = this.loadInitialState();
    return JSON.stringify(data, null, 2);
  }

  // Import JSON
  public static importData(jsonString: string): AppStateData {
    const data = JSON.parse(jsonString) as AppStateData;
    if (data.profile) this.saveProfile(data.profile);
    if (data.courses) this.saveCourses(data.courses);
    if (data.assessments) this.saveAssessments(data.assessments);
    if (data.tasks) this.saveTasks(data.tasks);
    if (data.habits) this.saveHabits(data.habits);
    if (data.transactions) this.saveTransactions(data.transactions);
    if (data.focusSessions) this.saveFocusSessions(data.focusSessions);
    if (data.events) this.saveEvents(data.events);
    return data;
  }
}
