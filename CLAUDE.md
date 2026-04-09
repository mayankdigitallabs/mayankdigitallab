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

### 6d. Writing Clarity Rule — "Child to Elder" Standard
Every blog must be understood by ANYONE — a 10-year-old, a housewife, a retired person, OR a tech expert.

**Rules:**
- No jargon without explanation. Every technical term must be explained in plain English immediately after
- Use real-world analogies — compare tech concepts to everyday life:
  - Example: "Think of an API like a waiter in a restaurant — you order food (request), the kitchen makes it (server), and the waiter brings it back (response)"
  - Example: "n8n is like Lego blocks for software — you connect pieces together without needing to write code"
- Short sentences — max 20 words per sentence
- Every H2 section must start with a 1-line plain English summary before going deeper
- Avoid: "leverage", "utilize", "paradigm", "robust", "scalable" — use simple words instead

**Examples to always include:**
- At least 2 real-world examples per major section
- Examples must be relatable globally (not India-specific): reference USA, UK, global businesses
- Show before/after comparisons where possible

### 6e. Visual Aids — Images, Roadmaps & Diagrams
Every blog must include visual support:

**Images:**
- Hero image: from Pexels — search `https://www.pexels.com/search/[topic]/` and use a relevant free image
- Section images: 1 image per major H2 section (from Pexels)
- Always include: `width`, `height`, `alt` (with keyword), `loading="lazy"`

**Roadmaps / Flow Diagrams (use ASCII or HTML table):**
- For "how it works" or "step-by-step" topics, always draw a simple flow:
```
User → Types question → AI reads tools → Fetches data → Returns answer
```
- Or use a simple HTML table as a comparison/roadmap grid

**Tools Section (MANDATORY for technical blogs):**
Include a "Tools You Need" or "Recommended Tools" section listing:
- Tool name
- What it does (1 line, plain English)
- Free or Paid
- Link (if applicable)

Example format:
| Tool | What It Does | Price |
|---|---|---|
| n8n | Connects apps without code | Free (self-hosted) |
| Zapier | Same but easier, cloud-based | Free tier available |

### 6f. References Section (MANDATORY)
Every blog must end with a References section before the company CTA:

```html
<h2>References & Further Reading</h2>
<ul>
  <li><a href="[url]" target="_blank" rel="noopener">Source Name — what it covers</a></li>
  <!-- 3–5 credible sources: Google, Wikipedia, official tool docs, Moz, Search Engine Journal -->
</ul>
```

- Minimum 3 references
- Sources: Google official docs, Wikipedia, Moz, Search Engine Journal, official tool websites
- Opens in new tab (`target="_blank" rel="noopener"`)

### 6g. Company CTA Section — Mayank Digital Lab (MANDATORY, LAST SECTION)
Every blog must end with a dedicated branded CTA section promoting Mayank Digital Lab services.
Place this as the LAST section, after References and before FAQs:

```html
<section class="mdl-company-cta">
  <div class="mdl-cta-inner">
    <span class="mdl-cta-tag">MAYANK DIGITAL</span>
    <h2>Need Help with [Blog Topic Related Service]?</h2>
    <p>
      At <strong>Mayank Digital Lab</strong>, we help businesses worldwide grow faster with
      expert SEO, AI automation, web development, and digital marketing services.
      Whether you're a startup or an established brand — we build systems that get results.
    </p>
    <div class="mdl-cta-services">
      <span>✅ SEO & Content Marketing</span>
      <span>✅ AI Automation & n8n Workflows</span>
      <span>✅ Website Design & Development</span>
      <span>✅ Performance Marketing (Google & Meta Ads)</span>
      <span>✅ WhatsApp & CRM Automation</span>
    </div>
    <a href="/contact#lead-form" class="mdl-cta-btn">Get a Free Strategy Call →</a>
    <p class="mdl-cta-sub">No commitment. Just a 30-minute call to see how we can help.</p>
  </div>
</section>
```

Add matching CSS for `.mdl-company-cta` in the blog's `<style>` block:
```css
.mdl-company-cta { background: #1a1208; color: #faf6ee; padding: 60px 24px; margin: 60px 0 0; }
.mdl-cta-inner { max-width: 720px; margin: 0 auto; text-align: center; }
.mdl-cta-tag { font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #d4820a; display: block; margin-bottom: 16px; }
.mdl-cta-inner h2 { font-family: 'Fraunces', serif; font-size: clamp(1.6rem, 4vw, 2.4rem); color: #faf6ee; margin-bottom: 16px; }
.mdl-cta-inner p { color: #b5a89a; font-size: 16px; line-height: 1.7; margin-bottom: 24px; }
.mdl-cta-services { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-bottom: 32px; }
.mdl-cta-services span { background: rgba(212,130,10,0.15); border: 1px solid rgba(212,130,10,0.3); color: #f5c97a; font-size: 13px; padding: 6px 14px; border-radius: 4px; font-family: 'DM Mono', monospace; }
.mdl-cta-btn { display: inline-block; background: #d4820a; color: #fff; font-weight: 700; padding: 14px 32px; border-radius: 6px; text-decoration: none; font-size: 15px; margin-bottom: 14px; }
.mdl-cta-btn:hover { background: #b86e08; }
.mdl-cta-sub { font-size: 13px; color: #72665a; margin: 0; }
```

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
