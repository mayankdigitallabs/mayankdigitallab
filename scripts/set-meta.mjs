// Set meta descriptions for one city and print their lengths (must be 150-158).
// Usage: node scripts/set-meta.mjs <citySlug> '<json {"service-slug": "text"}>'
import fs from "node:fs";
const [city, json] = process.argv.slice(2);
const file = `data/location-deep/${city}.json`;
const data = JSON.parse(fs.readFileSync(file, "utf8"));
for (const [svc, text] of Object.entries(JSON.parse(json))) {
  if (!data[svc]) throw new Error(`${city}/${svc} missing`);
  data[svc].metaDescription = text;
  const n = text.length;
  console.log(`${n >= 150 && n <= 158 ? "ok " : "BAD"} ${n} ${svc}`);
}
fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
