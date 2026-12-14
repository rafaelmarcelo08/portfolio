import { Component, HostListener, OnDestroy } from '@angular/core';
import {
  faBars,
  faBriefcase,
  faCode,
  faIdCard,
  faLayerGroup,
  faPaperPlane,
  faRobot,
  faTimes,
  faUser,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnDestroy {
  public faCode = faCode;
  public faBars = faBars;
  public faTimes = faTimes;

  public isSticky = false;
  public menuOpen: boolean = false;

  public readonly links = [
    { href: '#profile', label: 'Perfil', icon: faUser },
    { href: '#about-me', label: 'Sobre', icon: faIdCard },
    { href: '#skill', label: 'Skills', icon: faLayerGroup },
    { href: '#experience', label: 'Carreira', icon: faBriefcase },
    { href: '#agent', label: 'IA', icon: faRobot },
    { href: '#contact', label: 'Contato', icon: faPaperPlane },
  ];

  public ngOnDestroy(): void {
    this.lockScroll(false);
  }

  @HostListener('window:scroll', [])
  public onWindowScroll(): void {
    this.isSticky = window.scrollY > 8;
  }

  @HostListener('window:resize', [])
  public onResize(): void {
    if (window.innerWidth >= 1024 && this.menuOpen) {
      this.closeMenu();
    }
  }

  public toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
    this.lockScroll(this.menuOpen);
  }

  public closeMenu(): void {
    this.menuOpen = false;
    this.lockScroll(false);
  }

  private lockScroll(locked: boolean): void {
    document.body.style.overflow = locked ? 'hidden' : '';
  }
}
