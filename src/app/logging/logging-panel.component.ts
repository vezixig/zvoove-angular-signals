import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';

import { LoggingService } from './logging.service';

@Component({
  selector: 'app-logging-panel',
  imports: [DatePipe],
  templateUrl: './logging-panel.component.html',
  styleUrl: './logging-panel.component.css'
})
export class LoggingPanelComponent {
  private readonly loggingService = inject(LoggingService);

  protected readonly entries = this.loggingService.entries;
  protected readonly hasEntries = computed(() => this.entries().length > 0);

  protected clear() {
    this.loggingService.clear();
    this.loggingService.info('Log output cleared.');
  }
}
