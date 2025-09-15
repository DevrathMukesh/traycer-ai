import * as fs from 'fs/promises';
import * as path from 'path';
import { Plan } from '../core/types';

export class SimpleFileManager {
  private plansDirectory: string;

  constructor(plansDirectory: string = 'plans') {
    this.plansDirectory = plansDirectory;
  }

  /**
   * Save a plan to a file
   */
  async savePlan(plan: Plan, filePath: string): Promise<void> {
    try {
      // Ensure directory exists
      const dir = path.dirname(filePath);
      await fs.mkdir(dir, { recursive: true });

      // Convert Map to object for JSON serialization
      const planData = {
        ...plan,
        dependencies: Object.fromEntries(plan.dependencies),
      };

      // Write to file
      await fs.writeFile(filePath, JSON.stringify(planData, null, 2), 'utf8');
    } catch (error) {
      throw new Error(`Failed to save plan: ${error}`);
    }
  }

  /**
   * Load a plan from a file
   */
  async loadPlan(filePath: string): Promise<Plan> {
    try {
      const data = await fs.readFile(filePath, 'utf8');
      const planData = JSON.parse(data);

      // Convert object back to Map for dependencies
      const plan: Plan = {
        ...planData,
        dependencies: new Map(Object.entries(planData.dependencies || {})),
        createdAt: new Date(planData.createdAt),
        updatedAt: new Date(planData.updatedAt),
        startedAt: planData.startedAt ? new Date(planData.startedAt) : undefined,
        completedAt: planData.completedAt ? new Date(planData.completedAt) : undefined,
        tasks: planData.tasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          updatedAt: new Date(task.updatedAt),
          completedAt: task.completedAt ? new Date(task.completedAt) : undefined,
        })),
      };

      return plan;
    } catch (error) {
      throw new Error(`Failed to load plan: ${error}`);
    }
  }

  /**
   * List all available plans
   */
  async listPlans(): Promise<Plan[]> {
    try {
      const plans: Plan[] = [];
      
      // Check if plans directory exists
      try {
        await fs.access(this.plansDirectory);
      } catch {
        return plans;
      }

      // Read all JSON files in plans directory
      const files = await fs.readdir(this.plansDirectory);
      const jsonFiles = files.filter(file => file.endsWith('.json'));

      for (const file of jsonFiles) {
        try {
          const filePath = path.join(this.plansDirectory, file);
          const plan = await this.loadPlan(filePath);
          plans.push(plan);
        } catch (error) {
          // Skip invalid files
          continue;
        }
      }

      // Sort by updated date (newest first)
      plans.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

      return plans;
    } catch (error) {
      throw new Error(`Failed to list plans: ${error}`);
    }
  }

  /**
   * Delete a plan file
   */
  async deletePlan(filePath: string): Promise<void> {
    try {
      await fs.unlink(filePath);
    } catch (error) {
      throw new Error(`Failed to delete plan: ${error}`);
    }
  }
}
