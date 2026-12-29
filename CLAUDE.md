# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a CSS-only implementation of the Tailwind Typography plugin for Tailwind CSS v4. It provides comprehensive prose styling variants (`.prose`, `.prose-sm`, `.prose-lg`, `.prose-xl`, `.prose-2xl`) without requiring the official Tailwind plugin.

## Commands

### Development

- `npm install` - Install all workspace dependencies
- `npm run dev` - Start the demo app development server (Angular)
- `npm run build` - Build the demo app (the library has no build step)
- `npm run format` - Format all files with Prettier

### Package Management

- `npm run start --workspace=apps/demo` - Start only the demo app (Angular serve)
- `npm run update-demo-version` - Sync demo app version with tw-prose package version
- `npm run generate` - Regenerate `packages/tw-prose/index.css` from `packages/tw-prose/src/styles.mjs`

### Demo App (Angular)

- `ng serve` - Start Angular development server at http://localhost:4200
- `ng build` - Build the Angular demo app
- `ng generate component component-name` - Generate new Angular components

### Code Formatting

- Git pre-commit hook automatically runs `npx lint-staged` which formats staged files with Prettier
- `npm run prepare` - Set up Husky git hooks

### Testing

- `npm test` - Run the library tests in `packages/tw-prose/test/`
- `npm run test:playwright --workspace=apps/demo` - Run Playwright e2e tests
- `npm run test:playwright-ui --workspace=apps/demo` - Run Playwright tests with UI mode
- `npm run test:playwright-headed --workspace=apps/demo` - Run Playwright tests in headed mode

## Project Structure

### Workspace Layout

- `packages/tw-prose/` - Core CSS library package (`tw-prose`)
- `apps/demo/` - Angular demo application showcasing all typography variants
- `package.json` - Workspace root configuration
- `.husky/` - Git hooks for code formatting

### Key Files

- `packages/tw-prose/src/styles.mjs` - Source of all prose styles
- `packages/tw-prose/scripts/generate.mjs` - Generates `index.css` from the source
- `packages/tw-prose/index.css` - Generated and published stylesheet, do not edit
- `packages/tw-prose/test/` - Library tests
- `apps/demo/src/app/components/prose-content.component.ts` - Sample content used to compare both libraries
- `apps/demo/e2e/` - Playwright tests
- `apps/demo/src/app/` - Angular components and application logic

### Reference Files

- `docs/tailwind-v4-variables.md` - Complete reference of Tailwind CSS v4 variables (colors, spacing, typography, etc.)
- `docs/TYPOGRAPHY_MIGRATION.md` - Migration guide for converting from official Tailwind Typography plugin to custom implementation
- `docs/typography.css` - Official Tailwind Typography plugin CSS output for reference

## Code Architecture

### CSS Structure

The `index.css` file is organized as follows:

1. **Default Colors** - `@theme default` block with the `--tw-prose-*` variables. A regular `@theme` in the user's CSS overrides them, so do not set them inside `@utility prose`

2. **Base Prose Utility** - `@utility prose` with comprehensive styling for:
   - Typography elements (headings, paragraphs, links, lists, etc.)
   - Code blocks, inline code and `kbd`
   - Tables, figures, images and videos
   - Block quotes and definition lists

3. **Size Variants** - Each implemented using `@utility` directive:
   - `@utility prose-sm` - Compact typography (0.875rem base)
   - `@utility prose-lg` - Large typography (1.125rem base)
   - `@utility prose-xl` - Extra large typography (1.25rem base)
   - `@utility prose-2xl` - 2X large typography (1.5rem base)

4. **Gray Themes** - `prose-slate`, `prose-gray`, `prose-zinc`, `prose-neutral` and `prose-stone`, which only set the color variables

5. **Dark Mode Support** - `@utility prose-invert` that switches CSS variables for dark themes

6. **Element Modifiers** - `@custom-variant` rules such as `prose-headings` and `prose-a`

### Styling Approach

- `index.css` is generated: edit `packages/tw-prose/src/styles.mjs`, then run `npm run generate`
- Uses CSS `:where()` pseudo-class with `not-prose` exclusions
- Maintains semantic HTML styling while providing opt-out mechanisms
- Font sizes and spacing use relative units (em) for scalability; the base font size comes from `--text-*`
- Follows Tailwind's design system principles

### Development Notes

- **Monorepo Structure**: Uses npm workspaces with `packages/*` and `apps/*` pattern
- **Core Library**: `packages/tw-prose/index.css` is the published stylesheet
- **Demo App**: Angular 22 application with Tailwind CSS v4 via `@tailwindcss/postcss` plugin
- **Code Quality**: Husky pre-commit hooks run `lint-staged` for automatic Prettier formatting
- **Styling Architecture**: Uses Tailwind v4's `@utility` directive instead of traditional CSS classes
- **Theme System**: Leverages CSS custom properties with Tailwind v4 color variables (--color-gray-\*)
- **Package Dependencies**: All dependencies, including those of the demo app, are declared in the root `package.json`. Add new ones there
- **Migration Process**: Uses `docs/TYPOGRAPHY_MIGRATION.md` guide for converting official plugin styles to custom implementation

### Build Process

- **Demo**: Angular CLI build process (`ng build`) with Tailwind CSS v4 processing via PostCSS
- **Publishing**: `.github/workflows/publish.yml` publishes `packages/tw-prose` to npm when a `v*` tag is pushed
- **Demo deployment**: `.github/workflows/deploy.yml` deploys the demo on every push to `main`

### Testing

- **E2E**: Playwright compares the computed styles of `prose` with the official `@tailwindcss/typography` plugin in Chromium, Firefox and WebKit, against the production build of the demo app (`npm run test:playwright --workspace=apps/demo`)
- **Library**: Node tests compile `index.css` with Tailwind, and compare the modifiers and gray themes with the official plugin (`npm test`)

## Repository

- **GitHub**: https://github.com/gridatek/tailwind-typography
- **Issues**: https://github.com/gridatek/tailwind-typography/issues
- **Author**: Khalil LAGRIDA
- **License**: MIT

# important-instruction-reminders

Do what has been asked; nothing more, nothing less.
NEVER create files unless they're absolutely necessary for achieving your goal.
ALWAYS prefer editing an existing file to creating a new one.
NEVER proactively create documentation files (\*.md) or README files. Only create documentation files if explicitly requested by the User.
