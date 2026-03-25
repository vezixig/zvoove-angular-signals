import { Routes } from '@angular/router';

import { SampleComponent } from './sample/sample.component';
import { SampleSignalsComponent } from './sample-signals/sample-signals.component';

export const routes: Routes = [
  { path: '', component: SampleComponent },
  { path: 'sample-signals', component: SampleSignalsComponent }
];
