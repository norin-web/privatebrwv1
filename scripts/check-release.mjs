import { readFile } from "node:fs/promises";
const legal = await readFile(new URL("../src/app/content/legal.ts", import.meta.url), "utf8");
const content = await readFile(new URL("../src/app/content/site.ts", import.meta.url), "utf8");
if (/body:\s*""/.test(legal) || /operator:\s*""/.test(content)) {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  if (!process.argv.includes("--preview") || !html.includes('content="noindex, nofollow"')) {
    throw Error("Publication requires complete Privacy Policy, Terms of Use, and operator details.");
  }
  console.log("Preview publication: legal documents and operator details are pending; search indexing is disabled.");
}
