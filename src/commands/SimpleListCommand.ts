import { SimpleFileManager } from '../storage/SimpleFileManager';
import { Logger } from '../utils/Logger';

export class SimpleListCommand {
  private logger: Logger;
  private fileManager: SimpleFileManager;

  constructor() {
    this.logger = new Logger();
    this.fileManager = new SimpleFileManager();
  }

  async execute(): Promise<void> {
    this.logger.header('Available Plans');

    try {
      const plans = await this.fileManager.listPlans();

      if (plans.length === 0) {
        this.logger.info('No plans found. Create a new plan with: traycer create');
        return;
      }

      // Display plans in a simple table format
      this.logger.info('\nPlans:');
      this.logger.info('─'.repeat(80));
      
      plans.forEach((plan, index) => {
        const completedTasks = plan.tasks.filter(task => task.status === 'completed').length;
        const totalTasks = plan.tasks.length;
        const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
        
        this.logger.info(`${index + 1}. ${plan.title}`);
        this.logger.info(`   ID: ${plan.id}`);
        this.logger.info(`   Status: ${plan.status}`);
        this.logger.info(`   Tasks: ${completedTasks}/${totalTasks} (${progress.toFixed(1)}%)`);
        this.logger.info(`   Time: ${plan.metadata.estimatedTotalTime} minutes`);
        this.logger.info(`   Created: ${plan.createdAt.toLocaleDateString()}`);
        this.logger.info(`   Updated: ${plan.updatedAt.toLocaleDateString()}`);
        if (plan.description) {
          this.logger.info(`   Description: ${plan.description}`);
        }
        this.logger.info('');
      });

    } catch (error) {
      this.logger.error('Failed to list plans:', error);
      throw error;
    }
  }
}
