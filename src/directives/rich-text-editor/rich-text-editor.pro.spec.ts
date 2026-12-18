import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { WaRichTextEditorDirective } from './rich-text-editor.directive';

@Component({
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, WaRichTextEditorDirective],
  template: `
    <form>
      <wa-rich-text-editor label="Notes" name="notes" [formControl]="notes"
        [readonly]="locked" (valueChange)="edits.push($event)"></wa-rich-text-editor>
      <wa-rich-text-editor label="Summary" name="summary" format="markdown"
        [(ngModel)]="summary"></wa-rich-text-editor>
      <wa-rich-text-editor name="draft" [(value)]="draft" defaultValue="<p>Default</p>"
        [textColors]="colors" [imageProvider]="imageProvider"></wa-rich-text-editor>
    </form>
  `
})
class Host {
  notes = new FormControl('<p>Hello</p>');
  summary = '**Welcome**';
  draft = '<p>Draft</p>';
  colors = [{ color: '#123456', label: 'Ink' }];
  imageProvider = async () => '/sample.png';
  locked = false;
  edits: string[] = [];
}

describe('Web Awesome Pro rich text editor', () => {
  async function setup() {
    expect(customElements.get('wa-rich-text-editor')).toBeDefined();
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    const [html, markdown, draft] = fixture.debugElement.queryAll(By.directive(WaRichTextEditorDirective))
      .map(el => el.injector.get(WaRichTextEditorDirective));
    await Promise.all([html.nativeElement.updateComplete, markdown.nativeElement.updateComplete, draft.nativeElement.updateComplete]);
    return { fixture, host: fixture.componentInstance, html, markdown, draft };
  }

  it('mounts editable content and serializes HTML and Markdown through native forms', async () => {
    const { fixture, html, markdown } = await setup();
    expect(html.view).toBeDefined();
    expect(html.validationTarget?.isContentEditable).toBeTrue();
    expect(html.textValue).toBe('Hello');
    expect(markdown.textValue).toBe('Welcome');
    const data = new FormData(fixture.nativeElement.querySelector('form'));
    expect(data.get('notes')).toBe('<p>Hello</p>');
    expect(data.get('summary')).toBe('**Welcome**');
  });

  it('supports selection, formatting, undo and redo with one Angular update per edit', async () => {
    const { html, host } = await setup();
    expect(host.edits).toEqual([]);
    html.selectAll();
    expect(html.selectedText).toBe('Hello');
    expect(html.getSelection()?.empty).toBeFalse();
    expect(html.runCommand('bold')).toBeTrue();
    expect(html.isActive('bold')).toBeTrue();
    expect(host.notes.value).toContain('<strong>Hello</strong>');
    expect(host.edits).toEqual([html.nativeElement.value]);
    expect(html.undo()).toBeTrue();
    expect(host.notes.value).toBe('<p>Hello</p>');
    expect(html.redo()).toBeTrue();
    expect(host.notes.value).toContain('<strong>Hello</strong>');
  });

  it('propagates edits and blur, and keeps programmatic writes silent', async () => {
    const { html, host, markdown } = await setup();
    host.notes.setValue('<p>New text</p>');
    expect(html.textValue).toBe('New text');
    expect(host.edits).toEqual([]);
    html.focus();
    html.selectAll();
    html.insertText('Edited');
    expect(host.notes.value).toBe('<p>Edited</p>');
    expect(host.edits.length).toBe(1);
    html.blur();
    await html.nativeElement.updateComplete;
    expect(host.notes.touched).toBeTrue();
    markdown.selectAll();
    markdown.insertText('New summary');
    expect(host.summary).toContain('New summary');
    host.notes.reset();
    expect(html.textValue).toBe('');
  });

  it('applies toolbar actions to a two-way value and preserves provider references', async () => {
    const { host, draft } = await setup();
    expect(draft.textValue).toBe('Draft');
    expect(draft.nativeElement.textColors).toBe(host.colors);
    expect(draft.nativeElement.imageProvider).toBe(host.imageProvider);
    draft.focus();
    draft.selectAll();
    const bold = draft.nativeElement.shadowRoot!.querySelector<HTMLButtonElement>('button[data-tool="bold"]')!;
    bold.click();
    await draft.nativeElement.updateComplete;
    expect(host.draft).toContain('<strong>Draft</strong>');
    expect(draft.dirty).toBeTrue();
  });

  it('reports a browser edit once and keeps the serialized form value in sync', async () => {
    const { html, host, fixture } = await setup();
    html.focus();
    html.selectAll();
    // Use the browser's contenteditable editing path, bypassing the directive commands.
    expect(document.execCommand('insertText', false, 'Typed text')).toBeTrue();
    await fixture.whenStable();
    await html.nativeElement.updateComplete;
    expect(host.edits).toEqual(['<p>Typed text</p>']);
    expect(host.notes.value).toBe('<p>Typed text</p>');
    expect(new FormData(fixture.nativeElement.querySelector('form')).get('notes')).toBe(host.notes.value);
  });

  it('respects readonly and disabled controls and exposes native validity', async () => {
    const { fixture, html, host } = await setup();
    html.setCustomValidity('Invalid');
    expect(html.nativeElement.checkValidity()).toBeFalse();
    html.setCustomValidity('');
    expect(html.nativeElement.checkValidity()).toBeTrue();
    host.locked = true;
    fixture.detectChanges();
    await html.nativeElement.updateComplete;
    expect(html.validationTarget?.isContentEditable).toBeFalse();
    host.locked = false;
    host.notes.disable();
    fixture.detectChanges();
    await html.nativeElement.updateComplete;
    expect(html.validationTarget?.isContentEditable).toBeFalse();
    expect(new FormData(fixture.nativeElement.querySelector('form')).has('notes')).toBeFalse();
    host.notes.enable();
    fixture.detectChanges();
    await html.nativeElement.updateComplete;
    expect(html.validationTarget?.isContentEditable).toBeTrue();
  });
});
