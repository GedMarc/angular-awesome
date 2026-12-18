import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { WaAmbianceDirective } from './ambiance/ambiance.directive';
import { WaCodeHighlighterDirective } from './code-highlighter/code-highlighter.directive';
import { WaCounterDirective } from './counter/counter.directive';
import { WaLightboxDirective } from './lightbox/lightbox.directive';
import { WaLightboxItemDirective } from './lightbox-item/lightbox-item.directive';
import { WaNumberTickerDirective } from './number-ticker/number-ticker.directive';
import { WaRichTextEditorDirective } from './rich-text-editor/rich-text-editor.directive';
import { WaTimelineDirective } from './timeline/timeline.directive';
import { WaTimelineItemDirective } from './timeline-item/timeline-item.directive';
import { WaIncludeDirective } from './include/include.directive';
import { WaPopoverDirective } from './popover/popover.directive';
import { WaQrCodeDirective } from './qr-code/qr-code.directive';

@Component({
  standalone: true,
  imports: [
    ReactiveFormsModule, WaAmbianceDirective, WaCodeHighlighterDirective, WaCounterDirective,
    WaLightboxDirective, WaLightboxItemDirective, WaNumberTickerDirective, WaRichTextEditorDirective,
    WaTimelineDirective, WaTimelineItemDirective, WaIncludeDirective, WaPopoverDirective, WaQrCodeDirective
  ],
  template: `
    <wa-ambiance recolor="brand" (waLoad)="loaded = true"></wa-ambiance>
    <wa-code-highlighter [code]="code" language="html" [withoutCopy]="flag"></wa-code-highlighter>
    <wa-counter [date]="date" [valueFormatter]="format" (waFinish)="finished = true"></wa-counter>
    <wa-number-ticker [value]="42" [startValue]="0" [valueFormatter]="format"></wa-number-ticker>
    <wa-lightbox [(open)]="flag" [(index)]="slide" withThumbnails (waHide)="$event.preventDefault()">
      <wa-lightbox-item src="lake.jpg" [width]="500"></wa-lightbox-item>
    </wa-lightbox>
    <wa-timeline markerPlacement="alternate"><wa-timeline-item withIcon></wa-timeline-item></wa-timeline>
    <wa-rich-text-editor [formControl]="control" defaultValue="reset" [suggestions]="sources"></wa-rich-text-editor>
    <wa-include [withoutFragment]="flag"></wa-include>
    <wa-qr-code image="brand.svg" imageBackground="white" [imageCoverage]="coverage"></wa-qr-code>
    <wa-popover [anchor]="anchor"></wa-popover>
  `
})
class Host {
  date = new Date();
  format = (value: number) => String(value);
  flag = true;
  finished = false;
  loaded = false;
  slide = 0;
  code = '<b>Text</b>';
  control = new FormControl('initial');
  sources = [{ trigger: '@', dataSource: () => [] }];
  coverage: number | null = 0;
  anchor: string | { getBoundingClientRect(): DOMRect } = { getBoundingClientRect: () => new DOMRect() };
}

describe('Web Awesome 3.16 bindings', () => {
  function setup() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const element = (name: string) => fixture.nativeElement.querySelector('wa-' + name);
    return { fixture, host: fixture.componentInstance, element };
  }

  it('keeps code as text and forwards palette events', () => {
    const { host, element, fixture } = setup();
    const code = element('code-highlighter');
    expect(code.code).toBe(host.code);
    expect(code.children.length).toBe(0);
    expect(code.hasAttribute('without-copy')).toBeTrue();
    element('ambiance').dispatchEvent(new CustomEvent('wa-load'));
    expect(host.loaded).toBeTrue();
    host.flag = false;
    fixture.detectChanges();
    expect(code.hasAttribute('without-copy')).toBeFalse();
  });

  it('preserves dates, callbacks and zero values', () => {
    const { host, element } = setup();
    const counter = element('counter');
    expect(counter.getAttribute('date')).toBe(host.date.toISOString());
    expect(counter.valueFormatter).toBe(host.format);
    counter.dispatchEvent(new CustomEvent('wa-finish'));
    expect(host.finished).toBeTrue();
    expect(element('number-ticker').valueFormatter).toBe(host.format);
    expect(element('number-ticker').getAttribute('start-value')).toBe('0');
  });

  it('keeps gallery cancellation synchronous and updates state after transitions', () => {
    const { host, element, fixture } = setup();
    const gallery = element('lightbox');
    expect(gallery.hasAttribute('with-thumbnails')).toBeTrue();
    expect(element('lightbox-item').getAttribute('width')).toBe('500');
    expect(gallery.dispatchEvent(new CustomEvent('wa-hide', { cancelable: true }))).toBeFalse();
    expect(host.flag).toBeTrue();
    gallery.dispatchEvent(new CustomEvent('wa-item-change', { detail: { index: 2 } }));
    expect(host.slide).toBe(2);
    gallery.dispatchEvent(new CustomEvent('wa-after-hide'));
    expect(host.flag).toBeFalse();
    gallery.next = jasmine.createSpy();
    fixture.debugElement.query(By.directive(WaLightboxDirective)).injector.get(WaLightboxDirective).next();
    expect(gallery.next).toHaveBeenCalledTimes(1);
  });

  it('maps timeline marker and slot flags', () => {
    const { element } = setup();
    expect(element('timeline').getAttribute('marker-placement')).toBe('alternate');
    expect(element('timeline-item').hasAttribute('with-icon')).toBeTrue();
  });

  it('separates editor reset and live values and propagates edits, blur and disabled state', () => {
    const { host, element, fixture } = setup();
    const editor = element('rich-text-editor');
    expect(editor.suggestions).toBe(host.sources);
    expect(editor.value).toBe('initial');
    expect(editor.getAttribute('value')).toBe('reset');
    host.control.setValue('second');
    expect(editor.value).toBe('second');
    expect(host.control.pristine).toBeTrue();
    editor.value = 'edited';
    editor.dispatchEvent(new Event('input'));
    expect(host.control.value).toBe('edited');
    editor.dispatchEvent(new Event('blur'));
    expect(host.control.touched).toBeTrue();
    host.control.disable();
    fixture.detectChanges();
    expect(editor.hasAttribute('disabled')).toBeTrue();
  });

  it('clears optional include, QR and virtual anchor bindings', () => {
    const { host, element, fixture } = setup();
    expect(element('include').hasAttribute('without-fragment')).toBeTrue();
    expect(element('qr-code').getAttribute('image-coverage')).toBe('0');
    expect(element('qr-code').getAttribute('image-background')).toBe('white');
    expect(element('popover').anchor).toBe(host.anchor);
    host.anchor = 'trigger';
    host.coverage = null;
    host.flag = false;
    fixture.detectChanges();
    expect(element('include').hasAttribute('without-fragment')).toBeFalse();
    expect(element('qr-code').hasAttribute('image-coverage')).toBeFalse();
    expect(element('popover').anchor).toBeNull();
    expect(element('popover').getAttribute('for')).toBe('trigger');
  });
});
