# Typography Migration Guide

How to port styles from the official Tailwind CSS Typography plugin to `tw-prose`. Follow it when the plugin adds or changes a style.

## Files

- **`docs/typography.css`** - CSS output of the official plugin, the reference for what should be styled
- **`node_modules/@tailwindcss/typography/src/styles.js`** - The same styles in the installed version of the plugin
- **`docs/tailwind-v4-variables.md`** - Names and values of the Tailwind CSS v4 variables
- **`packages/tw-prose/src/styles.mjs`** - Where the `tw-prose` styles live. **Make your changes here**
- **`packages/tw-prose/index.css`** - Generated from `styles.mjs`. Do not edit it

## Migration Process

### Step 1: Map the Values

| Official plugin              | tw-prose                                                          |
| ---------------------------- | ----------------------------------------------------------------- |
| Colors                       | `var(--tw-prose-*)`                                               |
| Font size of the prose block | `var(--text-sm)`, `var(--text-base)`, `var(--text-lg)`, …         |
| Other font sizes and spacing | The same `em` value, so that everything scales with the font size |
| `font-weight: 600`           | `var(--font-weight-semibold)`                                     |
| `line-height: 1.5`           | `var(--leading-normal)`                                           |
| Other line heights           | The same number                                                   |
| `border-radius: 0.375rem`    | `var(--radius-md)`                                                |

### Step 2: Add the Rule

Add the selector and its properties to `base` in `styles.mjs`:

```js
export const base = {
  h1: {
    color: 'var(--tw-prose-headings)',
    fontWeight: 'var(--font-weight-extrabold)',
    fontSize: '2.25em',
    marginTop: '0',
    marginBottom: '0.8888889em',
    lineHeight: '1.1111111',
  },
};
```

Write only the selector itself. The generator adds the `:where()` wrapper and the `not-prose` exclusion:

```css
& :where(h1):not(:where([class~='not-prose'], [class~='not-prose'] *)) {
  /* … */
}
```

- `'&'` is the prose element itself
- A selector starting with `>` only matches direct children of the prose element, for example `'> :first-child'`
- A pseudo-element goes at the end, for example `'ul > li::marker'`

### Step 3: Add the Size Variants

`sizes` holds one value per size, in the order `sm`, `lg`, `xl`, `2xl`. Use a single value when all sizes agree:

```js
export const sizes = {
  h1: {
    fontSize: ['2.1428571em', '2.6666667em', '2.8em', '2.6666667em'],
    marginTop: '0',
  },
};
```

### Step 4: Add the Colors

`colors` holds a light and a dark value for each variable. A number is a shade of the theme's gray:

```js
export const colors = {
  body: [700, 300],
  headings: [900, 'var(--color-white)'],
};
```

The generator uses it for the defaults, the gray themes and `prose-invert`. The defaults go in a `@theme default` block, so users can override them in their own `@theme`. Do not set `--tw-prose-*` variables in `base`: a value set there wins over the user's `@theme`.

### Step 5: Generate and Test

```bash
npm run generate         # Write index.css
npm test                 # Library tests
npm run test:playwright  # Compare computed styles with the official plugin
```

Commit `styles.mjs` and `index.css` together. CI fails if they do not match.

If the new element is not in the demo content yet, add it to `apps/demo/src/app/components/prose-content.component.ts` and to `apps/demo/e2e/typography-comparison.spec.ts`, so that it is compared too.

## What Is Covered

- All the elements styled by the official plugin
- Sizes: `prose-sm`, `prose` (base), `prose-lg`, `prose-xl`, `prose-2xl`
- Gray themes: `prose-gray`, `prose-slate`, `prose-zinc`, `prose-neutral`, `prose-stone`
- Dark mode with `prose-invert`
- All the element modifiers, such as `prose-headings:` and `prose-a:`

Not covered: the link color themes (`prose-red`, `prose-blue`, etc.) and the plugin options, such as a custom `className`.

## File Structure

```
packages/tw-prose/
├── index.css               # Generated stylesheet, published to npm
├── package.json            # Package configuration
├── README.md               # Package documentation
├── scripts/generate.mjs    # Generates index.css
├── src/styles.mjs          # Source of all styles
└── test/                   # Library tests
```
