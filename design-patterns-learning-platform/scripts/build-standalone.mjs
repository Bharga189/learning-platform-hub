// Produces zero-build/index.html: one self-contained file that runs from a
// file:// URL or any static host, with no Node, bundler, or server required.
//
//   node scripts/build-standalone.mjs
//
// React, the JSON curriculum data and the stylesheet are all inlined. Re-run
// this after changing anything in src/ to refresh the standalone copy.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "zero-build");
const outFile = join(outDir, "index.html");

// The JS bundle must not contain a raw </script> sequence, or the inline
// script would be terminated early by the HTML parser.
const escapeScript = (code) => code.replace(/<\/script/gi, "<\\/script");

// styles/*.css is collected in a separate pass so the CSS import inside
// main.jsx can be erased instead of emitted as a second output file.
const cssStub = {
  name: "css-stub",
  setup(build) {
    build.onResolve({ filter: /\.css$/ }, (args) => ({
      path: args.path,
      namespace: "css-stub",
    }));
    build.onLoad({ filter: /.*/, namespace: "css-stub" }, () => ({
      contents: "",
      loader: "js",
    }));
  },
};

const js = await esbuild.build({
  entryPoints: [join(root, "src/main.jsx")],
  bundle: true,
  write: false,
  minify: true,
  format: "esm",
  target: ["es2020"],
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "none",
  plugins: [cssStub],
});

const css = await esbuild.build({
  entryPoints: [join(root, "src/styles/globals.css")],
  bundle: true,
  write: false,
  minify: true,
  loader: { ".woff2": "dataurl", ".woff": "dataurl", ".png": "dataurl", ".svg": "dataurl" },
});

const jsCode = js.outputFiles[0].text;
const cssCode = css.outputFiles[0].text;

const shell = readFileSync(join(root, "index.html"), "utf8");
const scriptTag = /<script type="module" src="[^"]*main\.jsx"><\/script>/;

if (!scriptTag.test(shell)) {
  throw new Error("index.html no longer contains the expected main.jsx module script");
}

const html = shell
  .replace(scriptTag, () => `<script type="module">\n${escapeScript(jsCode)}\n</script>`)
  .replace("</head>", () => `    <style>\n${cssCode}\n    </style>\n  </head>`);

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, html);

const kb = (Buffer.byteLength(html) / 1024).toFixed(1);
console.log(`wrote zero-build/index.html (${kb} kB, self-contained)`);
