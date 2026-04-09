# Blog Standards — MCP Education Portal

---

## STEP 0 — Content Strategy (Do This FIRST Before Writing HTML)

Before writing any blog HTML, use this prompt to plan the keyword strategy, title, meta, and content:

```
You are an expert SEO content writer focused on ranking blogs FAST on Google (within 3–7 days).

Write a blog post targeting LOW-COMPETITION, LONG-TAIL keywords.

Topic: "{{TOPIC}}"
Main Keyword: "{{MAIN KEYWORD}}"

IMPORTANT GOAL:
- Rank this blog quickly on Google (fast indexing + low competition)
- Target GLOBAL audience (USA, UK, worldwide)
- Keep it simple, clear, and beginner-friendly

Requirements:
1. Length: 1200–1800 words (sweet spot — strong authority without fluff)
2. Keyword Strategy:
   - Use the EXACT main keyword in: Title, First 100 words, At least 3–5 headings
   - Add 5–8 related long-tail keywords naturally
3. Title Rules:
   - Must be highly clickable
   - Include year (2025 or 2026)
   - Use simple words like: "What is", "Guide", "Explained", "Examples"
4. Structure:
   - H1 Title
   - Introduction (clear definition in first 2–3 lines)
   - H2 + H3 headings
   - Short paragraphs (2–3 lines max)
   - Bullet points where possible
   - Real examples (global, not India-specific)
   - Simple explanations (easy English)
5. SEO Optimization:
   - Meta title (max 60 characters)
   - Meta description (max 155 characters)
   - Use keyword naturally (no stuffing)
   - FAQ section (3–5 questions based on Google search intent)
6. Writing Style: Human-like, engaging, no fluff, no complex jargon
7. Output: Title · Meta Title · Meta Description · Full Blog Content
```

Once content is planned → convert it into full MCP HTML format following all rules below.

---

## Blog HTML Rules (apply to ALL blogs in /data/)

### 1. Typography System
- Fonts: **Fraunces** (headings) · **Instrument Sans** (body) · **DM Mono** (mono/tags)
- Load via Google Fonts preconnect links at top of each HTML file
- Font sizes: `clamp(2rem, 5vw, 3.2rem)` for h1, scale down for h2/h3

### 2. Color Scheme (MCP Brand)
| Token | Hex |
|---|---|
| Primary orange | `#d4820a` |
| Dark brown | `#1a1208` |
| Cream background | `#faf6ee` |
| Body text | `#2a221a` |
| Muted text | `#72665a` |

### 3. HTML Structure (no full doc tags)
- NO `<html>`, `<head>`, `<body>`, `<nav>`, `<footer>` — Next.js layout provides these
- Structure order: Google Fonts link → `<style>` → JSON-LD schema → breadcrumb → hero → TOC → intro → sections → CTA → FAQs

### 4. SEO Elements (every blog must have)
- `<title>` meta tag — include primary keyword + year
- `<meta name="description">` — 150–160 chars, compelling, includes keyword
- `<meta name="keywords">` — 8–12 comma-separated keywords
- JSON-LD schema: `Article` type with `author`, `datePublished`, `dateModified`, `publisher`
- Canonical URL tag
- Open Graph tags: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
- Twitter Card tags: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`

### 5. Global SEO (to get traffic from worldwide — MANDATORY)
Every blog must target a global audience, not just India or any single region:

- **`lang="en"`** on the wrapping article element (signals English to all global crawlers)
- **hreflang `x-default`** meta tag — tells Google this page targets all English speakers globally
  ```html
  <link rel="alternate" hreflang="x-default" href="https://mcpdigital.in/blog/[slug]" />
  ```
- **Open Graph locale** set to `en_US` (globally understood):
  ```html
  <meta property="og:locale" content="en_US" />
  ```
- **International date format** in JSON-LD: ISO 8601 (`2026-04-09`) — no regional date formats
- **Keywords must include global search intent** — use terms people search worldwide, not just Indian local terms. Include both US/UK spellings where relevant (e.g., "optimize" + "optimise")
- **No geo-restricted content** — do not block or redirect based on country
- **Core Web Vitals friendly** — images must have `width`/`height` attributes, use `loading="lazy"` on images below the fold
- **Charset UTF-8** declared: `<meta charset="utf-8" />`
- **Schema `inLanguage`**: set to `"en"` in JSON-LD Article schema
- **Avoid INR-only pricing** in blog content — use global currency context or USD where applicable

### 6. Content Rules
- Word count: **1200–1800 words** per blog — the ideal sweet spot for fast ranking
  - ❌ Under 800 words = weak authority, Google won't trust it
  - ❌ Over 2500 words = slow ranking, becomes fluff-heavy
  - ✅ 1200–1800 words = strong enough for authority, lean enough for fast indexing
- Keyword density: 1–2% (do not stuff)
- Use H2 for main sections, H3 for subsections
- Images: from Pexels (free), with descriptive `alt` text including keyword
- Include at least 1 external link to a credible source (Wikipedia, Google, Moz, etc.)

### 6a. Exact Keyword Title Rule (CRITICAL for fast ranking)
The blog title MUST start with the exact main keyword — no exceptions:

```
✅ CORRECT: "What is Vibe Coding? Beginner's Guide 2026"
✅ CORRECT: "n8n vs Zapier: Complete Comparison Guide 2026"
❌ WRONG:   "Understanding Vibe Coding Trends in 2026"
❌ WRONG:   "A Complete Guide to Understanding n8n and Zapier"
```

- First word(s) of title = exact main keyword
- Then add: year, "Guide", "Explained", "Examples", "vs", "How to"
- Same rule applies to H1 and meta title

### 6b. Internal Linking Strategy (MANDATORY)
Every blog must include exactly:
- **2–3 links to other MCP blog posts** — use relevant anchor text with keywords
- **1 link to homepage or a service page** (e.g. `/services`, `/ai-agent-automation-services`, `/`)

Current blogs to link to:
- `/blog/complete-seo-guide-2026` — for SEO-related topics
- `/blog/n8n-vs-make-vs-zapier-complete-guide-2026` — for automation topics
- `/blog/what-is-mcp-model-context-protocol` — for AI/MCP topics
- `/blog/ai-dealer-intelligence-system` — for B2B/AI topics

### 6c. Publishing Speed Rule
- **Minimum 1 blog per day** — publishing frequency is the biggest ranking factor
- Never delay publishing — push to GitHub immediately after each blog is done
- Speed of indexing depends on publishing frequency: more blogs = faster Google trust

### 7. Styling Best Practices
- Responsive: use `clamp()` for fluid font sizes, `max-width: 820px` for article
- Reading progress bar at top (fixed, `z-index: 9999`)
- Table of contents with jump links
- Code blocks use DM Mono font
- Callout boxes for tips/warnings
- CTA section before FAQs

### 8. Performance Checklist
- [ ] All images have `width`, `height`, `alt`, `loading="lazy"`
- [ ] Fonts loaded with `preconnect`
- [ ] No render-blocking scripts
- [ ] Mobile responsive verified
- [ ] JSON-LD valid (test at schema.org/validator)

### 9. Next.js Integration — 3 Files Required Per Blog (MANDATORY)

Every new blog requires exactly 3 files. Do all 3 automatically:

**File 1 — HTML content:** `data/[slug].html`
The full blog HTML fragment (no html/head/body tags).

**File 2 — Page route:** `app/blog/[slug]/page.tsx`
Always use this exact pattern (copy for every new blog):
```tsx
import fs from "node:fs";
import path from "node:path";

export default function BlogSlugPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "[slug].html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
```

**File 3 — Blog registry:** `data/blogs.ts`
Add a new entry to the `blogPosts` array:
```ts
{
  slug: "[slug]",
  title: "Full Blog Title Here",
  description: "150–160 char description with primary keyword.",
  date: "2026-04-09",          // ISO 8601 format
  category: "Category Name",
  readTime: "8 min read",      // estimate based on word count
  keywords: ["keyword 1", "keyword 2", "keyword 3"],
  featured: false,
  published: true,
},
```
Set `published: true` so it appears in the blog listing page.
Never skip this — blog will be invisible on the site without it.

### 10. Deploy After Every Blog (MANDATORY)
After creating or updating any blog, automatically commit and push to GitHub — do NOT wait for the user to ask:

```bash
git add data/[blog-slug].html CLAUDE.md   # or whichever files changed
git commit -m "Add [blog title]: global SEO, MCP theme, all sections"
git push origin main
```

- **GitHub push triggers Vercel auto-deploy** — site goes live within ~1-2 minutes
- Always tell the user: "Pushed to GitHub. Vercel will deploy in ~1-2 minutes."
- Commit message should briefly describe what was added/changed

### 11. Save HTML File to Local Music Folder (MANDATORY)
After every blog is created or updated and pushed to GitHub, also save a copy of the blog `.html` file to:

```
C:\Users\Lenovo\Music\
```

Use Node.js to copy the file:
```bash
node -e "require('fs').copyFileSync('data/[blog-slug].html', 'C:/Users/Lenovo/Music/[blog-slug].html')"
```

- For blogs whose HTML lives in a TSX file (not in `/data/`), extract the HTML content and save it as `[blog-slug].html` in the Music folder
- Always confirm to the user: "HTML file saved to C:\Users\Lenovo\Music\[blog-slug].html"
