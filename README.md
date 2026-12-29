# tw-prose

CSS-only version of Tailwind Typography plugin for Tailwind CSS v4 with all prose variants.

**[Live demo](https://tailwind-typography-demo.pages.dev/)** – side-by-side comparison with the official plugin

## Quick Start

```bash
npm install --save-dev tw-prose
```

```css
@import 'tailwindcss';
@import 'tw-prose';
```

Then use in your HTML:

```html
<article class="prose">
  <h1>Your content here</h1>
  <p>Beautiful typography without any JavaScript.</p>
</article>

<!-- Size variants must be used with base prose class -->
<article class="prose prose-lg">
  <h1>Larger typography</h1>
</article>
```

## Customizing colors

Every color has a default. Override any of them in your own `@theme` block:

```css
@theme {
  --tw-prose-links: var(--color-blue-600);
  --tw-prose-invert-links: var(--color-blue-400);
}
```

The `--tw-prose-invert-*` variables are the ones used by `prose-invert`. See the top of [`index.css`](packages/tw-prose/index.css) for the full list.

To change colors for one part of the page only, set the variables on an element around the prose block:

```css
.blog-post {
  --tw-prose-links: var(--color-red-600);
  --tw-prose-invert-links: var(--color-red-400);
}
```

```html
<div class="blog-post">
  <article class="prose dark:prose-invert">…</article>
</div>
```

To toggle dark mode with a `.dark` class instead of the system setting, also add:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

## Package

- **`tw-prose`** - Core CSS library with complete prose styling for Tailwind CSS v4

## Available Classes

**Base class (always required):**

- `.prose` - Default typography styling

**Size variants (use with `.prose`):**

- `.prose prose-sm` - Small/compact typography
- `.prose prose-lg` - Large typography
- `.prose prose-xl` - Extra large typography
- `.prose prose-2xl` - 2X large typography

**Gray themes (use with `.prose`):**

- `.prose prose-gray`, `prose-slate`, `prose-zinc`, `prose-neutral` and `prose-stone` - Match the gray used in your design. They also work with `prose-invert`.

**Dark mode:**

- `.prose-invert` - Dark theme variant (or use with CSS `dark:` classes)

**Element modifiers:**

Style one kind of element inside the prose block, for example `prose-headings:underline` or `prose-a:text-blue-600`:

```html
<article class="prose prose-headings:underline prose-a:text-blue-600 prose-a:hover:text-blue-500">
  …
</article>
```

Available for `headings`, `h1`–`h6`, `p`, `a`, `lead`, `blockquote`, `figure`, `figcaption`, `strong`, `em`, `kbd`, `code`, `pre`, `ol`, `ul`, `li`, `dl`, `dt`, `dd`, `table`, `thead`, `tr`, `th`, `td`, `img`, `picture`, `video` and `hr`.

## Features

- ✅ **Complete prose styling** for headings, paragraphs, lists, tables, code and more
- ✅ **Multiple size variants** with proportional scaling
- ✅ **Dark mode support** with CSS variables
- ✅ **No JavaScript required** - pure CSS implementation
- ✅ **Works with Tailwind CSS v4** (element modifiers need 4.0.8 or newer)
- ✅ **Low specificity** using CSS `:where()` pseudo-class
- ✅ **Semantic HTML** styling with opt-out `.not-prose` class

## What's Different from Official @tailwindcss/typography?

**✅ What this includes:**

- All core prose styling (headings, paragraphs, lists, tables, code blocks, etc.)
- Size variants: `prose-sm`, `prose-lg`, `prose-xl`, `prose-2xl`
- Gray color themes: `prose-gray`, `prose-slate`, `prose-zinc`, `prose-neutral`, `prose-stone`
- Dark mode support with `prose-invert`
- CSS-only approach (no plugin required)
- Element modifiers such as `prose-headings:{utility}` and `prose-p:{utility}`

**❌ What this doesn't include:**

- Link color themes (`prose-red`, `prose-blue`, etc.). Set `--tw-prose-links` instead
- The plugin options, such as a custom `className`

Choose this if you want simple, lightweight typography without the full plugin overhead.

## Documentation

See the [package README](packages/tw-prose/README.md) for complete documentation and usage examples.

## Development

This is a monorepo workspace:

```bash
# Install dependencies
npm install

# Start demo server
npm run dev

# Regenerate packages/tw-prose/index.css after editing src/styles.mjs
npm run generate

# Test the library
npm test

# Compare with the official plugin in Chromium, Firefox and WebKit
# (run `npx playwright install` in apps/demo once first)
npm run test:playwright

# Build the demo app
npm run build

# Format code
npm run format
```

### Releasing

Pushing a version tag publishes the package to npm and creates a GitHub release:

```bash
npm version patch --workspace=packages/tw-prose
git commit -am "release: v0.0.11"
git tag v0.0.11
git push origin main v0.0.11
```

The tag must match the version in `packages/tw-prose/package.json`. Release notes are generated from pull request titles, so give them descriptive names such as `fix: …` or `feat: …`.

## License

MIT
