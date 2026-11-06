// Checks data/location-deep/*.json against the CLAUDE.md content rules.
// Run: node scripts/validate-location-deep.mjs [citySlug ...]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../data/location-deep");
const BANNED = [
  "in today's fast-paced world", "comprehensive guide", "ultimate guide", "everything you need to know",
  "let's dive in", "let's explore", "it's worth noting", "leverage", "utilize", "paradigm", "robust", "scalable",
];
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map(c => `${c}.json`)
  : fs.readdirSync(dir).filter(f => f.endsWith(".json"));

let errors = 0;
const err = (where, msg) => { errors++; console.log(`  ${where}: ${msg}`); };
for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
  for (const [svc, d] of Object.entries(data)) {
    const where = `${file.replace(".json", "")}/${svc}`;
    const text = JSON.stringify(d);
    if (text.includes("—")) err(where, "contains an em dash");
    for (const b of BANNED) if (text.toLowerCase().includes(b)) err(where, `banned phrase "${b}"`);
    if (d.metaDescription) {
      const n = d.metaDescription.length;
      if (n < 150 || n > 158) err(where, `metaDescription is ${n} chars (needs 150-158)`);
    } else err(where, "missing metaDescription");
    if (d.paragraphs?.length !== 3) err(where, `has ${d.paragraphs?.length} paragraphs (needs 3)`);
    if (d.faqs?.length !== 3) err(where, `has ${d.faqs?.length} faqs (needs 3)`);
    if (d.highlights && d.highlights.length !== 4) err(where, `has ${d.highlights.length} highlights (needs 4)`);
    if (d.includes && d.includes.length !== 6) err(where, `has ${d.includes.length} includes (needs 6)`);
    if (d.process && d.process.length !== 4) err(where, `has ${d.process.length} process steps (needs 4)`);
    if (!d.image) err(where, "no image yet");
    else if (!d.image.alt || !d.image.caption) err(where, "image needs alt and caption");
  }
}
console.log(errors ? `${errors} problem(s)` : `OK: ${files.length} file(s) pass`);
process.exitCode = errors ? 1 : 0;
