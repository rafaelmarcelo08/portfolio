import { Component } from '@angular/core';
import { faRobot } from '@fortawesome/free-solid-svg-icons';

import { AGENT_CAPABILITIES } from 'src/app/shared/constants/agent-capabilities.constant';
import { AgentCapability } from './interface/capability.interface';

@Component({
  selector: 'app-agent',
  templateUrl: './agent.component.html',
  styleUrls: ['./agent.component.scss'],
})
export class AgentComponent {
  public faRobot = faRobot;
  public readonly capabilities: AgentCapability[] = AGENT_CAPABILITIES;

  public readonly highlights = [
    { value: 'IA no fluxo', label: 'Do pedido ao código' },
    { value: 'Angular · Nest', label: 'Stack do dia a dia' },
    { value: 'Canais reais', label: 'WhatsApp, e-mail, chat, banco' },
  ];
}
