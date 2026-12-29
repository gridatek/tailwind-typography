import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from './compile.mjs';

const utilities = ['prose', 'prose-sm', 'prose-lg', 'prose-xl', 'prose-2xl', 'prose-invert'];
const css = `@import 'tailwindcss';\n@import 'tw-prose';`;

for (const utility of utilities) {
  test(`generates .${utility}`, async () => {
    assert.match(await build(css, [utility]), new RegExp(`^\\s*\\.${utility} \\{`, 'm'));
  });
}

test('only uses CSS variables that Tailwind defines', async () => {
  const output = await build(css, utilities);
  const defined = new Set([...output.matchAll(/(--[\w-]+):/g)].map(([, name]) => name));
  // var(--name) without a fallback value
  const used = new Set([...output.matchAll(/var\((--[\w-]+)\)/g)].map(([, name]) => name));

  const missing = [...used].filter((name) => !defined.has(name) && !name.startsWith('--tw-prose-'));
  assert.deepEqual(missing, []);
});
