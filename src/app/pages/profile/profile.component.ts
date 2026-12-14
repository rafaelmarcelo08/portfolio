import { Component } from '@angular/core';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faArrowDown, faFile } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent {
  public faGithub = faGithub;
  public faLinkedin = faLinkedin;
  public faFile = faFile;
  public faArrowDown = faArrowDown;

  public readonly typedStrings: string[] = [
    'Desenvolvedor Full Stack',
    'Angular · NestJS · PostgreSQL',
    'Interfaces com foco em UX',
    'IA no fluxo de engenharia · RocketDev',
  ];
}
