# Angular Awesome

[![CI](https://github.com/GedMarc/angular-awesome/actions/workflows/ci.yml/badge.svg)](https://github.com/GedMarc/angular-awesome/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/angular-awesome.svg)](https://www.npmjs.com/package/angular-awesome)
[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Angular](https://img.shields.io/badge/Angular-20%2B-dd0031.svg?logo=angular)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

> Angular 20+ wrapper directives for the [Web Awesome](https://www.webawesome.com/) web-components framework.

**[Support needed](https://www.patreon.com/GedMarc)** · Donate on Patreon to support maintenance and new component releases.

## Overview

**Angular Awesome** provides first-class Angular directives that wrap every Web Awesome web component, giving you:

- **Native Angular binding** — `@Input()` properties, `@Output()` events, and two-way binding via `ngModel` / Reactive Forms where applicable.
- **Template form error-state management** — wrappers participate in Angular validation so template-driven errors and state flags are available without extra plumbing.
- **No custom schema required** — importing standalone wrappers avoids needing `CUSTOM_ELEMENTS_SCHEMA` just to use Web Awesome tags.
- **Lazy loading where it matters** — selected components support lazy-loading patterns to reduce initial bundle and render cost.
- **Full component coverage** — wrappers for all 99 Web Awesome components, plus layout primitives and Angular services.
- **Type safety** — full TypeScript declarations with strict mode support.
- **Lightweight** — thin wrappers with zero extra runtime dependencies beyond Angular and Web Awesome.

### New in 3.16.0

Import `WaAmbianceDirective`, `WaTimelineDirective` and `WaTimelineItemDirective` from `angular-awesome`. Lightboxes now support `[(open)]` and `[(index)]`.

## Prerequisites

| Dependency   | Version  |
|--------------|----------|
| Angular      | `>=20.0` |
| Node.js      | `20+`    |
| Web Awesome  | `3.16.x` |

## Installation

```bash
npm install angular-awesome
```

Load the Web Awesome 3.16 stylesheet and scripts in your application. Components such as `wa-rich-text-editor` also require Web Awesome Pro. [Web Awesome setup](https://webawesome.com/docs/)

## Quick Start

Import the directives you need directly — every directive is standalone:

```typescript
import { WaButtonDirective } from 'angular-awesome';

@Component({
  standalone: true,
  imports: [WaButtonDirective],
  template: `<wa-button variant="brand" (click)="save()">Save</wa-button>`,
})
export class MyComponent {
  save() {
    console.log('Saved!');
  }
}
```

## Available Components

<details>
<summary>Expand the component list</summary>

| Category          | Components                                                                                                                                                                      |
|-------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Layout**        | `wa-layout-align`, `wa-layout-cluster`, `wa-layout-flank`, `wa-layout-frame`, `wa-layout-gap`, `wa-layout-grid`, `wa-layout-split`, `wa-layout-stack`                           |
| **Navigation**    | `wa-breadcrumbs`, `wa-pagination`, `wa-step`, `wa-stepper`, `wa-tab-group`, `wa-tree`                                                                                                                    |
| **Buttons**       | `wa-button`, `wa-button-group`, `wa-copy-button`                                                                                                                                |
| **Form Controls** | `wa-checkbox`, `wa-checkbox-group`, `wa-color-picker`, `wa-combobox`, `wa-date-input`, `wa-date-picker`, `wa-file-input`, `wa-input`, `wa-known-date`, `wa-number-input`, `wa-otp-input`, `wa-radio`, `wa-rating`, `wa-select`, `wa-rich-text-editor`, `wa-slider`, `wa-switch`, `wa-tag-input`, `wa-text-area`, `wa-time-input` |
| **Data Display**  | `wa-avatar`, `wa-badge`, `wa-card`, `wa-carousel`, `wa-comparison`, `wa-data-grid`, `wa-icon`, `wa-skeleton`, `wa-sparkline`, `wa-tag`, `wa-text`, `wa-qr-code`, `wa-counter`, `wa-number-ticker` |
| **Charts**        | `wa-chart`, `wa-bar-chart`, `wa-bubble-chart`, `wa-doughnut-chart`, `wa-line-chart`, `wa-pie-chart`, `wa-polar-area-chart`, `wa-radar-chart`, `wa-scatter-chart`                |
| **Feedback**      | `wa-callout`, `wa-dialog`, `wa-drawer`, `wa-popover`, `wa-popup`, `wa-toast`, `wa-toast-item`, `wa-tooltip`                                                                     |
| **Progress**      | `wa-progress-bar`, `wa-progress-ring`, `wa-spinner`                                                                                                                             |
| **Formatting**    | `wa-format-bytes`, `wa-format-date`, `wa-format-number`, `wa-relative-time`                                                                                                     |
| **Media**         | `wa-animated-image`, `wa-animation`, `wa-code-highlighter`, `wa-lightbox`, `wa-lightbox-item`, `wa-video`, `wa-video-playlist`, `wa-zoomable-frame`                                                                                       |
| **Disclosure**    | `wa-accordion`, `wa-accordion-item`, `wa-details`                                                                                                                               |
| **Utilities**     | `wa-divider`, `wa-dropdown`, `wa-include`, `wa-intersection-observer`, `wa-markdown`, `wa-mutation-observer`, `wa-resize-observer`, `wa-scroller`, `wa-split-panel`             |

</details>

## Development

Use Node.js 22.12+ or 24 for development. The patched tar dependency in the Angular CLI toolchain requires Node.js 22 or newer. The Angular library retains its Angular 20+ peer range.

### Build

```bash
npm install
npm run build
```

### Test

```bash
# Headless (recommended — no browser window)
npm run test:headless

# Interactive (opens Chrome for debugging)
npm test
```

### Pro editor integration tests

Run `npm run test:pro` with Chrome and the extracted Web Awesome Pro 3.16.0 distribution. The test runner looks in `C:\Java\install-parts\webawesome` by default. Set `WEB_AWESOME_PRO_DIR` to use another directory containing `components` and `chunks`. The local test server loads these modules separately from the distributable library.

### Packaging

```bash
npm run build
npm pack ./dist/angular-awesome --dry-run
```

Use `dist/angular-awesome` as the npm publishing directory.

### Documentation

```bash
npm run docs:build
```

Generated docs are deployed to [https://gedmarc.github.io/angular-awesome](https://gedmarc.github.io/angular-awesome).

## Project Structure

```
src/
├── directives/       # One folder per Web Awesome component
│   ├── button/
│   ├── checkbox/
│   ├── dialog/
│   └── ...           # One directory per wrapped component
├── services/         # Shared Angular services (e.g. toast service)
├── types/            # Shared TypeScript types
├── public-api.ts     # Library public API surface
└── test-main.ts      # Karma test bootstrap
```

## Contributing

Contributions are welcome! Please:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/my-change`).
3. Run `npm run build` and `npm run test:headless` to verify your changes.
4. Open a pull request against `master`.

All pull requests are validated by the [CI workflow](.github/workflows/ci.yml).

## License

This project is licensed under the [Apache License 2.0](LICENSE).

## Links

- 📦 [npm package](https://www.npmjs.com/package/angular-awesome)
- 📖 [Documentation](https://gedmarc.github.io/angular-awesome)
- 🐛 [Issue tracker](https://github.com/GedMarc/angular-awesome/issues)
- 📝 [Changelog](CHANGELOG.md)


