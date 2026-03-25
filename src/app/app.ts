import { Component, OnInit, inject } from '@angular/core';
import { RouterModule } from '@angular/router';

import { LoggingPanelComponent } from './logging/logging-panel.component';
import { LoggingService } from './logging/logging.service';

@Component({
  selector: 'app-root',
  imports: [RouterModule, LoggingPanelComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly loggingService = inject(LoggingService);

  ngOnInit() {
    this.loggingService.info('Root component initialized.');
  }
}
