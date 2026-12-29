import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from './compile.mjs';

const css = `@import 'tailwindcss';\n@import 'tw-prose';`;
const body = (output) => output.match(/--tw-prose-body: ([^;]+);/)[1];

test('defines every prose variable without any setup', async () => {
  const output = await build(css, ['prose', 'prose-invert']);
  const used = new Set([...output.matchAll(/var\((--tw-prose-[\w-]+)\)/g)].map(([, name]) => name));

  assert.equal(used.size, 36);
  for (const name of used) assert.match(output, new RegExp(`${name}: `));
});

test('lets @theme override a default before or after the import', async () => {
  const override = '@theme { --tw-prose-body: red; }';

  assert.equal(body(await build(css, ['prose'])), 'var(--color-gray-700)');
  assert.equal(body(await build(`${css}\n${override}`, ['prose'])), 'red');
  assert.equal(body(await build(`${override}\n${css}`, ['prose'])), 'red');
});
