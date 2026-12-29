# tw-prose

CSS-only version of Tailwind Typography plugin for Tailwind CSS v4 with all prose variants.

**[Live demo](https://tailwind-typography-demo.pages.dev/)** – side-by-side comparison with the official plugin

## Installation

```bash
npm install --save-dev tw-prose
```

## Usage

### With Tailwind CSS v4

Add the imports to your CSS file:

```css
@import 'tailwindcss';
@import 'tw-prose';
```

### Customizing colors

Every color has a default. Override any of them in your own `@theme` block:

```css
@theme {
  --tw-prose-links: var(--color-blue-600);
  --tw-prose-invert-links: var(--color-blue-400);
}
```

The `--tw-prose-invert-*` variables are the ones used by `prose-invert`. See the top of [`index.css`](https://github.com/gridatek/tailwind-typography/blob/main/packages/tw-prose/index.css) for the full list.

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

### HTML Usage

```html
<!-- Basic usage -->
<article class="prose">
  <h1>Your Beautiful Typography</h1>
  <p>This paragraph will have perfect typography styling.</p>
  <ul>
    <li>Lists work great</li>
    <li>With proper spacing</li>
  </ul>
</article>

<!-- Size variants (always use with base prose class) -->
<article class="prose prose-sm">
  <h2>Compact Typography</h2>
  <p>Smaller text for dense layouts.</p>
</article>

<article class="prose prose-lg">
  <h2>Large Typography</h2>
  <p>More spacious and comfortable reading.</p>
</article>

<!-- Dark mode -->
<article class="prose prose-invert">
  <h2>Dark Theme</h2>
  <p>Perfect for dark backgrounds.</p>
</article>
```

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

**Theme variants:**

- `.prose-invert` - Dark theme colors (use with dark backgrounds)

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

- All core prose styling (headings, paragraphs, lists, tables, code blocks, blockquotes, etc.)
- Size variants: `prose-sm`, `prose-lg`, `prose-xl`, `prose-2xl`
- Gray color themes: `prose-gray`, `prose-slate`, `prose-zinc`, `prose-neutral`, `prose-stone`
- Dark mode support with `prose-invert`
- CSS-only approach (no plugin required)
- Element modifiers such as `prose-headings:{utility}` and `prose-p:{utility}`

**❌ What this doesn't include:**

- Link color themes (`prose-red`, `prose-blue`, etc.). Set `--tw-prose-links` instead
- The plugin options, such as a custom `className`

**When to use this:**

- You want simple, beautiful typography without plugin complexity
- You're using Tailwind CSS v4 and prefer CSS-only solutions

## Supported HTML Elements

This library styles the same elements as the official plugin:

- **Headings:** `h1`, `h2`, `h3`, `h4`
- **Text:** `p`, `strong`, and any element with the `lead` class
- **Lists:** `ul`, `ol`, `li`, `dl`, `dt`, `dd`
- **Links:** `a`
- **Code:** `code`, `pre`, `kbd`
- **Quotes:** `blockquote`
- **Tables:** `table`, `thead`, `tbody`, `tfoot`, `tr`, `th`, `td`
- **Media:** `img`, `picture`, `video`, `figure`, `figcaption`
- **Other:** `hr`

Other elements, such as `h5`, `h6`, `em`, `small` and `mark`, keep Tailwind's base styles.

## Important Usage Notes

⚠️ **Size variants must be used with the base `prose` class:**

```html
<!-- ✅ Correct -->
<article class="prose prose-lg">Content</article>

<!-- ❌ Wrong -->
<article class="prose-lg">Content</article>
```

This follows the same pattern as the official Tailwind Typography plugin.

## License

MIT
