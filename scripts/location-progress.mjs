// Progress of the "make every location page unique" project.
// Run: node --experimental-strip-types --no-warnings scripts/location-progress.mjs [nextCount]
//
// A page counts as DONE when data/location-deep/<city>.json has an entry for its
// service with hand-written copy AND an image. Copy without an image = PARTIAL.
// Cities are worked in priority order: Delhi NCR, then the CLAUDE.md city tiers
// (T1 to T4), then every other city grouped by state.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { locationPages, locations, NOIDA_AREA_CITY_SLUGS } = await import(
  pathToFileURL(path.join(root, "data/location-pages.ts")).href
);

const NCR = [
  "noida", "faridabad", "ghaziabad", "greater-noida", "dwarka", "rohini", "saket",
  "indirapuram", "lajpat-nagar", ...NOIDA_AREA_CITY_SLUGS, "meerut", "sonipat",
  "rohtak", "panipat", "karnal", "alwar", "bharatpur", "muzaffarnagar", "hapur",
  "bulandshahr", "baghpat", "shamli", "jhajjar", "rewari", "palwal", "nuh",
  "bhiwani", "charkhi-dadri", "mahendragarh", "gurugram", "delhi",
];
const TIERS = [
  ["T1", ["mumbai", "bangalore", "bengaluru", "chennai", "hyderabad", "kolkata", "pune", "ahmedabad"]],
  ["T2", ["jaipur", "chandigarh", "indore", "kanpur", "lucknow", "surat", "coimbatore"]],
  ["T3", ["bhopal", "gwalior", "bareilly", "aligarh", "moradabad", "jhansi"]],
  ["T4", ["manali", "akola", "solapur", "dhule", "shimla", "dehradun", "sagar", "ratlam"]],
];

const citySlugs = locations.map(l => l.citySlug);
const order = [];
const tierOf = {};
const push = (slug, tier) => {
  if (citySlugs.includes(slug) && !tierOf[slug]) { order.push(slug); tierOf[slug] = tier; }
};
NCR.forEach(s => push(s, "NCR"));
for (const [tier, names] of TIERS) names.forEach(s => push(s, tier));
[...locations]
  .sort((a, b) => a.state.localeCompare(b.state) || a.city.localeCompare(b.city))
  .forEach(l => push(l.citySlug, "Rest"));

// A static app/<slug> folder wins over the dynamic route, so those template pages never render.
const shadowed = new Set(fs.readdirSync(path.join(root, "app")));
const servicesByCity = {};
for (const p of locationPages.filter(p => !shadowed.has(p.slug))) (servicesByCity[p.location.citySlug] ??= []).push(p.service.slug);

const deepDir = path.join(root, "data/location-deep");
const readCity = slug => {
  try { return JSON.parse(fs.readFileSync(path.join(deepDir, `${slug}.json`), "utf8")); } catch { return {}; }
};

const tally = {};
let done = 0, partial = 0, total = 0;
const pending = [];
for (const slug of order) {
  const deep = readCity(slug);
  const t = (tally[tierOf[slug]] ??= { done: 0, total: 0 });
  const missing = [];
  for (const svc of servicesByCity[slug] ?? []) {
    total++; t.total++;
    const d = deep[svc];
    if (d?.image) { done++; t.done++; }
    else { if (d) partial++; missing.push(d ? `${svc}(no image)` : svc); }
  }
  if (missing.length) pending.push({ slug, tier: tierOf[slug], missing });
}

// Every Pexels ID must be used once across the whole site.
const ids = new Map();
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? (["node_modules", ".next", ".git"].includes(e.name) ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]);
for (const f of ["app", "components", "data", "lib"].flatMap(d => walk(path.join(root, d))).filter(f => /\.(tsx?|html|json)$/.test(f))) {
  const t = fs.readFileSync(f, "utf8");
  const found = new Set([
    ...[...t.matchAll(/images\.pexels\.com\/photos\/(\d+)\//g)].map(m => m[1]),
    ...[...t.matchAll(/"pexelsId":\s*(\d+)/g)].map(m => m[1]),
  ]);
  for (const id of found) ids.set(id, [...(ids.get(id) ?? []), path.relative(root, f)]);
}
const dupes = [...ids].filter(([, files]) => files.length > 1 && files.some(f => f.includes("location-deep")));

console.log(`Unique location pages: ${done}/${total} done (${(done / total * 100).toFixed(1)}%), ${partial} partial (copy but no image), ${total - done} remaining`);
for (const [tier, t] of Object.entries(tally)) console.log(`  ${tier.padEnd(4)} ${t.done}/${t.total}`);
const n = Number(process.argv[2] ?? 5);
console.log(`\nNext ${n} cities:`);
for (const p of pending.slice(0, n)) console.log(`  [${p.tier}] ${p.slug}: ${p.missing.join(", ")}`);
console.log(dupes.length ? `\nDUPLICATE image IDs: ${dupes.map(([id, f]) => `${id} (${f.join(", ")})`).join("; ")}` : "\nNo duplicate image IDs in location-deep.");
if (process.argv.includes("--used-ids")) fs.writeFileSync(path.join(root, ".used-pexels-ids.txt"), [...ids.keys()].join("\n"));
