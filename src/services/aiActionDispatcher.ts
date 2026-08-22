import { AIActionPayload } from '../types';

export interface ActionDispatcherContext {
  createTask: (task: any) => void;
  updateTask: (id: string, updates: any) => void;
  deleteTask: (id: string) => void;
  createEvent: (event: any) => void;
  createHabit: (habit: any) => void;
  createTransaction: (tx: any) => void;
  startFocusSession: (title: string, durationMinutes: number, courseId?: string) => void;
  showToast: (toast: any) => void;
  courses: any[];
  tasks: any[];
  assessments: any[];
  events: any[];
}

export class AIActionDispatcher {
  public static executeAction(payload: AIActionPayload, ctx: ActionDispatcherContext): { success: boolean; message: string } {
    const { action, parameters } = payload;

    try {
      switch (action) {
        case 'createTask': {
          if (!parameters.title) throw new Error('Task title is required');
          const todayStr = new Date().toISOString().split('T')[0];
          const taskData = {
            title: parameters.title,
            description: parameters.description || '',
            category: parameters.category || 'academic',
            priority: parameters.priority || 'medium',
            status: 'todo',
            dueDate: parameters.dueDate || todayStr,
            dueTime: parameters.dueTime || '18:00',
            estimatedMinutes: parameters.estimatedMinutes || 45,
            courseId: parameters.courseId || undefined,
            subtasks: Array.isArray(parameters.subtasks)
              ? parameters.subtasks.map((st: string, idx: number) => ({
                  id: `sub_ai_${Date.now()}_${idx}`,
                  title: typeof st === 'string' ? st : (st as any).title,
                  completed: false
                }))
              : [],
            tags: parameters.tags || ['Aether-AI'],
            createdAt: new Date().toISOString()
          };
          ctx.createTask(taskData);
          ctx.showToast({
            type: 'success',
            title: 'Task Created by Aether',
            message: `"${taskData.title}" due ${taskData.dueDate}`
          });
          return { success: true, message: `Successfully created task: "${taskData.title}"` };
        }

        case 'updateTask': {
          if (!parameters.taskId) throw new Error('Task ID is required for update');
          ctx.updateTask(parameters.taskId, parameters.updates || parameters);
          ctx.showToast({
            type: 'info',
            title: 'Task Updated',
            message: `Updated task details successfully.`
          });
          return { success: true, message: `Updated task ${parameters.taskId}` };
        }

        case 'deleteTask': {
          if (!parameters.taskId) throw new Error('Task ID is required');
          ctx.deleteTask(parameters.taskId);
          ctx.showToast({
            type: 'warning',
            title: 'Task Removed',
            message: `Deleted task from list.`
          });
          return { success: true, message: `Deleted task ${parameters.taskId}` };
        }

        case 'createEvent': {
          if (!parameters.title) throw new Error('Event title is required');
          const todayStr = new Date().toISOString().split('T')[0];
          const startTime = parameters.startTime || `${todayStr}T10:00`;
          const endTime = parameters.endTime || `${todayStr}T11:00`;
          const eventData = {
            title: parameters.title,
            description: parameters.description || '',
            category: parameters.category || 'personal',
            startTime,
            endTime,
            location: parameters.location || '',
            courseId: parameters.courseId || undefined,
            color: parameters.color || '#6366f1'
          };
          ctx.createEvent(eventData);
          ctx.showToast({
            type: 'success',
            title: 'Event Scheduled',
            message: `"${eventData.title}" on ${startTime.split('T')[0]}`
          });
          return { success: true, message: `Scheduled event "${eventData.title}"` };
        }

        case 'createHabit': {
          if (!parameters.title) throw new Error('Habit title is required');
          const habitData = {
            title: parameters.title,
            category: parameters.category || 'learning',
            frequency: parameters.frequency || 'daily',
            preferredTime: parameters.preferredTime || '08:00',
            durationMinutes: parameters.durationMinutes || 30,
            goalDescription: parameters.goalDescription || '',
            streak: 0,
            bestStreak: 0,
            completions: {},
            reminderEnabled: true
          };
          ctx.createHabit(habitData);
          ctx.showToast({
            type: 'success',
            title: 'New Habit Added',
            message: `"${habitData.title}" tracked daily`
          });
          return { success: true, message: `Created new habit "${habitData.title}"` };
        }

        case 'recordExpense': {
          if (!parameters.amount) throw new Error('Expense amount is required');
          const todayStr = new Date().toISOString().split('T')[0];
          const txData = {
            type: 'expense',
            amount: Number(parameters.amount),
            category: parameters.category || 'food',
            date: parameters.date || todayStr,
            description: parameters.description || 'Quick Expense',
            note: parameters.note || 'Recorded via Aether AI'
          };
          ctx.createTransaction(txData);
          ctx.showToast({
            type: 'info',
            title: 'Expense Recorded',
            message: `₹${txData.amount.toFixed(2)} for ${txData.description}`
          });
          return { success: true, message: `Recorded expense of ₹${txData.amount.toFixed(2)}` };
        }

        case 'recordIncome': {
          if (!parameters.amount) throw new Error('Income amount is required');
          const todayStr = new Date().toISOString().split('T')[0];
          const txData = {
            type: 'income',
            amount: Number(parameters.amount),
            category: parameters.category || 'allowance',
            date: parameters.date || todayStr,
            description: parameters.description || 'Income received',
            note: parameters.note || 'Recorded via Aether AI'
          };
          ctx.createTransaction(txData);
          ctx.showToast({
            type: 'success',
            title: 'Income Logged',
            message: `+₹${txData.amount.toFixed(2)} from ${txData.description}`
          });
          return { success: true, message: `Recorded income of ₹${txData.amount.toFixed(2)}` };
        }

        case 'startFocusSession': {
          const title = parameters.taskTitle || 'Deep Work Focus';
          const duration = Number(parameters.durationMinutes) || 25;
          ctx.startFocusSession(title, duration, parameters.courseId);
          ctx.showToast({
            type: 'info',
            title: 'Focus Mode Activated',
            message: `${duration}m session started for "${title}"`
          });
          return { success: true, message: `Focus session started for "${title}" (${duration} min)` };
        }

        case 'generateStudyPlan': {
          const courseName = parameters.courseName || 'Selected Subject';
          const topics = Array.isArray(parameters.topics) ? parameters.topics : ['Module 1 Concepts', 'Formula derivations', 'Past paper practice'];
          const today = new Date();
          
          topics.forEach((topic: string, index: number) => {
            const planDate = new Date(today);
            planDate.setDate(planDate.getDate() + index + 1);
            const dateStr = planDate.toISOString().split('T')[0];
            
            ctx.createTask({
              title: `Study [${courseName}]: ${topic}`,
              description: `Structured study roadmap milestone.`,
              category: 'academic',
              priority: index === 0 ? 'urgent' : 'high',
              status: 'todo',
              dueDate: dateStr,
              dueTime: '19:00',
              estimatedMinutes: 60,
              subtasks: [
                { id: `sp_sub_${Date.now()}_1`, title: 'Read lecture notes & slides', completed: false },
                { id: `sp_sub_${Date.now()}_2`, title: 'Solve 3 practice problems', completed: false },
                { id: `sp_sub_${Date.now()}_3`, title: 'Create summary cheat sheet', completed: false }
              ],
              tags: ['StudyPlan', courseName],
              createdAt: new Date().toISOString()
            });
          });

          ctx.showToast({
            type: 'success',
            title: 'Study Plan Generated',
            message: `Created ${topics.length} milestone tasks for ${courseName}`
          });
          return { success: true, message: `Generated ${topics.length}-day study plan for ${courseName}` };
        }

        default:
          return { success: false, message: `Unknown action "${action}"` };
      }
    } catch (e: any) {
      console.error('Error executing AI action:', e);
      ctx.showToast({
        type: 'error',
        title: 'Action Failed',
        message: e.message || 'Could not complete action'
      });
      return { success: false, message: e.message || 'Execution failed' };
    }
  }
}
