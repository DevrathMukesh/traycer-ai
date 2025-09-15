import { v4 as uuidv4 } from 'uuid';
import { Task, TaskType, TaskStatus } from './types';

export class SimpleTask {
  /**
   * Create a new task
   */
  static create(
    title: string,
    description: string = '',
    type: TaskType = 'implementation',
    estimatedTime: number = 30,
    priority: number = 5,
    dependsOn: string[] = []
  ): Task {
    const now = new Date();
    return {
      id: uuidv4(),
      title,
      description,
      type,
      status: 'pending',
      priority,
      estimatedTime,
      dependsOn,
      tags: [],
      createdAt: now,
      updatedAt: now,
    };
  }

  /**
   * Update task status
   */
  static updateStatus(task: Task, status: TaskStatus): Task {
    const updatedTask = { ...task };
    updatedTask.status = status;
    updatedTask.updatedAt = new Date();
    
    if (status === 'completed') {
      updatedTask.completedAt = new Date();
    } else {
      delete updatedTask.completedAt;
    }

    return updatedTask;
  }

  /**
   * Add time tracking
   */
  static addTimeTracking(task: Task, actualTime: number): Task {
    return {
      ...task,
      actualTime,
      updatedAt: new Date(),
    };
  }

  /**
   * Add tag to task
   */
  static addTag(task: Task, tag: string): Task {
    if (task.tags.includes(tag)) {
      return task;
    }
    
    return {
      ...task,
      tags: [...task.tags, tag],
      updatedAt: new Date(),
    };
  }

  /**
   * Remove tag from task
   */
  static removeTag(task: Task, tag: string): Task {
    return {
      ...task,
      tags: task.tags.filter(t => t !== tag),
      updatedAt: new Date(),
    };
  }
}
