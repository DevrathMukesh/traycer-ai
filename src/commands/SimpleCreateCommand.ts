import inquirer from 'inquirer';
import { SimplePlan } from '../core/SimplePlan';
import { SimpleTask } from '../core/SimpleTask';
import { SimpleFileManager } from '../storage/SimpleFileManager';
import { Logger } from '../utils/Logger';
import { Plan } from '../core/types';

export interface SimpleCreateCommandOptions {
  title?: string;
  description?: string;
  file?: string;
}

export class SimpleCreateCommand {
  private logger: Logger;
  private fileManager: SimpleFileManager;

  constructor() {
    this.logger = new Logger();
    this.fileManager = new SimpleFileManager();
  }

  async execute(options: SimpleCreateCommandOptions): Promise<void> {
    this.logger.header('Create New Plan');

    try {
      // Get plan info
      const planInfo = await this.getPlanInfo(options);
      
      // Create plan
      let plan = SimplePlan.create(planInfo.title, planInfo.description);
      this.logger.success(`Created plan: ${plan.title}`);

      // Add tasks
      let continueAdding = true;
      while (continueAdding) {
        const task = await this.createTask();
        plan = SimplePlan.addTask(plan, task);
        this.logger.success(`Added task: ${task.title}`);

        const { continue: shouldContinue } = await inquirer.prompt([
          {
            type: 'confirm',
            name: 'continue',
            message: 'Add another task?',
            default: true,
          },
        ]);
        continueAdding = shouldContinue;
      }

      // Save plan
      const savePath = await this.getSavePath(plan, options.file);
      await this.fileManager.savePlan(plan, savePath);
      this.logger.success(`Plan saved to: ${savePath}`);

      // Show summary
      this.logger.info(`Plan ID: ${plan.id}`);
      this.logger.info(`Total tasks: ${plan.tasks.length}`);
      this.logger.info(`Estimated time: ${plan.metadata.estimatedTotalTime} minutes`);

    } catch (error) {
      this.logger.error('Failed to create plan:', error);
      throw error;
    }
  }

  private async getPlanInfo(options: SimpleCreateCommandOptions): Promise<{ title: string; description: string }> {
    const questions: any[] = [];

    if (!options.title) {
      questions.push({
        type: 'input',
        name: 'title',
        message: 'Plan title:',
        validate: (input: string) => input.trim().length > 0 || 'Title is required',
      });
    }

    if (!options.description) {
      questions.push({
        type: 'input',
        name: 'description',
        message: 'Plan description:',
        default: '',
      });
    }

    const answers = await inquirer.prompt(questions);

    return {
      title: options.title || answers.title,
      description: options.description || answers.description || '',
    };
  }

  private async createTask(): Promise<any> {
    const questions: any[] = [
      {
        type: 'input',
        name: 'title',
        message: 'Task title:',
        validate: (input: string) => input.trim().length > 0 || 'Title is required',
      },
      {
        type: 'input',
        name: 'description',
        message: 'Task description:',
        default: '',
      },
      {
        type: 'list',
        name: 'type',
        message: 'Task type:',
        choices: [
          { name: 'Setup', value: 'setup' },
          { name: 'Implementation', value: 'implementation' },
          { name: 'Testing', value: 'testing' },
          { name: 'Documentation', value: 'documentation' },
          { name: 'Deployment', value: 'deployment' },
          { name: 'Maintenance', value: 'maintenance' },
        ],
        default: 'implementation',
      },
      {
        type: 'number',
        name: 'estimatedTime',
        message: 'Estimated time (minutes):',
        default: 30,
        validate: (input: number) => input > 0 || 'Time must be greater than 0',
      },
      {
        type: 'number',
        name: 'priority',
        message: 'Priority (1-10, higher is more important):',
        default: 5,
        validate: (input: number) => (input >= 1 && input <= 10) || 'Priority must be between 1 and 10',
      },
    ];

    const answers = await inquirer.prompt(questions);

    return SimpleTask.create(
      answers.title,
      answers.description,
      answers.type,
      answers.estimatedTime,
      answers.priority
    );
  }

  private async getSavePath(plan: Plan, providedPath?: string): Promise<string> {
    if (providedPath) {
      return providedPath;
    }

    const { savePath } = await inquirer.prompt([
      {
        type: 'input',
        name: 'savePath',
        message: 'Save plan to file:',
        default: `plans/${plan.title.toLowerCase().replace(/\s+/g, '-')}.json`,
        validate: (input: string) => input.trim().length > 0 || 'File path is required',
      } as any,
    ]);

    return savePath;
  }
}
