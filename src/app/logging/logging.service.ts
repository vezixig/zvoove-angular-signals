import { Injectable, signal } from '@angular/core';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogEntry {
  id: number;
  level: LogLevel;
  message: string;
  timestamp: Date;
}

@Injectable({ providedIn: 'root' })
export class LoggingService {
  private nextId = 1;
  private readonly _entries = signal<LogEntry[]>([]);

  readonly entries = this._entries.asReadonly();

  debug(message: string) {
    this.write('debug', message);
  }

  info(message: string) {
    this.write('info', message);
  }

  warn(message: string) {
    this.write('warn', message);
  }

  error(message: string) {
    this.write('error', message);
  }

  clear() {
    this._entries.set([]);
  }

  private write(level: LogLevel, message: string) {
    const entry: LogEntry = {
      id: this.nextId++,
      level,
      message,
      timestamp: new Date()
    };

    this._entries.update((items) => [...items, entry]);
  }
}
