#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import figlet from 'figlet';
import { SimpleCreateCommand } from './commands/SimpleCreateCommand';
import { SimpleListCommand } from './commands/SimpleListCommand';
import { SimpleStatusCommand } from './commands/SimpleStatusCommand';
import { Logger } from './utils/Logger';

const program = new Command();
const logger = new Logger();

// Display banner
function displayBanner(): void {
  console.log(chalk.cyan(figlet.textSync('Traycer', { horizontalLayout: 'full' })));
  console.log(chalk.gray('Simple CLI Planning Tool for Coding Tasks\n'));
}

// Main CLI setup
program
  .name('traycer')
  .description('Simple CLI planning tool for coding tasks')
  .version('1.0.0');

// Create command
program
  .command('create')
  .description('Create a new plan')
  .option('-t, --title <title>', 'Plan title')
  .option('-d, --description <description>', 'Plan description')
  .option('-f, --file <file>', 'Save plan to specific file')
  .action(async (options) => {
    try {
      displayBanner();
      const createCommand = new SimpleCreateCommand();
      await createCommand.execute(options);
    } catch (error) {
      logger.error('Failed to create plan:', error);
      process.exit(1);
    }
  });

// List command
program
  .command('list')
  .description('List all available plans')
  .action(async () => {
    try {
      displayBanner();
      const listCommand = new SimpleListCommand();
      await listCommand.execute();
    } catch (error) {
      logger.error('Failed to list plans:', error);
      process.exit(1);
    }
  });

// Status command
program
  .command('status')
  .description('Show plan status and progress')
  .argument('[plan-id]', 'Plan ID or file path')
  .option('-f, --file <file>', 'Plan file path')
  .action(async (planId, options) => {
    try {
      displayBanner();
      const statusCommand = new SimpleStatusCommand();
      await statusCommand.execute(planId, options.file);
    } catch (error) {
      logger.error('Failed to get plan status:', error);
      process.exit(1);
    }
  });

// Error handling
program.on('command:*', () => {
  logger.error(`Invalid command: ${program.args.join(' ')}`);
  logger.info('Use --help to see available commands');
  process.exit(1);
});

// Parse command line arguments
if (process.argv.length <= 2) {
  displayBanner();
  program.help();
} else {
  program.parse();
}
