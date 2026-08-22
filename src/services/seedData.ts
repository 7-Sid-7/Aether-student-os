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

const today = new Date();
const formatDate = (offsetDays: number = 0): string => {
  const d = new Date(today);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

export const INITIAL_PROFILE: StudentProfile = {
  id: 'user_default',
  name: 'Siddhartha',
  email: 'siddhartha@student.edu',
  degree: 'B.Tech in Electronics & Communication Engineering',
  institution: 'National Institute of Technology',
  semester: 6,
  targetGpa: 9.2,
  currentGpa: 8.84,
  interests: ['Embedded Systems', 'FPGA Architecture', 'Edge AI', 'Competitive Programming', 'Fitness & Running'],
  skills: ['Verilog / VHDL', 'C / C++', 'Python', 'MATLAB', 'Digital Signal Processing', 'PCB Design'],
  goals: [
    'Publish research paper on Low-Power FPGA Accelerators',
    'Achieve 9.0+ SGPA in Semester 6',
    'Run a sub-22 minute 5K',
    'Build a personal hardware lab project'
  ],
  theme: 'midnight',
  widgetSettings: {
    greeting: true,
    today_schedule: true,
    upcoming_deadlines: true,
    progress_summary: true,
    focus_snapshot: true,
    finance_snapshot: true,
    habit_streak: true,
    quote_widget: true,
  },
  widgetOrder: [
    'greeting',
    'today_schedule',
    'upcoming_deadlines',
    'progress_summary',
    'focus_snapshot',
    'finance_snapshot',
    'habit_streak',
    'quote_widget'
  ],
  focusSettings: {
    defaultDurationMinutes: 25,
    breakDurationMinutes: 5,
    soundType: 'binaural_40hz',
    soundVolume: 0.5,
    checkinIntervalMinutes: 20,
    autoBreakPrompt: true,
    blockedWebsites: ['instagram.com', 'youtube.com/shorts', 'reddit.com', 'twitter.com', 'x.com', 'tiktok.com']
  },
  budget: {
    monthlyLimit: 15000,
    categoryLimits: {
      food: 6000,
      college: 3000,
      transport: 1500,
      books: 1500,
      entertainment: 2000,
      shopping: 1000
    }
  }
};

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course_vlsi',
    code: 'ECE401',
    name: 'CMOS VLSI Design',
    instructor: 'Dr. K. Ramanathan',
    credits: 4,
    semester: 6,
    color: '#6366f1',
    room: 'Room 304, EE Block',
    notes: 'Focus on layout design rules, static CMOS logic, dynamic timing analysis, and Cadence Virtuoso simulations.',
    schedule: [
      { dayOfWeek: 1, startTime: '10:00', endTime: '11:30', room: 'Room 304', type: 'lecture' },
      { dayOfWeek: 3, startTime: '10:00', endTime: '11:30', room: 'Room 304', type: 'lecture' },
      { dayOfWeek: 5, startTime: '14:00', endTime: '17:00', room: 'VLSI CAD Lab', type: 'lab' }
    ],
    gradingComponents: [
      { id: 'gc_vlsi_1', name: 'Internal Exam 1', weightagePercent: 20, maxScore: 25, scoreObtained: 22 },
      { id: 'gc_vlsi_2', name: 'Internal Exam 2', weightagePercent: 20, maxScore: 25, scoreObtained: 21 },
      { id: 'gc_vlsi_lab', name: 'Cadence Lab Practicum', weightagePercent: 20, maxScore: 20, scoreObtained: 19 },
      { id: 'gc_vlsi_asg', name: 'Assignments & Case Studies', weightagePercent: 10, maxScore: 10, scoreObtained: 9.5 },
      { id: 'gc_vlsi_final', name: 'End-Semester Final Examination', weightagePercent: 30, maxScore: 100 }
    ]
  },
  {
    id: 'course_dsp',
    code: 'ECE402',
    name: 'Digital Signal Processing',
    instructor: 'Prof. Ananya Sen',
    credits: 4,
    semester: 6,
    color: '#06b6d4',
    room: 'Room 201, Tech Tower',
    notes: 'Covers FFT algorithms, IIR/FIR filter design with Bilinear Transformation, and DSP TMS320 kit programming.',
    schedule: [
      { dayOfWeek: 2, startTime: '09:00', endTime: '10:30', room: 'Room 201', type: 'lecture' },
      { dayOfWeek: 4, startTime: '09:00', endTime: '10:30', room: 'Room 201', type: 'lecture' },
      { dayOfWeek: 2, startTime: '14:00', endTime: '16:00', room: 'DSP Simulation Lab', type: 'lab' }
    ],
    gradingComponents: [
      { id: 'gc_dsp_1', name: 'Internal 1 (DFT/FFT)', weightagePercent: 20, maxScore: 25, scoreObtained: 23 },
      { id: 'gc_dsp_2', name: 'Internal 2 (Filter Design)', weightagePercent: 20, maxScore: 25, scoreObtained: 20 },
      { id: 'gc_dsp_matlab', name: 'MATLAB Project', weightagePercent: 15, maxScore: 15, scoreObtained: 14.5 },
      { id: 'gc_dsp_quiz', name: 'Quizzes', weightagePercent: 5, maxScore: 10, scoreObtained: 9 },
      { id: 'gc_dsp_final', name: 'End-Semester Final', weightagePercent: 40, maxScore: 100 }
    ]
  },
  {
    id: 'course_embedded',
    code: 'ECE403',
    name: 'Embedded Real-Time Systems',
    instructor: 'Dr. Marcus Vance',
    credits: 3,
    semester: 6,
    color: '#10b981',
    room: 'Room 108, Innovation Center',
    notes: 'ARM Cortex-M architecture, FreeRTOS scheduling, task synchronization, and device drivers.',
    schedule: [
      { dayOfWeek: 1, startTime: '12:00', endTime: '13:00', room: 'Room 108', type: 'lecture' },
      { dayOfWeek: 3, startTime: '12:00', endTime: '13:00', room: 'Room 108', type: 'lecture' },
      { dayOfWeek: 4, startTime: '14:00', endTime: '16:30', room: 'Microcontroller Lab', type: 'lab' }
    ],
    gradingComponents: [
      { id: 'gc_emb_1', name: 'RTOS Lab Bench Test', weightagePercent: 25, maxScore: 30, scoreObtained: 28 },
      { id: 'gc_emb_proj', name: 'Capstone Hardware Prototype', weightagePercent: 30, maxScore: 50, scoreObtained: 46 },
      { id: 'gc_emb_final', name: 'Comprehensive Final', weightagePercent: 45, maxScore: 100 }
    ]
  },
  {
    id: 'course_networks',
    code: 'CS305',
    name: 'Computer Networks & Protocols',
    instructor: 'Prof. David Lin',
    credits: 3,
    semester: 6,
    color: '#f59e0b',
    room: 'Hall B, CS Annex',
    notes: 'TCP/IP socket programming, congestion control algorithms, routing protocols (OSPF, BGP).',
    schedule: [
      { dayOfWeek: 2, startTime: '11:00', endTime: '12:30', room: 'Hall B', type: 'lecture' },
      { dayOfWeek: 5, startTime: '11:00', endTime: '12:30', room: 'Hall B', type: 'lecture' }
    ],
    gradingComponents: [
      { id: 'gc_net_1', name: 'Midterm Exam', weightagePercent: 25, maxScore: 50, scoreObtained: 44 },
      { id: 'gc_net_wireshark', name: 'Packet Analysis Assignments', weightagePercent: 15, maxScore: 20, scoreObtained: 19 },
      { id: 'gc_net_final', name: 'Final Exam', weightagePercent: 60, maxScore: 100 }
    ]
  }
];

export const INITIAL_ASSESSMENTS: Assessment[] = [
  {
    id: 'asg_vlsi_2',
    courseId: 'course_vlsi',
    title: 'VLSI Inverter Layout & DRC/LVS Verification',
    type: 'assignment',
    dueDate: formatDate(2),
    dueTime: '23:59',
    maxScore: 20,
    weightagePercent: 10,
    status: 'pending',
    syllabusNotes: 'Design a 45nm standard CMOS inverter layout. Ensure DRC zero-errors and LVS netlist match.',
    topics: ['Stick diagram', 'Cadence layout', 'DRC rules', 'Parasitic extraction']
  },
  {
    id: 'exam_dsp_mid',
    courseId: 'course_dsp',
    title: 'DSP Comprehensive Mid-Semester Exam',
    type: 'internal_exam',
    dueDate: formatDate(5),
    dueTime: '10:00',
    venue: 'Exam Hall 2',
    maxScore: 50,
    weightagePercent: 20,
    status: 'pending',
    syllabusNotes: 'Covers Module 1 (Discrete-time signals/systems), Module 2 (Z-transforms), and Module 3 (Radix-2 DIT FFT algorithms).',
    topics: ['Z-Transform ROC', 'Butterworth Filter Specs', 'Chebyshev Type I/II', '8-point DIT FFT butterfly diagrams'],
    completedTopics: ['Z-Transform ROC', '8-point DIT FFT butterfly diagrams']
  },
  {
    id: 'asg_emb_rtos',
    courseId: 'course_embedded',
    title: 'FreeRTOS Semaphore Synchronization Milestone',
    type: 'project',
    dueDate: formatDate(8),
    dueTime: '17:00',
    maxScore: 50,
    weightagePercent: 15,
    status: 'pending',
    syllabusNotes: 'Implement priority inheritance mutex to eliminate priority inversion in 3 concurrent tasks.',
    topics: ['FreeRTOS Queues', 'Binary Semaphores', 'Priority Inversion mitigation']
  },
  {
    id: 'exam_vlsi_final',
    courseId: 'course_vlsi',
    title: 'CMOS VLSI Final Examination',
    type: 'final_exam',
    dueDate: formatDate(18),
    dueTime: '14:00',
    venue: 'Auditorium North',
    maxScore: 100,
    weightagePercent: 30,
    status: 'pending',
    syllabusNotes: 'Full syllabus: MOSFET physics, Inverter VTC, Logical Effort, Static & Dynamic CMOS, Memory arrays (SRAM cell).',
    topics: ['MOSFET short channel effects', 'Logical effort calculation', 'Domino logic', '6T SRAM read/write margin']
  }
];

export const INITIAL_TASKS: StudentTask[] = [
  {
    id: 'task_1',
    title: 'Complete VLSI layout parasitic extraction in Cadence',
    description: 'Extract parasitics and verify propagation delay is under 120ps.',
    category: 'academic',
    courseId: 'course_vlsi',
    priority: 'urgent',
    status: 'in_progress',
    dueDate: formatDate(1),
    dueTime: '18:00',
    estimatedMinutes: 90,
    recurrence: 'none',
    subtasks: [
      { id: 'sub_1_1', title: 'Draw PMOS and NMOS active regions', completed: true },
      { id: 'sub_1_2', title: 'Place poly gates and contact cuts', completed: true },
      { id: 'sub_1_3', title: 'Run Assura DRC error check', completed: true },
      { id: 'sub_1_4', title: 'Extract Calibre PEX and simulate delay in Spectre', completed: false }
    ],
    tags: ['VLSI', 'Cadence', 'Urgent'],
    createdAt: new Date().toISOString()
  },
  {
    id: 'task_2',
    title: 'Derive 8-point FFT Butterfly flow-graph equations for DSP',
    description: 'Solve textbook practice problems from Proakis & Manolakis Chapter 8.',
    category: 'academic',
    courseId: 'course_dsp',
    priority: 'high',
    status: 'todo',
    dueDate: formatDate(2),
    dueTime: '20:00',
    estimatedMinutes: 60,
    recurrence: 'none',
    subtasks: [
      { id: 'sub_2_1', title: 'Bit-reversal indexing practice', completed: true },
      { id: 'sub_2_2', title: 'Twiddle factor matrix multiplication', completed: false },
      { id: 'sub_2_3', title: 'Solve 2 past exam problem sets', completed: false }
    ],
    tags: ['DSP', 'Math', 'ExamPrep'],
    createdAt: new Date().toISOString()
  },
  {
    id: 'task_3',
    title: 'Morning Gym: Chest, Shoulders & Triceps Workout',
    description: 'Bench press 4x8, Overhead press 3x10, Incline DB press 3x12, Cable triceps pushdowns.',
    category: 'fitness',
    priority: 'medium',
    status: 'completed',
    dueDate: formatDate(0),
    dueTime: '07:00',
    estimatedMinutes: 65,
    recurrence: 'daily',
    subtasks: [
      { id: 'sub_3_1', title: 'Warm-up & dynamic stretching', completed: true },
      { id: 'sub_3_2', title: 'Flat barbell bench press sets', completed: true },
      { id: 'sub_3_3', title: 'Shoulder accessory work', completed: true },
      { id: 'sub_3_4', title: '15-min post workout mobility', completed: true }
    ],
    tags: ['Fitness', 'Gym', 'Health'],
    completedAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    id: 'task_4',
    title: 'Review FreeRTOS task communication queue API',
    description: 'Read the official FreeRTOS kernel reference manual on xQueueSend and xQueueReceive.',
    category: 'project',
    courseId: 'course_embedded',
    priority: 'medium',
    status: 'todo',
    dueDate: formatDate(3),
    dueTime: '16:00',
    estimatedMinutes: 45,
    recurrence: 'none',
    subtasks: [
      { id: 'sub_4_1', title: 'Setup FreeRTOS simulator in VSCode', completed: false },
      { id: 'sub_4_2', title: 'Write ping-pong task queue test', completed: false }
    ],
    tags: ['Embedded', 'Coding'],
    createdAt: new Date().toISOString()
  },
  {
    id: 'task_5',
    title: 'Pay monthly semester library and wifi subscriptions',
    description: 'Clear campus internet fee and digital IEEE library access.',
    category: 'finance',
    priority: 'low',
    status: 'todo',
    dueDate: formatDate(4),
    dueTime: '12:00',
    estimatedMinutes: 15,
    recurrence: 'none',
    subtasks: [],
    tags: ['Bills', 'Campus'],
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_HABITS: Habit[] = [
  {
    id: 'habit_gym',
    title: 'Morning Gym & Strength Training',
    category: 'fitness',
    frequency: 'daily',
    preferredTime: '06:30',
    durationMinutes: 60,
    streak: 14,
    bestStreak: 21,
    reminderEnabled: true,
    icon: 'Dumbbell',
    goalDescription: 'Build strength, discipline and mental stamina before lectures.',
    completions: {
      [formatDate(-6)]: true,
      [formatDate(-5)]: true,
      [formatDate(-4)]: true,
      [formatDate(-3)]: true,
      [formatDate(-2)]: true,
      [formatDate(-1)]: true,
      [formatDate(0)]: true,
    }
  },
  {
    id: 'habit_reading',
    title: '30-Min Technical Paper / Book Reading',
    category: 'learning',
    frequency: 'daily',
    preferredTime: '21:30',
    durationMinutes: 30,
    streak: 8,
    bestStreak: 15,
    reminderEnabled: true,
    icon: 'BookOpen',
    goalDescription: 'Read 1 IEEE research paper or book chapter on hardware accelerators.',
    completions: {
      [formatDate(-5)]: true,
      [formatDate(-4)]: true,
      [formatDate(-3)]: true,
      [formatDate(-2)]: true,
      [formatDate(-1)]: true,
    }
  },
  {
    id: 'habit_meditation',
    title: 'Mindfulness & Box Breathing',
    category: 'mindset',
    frequency: 'daily',
    preferredTime: '22:30',
    durationMinutes: 15,
    streak: 11,
    bestStreak: 18,
    reminderEnabled: true,
    icon: 'Sparkles',
    goalDescription: 'Reduce cortisol and clear working memory before sleep.',
    completions: {
      [formatDate(-4)]: true,
      [formatDate(-3)]: true,
      [formatDate(-2)]: true,
      [formatDate(-1)]: true,
    }
  },
  {
    id: 'habit_coding',
    title: 'Daily LeetCode / Verilog Problem',
    category: 'learning',
    frequency: 'weekdays',
    targetDays: [1, 2, 3, 4, 5],
    preferredTime: '17:30',
    durationMinutes: 45,
    streak: 5,
    bestStreak: 12,
    reminderEnabled: false,
    icon: 'Code',
    goalDescription: 'Maintain algorithmic agility and problem solving speed.',
    completions: {
      [formatDate(-3)]: true,
      [formatDate(-2)]: true,
      [formatDate(-1)]: true,
    }
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx_1',
    type: 'income',
    amount: 12000,
    category: 'allowance',
    date: formatDate(-18),
    description: 'Monthly University Living Stipend',
    note: 'Bank direct deposit'
  },
  {
    id: 'tx_2',
    type: 'income',
    amount: 4500,
    category: 'freelance',
    date: formatDate(-10),
    description: 'Embedded Firmware Consultation',
    note: 'Client project milestone'
  },
  {
    id: 'tx_3',
    type: 'expense',
    amount: 750,
    category: 'books',
    date: formatDate(-12),
    description: 'Digital Signal Processing (Proakis & Manolakis Textbook)',
    note: 'University Bookstore'
  },
  {
    id: 'tx_4',
    type: 'expense',
    amount: 140,
    category: 'food',
    date: formatDate(-3),
    description: 'Campus Cafeteria Healthy Meal & Tea',
    note: 'Lunch with study group'
  },
  {
    id: 'tx_5',
    type: 'expense',
    amount: 550,
    category: 'college',
    date: formatDate(-2),
    description: 'ECE Lab Component Kit & Prototyping Board',
    note: 'Department supplies store'
  },
  {
    id: 'tx_6',
    type: 'expense',
    amount: 250,
    category: 'transport',
    date: formatDate(-1),
    description: 'Metro Transit Smart Card Recharge',
    note: 'Weekly pass'
  },
  {
    id: 'tx_7',
    type: 'expense',
    amount: 160,
    category: 'food',
    date: formatDate(0),
    description: 'Campus Cafe Meal & Fruit Juice',
    note: 'Post-gym energy meal'
  }
];

export const INITIAL_FOCUS_SESSIONS: FocusSession[] = [
  {
    id: 'foc_1',
    taskTitle: 'VLSI Inverter Stick Diagram & Layout',
    courseId: 'course_vlsi',
    durationMinutes: 45,
    completedMinutes: 45,
    startedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    endedAt: new Date(Date.now() - 86400000 * 2 + 45 * 60000).toISOString(),
    status: 'completed',
    distractionsCount: 0,
    notes: 'Deep focus with 40Hz binaural audio. Completed DRC clean layout.'
  },
  {
    id: 'foc_2',
    taskTitle: 'DSP Z-Transform Practice Problems',
    courseId: 'course_dsp',
    durationMinutes: 25,
    completedMinutes: 25,
    startedAt: new Date(Date.now() - 86400000).toISOString(),
    endedAt: new Date(Date.now() - 86400000 + 25 * 60000).toISOString(),
    status: 'completed',
    distractionsCount: 1,
    notes: 'Pomodoro 1. Resolved inverse Z-transform partial fractions.'
  },
  {
    id: 'foc_3',
    taskTitle: 'Cadence DRC/LVS Verification',
    courseId: 'course_vlsi',
    durationMinutes: 30,
    completedMinutes: 30,
    startedAt: new Date(Date.now() - 3600000 * 3).toISOString(),
    endedAt: new Date(Date.now() - 3600000 * 3 + 30 * 60000).toISOString(),
    status: 'completed',
    distractionsCount: 0,
    notes: 'Simulated 120ps transition delay.'
  }
];

export const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: 'ev_class_1',
    title: 'CMOS VLSI Design Lecture',
    description: 'Static CMOS logic & dynamic timing analysis',
    category: 'class',
    startTime: `${formatDate(0)}T10:00`,
    endTime: `${formatDate(0)}T11:30`,
    courseId: 'course_vlsi',
    color: '#6366f1',
    location: 'Room 304, EE Block'
  },
  {
    id: 'ev_class_2',
    title: 'Embedded Systems Lab',
    description: 'FreeRTOS Task Scheduling & Mutex Bench Test',
    category: 'class',
    startTime: `${formatDate(0)}T14:00`,
    endTime: `${formatDate(0)}T16:30`,
    courseId: 'course_embedded',
    color: '#10b981',
    location: 'Microcontroller Lab'
  },
  {
    id: 'ev_dead_1',
    title: 'VLSI Inverter Layout Submission',
    description: 'Cadence layout .gds file upload',
    category: 'assignment',
    startTime: `${formatDate(2)}T23:59`,
    endTime: `${formatDate(2)}T23:59`,
    courseId: 'course_vlsi',
    color: '#ef4444',
    linkedItemId: 'asg_vlsi_2'
  },
  {
    id: 'ev_exam_1',
    title: 'DSP Mid-Semester Exam',
    description: 'Z-Transforms, FFT Algorithms & Filter Design',
    category: 'exam',
    startTime: `${formatDate(5)}T10:00`,
    endTime: `${formatDate(5)}T12:00`,
    courseId: 'course_dsp',
    color: '#f59e0b',
    location: 'Exam Hall 2',
    linkedItemId: 'exam_dsp_mid'
  }
];

export const STUDENT_QUOTES = [
  { quote: "Success isn't always about greatness. It's about consistency. Consistent hard work leads to success.", author: "Dwayne Johnson" },
  { quote: "The secret to getting ahead is getting started.", author: "Mark Twain" },
  { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { quote: "Focus is a muscle. The more you practice single-tasking, the more effortless high performance becomes.", author: "Cal Newport" },
  { quote: "Small disciplines repeated with consistency every day lead to great achievements gained slowly over time.", author: "John C. Maxwell" }
];
