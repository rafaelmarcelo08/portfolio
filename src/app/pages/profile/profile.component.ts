import { Component } from '@angular/core';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faArrowDown, faFile } from '@fortawesome/free-solid-svg-icons';

import { countCareerYears } from 'src/app/shared/constants/career.constant';
import { JOBS } from 'src/app/shared/constants/jobs.constant';
import { MY_SKILLS } from 'src/app/shared/constants/my-skills.constant';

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

  public readonly years: number = countCareerYears();

  public readonly skillsCount: number = MY_SKILLS.length;

  public readonly companiesCount: number = JOBS.length;

  public readonly typedStrings: string[] = [
    'Desenvolvedor Full Stack',
    'Angular · NestJS · PostgreSQL',
    'Interfaces com foco em UX',
    'IA no fluxo de engenharia',
  ];
}
