import { GoogleGenAI } from '@google/genai';
import { AIActionPayload } from '../types';

export interface AIContextData {
  studentName: string;
  degree: string;
  semester: number;
  todayDate: string;
  tasks: any[];
  courses: any[];
  assessments: any[];
  events: any[];
  habits: any[];
  financialSummary: {
    monthlyLimit: number;
    totalSpentThisMonth: number;
    remainingBudget: number;
  };
}

export const AI_FUNCTION_DECLARATIONS = [
  {
    name: 'createTask',
    description: 'Create a new task or academic assignment action item for the student.',
    parameters: {
      type: 'OBJECT',
      properties: {
        title: { type: 'STRING', description: 'Clear, actionable title of the task' },
        description: { type: 'STRING', description: 'Details or notes for the task' },
        category: { type: 'STRING', enum: ['academic', 'project', 'personal', 'fitness', 'finance', 'other'] },
        priority: { type: 'STRING', enum: ['low', 'medium', 'high', 'urgent'] },
        dueDate: { type: 'STRING', description: 'YYYY-MM-DD formatted date' },
        dueTime: { type: 'STRING', description: 'HH:mm format (e.g. 18:00)' },
        estimatedMinutes: { type: 'NUMBER', description: 'Estimated duration in minutes' },
        subtasks: {
          type: 'ARRAY',
          items: { type: 'STRING' },
          description: 'Checklist of subtask steps to complete'
        }
      },
      required: ['title']
    }
  },
  {
    name: 'createEvent',
    description: 'Add an event, lecture, study block, or deadline to the calendar timeline.',
    parameters: {
      type: 'OBJECT',
      properties: {
        title: { type: 'STRING', description: 'Event title' },
        category: { type: 'STRING', enum: ['class', 'exam', 'assignment', 'task', 'fitness', 'habit', 'personal'] },
        startTime: { type: 'STRING', description: 'ISO or YYYY-MM-DDTHH:mm format' },
        endTime: { type: 'STRING', description: 'ISO or YYYY-MM-DDTHH:mm format' },
        location: { type: 'STRING', description: 'Room, Hall, or link' }
      },
      required: ['title', 'startTime']
    }
  },
  {
    name: 'createHabit',
    description: 'Create a regular habit or physical activity to build a streak.',
    parameters: {
      type: 'OBJECT',
      properties: {
        title: { type: 'STRING', description: 'Habit name (e.g. Morning Gym, 30-min Reading)' },
        category: { type: 'STRING', enum: ['fitness', 'health', 'learning', 'mindset', 'routine'] },
        frequency: { type: 'STRING', enum: ['daily', 'weekdays', 'specific_days'] },
        preferredTime: { type: 'STRING', description: 'HH:mm format (e.g. 07:00)' },
        durationMinutes: { type: 'NUMBER', description: 'Target duration in minutes' },
        goalDescription: { type: 'STRING', description: 'Why this habit matters to the student' }
      },
      required: ['title']
    }
  },
  {
    name: 'recordExpense',
    description: 'Log a personal expense in rupees in the student budget.',
    parameters: {
      type: 'OBJECT',
      properties: {
        amount: { type: 'NUMBER', description: 'Cost in rupees (₹)' },
        category: { type: 'STRING', enum: ['food', 'transport', 'college', 'books', 'entertainment', 'shopping', 'bills', 'other'] },
        description: { type: 'STRING', description: 'What was purchased' },
        date: { type: 'STRING', description: 'YYYY-MM-DD format (defaults to today)' }
      },
      required: ['amount', 'description']
    }
  },
  {
    name: 'startFocusSession',
    description: 'Launch an anti-procrastination deep work focus timer session for a task or topic.',
    parameters: {
      type: 'OBJECT',
      properties: {
        taskTitle: { type: 'STRING', description: 'What the student is focusing on' },
        durationMinutes: { type: 'NUMBER', description: 'Duration in minutes (e.g. 25, 45, 60)' }
      },
      required: ['taskTitle', 'durationMinutes']
    }
  },
  {
    name: 'generateStudyPlan',
    description: 'Break down an exam revision or complex assignment into structured daily milestone tasks.',
    parameters: {
      type: 'OBJECT',
      properties: {
        courseName: { type: 'STRING', description: 'Subject or course code (e.g. CMOS VLSI Design)' },
        topics: {
          type: 'ARRAY',
          items: { type: 'STRING' },
          description: 'Key syllabus topics to prepare step-by-step'
        }
      },
      required: ['courseName', 'topics']
    }
  }
];

export async function askGeminiAssistant(
  prompt: string,
  contextData: AIContextData,
  apiKey?: string
): Promise<{ text: string; action?: AIActionPayload }> {
  // If user provided a live Gemini API key, use official @google/genai SDK
  if (apiKey && apiKey.trim().length > 10) {
    try {
      const ai = new GoogleGenAI({ apiKey });

      const systemPrompt = `You are Aether AI, the core intelligence powering the Aether Student Operating System for ${contextData.studentName} (${contextData.degree}, Semester ${contextData.semester}).
Current Date: ${contextData.todayDate}
All currency is in Indian Rupees (₹).

Your mission is to help the student stay organized, intentional, calm, and focused on what matters next.
You have full contextual awareness of their academic courses, upcoming exams, assignment deadlines, current budget, and tasks.

Context:
- Today's Date: ${contextData.todayDate}
- Active Courses: ${contextData.courses.map(c => `${c.code} (${c.name})`).join(', ')}
- Pending Deadlines & Exams: ${contextData.assessments.filter(a => a.status === 'pending').map(a => `${a.title} due ${a.dueDate}`).join('; ')}
- Remaining Monthly Budget: ₹${contextData.financialSummary.remainingBudget.toLocaleString()} / ₹${contextData.financialSummary.monthlyLimit.toLocaleString()}
- Open Tasks Count: ${contextData.tasks.filter(t => t.status !== 'completed').length}

If the user asks to create, schedule, log, or track something, call the relevant tool declaration. If the user asks a question, answer with concise, empathetic, motivating advice tailored to a busy student.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: [
          { role: 'user', parts: [{ text: `${systemPrompt}\n\nUser request: ${prompt}` }] }
        ],
        config: {
          tools: [{ functionDeclarations: AI_FUNCTION_DECLARATIONS as any }]
        }
      });

      const candidate = response.candidates?.[0];
      const functionCalls = candidate?.content?.parts?.filter(p => p.functionCall);

      if (functionCalls && functionCalls.length > 0) {
        const call = functionCalls[0].functionCall;
        return {
          text: candidate?.content?.parts?.find(p => p.text)?.text || `I've prepared this action for you: ${call.name}`,
          action: {
            action: call.name,
            parameters: call.args || {},
            description: `Execute ${call.name}`
          }
        };
      }

      return {
        text: response.text || "I'm here to help you organize your classes, tasks, focus, and finances."
      };
    } catch (e: any) {
      console.warn('Gemini API call failed, falling back to local heuristic assistant:', e);
    }
  }

  // Resilient Local Aether Intent Engine (Works 100% offline without API key)
  return runLocalIntentEngine(prompt, contextData);
}

function runLocalIntentEngine(prompt: string, context: AIContextData): { text: string; action?: AIActionPayload } {
  const lower = prompt.toLowerCase();
  const todayStr = context.todayDate;

  // 1. What do I have today? / Schedule queries
  if (lower.includes('today') || lower.includes('schedule') || lower.includes('what do i have')) {
    const todayTasks = context.tasks.filter(t => t.dueDate === todayStr && t.status !== 'completed');
    const todayDeadlines = context.assessments.filter(a => a.dueDate === todayStr);

    let summary = `Here is your summary for today (${todayStr}):\n\n`;
    if (todayTasks.length > 0) {
      summary += `📝 **Pending Tasks (${todayTasks.length}):**\n` + todayTasks.map(t => `• ${t.title} [${t.priority.toUpperCase()}]`).join('\n') + '\n\n';
    } else {
      summary += `✅ All planned tasks for today are completed!\n\n`;
    }

    if (todayDeadlines.length > 0) {
      summary += `⚠️ **Deadlines Today:**\n` + todayDeadlines.map(d => `• ${d.title} (${d.maxScore} pts)`).join('\n') + '\n\n';
    }

    summary += `💡 Tip: Ready to dive in? Say *"Start 25 min focus on ${todayTasks[0]?.title || 'study'}"*!`;
    return { text: summary };
  }

  // 2. Deadlines / Upcoming exams
  if (lower.includes('deadline') || lower.includes('exam') || lower.includes('upcoming') || lower.includes('submission')) {
    const upcoming = context.assessments.filter(a => a.status === 'pending');
    if (upcoming.length === 0) {
      return { text: "🎉 Great news! You have no pending exams or deadlines on your calendar." };
    }
    return {
      text: `📅 **Upcoming Deadlines & Assessments:**\n\n` +
        upcoming.map(u => `• **${u.title}** — Due **${u.dueDate}** (Weight: ${u.weightagePercent}%)`).join('\n') +
        `\n\nWould you like me to generate a step-by-step study plan for any of these?`
    };
  }

  // 3. Finance summary
  if (lower.includes('spent') || lower.includes('money') || lower.includes('budget') || lower.includes('finance') || lower.includes('rupee')) {
    const { monthlyLimit, totalSpentThisMonth, remainingBudget } = context.financialSummary;
    const percent = Math.round((totalSpentThisMonth / monthlyLimit) * 100);
    return {
      text: `💳 **Aether Finance Snapshot:**\n\n• Monthly Budget: **₹${monthlyLimit.toLocaleString()}**\n• Total Spent: **₹${totalSpentThisMonth.toLocaleString()}** (${percent}% of cap)\n• Remaining: **₹${remainingBudget.toLocaleString()}**\n\nYou can log an expense anytime by saying *"Add ₹150 expense for books"*!`
    };
  }

  // 4. Create Task Intent
  if (lower.includes('add task') || lower.includes('create task') || lower.includes('remind me to') || lower.includes('todo')) {
    const cleanTitle = prompt
      .replace(/add task:?/i, '')
      .replace(/create task:?/i, '')
      .replace(/remind me to:?/i, '')
      .replace(/todo:?/i, '')
      .trim();

    return {
      text: `I've created the task: "${cleanTitle || 'New Action Item'}".`,
      action: {
        action: 'createTask',
        parameters: {
          title: cleanTitle || 'Study Session',
          dueDate: todayStr,
          priority: lower.includes('urgent') ? 'urgent' : 'high',
          category: 'academic',
          estimatedMinutes: 45
        },
        description: `Create task "${cleanTitle}"`
      }
    };
  }

  // 5. Start Focus Session Intent
  if (lower.includes('focus') || lower.includes('pomodoro') || lower.includes('study session')) {
    let minutes = 25;
    if (lower.includes('15')) minutes = 15;
    if (lower.includes('45')) minutes = 45;
    if (lower.includes('60') || lower.includes('hour')) minutes = 60;

    return {
      text: `Starting a **${minutes}-minute deep focus session** in Aether. Ambient 40Hz binaural beats will help maintain deep focus. Let's eliminate all distractions!`,
      action: {
        action: 'startFocusSession',
        parameters: {
          taskTitle: 'Deep Study Focus',
          durationMinutes: minutes
        },
        description: `Start ${minutes}m focus session`
      }
    };
  }

  // 6. Record Expense Intent
  if (lower.includes('expense') || lower.includes('spent') || lower.includes('bought') || lower.includes('₹') || lower.includes('rs') || lower.includes('rupees')) {
    const amountMatch = prompt.match(/(?:₹|rs\.?|rupees)?\s*(\d+(\.\d+)?)/i);
    const amount = amountMatch ? parseFloat(amountMatch[1]) : 100;
    return {
      text: `Logging an expense of **₹${amount.toFixed(2)}**.`,
      action: {
        action: 'recordExpense',
        parameters: {
          amount,
          category: 'food',
          description: prompt.replace(/add expense:?/i, '').replace(/recorded:?/i, '').trim() || 'College Expense',
          date: todayStr
        },
        description: `Record expense of ₹${amount.toFixed(2)}`
      }
    };
  }

  // 7. Study Plan / Exam Prep Intent
  if (lower.includes('plan') || lower.includes('prepare') || lower.includes('vlsi') || lower.includes('dsp')) {
    const course = context.courses[0]?.name || 'CMOS VLSI Design';
    return {
      text: `I've organized a 4-day structured study roadmap for **${course}** with clear daily milestones and practice problem sets.`,
      action: {
        action: 'generateStudyPlan',
        parameters: {
          courseName: course,
          topics: [
            'MOSFET IV Characteristics & Logical Effort calculations',
            'Static CMOS logic gates & Elmore delay models',
            'Cadence Virtuoso layout verification (DRC & LVS)',
            'Past 3 years exam papers revision & mock test'
          ]
        },
        description: `Generate 4-day study plan for ${course}`
      }
    };
  }

  // Default response
  return {
    text: `Hello ${context.studentName}! I am **Aether AI**. Here are things you can ask me:\n\n• *"What do I have today?"*\n• *"When is my next exam?"*\n• *"Plan my preparation for VLSI exam"*\n• *"Start a 25 minute focus session"*\n• *"Add task: Solve DSP assignment problems"*\n• *"How much have I spent this month?"*\n• *"Record ₹120 expense for cafeteria lunch"*`
  };
}
