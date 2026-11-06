import fs from "node:fs";
import path from "node:path";

/**
 * Hand-written city × service copy for the [location-service] template.
 *
 * One JSON file per city in data/location-deep/<citySlug>.json, keyed by service
 * slug. A page with an entry replaces the shared template body (quick answer,
 * solution paragraphs, first FAQs, meta description) and shows its own image,
 * so it doesn't read as a city-name swap of every other page.
 *
 * Rules: real, checkable local facts only. No invented client names, stats,
 * ratings or prices. No em dashes. Every image is a Pexels photo that matches
 * what that page's copy talks about, verified to load, and used nowhere else.
 * Progress: `node --experimental-strip-types scripts/location-progress.mjs`
 */

export interface DeepImage {
  pexelsId: number;
  alt:      string;
  caption:  string;
}

export interface DeepContent {
  metaDescription?: string;
  quickAnswer: string;
  heading:     string;
  paragraphs:  string[];
  faqs:        Array<{ q: string; a: string }>;
  image?:      DeepImage;
  /** Optional richer blocks. When present they replace the shared template text. */
  highlights?: Array<{ label: string; text: string }>;   // exactly 4
  includes?:   Array<{ title: string; desc: string }>;   // exactly 6
  process?:    Array<{ title: string; desc: string }>;   // exactly 4
}

const DIR = path.join(process.cwd(), "data", "location-deep");
const cache = new Map<string, Record<string, DeepContent> | null>();

function loadCity(citySlug: string): Record<string, DeepContent> | null {
  if (!cache.has(citySlug)) {
    try {
      cache.set(citySlug, JSON.parse(fs.readFileSync(path.join(DIR, `${citySlug}.json`), "utf8")));
    } catch {
      cache.set(citySlug, null);
    }
  }
  return cache.get(citySlug)!;
}

export function getDeepContent(citySlug: string, serviceSlug: string): DeepContent | undefined {
  return loadCity(citySlug)?.[serviceSlug];
}

export function pexelsUrl(id: number, width = 1200): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
}
