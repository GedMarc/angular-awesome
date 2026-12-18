import { Directive, ElementRef, Input, inject, booleanAttribute } from '@angular/core';

/** Mark an event inside a timeline. */
@Directive({
  selector: 'wa-timeline-item',
  standalone: true,
  host: {
    '[attr.variant]': 'variant ?? null',
    '[attr.with-opposite]': 'withOpposite ? "" : null',
    '[attr.with-icon]': 'withIcon ? "" : null'
  }
})
export class WaTimelineItemDirective {
  readonly nativeElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  @Input() variant?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
  @Input({ transform: booleanAttribute }) withOpposite?: boolean;
  @Input({ transform: booleanAttribute }) withIcon?: boolean;
}
