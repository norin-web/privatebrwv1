import { readFile } from "node:fs/promises";

const legal = await readFile(new URL("../src/app/content/legal.ts", import.meta.url), "utf8");
const content = await readFile(new URL("../src/app/content/site.ts", import.meta.url), "utf8");
const bodies = [...legal.matchAll(/body:\s*("(?:[^"\\]|\\.)*")/g)].map(match => JSON.parse(match[1]));
const operator = content.match(/operator:\s*"([^"]+)"/)?.[1];
if (!operator || bodies.length !== 2 || bodies.some(body => !body.trim() || !body.includes(operator))) {
  throw Error("Publication requires complete Privacy Policy, Terms of Use, and matching operator details.");
}
