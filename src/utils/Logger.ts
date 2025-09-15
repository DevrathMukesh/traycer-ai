import chalk from 'chalk';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export class Logger {
  private level: LogLevel = 'info';

  constructor(level: LogLevel = 'info') {
    this.level = level;
  }

  setLevel(level: LogLevel): void {
    this.level = level;
  }

  private shouldLog(level: LogLevel): boolean {
    const levels: LogLevel[] = ['debug', 'info', 'warn', 'error'];
    return levels.indexOf(level) >= levels.indexOf(this.level);
  }

  private formatMessage(level: LogLevel, message: string, ...args: any[]): string {
    const timestamp = new Date().toISOString();
    const levelColor = this.getLevelColor(level);
    const levelText = level.toUpperCase().padEnd(5);
    
    let formattedMessage = `${chalk.gray(timestamp)} ${levelColor(levelText)} ${message}`;
    
    if (args.length > 0) {
      formattedMessage += ' ' + args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' ');
    }
    
    return formattedMessage;
  }

  private getLevelColor(level: LogLevel): (text: string) => string {
    switch (level) {
      case 'debug': return chalk.gray;
      case 'info': return chalk.blue;
      case 'warn': return chalk.yellow;
      case 'error': return chalk.red;
      default: return chalk.white;
    }
  }

  debug(message: string, ...args: any[]): void {
    if (this.shouldLog('debug')) {
      console.log(this.formatMessage('debug', message, ...args));
    }
  }

  info(message: string, ...args: any[]): void {
    if (this.shouldLog('info')) {
      console.log(this.formatMessage('info', message, ...args));
    }
  }

  warn(message: string, ...args: any[]): void {
    if (this.shouldLog('warn')) {
      console.warn(this.formatMessage('warn', message, ...args));
    }
  }

  error(message: string, ...args: any[]): void {
    if (this.shouldLog('error')) {
      console.error(this.formatMessage('error', message, ...args));
    }
  }

  success(message: string, ...args: any[]): void {
    if (this.shouldLog('info')) {
      console.log(chalk.green('✓'), message, ...args);
    }
  }

  failure(message: string, ...args: any[]): void {
    if (this.shouldLog('error')) {
      console.error(chalk.red('✗'), message, ...args);
    }
  }

  progress(message: string, ...args: any[]): void {
    if (this.shouldLog('info')) {
      console.log(chalk.cyan('→'), message, ...args);
    }
  }

  // Special formatting methods
  header(text: string): void {
    if (this.shouldLog('info')) {
      console.log(chalk.bold.cyan(`\n${text}`));
      console.log(chalk.gray('─'.repeat(text.length)));
    }
  }

  subheader(text: string): void {
    if (this.shouldLog('info')) {
      console.log(chalk.bold.white(`\n${text}`));
    }
  }

  separator(): void {
    if (this.shouldLog('info')) {
      console.log(chalk.gray('─'.repeat(50)));
    }
  }

  // JSON formatting
  json(data: any, title?: string): void {
    if (this.shouldLog('debug')) {
      if (title) {
        console.log(chalk.bold.white(`\n${title}:`));
      }
      console.log(JSON.stringify(data, null, 2));
    }
  }

  // Table formatting helper
  table(data: any[], columns: string[]): void {
    if (this.shouldLog('info')) {
      // Simple table formatting
      const widths = columns.map(col => Math.max(col.length, ...data.map(row => String(row[col] || '').length)));
      
      // Header
      const header = columns.map((col, i) => col.padEnd(widths[i])).join(' | ');
      console.log(chalk.bold.white(header));
      console.log(chalk.gray('─'.repeat(header.length)));
      
      // Rows
      data.forEach(row => {
        const rowStr = columns.map((col, i) => String(row[col] || '').padEnd(widths[i])).join(' | ');
        console.log(rowStr);
      });
    }
  }
}
