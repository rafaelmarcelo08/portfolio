import { NgModule } from '@angular/core';

import { AgentComponent } from './agent.component';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [AgentComponent],
  imports: [SharedModule],
  exports: [AgentComponent],
})
export class AgentModule {}
