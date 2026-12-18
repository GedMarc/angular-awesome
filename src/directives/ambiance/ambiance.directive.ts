import { Directive, ElementRef, Input, inject, EventEmitter, Output } from '@angular/core';

export interface WaAmbianceColor {
  color: string;
  on: string;
  proportion: number;
}

interface WaAmbianceElement extends HTMLElement {
  palette: WaAmbianceColor[];
  accent: WaAmbianceColor | null;
  lightest: WaAmbianceColor | null;
  darkest: WaAmbianceColor | null;
}

/** Extract a palette from an image and use it to style the surrounding content. */
@Directive({
  selector: 'wa-ambiance',
  standalone: true,
  host: {
    '[attr.recolor]': 'recolor ?? null',
    '(wa-load)': 'waLoad.emit($any($event))',
    '(wa-error)': 'waError.emit($any($event))'
  }
})
export class WaAmbianceDirective {
  readonly nativeElement = inject<ElementRef<WaAmbianceElement>>(ElementRef).nativeElement;

  @Input() recolor?: 'brand' | undefined;

  @Output() waLoad = new EventEmitter<CustomEvent>();
  @Output() waError = new EventEmitter<CustomEvent>();

  get palette(): WaAmbianceColor[] { return this.nativeElement.palette; }
  get accent(): WaAmbianceColor | null { return this.nativeElement.accent; }
  get lightest(): WaAmbianceColor | null { return this.nativeElement.lightest; }
  get darkest(): WaAmbianceColor | null { return this.nativeElement.darkest; }
}
