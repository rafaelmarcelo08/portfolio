import { Component } from '@angular/core';
import {
  faGraduationCap,
  faLocationDot,
  faRocket,
  faUserAstronaut,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-about-me',
  templateUrl: './about-me.component.html',
  styleUrls: ['./about-me.component.scss'],
})
export class AboutMeComponent {
  public faUserAstronaut = faUserAstronaut;
  public faLocationDot = faLocationDot;
  public faGraduationCap = faGraduationCap;
  public faRocket = faRocket;

  public readonly facts = [
    { icon: faLocationDot, label: 'Goiânia, GO' },
    { icon: faGraduationCap, label: 'ADS · PUC Goiás' },
    { icon: faRocket, label: 'Full Stack · 3+ anos' },
  ];
}
