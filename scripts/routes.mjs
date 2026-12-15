import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { build } from "vite";

for (const route of ["app", "about", "support", "contact", "feedback"]) {
  await mkdir(`dist/${route}`, { recursive: true });
  await copyFile("dist/index.html", `dist/${route}/index.html`);
}
await copyFile("dist/index.html", "dist/404.html");

// Include the full documents in direct responses, even before JavaScript loads.
await build({
  build: {
    ssr: "src/app/components/LegalPage.tsx",
    outDir: "node_modules/.legal-render",
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "page.mjs" } },
  },
});
const { default: LegalPage } = await import("../node_modules/.legal-render/page.mjs");
const template = await readFile("dist/index.html", "utf8");
for (const route of ["privacy", "terms"]) {
  const article = renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [`/${route}`] },
    createElement(LegalPage, { document: route })));
  const title = article.match(/<h1>(.*?)<\/h1>/)?.[1];
  if (!title || !article.includes("<h2>") || !template.includes('<div id="root"></div>')) {
    throw Error(`Missing document markup for ${route}`);
  }
  const html = template.replace(/<title>.*?<\/title>/, () => `<title>Private Browser — ${title}</title>`)
    .replace('<div id="root"></div>', () => `<div id="root"><main>${article}</main></div>`);
  await mkdir(`dist/${route}`, { recursive: true });
  await writeFile(`dist/${route}/index.html`, html);
}
