/**
 * Core type definitions for Traycer CLI
 */

export type TaskType = 'setup' | 'implementation' | 'testing' | 'documentation' | 'deployment' | 'maintenance';
export type TaskStatus = 'pending' | 'in-progress' | 'completed' | 'blocked' | 'skipped';
export type PlanStatus = 'draft' | 'active' | 'completed' | 'failed' | 'paused';

export interface Task {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  status: TaskStatus;
  dependsOn: string[];
  estimatedTime: number; // in minutes
  actualTime?: number; // in minutes
  priority: number; // 1-10, higher is more important
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
  notes?: string;
}

export interface Plan {
  id: string;
  title: string;
  description: string;
  tasks: Task[];
  dependencies: Map<string, string[]>; // taskId -> array of dependent task IDs
  status: PlanStatus;
  createdAt: Date;
  updatedAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  version: number;
  metadata: {
    author?: string;
    tags: string[];
    estimatedTotalTime: number; // in minutes
    actualTotalTime?: number; // in minutes
  };
}

export interface ExecutionContext {
  planId: string;
  currentTaskId?: string;
  startTime: Date;
  pausedAt?: Date;
  totalPausedTime: number; // in milliseconds
  completedTasks: string[];
  failedTasks: string[];
  skippedTasks: string[];
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export interface PlanSummary {
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  pendingTasks: number;
  blockedTasks: number;
  estimatedTime: number;
  actualTime: number;
  progress: number; // percentage
}

export interface DependencyGraph {
  nodes: Map<string, Task>;
  edges: Map<string, string[]>; // taskId -> array of dependent task IDs
  cycles: string[][]; // detected circular dependencies
}

export interface ExportOptions {
  format: 'json' | 'markdown' | 'yaml' | 'csv';
  includeCompleted: boolean;
  includeMetadata: boolean;
  includeTimeTracking: boolean;
}

export interface ImportOptions {
  format: 'json' | 'markdown' | 'yaml' | 'csv';
  mergeStrategy: 'replace' | 'merge' | 'append';
  validateOnImport: boolean;
}
