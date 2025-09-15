import { SimpleFileManager } from '../storage/SimpleFileManager';
import { Logger } from '../utils/Logger';
import { Plan } from '../core/types';

export class SimpleStatusCommand {
  private logger: Logger;
  private fileManager: SimpleFileManager;

  constructor() {
    this.logger = new Logger();
    this.fileManager = new SimpleFileManager();
  }

  async execute(planId: string | undefined, filePath?: string): Promise<void> {
    this.logger.header('Plan Status');

    try {
      if (!planId && !filePath) {
        this.logger.info('No plan specified. Please provide a plan ID or file path.');
        this.logger.info('Usage: traycer status <plan-id> or traycer status --file <file-path>');
        return;
      }

      const plan = await this.loadPlan(planId, filePath);
      this.displayPlanStatus(plan);

    } catch (error) {
      this.logger.error('Failed to get plan status:', error);
      throw error;
    }
  }

  private async loadPlan(planId: string | undefined, filePath?: string): Promise<Plan> {
    if (filePath && typeof filePath === 'string') {
      return await this.fileManager.loadPlan(filePath);
    }

    if (planId) {
      const plans = await this.fileManager.listPlans();
      const plan = plans.find(p => p.id === planId);
      
      if (!plan) {
        throw new Error(`Plan with ID ${planId} not found`);
      }

      return plan;
    }

    throw new Error('Plan ID or file path is required');
  }

  private displayPlanStatus(plan: Plan): void {
    this.logger.info(`\nPlan: ${plan.title}`);
    this.logger.info(`ID: ${plan.id}`);
    this.logger.info(`Status: ${plan.status}`);
    this.logger.info(`Description: ${plan.description || 'No description'}`);
    
    const completedTasks = plan.tasks.filter(task => task.status === 'completed').length;
    const totalTasks = plan.tasks.length;
    const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
    
    this.logger.info(`\nProgress: ${completedTasks}/${totalTasks} tasks completed (${progress.toFixed(1)}%)`);
    this.logger.info(`Estimated Time: ${plan.metadata.estimatedTotalTime} minutes`);
    this.logger.info(`Created: ${plan.createdAt.toLocaleString()}`);
    this.logger.info(`Updated: ${plan.updatedAt.toLocaleString()}`);

    if (plan.tasks.length > 0) {
      this.logger.info('\nTasks:');
      this.logger.info('─'.repeat(60));
      
      plan.tasks.forEach((task, index) => {
        const statusIcon = task.status === 'completed' ? '✓' : 
                          task.status === 'in-progress' ? '▶' : 
                          task.status === 'blocked' ? '⚠' : '○';
        
        this.logger.info(`${index + 1}. ${statusIcon} ${task.title}`);
        this.logger.info(`   Type: ${task.type}`);
        this.logger.info(`   Status: ${task.status}`);
        this.logger.info(`   Priority: ${task.priority}/10`);
        this.logger.info(`   Time: ${task.estimatedTime} min${task.actualTime ? ` (actual: ${task.actualTime} min)` : ''}`);
        
        if (task.description) {
          this.logger.info(`   Description: ${task.description}`);
        }
        
        if (task.dependsOn.length > 0) {
          this.logger.info(`   Depends on: ${task.dependsOn.join(', ')}`);
        }
        
        this.logger.info('');
      });
    }
  }
}
