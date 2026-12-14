import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  constructor() {
    this.syncParallax(0, 0);
  }

  @HostListener('window:scroll')
  public onScroll(): void {
    document.documentElement.style.setProperty('--sy', `${window.scrollY}`);
  }

  @HostListener('window:mousemove', ['$event'])
  public onMouseMove(event: MouseEvent): void {
    this.syncParallax(event.clientX, event.clientY);
  }

  private syncParallax(clientX: number, clientY: number): void {
    const mx = window.innerWidth ? (clientX / window.innerWidth - 0.5) * 2 : 0;
    const my = window.innerHeight
      ? (clientY / window.innerHeight - 0.5) * 2
      : 0;
    document.documentElement.style.setProperty('--mx', `${mx}`);
    document.documentElement.style.setProperty('--my', `${my}`);
    document.documentElement.style.setProperty('--sy', `${window.scrollY}`);
  }
}
