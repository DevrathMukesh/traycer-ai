import { v4 as uuidv4 } from 'uuid';
import { Plan, Task } from './types';

export class SimplePlan {
  /**
   * Create a new plan
   */
  static create(title: string, description: string = ''): Plan {
    const now = new Date();
    return {
      id: uuidv4(),
      title,
      description,
      tasks: [],
      dependencies: new Map(),
      status: 'draft',
      createdAt: now,
      updatedAt: now,
      version: 1,
      metadata: {
        tags: [],
        estimatedTotalTime: 0,
      },
    };
  }

  /**
   * Add a task to the plan
   */
  static addTask(plan: Plan, task: Task): Plan {
    const updatedPlan = { ...plan };
    updatedPlan.tasks = [...plan.tasks, task];
    updatedPlan.updatedAt = new Date();
    updatedPlan.version += 1;
    
    // Update estimated total time
    updatedPlan.metadata.estimatedTotalTime = updatedPlan.tasks.reduce(
      (total, t) => total + t.estimatedTime, 0
    );

    return updatedPlan;
  }

  /**
   * Remove a task from the plan
   */
  static removeTask(plan: Plan, taskId: string): Plan {
    const updatedPlan = { ...plan };
    updatedPlan.tasks = plan.tasks.filter(task => task.id !== taskId);
    updatedPlan.updatedAt = new Date();
    updatedPlan.version += 1;
    
    // Update estimated total time
    updatedPlan.metadata.estimatedTotalTime = updatedPlan.tasks.reduce(
      (total, t) => total + t.estimatedTime, 0
    );

    return updatedPlan;
  }

  /**
   * Update a task in the plan
   */
  static updateTask(plan: Plan, taskId: string, updates: Partial<Task>): Plan {
    const updatedPlan = { ...plan };
    updatedPlan.tasks = plan.tasks.map(task => 
      task.id === taskId ? { ...task, ...updates, updatedAt: new Date() } : task
    );
    updatedPlan.updatedAt = new Date();
    updatedPlan.version += 1;
    
    // Update estimated total time
    updatedPlan.metadata.estimatedTotalTime = updatedPlan.tasks.reduce(
      (total, t) => total + t.estimatedTime, 0
    );

    return updatedPlan;
  }

  /**
   * Get plan summary
   */
  static getSummary(plan: Plan): string {
    const completedTasks = plan.tasks.filter(task => task.status === 'completed').length;
    const totalTasks = plan.tasks.length;
    const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
    
    return `${plan.title}: ${completedTasks}/${totalTasks} tasks completed (${progress.toFixed(1)}%)`;
  }
}
