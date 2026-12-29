import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { compile } from 'tailwindcss';

const require = createRequire(import.meta.url);

const stylesheets = {
  tailwindcss: require.resolve('tailwindcss/index.css'),
  'tw-prose': new URL('../index.css', import.meta.url),
};

/** Compile `css` with Tailwind and return the output generated for `classes`. */
export async function build(css, classes) {
  const compiler = await compile(css, {
    loadStylesheet: async (id, base) => ({
      path: id,
      base,
      content: await readFile(stylesheets[id], 'utf8'),
    }),
    loadModule: async (id, base) => ({ path: id, base, module: require(id) }),
  });

  return compiler.build(classes);
}
