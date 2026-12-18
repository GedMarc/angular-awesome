import { Directive, ElementRef, Input, inject } from '@angular/core';

/** Arrange events along a horizontal or vertical line. */
@Directive({
  selector: 'wa-timeline',
  standalone: true,
  host: {
    '[attr.orientation]': 'orientation ?? null',
    '[attr.marker-placement]': 'markerPlacement ?? null',
    '[attr.marker-alignment]': 'markerAlignment ?? null',
    '[attr.label]': 'label ?? null'
  }
})
export class WaTimelineDirective {
  readonly nativeElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  @Input() orientation?: 'horizontal' | 'vertical' | 'auto';
  @Input() markerPlacement?: 'start' | 'end' | 'alternate';
  @Input() markerAlignment?: 'start' | 'center';
  @Input() label?: string;
}
