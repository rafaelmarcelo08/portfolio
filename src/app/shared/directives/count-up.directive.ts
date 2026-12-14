import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
} from '@angular/core';

@Directive({
  selector: '[appCountUp]',
})
export class CountUpDirective implements AfterViewInit, OnDestroy {
  @Input() public appCountUp: number = 0;

  @Input() public suffix: string = '';

  @Input() public duration: number = 1100;

  private _played: boolean = false;

  private _frame: number = 0;

  private _observer: IntersectionObserver | null = null;

  constructor(
    private readonly _el: ElementRef<HTMLElement>,
    private readonly _zone: NgZone
  ) {}

  public ngAfterViewInit(): void {
    this.write(0);
    this._zone.runOutsideAngular(() => {
      this._observer = new IntersectionObserver(
        (entries) => {
          if (this._played) {
            return;
          }
          if (!entries.some((entry) => entry.isIntersecting)) {
            return;
          }
          this._played = true;
          this._observer?.disconnect();
          this._observer = null;
          this.animate();
        },
        { threshold: 0.4, rootMargin: '0px' }
      );
      this._observer.observe(this._el.nativeElement);
    });
  }

  public ngOnDestroy(): void {
    this._observer?.disconnect();
    cancelAnimationFrame(this._frame);
  }

  private animate(): void {
    const startedAt = performance.now();
    const target = this.appCountUp;
    const length = this.duration;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / length);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.write(Math.round(target * eased));
      if (progress < 1) {
        this._frame = requestAnimationFrame(tick);
        return;
      }
      this.write(target);
    };

    this._frame = requestAnimationFrame(tick);
  }

  private write(value: number): void {
    this._el.nativeElement.textContent = `${value}${this.suffix}`;
  }
}
