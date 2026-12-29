/**
 * Generates index.css from src/styles.mjs
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';
import { base, colors, defaultColors, greys, modifiers, sizeNames, sizes } from '../src/styles.mjs';

const notProse = ":not(:where([class~='not-prose'], [class~='not-prose'] *))";

const declarations = (properties) =>
  Object.entries(properties)
    .map(([name, value]) => `${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}: ${value};`)
    .join('\n');

/** A selector starting with ">" only matches direct children of the utility's own element. */
function rule(utility, selector, properties) {
  const [, target, pseudo = ''] = selector.match(/^(.*?)(::[\w-]+)?$/);
  const scoped = target.startsWith('>') ? `.${utility} ${target}` : target;
  return `& :where(${scoped})${notProse}${pseudo} {\n${declarations(properties)}\n}`;
}

function utility(name, { '&': own, ...rules }) {
  const nested = Object.entries(rules).map(([selector, props]) => rule(name, selector, props));
  return `@utility ${name} {\n${[declarations(own), ...nested].join('\n\n')}\n}`;
}

/** Pick the values of one size out of the table shared by all sizes. */
const pickSize = (index) =>
  Object.fromEntries(
    Object.entries(sizes).map(([selector, properties]) => [
      selector,
      Object.fromEntries(
        Object.entries(properties).map(([name, value]) => [
          name,
          Array.isArray(value) ? value[index] : value,
        ]),
      ),
    ]),
  );

function colorVariables(grey, palette, separator) {
  const value = (color) => (typeof color === 'number' ? `var(--color-${grey}-${color})` : color);
  const entries = Object.entries(palette);
  return [
    ...entries.map(([name, [light]]) => `--tw-prose-${name}: ${value(light)};`),
    ...separator,
    ...entries.map(([name, [, dark]]) => `--tw-prose-invert-${name}: ${value(dark)};`),
  ].join('\n');
}

const css = `
/* ===================================================================
   TW-PROSE - CSS-only Typography for Tailwind CSS v4
   Compatible with @utility directives and Tailwind v4 variables
   Generated from src/styles.mjs with "npm run generate", do not edit
   =================================================================== */

/* Default colours. A regular @theme block in the user's CSS overrides them. */
@theme default {
${colorVariables('gray', defaultColors, ['', '/* Used by prose-invert */'])}
}

${utility('prose', base)}

${sizeNames.map((size, index) => utility(`prose-${size}`, pickSize(index))).join('\n\n')}

/* Grey colour themes */
${greys.map((grey) => `@utility prose-${grey} {\n${colorVariables(grey, colors, [])}\n}`).join('\n\n')}

/* Invert (for dark mode) */
@utility prose-invert {
${Object.keys(colors)
  .map((name) => `--tw-prose-${name}: var(--tw-prose-invert-${name});`)
  .join('\n')}
}

/* Element modifiers, e.g. prose-a:text-blue-600 */
${Object.entries(modifiers)
  .map(([name, target]) => `@custom-variant prose-${name} (& :is(:where(${target})${notProse}));`)
  .join('\n')}
`;

const output = fileURLToPath(new URL('../index.css', import.meta.url));
const options = await prettier.resolveConfig(output);
await writeFile(output, await prettier.format(css, { ...options, filepath: output }));
