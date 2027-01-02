// How Vite and Vitest lower the JSX in the compiled ReScript (`.res.mjs`) onto
// Preact. docs/rendering.md § The JSX settings, in two places says who reads this
// and names the one copy that lives elsewhere.
import { transformWithOxc } from "vite";

export const jsx = { runtime: "automatic", importSource: "preact" };

// A plugin rather than Vite's own `oxc` option, which has no supported way to say an
// `.mjs` file holds JSX: a `lang` set there works in Vitest and fails in `vite build`.
// `pre` puts it ahead of everything that parses the module as plain JavaScript.
export const rescriptJsx = {
  name: "pip-rescript-jsx",
  enforce: "pre",
  transform: {
    filter: { id: /\.res\.mjs$/ },
    handler: async (code, id) => {
      const out = await transformWithOxc(code, id, { lang: "jsx", jsx });
      return { code: out.code, map: out.map };
    },
  },
};
