import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { build } from './compile.mjs';

const officialThemes = createRequire(import.meta.url)('@tailwindcss/typography/src/styles.js');
const colors = createRequire(import.meta.url)('tailwindcss/colors');
const css = `@import 'tailwindcss';\n@import 'tw-prose';`;

/** Replace var(--color-*) with the palette value, so both libraries can be compared. */
const resolve = (value) =>
  value.replace(/var\(--color-(\w+)(?:-(\d+))?\)/g, (_, name, shade) =>
    shade ? colors[name][shade] : colors[name],
  );

for (const theme of ['slate', 'gray', 'zinc', 'neutral', 'stone']) {
  test(`prose-${theme} matches the official plugin`, async () => {
    const output = await build(css, [`prose-${theme}`]);
    // The last value of a variable wins: Tailwind emits a fallback before each color-mix().
    const rule = output.slice(output.indexOf(`.prose-${theme} {`));
    const actual = Object.fromEntries(
      [...rule.matchAll(/(--[\w-]+): ([^;]+);/g)].map(([, name, value]) => [name, resolve(value)]),
    );

    const expected = { ...officialThemes[theme].css };
    // tw-prose stores the solid colour here and applies the 10% opacity in the kbd rule.
    expected['--tw-prose-kbd-shadows'] = colors[theme][900];
    expected['--tw-prose-invert-kbd-shadows'] = colors.white;
    // Same colour as rgb(0 0 0 / 50%), written with the Tailwind variable.
    expected['--tw-prose-invert-pre-bg'] = `color-mix(in oklab, ${colors.black} 50%, transparent)`;

    assert.deepEqual(actual, expected);
  });
}

test('prose-invert wins over a colour theme', async () => {
  const output = await build(css, ['prose-invert', 'dark:prose-invert', 'prose-slate']);
  const position = (selector) => output.indexOf(`${selector} {`);

  assert.ok(position('.prose-slate') > 0);
  assert.ok(position('.prose-invert') > position('.prose-slate'));
  assert.ok(position('.dark\\:prose-invert') > position('.prose-slate'));
});
