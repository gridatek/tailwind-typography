import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from './compile.mjs';

const modifiers = [
  'headings',
  ...['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'a', 'blockquote', 'figure', 'figcaption'],
  ...['strong', 'em', 'kbd', 'code', 'pre', 'ol', 'ul', 'li', 'dl', 'dt', 'dd', 'table'],
  ...['thead', 'tr', 'th', 'td', 'img', 'picture', 'video', 'hr', 'lead'],
];

const normalize = (css) => css.replace(/"/g, "'").replace(/\s+/g, ' ').replace(/, /g, ',');

// Only the modifier rules: both libraries also define a `prose` utility, which is not used here.
const compileWith = async (source, classes) =>
  normalize(await build(`${source}\n@tailwind utilities;`, classes));

test('has every modifier of the official plugin', () => assert.equal(modifiers.length, 33));

for (const modifier of modifiers) {
  test(`prose-${modifier}: matches the official plugin`, async () => {
    const classes = ['', 'hover:', 'marker:'].map((v) => `prose-${modifier}:${v}underline`);
    classes.push(`hover:prose-${modifier}:underline`);

    const actual = await compileWith(`@import 'tw-prose';`, classes);
    const expected = await compileWith(`@plugin '@tailwindcss/typography';`, classes);
    assert.match(expected, /text-decoration-line: underline/);
    assert.equal(actual, expected);
  });
}
