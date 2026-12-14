import {
  faCode,
  faComments,
  faEye,
  faFingerprint,
  faLayerGroup,
  faLock,
  faRocket,
  faVial,
} from '@fortawesome/free-solid-svg-icons';

import { AgentCapability } from 'src/app/pages/agent/interface/capability.interface';

export const AGENT_CAPABILITIES: AgentCapability[] = [
  {
    icon: faRocket,
    title: 'Engenharia com IA',
    summary:
      'Acelera o ciclo no Cursor com um método próprio: contexto certo, código no padrão do time e entrega com evidência.',
  },
  {
    icon: faCode,
    title: 'Padrão do repositório',
    summary:
      'Angular e NestJS no estilo do projeto: componente, módulo, HTML e serviço no lugar certo — sem arquitetura paralela.',
  },
  {
    icon: faComments,
    title: 'Integração de canais',
    summary:
      'Opera WhatsApp, e-mail, chat da equipe, banco, documentação e cofre, cada um no conector adequado.',
  },
  {
    icon: faEye,
    title: 'Envio com aprovação',
    summary:
      'Antes de publicar em canal ou mensagem, apresenta destino e texto completo e aguarda o ok explícito.',
  },
  {
    icon: faLock,
    title: 'Credenciais protegidas',
    summary:
      'Segredo vai para ambiente, stack ou CI. O valor não aparece no chat nem neste site.',
  },
  {
    icon: faVial,
    title: 'Qualidade comprovada',
    summary:
      'A tarefa só fecha quando o comando rodou. O que não foi executado não conta como verificado.',
  },
  {
    icon: faFingerprint,
    title: 'Contexto por produto',
    summary:
      'Separa ferramenta pessoal, produto comercial e sistema de cliente. Canal e regra de negócio não se misturam.',
  },
  {
    icon: faLayerGroup,
    title: 'Escopo mínimo',
    summary:
      'Abre só o que o caso pede. Consulta simples permanece simples; mudança crítica sobe o rigor.',
  },
];
