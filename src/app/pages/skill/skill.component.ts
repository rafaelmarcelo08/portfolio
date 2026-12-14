import { Component, OnInit } from '@angular/core';
import * as AOS from 'aos';
import { faLayerGroup } from '@fortawesome/free-solid-svg-icons';

import { MY_SKILLS } from 'src/app/shared/constants/my-skills.constant';

@Component({
  selector: 'app-skill',
  templateUrl: './skill.component.html',
  styleUrls: ['./skill.component.scss'],
})
export class SkillComponent implements OnInit {
  public faLayerGroup = faLayerGroup;
  public mySkills = MY_SKILLS;

  public ngOnInit(): void {
    AOS.init({});
  }
}
