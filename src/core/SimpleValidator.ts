import { Plan, Task } from './types';

export class SimpleValidator {
  /**
   * Basic plan validation
   */
  static validatePlan(plan: Plan): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Basic checks
    if (!plan.title || plan.title.trim() === '') {
      errors.push('Plan title is required');
    }

    if (plan.tasks.length === 0) {
      errors.push('Plan must have at least one task');
    }

    // Check for duplicate task IDs
    const taskIds = plan.tasks.map(task => task.id);
    const uniqueIds = new Set(taskIds);
    if (taskIds.length !== uniqueIds.size) {
      errors.push('Duplicate task IDs found');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Basic task validation
   */
  static validateTask(task: Task): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!task.title || task.title.trim() === '') {
      errors.push('Task title is required');
    }

    if (task.estimatedTime <= 0) {
      errors.push('Estimated time must be greater than 0');
    }

    if (task.priority < 1 || task.priority > 10) {
      errors.push('Priority must be between 1 and 10');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}
