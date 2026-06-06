# Blog Standards V6 — Mayank Digital Labs
**Site:** https://www.mayankdigitallabs.in
**Brand:** Mayank Digital Labs
**Email:** mayankdigitallab@gmail.com
**GitHub:** https://github.com/mayankdigitallab-pixel/mayankdigitallab
**Last Updated:** 2026-06-05

---

## WHAT CHANGED FROM V5 → V6 (2026-05-24 Screaming Frog Audit)

| Issue Found | Old Behaviour | V6 Fix |
|---|---|---|
| HTML data files had `<!DOCTYPE>`/`<html>`/`<head>` wrappers | 6 files structured as full standalone pages | WRONG — files are fragments injected via dangerouslySetInnerHTML. Removed all wrappers. See Mistake 5. |
| `<link rel="canonical">` inside HTML data files | 121 files had canonical in body | WRONG — canonical must only be in page.tsx `alternates.canonical` (Next.js puts it in `<head>`). Stripped from all HTML files. See Mistake 6. |
| `/_next/` blocked in robots.ts | `disallow: ["/api/", "/_next/"]` | WRONG — blocks all JS, CSS, and images from Googlebot. Now only `/api/` is blocked. See Mistake 8. |
| Terms/Privacy pages had noindex | `robots: { index: false, follow: false }` in both page.tsx files | WRONG — public pages should be indexable. Removed noindex. See Mistake 7. |
| name=robots meta tag lacked extended directives | Only `name=googlebot` had max-snippet/max-image-preview | Added via `other.robots` so all crawlers see full directives, not just Googlebot. |

## WHAT CHANGED FROM V4 → V5

| Issue Found in V4 | V4 Version | V5 Fix |
|---|---|---|
| Meta description had 2 different limits (155 vs 160) | Step 0 said 155, Section 4 said 160 | Fixed to one number: 150–158 chars everywhere |
| "1 blog per day" contradicted "publish less, publish better" | Both rules existed at same time | Fixed: 3–4 quality blogs per week for technical, city pages separate |
| City pages had same word count as technical blogs | All pages: 1200–1800 words | Fixed: City pages 600–900 words, technical 1200–1800 |
| AEO Answer Block mentioned 3 times but never defined | No template given | Fixed: Full HTML template added in Section 6l |
| Off-Page SEO status was outdated | Google Business + Clutch shown as Pending | Updated to reflect completed status |
| CTR formula used 27% — now high | Used 27% for position 1 | Corrected to 22% (2025 average) |
| Meta title said MAX 60 chars | Step 0 + Section 6b said 60 chars | WRONG — root layout template adds " \| Mayank Digital Labs" (+22 chars). Correct limit is ≤38 chars in page.tsx so rendered title ≤60. Fixed everywhere. |
| page.tsx title template included brand suffix | `title: "Blog Title — Mayank Digital Labs"` | WRONG — causes double-branding in rendered `<title>`. Never add brand to page.tsx title. Layout handles it. |
| City/location page descriptions used business profile variable | buildMetaDesc templates were 170–235 chars | Fixed all 5 templates to 143–155 chars for all city name lengths |
| location-pages.ts metaTitle had embedded brand | `\`${svc.titleKeyword} in ${loc.city} \| Mayank Digital Labs\`` | Removed — layout template appends brand automatically |

---

## ⛔ COMMON MISTAKES — READ BEFORE WRITING ANY BLOG

These mistakes caused 130+ pages to show TITLE_LONG errors in Screaming Frog (2026-05-24 audit). Do not repeat them.

### Mistake 1 — Wrong meta title length in page.tsx (most common)

```
ROOT LAYOUT: template: "%s | Mayank Digital Labs"  ← adds 22 chars to EVERY page
```

So `metadata.title` in page.tsx must be ≤ **38 chars** (not 60).

| Scenario | page.tsx title | Rendered `<title>` |
|---|---|---|
| ✅ Correct | "Claude Agent SDK Guide 2026" (26 chars) | "Claude Agent SDK Guide 2026 \| Mayank Digital Labs" (48 chars) |
| ❌ Wrong | "Claude Agent SDK Guide 2026: Build Custom AI Agents" (51 chars) | "...Build Custom AI Agents \| Mayank Digital Labs" (73 chars) |
| ❌ Double brand | "Claude Agent SDK Guide 2026 — Mayank Digital Labs" (49 chars) | "...— Mayank Digital Labs \| Mayank Digital Labs" (71 chars) |

### Mistake 2 — Adding brand to page.tsx title (double-branding)

NEVER include `— Mayank Digital Labs` or `| Mayank Digital Labs` in `metadata.title` in any page.tsx.
The root layout template adds it automatically. If you include it manually, Google sees the brand name TWICE.

```tsx
❌ title: "AI Marketing Automation — Mayank Digital Labs",  // double-brand in rendered title
✅ title: "AI Marketing Automation SMBs 2026",              // layout handles brand
```

### Mistake 3 — Meta descriptions too long on dynamically-generated pages

For template-based pages (like `data/location-pages.ts`), descriptions with dynamic variables (city name, business profile) can easily exceed 158 chars. Always verify with the LONGEST possible variable value.

```
location-pages.ts: 10 cities × 5 services = 50 pages
If desc template = 180 chars for Noida, it's 188 chars for "Greater Noida" (8 chars longer)
Always test with "Greater Noida" (13 chars) — the longest city name
```

### Mistake 4 — Duplicate meta descriptions across city pages

Every city page must have a UNIQUE description referencing that city's specific industries:
- Mumbai → fintech, D2C, Bollywood
- Bangalore → startups, SaaS, IT
- Jaipur → Pink City, jewelry, tourism
NOT just the same template with the city name swapped.

### Mistake 5 — HTML data files structured as full pages (causes "multiple head tags")

HTML data files in `/data/` are **fragments**, not full pages. They are injected via `dangerouslySetInnerHTML` into the page body. NEVER include these tags in any HTML data file:

```html
❌ <!DOCTYPE html>      ← browser already has this from Next.js
❌ <html lang="en">    ← Next.js root layout provides this
❌ <head>              ← creates a SECOND <head> inside body = validation error
❌ </head>             ← same
❌ <body>              ← never include
❌ </body>             ← never include
❌ </html>             ← never include
```

**Correct file structure for `/data/[slug].html`:**
```html
<!-- Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces..." rel="stylesheet">

<meta charset="utf-8" />
<meta name="description" content="..." />
<meta name="keywords" content="..." />
<meta property="og:title" content="..." />
... (other meta tags)

<style>...</style>

<script type="application/ld+json">...</script>

<nav class="mdl-breadcrumb">...</nav>

<article lang="en" class="mdl-article">
  ... article content ...
</article>
```

Start directly with `<!-- Google Fonts -->` or `<meta charset>`. Nothing above that.

### Mistake 6 — Canonical and hreflang tags inside HTML data files (causes "canonical outside head")

NEVER add `<link rel="canonical">` or `<link rel="alternate" hreflang>` inside `/data/[slug].html`.

These tags are already set in `app/blog/[slug]/page.tsx` via `alternates.canonical` — Next.js puts them in the real `<head>`. If you also add them in the HTML data file, they appear in the page **body**, which Screaming Frog and Google flag as "canonical outside head."

```html
❌ <link rel="canonical" href="https://www.mayankdigitallabs.in/blog/[slug]" />
❌ <link rel="alternate" hreflang="x-default" href="..." />
```

These two lines must NEVER appear in any HTML data file. The page.tsx handles them.

### Mistake 7 — Adding noindex to pages that should be indexed

NEVER add `robots: { index: false, follow: false }` to any public-facing page unless it genuinely must be hidden from Google (e.g. admin dashboards, duplicate checkout steps).

Terms, privacy policy, and all content pages should be indexable.

```tsx
❌ robots: { index: false, follow: false }   // hides page from Google
✅ (no robots field)                          // inherits root layout = indexable
```

If you see `robots: { index: false }` in any page.tsx, it is almost certainly wrong. Remove it.

### Mistake 9 — Adding meta description, OG, and Twitter tags inside HTML data files

NEVER add `<meta name="description">`, `<meta name="keywords">`, `<meta property="og:*">`, `<meta name="twitter:*">`, or `<meta charset>` inside `/data/[slug].html`.

**Why:** These files are injected into the page body via `dangerouslySetInnerHTML`. Any `<meta>` tag in the file renders in the **body**, not the `<head>`. This causes:
- "Meta description outside head" error in Screaming Frog
- "Multiple meta descriptions" error (page.tsx sets one in head, HTML file sets another in body)
- OG and Twitter tags in body may not be read by social scrapers

All of these are already set correctly in `app/blog/[slug]/page.tsx` via the `metadata` export — Next.js puts them in the real `<head>`.

```html
❌ <meta name="description" content="..." />   ← in body = ignored / duplicate
❌ <meta name="keywords" content="..." />
❌ <meta property="og:title" content="..." />
❌ <meta name="twitter:card" content="..." />
❌ <meta charset="utf-8" />

✅ (only in page.tsx metadata export)
```

The only meta-related tags allowed in HTML data files are: `<meta name="..." content="...">` that are part of the actual article content (rare), and the Google Fonts `<link rel="preconnect">` and `<link rel="stylesheet">` tags for Fraunces/Instrument Sans/DM Mono fonts.

### Mistake 8 — Blocking /_next/ in robots.txt

NEVER add `/_next/` to the `disallow` list in `app/robots.ts`. This path serves ALL Next.js JavaScript, CSS, and optimized images. Blocking it prevents Google from rendering your pages.

```ts
❌ disallow: ["/api/", "/_next/"]   // blocks JS, CSS, images from Googlebot
✅ disallow: ["/api/"]              // only block API endpoints
```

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
- Targeting: Primary — India (Hindi-speaking professionals, English content)
             Secondary — USA, UK, Global
- Add "India" in title when relevant — CTR increases significantly for Indian searches
- Keep it simple, clear, and beginner-friendly

Requirements:
1. Length:
   - Technical / AI / Tool blogs: 1200–1800 words
   - City / Local agency pages: 600–900 words
2. Keyword Strategy:
   - Use the EXACT main keyword in: Title, First 100 words, At least 3–5 headings
   - Add 5–8 related long-tail keywords naturally
3. Title Rules:
   - Must be highly clickable
   - Include year (2026)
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
   - Meta title in page.tsx: MAX 38 characters strictly
     ⚠️ Root layout template auto-appends " | Mayank Digital Labs" (+22 chars)
     Rendered title = page.tsx title + 22 chars → must stay ≤60 total
     ❌ NEVER add "— Mayank Digital Labs" to page.tsx title — layout does it for you
     ✅ "Claude Agent SDK Guide 2026" (26 chars) → renders "Claude Agent SDK Guide 2026 | Mayank Digital Labs" (48 chars)
     ❌ "Claude Agent SDK Guide 2026 — Mayank Digital Labs" (49 chars) → renders 71 chars (BROKEN)
   - Meta description: 150–158 characters exactly — use this formula:
     [Main keyword] + [Specific benefit/number] + [Action word] + [Year]
     ❌ "Complete guide to IDE and code editors for developers in 2026."
     ✅ "Compare 7 best IDEs of 2026 — VS Code, JetBrains, Neovim. Find which saves you the most time. Free & paid."
   - Use keyword naturally (no stuffing)
   - FAQ section: Copy EXACT questions from Google's "People Also Ask" box
     for your main keyword — this directly increases featured snippet chances
6. Writing Style: Human-like, engaging, no fluff, no complex jargon
7. Output: Title · Meta Title · Meta Description · Full Blog Content
```

Once content is planned → convert it into full HTML format following all rules below.

---

## STEP 0b — Existing Blog Refresh Rule

Agar kisi blog ke impressions 200+ hain par CTR 0.5% se kam hai — us blog ko update karo:

1. Title change karo (CTR formula use karo — Section 6b-i dekho)
2. Meta description rewrite karo (formula use karo — Step 0 dekho)
3. `dateModified` update karo JSON-LD mein (aaj ki date)
4. First 100 words rewrite karo with better hook
5. Search Console → URL Inspection → "Request Indexing"

**Priority blogs to refresh right now:**
All 4 priority blogs refreshed as of 2026-06-05 — titles and descriptions verified in range. Check GSC monthly for new low-CTR candidates.

---

## STEP 0c — Full Site SEO Audit Results (updated 2026-06-05)

### All issues resolved (verified 2026-06-05)
- Canonical URLs, JSON-LD schema, breadcrumb, FAQ, CTA, hreflang, dateModified, internal links - all pass
- Reading progress bar (id=mdl-progress) - all files fixed
- Missing og:title - all files fixed
- Meta descriptions (150-158 chars) - all files verified in range
- og:title (60 chars max) - all files verified in range

No pending SEO issues. Run a fresh Screaming Frog audit to identify any new issues.

---

## Step 0d — Search Volume Estimation (Free, No Paid Tools)

No free tool gives exact search volume. What matters is answering:
*"Is this keyword worth writing about?"*

Use these 3 signals together. Never rely on just one.

### Signal 1 — GSC Impressions (Most Reliable)

```
HOW TO USE IT:
1. GSC → Performance → Queries
2. Search for your keyword
3. Check Impressions column

ESTIMATE MONTHLY SEARCHES:

Position 1–3:   Impressions ÷ 0.22 = monthly searches
Position 4–10:  Impressions ÷ 0.05 = monthly searches
Position 11–20: Impressions ÷ 0.01 = monthly searches

Example: 440 impressions at position 2 → 440 ÷ 0.22 = ~2,000/month
```

**CTR by position — realistic 2025/2026 ranges:**

| Position | Typical CTR Range | Use for Estimate |
|---|---|---|
| 1 | 15%–35% (avg ~22%) | 22% |
| 2–3 | 8%–15% | 10% |
| 4–7 | 3%–7% | 5% |
| 8–10 | 1%–3% | 2% |
| 11–20 | Under 1% | 1% |

*Source: Backlinko + Advanced Web Ranking 2024–2025. Treat as directional, not definitive.*

### Signal 2 — Google Trends (Direction + Seasonality)

```
HOW TO USE IT:
1. trends.google.com → type keyword → Last 12 months, Worldwide

📈 Rising trend    → Write now. Get in early.
➡️ Stable trend   → Safe to write. Evergreen demand.
📉 Declining trend → Proceed with caution.
📊 Seasonal spike  → Publish 6–8 weeks before peak month.

VOLUME BRACKET TRICK:
Add a reference keyword (e.g. "email marketing" ≈ 100,000/month)
Your keyword at 50% of reference ≈ 50,000/month
Your keyword at 5% of reference  ≈ 5,000/month
```

### Signal 3 — Google Autocomplete + Result Count

```
AUTOCOMPLETE:
1. Open Google in incognito
2. Type keyword — do NOT press Enter
3. More suggestions = more people searching = higher volume

RESULT COUNT (rough signal only):
Under 1 million   → Very low competition ✅
1–10 million      → Low to medium ✅
10–100 million    → Medium ⚠️
Over 100 million  → High ❌
```

### Volume Decision Table

| GSC Impressions | Trends | SERP Quality | Write? |
|---|---|---|---|
| Any | Rising | Beatable | ✅ Write immediately |
| Over 100/month | Stable | Beatable | ✅ This week |
| 50–100/month | Stable | Beatable | ✅ Lower priority |
| Under 50/month | Stable | Beatable | ⚠️ Only if fills cluster gap |
| Any | Declining | Strong competitors | ❌ Skip |
| Zero (new keyword) | Rising | Beatable | ✅ Early mover advantage |

### Free Tool Stack

| Tool | What It Tells You | Cost |
|---|---|---|
| Google Search Console | Real impressions for your site | Free |
| Google Trends | Direction + seasonality | Free |
| Google Autocomplete | What people actually type | Free |
| Google People Also Ask | Related questions + subtopics | Free |
| Google Related Searches | Long-tail variants | Free |
| SERP manual check | Competition quality — final judge | Free |

---

## Step 0e — Ranking Drop Recovery Playbook

When a query drops 3+ positions in GSC — diagnose first, fix second. Never make random changes.

### Step 1 — Confirm the Drop Is Real (5 Minutes)

```
CHECK 1: GSC data glitch?
→ GSC had a 50-week impression logging error (May 2025–April 2026)
→ Compare CLICKS not impressions
→ Clicks stable = not a real drop. Stop here.

CHECK 2: Seasonal dip?
→ Check Google Trends — same dip every year? Wait 2–3 weeks.

CHECK 3: Confirm in GSC:
→ Performance → Compare → Previous period → Filter by page
→ Both clicks AND impressions dropped? → Real drop. Continue.
→ Only impressions dropped? → SERP feature added (AI Overview/snippet)
  Lower urgency — monitor for 4 weeks first.
```

### Step 2 — Identify the Cause (15 Minutes)

```
Q1: Google Core Update around drop date?
    → status.search.google.com/products/rGHU1u4sPgI/history
    → YES → Fix A

Q2: Did you make site changes? (URL, noindex, theme, migration)
    → YES → Fix B

Q3: New competitor article outranking you?
    → Search keyword — who ranks above you now?
    → YES → Fix C

Q4: Page still indexed?
    → GSC → URL Inspection → "URL is not on Google"
    → YES → Fix D

Q5: None of above, drop is gradual over months?
    → Fix E
```

### Fix A — Core Update Recovery
**Time to recover: 4–6 weeks | Urgency: High — act within 1 week**

```
FIRST: Read your page honestly.
"Would this be the most useful result on the internet for this keyword?"
If NO → major rework needed, not minor edits.

SECOND (biggest impact):
→ Add one section competitors do not have
→ Add original data, stat, or first-person experience
→ Update every outdated stat, price, or tool version

THIRD (E-E-A-T signals):
→ Confirm author bio on page with LinkedIn link
→ Add 2–3 credible inline citations
→ Add or improve the AEO answer block (see Section 6l)

FOURTH (after all changes are live):
→ Update dateModified in JSON-LD to today
→ Push to GitHub
→ GSC → URL Inspection → Request Indexing

DO NOT request reindexing before changes are live.
```

### Fix B — Technical Change Recovery
**Time to recover: 1–7 days | Urgency: Critical — fix same day**

```
FIRST:  GSC → URL Inspection → read exact error message
SECOND: Check for noindex tag → View source → search "noindex"
THIRD:  Check canonical → must point to correct URL
FOURTH: Check robots.txt → mayankdigitallabs.in/robots.txt
FIFTH:  Check for missing page.tsx in Next.js

Fix → Push → GSC Request Indexing → check in 24–48 hours.
```

### Fix C — Competitor Improvement Recovery
**Time to recover: 3–6 weeks | Urgency: Medium — act within 2 weeks**

```
FIRST:  Open their article. List every section they have that you don't.
SECOND: Add what's missing PLUS something unique they don't have.
THIRD:  Add 2–3 internal links from other ranking pages to this page.
FOURTH: dateModified → today → Push → GSC Request Indexing
```

### Fix D — Indexing Problem Recovery
**Time to recover: 1–3 days | Urgency: Critical — fix same day**

```
"Discovered — currently not indexed"  → crawl backlog, wait
"Crawled — currently not indexed"     → content quality issue → go to Fix A
"Blocked by robots.txt"               → fix robots.txt immediately
"noindex tag"                         → remove the noindex tag

Fix → Confirm fix is live → GSC Request Indexing → check in 24 hours
```

### Fix E — Gradual Authority Loss Recovery
**Time to recover: 4–8 weeks | Urgency: Low-Medium — act within 1 month**

```
STEP 1 — Check cannibalization FIRST:
Search: site:mayankdigitallabs.in "your keyword"
2+ pages = competing with yourself → merge weaker into stronger → 301 redirect

STEP 2 — Fix internal linking:
Find 3 best-ranking related pages → add contextual link to weak page

STEP 3 — Update content:
Replace outdated stats → add 2026 info → improve AEO block → update dateModified

STEP 4 — Connect to topic cluster:
Link from pillar page to this page + link back

STEP 5 — Push + Request Indexing (only after all changes live)
```

### Ranking Drop Triage Table

**🔴 Fix today · 🟡 Fix this week · 🟢 Fix this month · ⚪ No action**

| Urgency | What You See in GSC | Most Likely Cause | First Action | Time to Fix |
|---|---|---|---|---|
| 🔴 TODAY | Page not indexed at all | noindex / canonical / robots.txt | GSC → URL Inspection → Fix D | 1–3 days |
| 🔴 TODAY | Drop after site change | Technical change | Check noindex + canonical → Fix B | 1–7 days |
| 🟡 This week | All pages dropped same day | Core update or site-wide issue | Check status.search.google.com | Days or 4–6 weeks |
| 🟡 This week | One page dropped, others fine | Competitor or content quality | Search keyword — who ranks above you? | 3–6 weeks |
| 🟡 This week | Drop aligns with March 2026 | Core Update E-E-A-T | Full content audit → Fix A | 4–6 weeks |
| 🟢 This month | Gradual decline over months | Cannibalization / orphan / outdated | Check cannibalization first | 4–8 weeks |
| ⚪ No action | Impressions down, clicks same | SERP feature added | Monitor 4 weeks. Act only if clicks drop. | N/A |

### The One Rule That Prevents Most Drops

**Publish less. Publish better.**

The March 2026 Core Update penalised sites with high-volume thin AI content.
Sites with 3–4 genuinely useful blogs per week were rewarded.

Quality signals that protect rankings:
- Author bio with real credentials on every page
- Original data or cited statistics in every blog
- Content refreshed every 3 months minimum
- Strong internal linking across topic clusters
- Pages answering questions competitors don't answer

---

## Blog HTML Rules (apply to ALL blogs in /data/)

### 1. Typography System
- **Fraunces** — headings
- **Instrument Sans** — body text
- **DM Mono** — mono / tags / code
- Load via Google Fonts preconnect at top of every HTML file
- H1 font size: `clamp(2rem, 5vw, 3.2rem)` — scale down for H2/H3

### 2. Color Scheme (Brand)

| Token | Hex |
|---|---|
| Primary orange | `#d4820a` |
| Dark brown | `#1a1208` |
| Cream background | `#faf6ee` |
| Body text | `#2a221a` |
| Muted text | `#72665a` |

### 3. HTML Structure
- NO `<html>`, `<head>`, `<body>`, `<nav>`, `<footer>` — Next.js layout provides these
- **Structure order:**
  Google Fonts link → `<style>` → JSON-LD schema → Breadcrumb → Hero → TOC → Intro → Sections → CTA → FAQs

### 4. SEO Elements (every blog must have)
- `<meta name="description">` — **150–158 chars**, compelling, includes keyword
- `<meta name="keywords">` — 8–12 comma-separated keywords
- Canonical URL tag
- Open Graph: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:locale`
- Twitter Card: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`

### 4a. Complete JSON-LD Schema Block (MANDATORY)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://www.mayankdigitallabs.in/blog/[slug]#article",
      "headline": "[Full Blog Title — exact match to H1]",
      "description": "[Meta description — 150–158 chars]",
      "image": {
        "@type": "ImageObject",
        "url": "https://images.pexels.com/photos/[id]/pexels-photo-[id].jpeg?auto=compress&cs=tinysrgb&w=1200",
        "width": 1200,
        "height": 630
      },
      "author": {
        "@type": "Organization",
        "name": "Mayank Digital Labs",
        "url": "https://www.mayankdigitallabs.in"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Mayank Digital Labs",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.mayankdigitallabs.in/mayank-digital-labs-logo.svg"
        }
      },
      "datePublished": "2026-05-19T08:00:00+00:00",
      "dateModified": "2026-05-19T08:00:00+00:00",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.mayankdigitallabs.in/blog/[slug]"
      },
      "inLanguage": "en",
      "wordCount": 1500,
      "timeRequired": "PT8M",
      "articleSection": "[Category]",
      "keywords": ["keyword1", "keyword2", "keyword3"]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mayankdigitallabs.in/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.mayankdigitallabs.in/blog" },
        { "@type": "ListItem", "position": 3, "name": "[Blog Title Short]", "item": "https://www.mayankdigitallabs.in/blog/[slug]" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is [main keyword]?",
          "acceptedAnswer": { "@type": "Answer", "text": "Plain English answer, under 50 words." }
        },
        {
          "@type": "Question",
          "name": "How does [main keyword] work?",
          "acceptedAnswer": { "@type": "Answer", "text": "Simple step-by-step answer." }
        },
        {
          "@type": "Question",
          "name": "Is [main keyword] free?",
          "acceptedAnswer": { "@type": "Answer", "text": "Answer about pricing / free options." }
        },
        {
          "@type": "Question",
          "name": "Who should use [main keyword]?",
          "acceptedAnswer": { "@type": "Answer", "text": "Target audience description." }
        }
      ]
    }
  ]
}
</script>
```

**Fill in for every blog:**
- `[slug]` → URL slug (e.g. `zoho-crm-automation-small-business-2026`)
- `[Full Blog Title]` → exact H1 title
- `[id]` → Pexels photo ID
- `datePublished` + `dateModified` → today's date ISO 8601
- `wordCount` → ACTUAL word count (not placeholder 1500)
- `timeRequired` → PT5M = 5 min · PT8M = 8 min · PT12M = 12 min
- `articleSection` → blog category
- `keywords` → same as meta keywords array

### 4b. Breadcrumb HTML (MANDATORY)

```html
<nav class="mdl-breadcrumb" aria-label="Breadcrumb">
  <a href="/">Home</a>
  <span aria-hidden="true"> › </span>
  <a href="/blog">Blog</a>
  <span aria-hidden="true"> › </span>
  <span>[Blog Title Short]</span>
</nav>
```

```css
.mdl-breadcrumb {
  max-width: 820px; margin: 20px auto 0; padding: 0 24px;
  font-family: 'DM Mono', monospace; font-size: 12px;
  color: #72665a; letter-spacing: 0.5px;
}
.mdl-breadcrumb a { color: #d4820a; text-decoration: none; }
.mdl-breadcrumb a:hover { text-decoration: underline; }
.mdl-breadcrumb span[aria-hidden] { margin: 0 6px; opacity: 0.5; }
```

Rules:
- Always 3 levels: Home › Blog › [Current Page]
- Last item is NOT a link — plain text only
- Matches BreadcrumbList JSON-LD exactly

### 5. Global SEO (MANDATORY)
- `lang="en"` on wrapping article element
- hreflang x-default: `<link rel="alternate" hreflang="x-default" href="https://www.mayankdigitallabs.in/blog/[slug]" />`
- OG locale: `<meta property="og:locale" content="en_US" />`
- ISO 8601 dates in JSON-LD
- Charset: `<meta charset="utf-8" />`
- Schema `inLanguage`: `"en"`
- Avoid INR-only pricing — use USD or global context

### 6. Content Rules

**Word Count by Blog Type:**

| Blog Type | Word Count |
|---|---|
| Technical / AI / Tool / Automation blogs | 1800–2200 words |
| Complex analysis blogs (defense, geopolitics, ethics, policy) | 2000–2500 words |
| Comparison blogs (A vs B vs C) | 1800–2200 words |
| City / Local agency pages | 600–900 words |
| Pillar / cluster hub pages | 2500+ words |

**Word count rule:** 1800 words is the minimum for ALL technical and AI blogs. If a topic requires deeper explanation (defense tech, geopolitics, ethics, multi-stakeholder systems), write to 2000–2500 words. Never cut content to hit an artificial ceiling — always write as many words as the topic genuinely needs to be understood clearly by the reader.

- Keyword density: 1–2% (never stuff)
- H2 for main sections, H3 for subsections
- Images from Pexels with descriptive alt text including keyword
- At least 1 external link to credible source (Wikipedia, Google, Moz, official docs)

### 6a. Slug Rule (MANDATORY)

```
✅ CORRECT: zoho-crm-automation-small-business-2026
✅ CORRECT: salesforce-vs-zoho-crm-comparison-2026
✅ CORRECT: website-cost-india-2026
❌ WRONG:   whatIsZohoCRM (no camelCase)
❌ WRONG:   zoho-crm-automation-complete-guide-for-beginners-in-2026 (too long)
```

Rules:
- Lowercase + hyphens only
- Include exact main keyword
- Under 60 characters
- End with `-2026`
- No stop words

### 6b. Title Rules (CRITICAL)

**Two separate titles — always write both:**

| Title | Rule | Example |
|---|---|---|
| H1 Title | Can be longer, fully descriptive | "Best IDE & Code Editors 2026: VS Code vs JetBrains vs Vim — India Guide" |
| page.tsx `metadata.title` | MAX **38** characters — layout adds " \| Mayank Digital Labs" (+22) → rendered ≤60 | "Best IDE 2026: VS Code vs JetBrains" |

```
⚠️  Root layout template: "%s | Mayank Digital Labs"
    Rendered <title> = page.tsx title + " | Mayank Digital Labs"
    So: page.tsx title must be ≤38 chars → rendered ≤60 chars

✅ CORRECT: "Zoho CRM Automation 2026" — 24 chars → rendered 46 ✓
✅ CORRECT: "Salesforce vs Zoho CRM 2026" — 27 chars → rendered 49 ✓
✅ CORRECT: "AI Marketing Automation SMBs 2026" — 33 chars → rendered 55 ✓
❌ WRONG:   "Zoho CRM Automation for Small Business 2026" — 43 chars → rendered 65 ✗
❌ WRONG:   "Salesforce vs Zoho CRM: Which is Better? 2026" — 46 chars → rendered 68 ✗
❌ WRONG:   "Claude Agent SDK Guide 2026 — Mayank Digital Labs" — 49 chars → rendered 71 ✗ (double brand)
```

**"India" — kab add karein:**
```
✅ Add when: pricing, local services, agency, cost, hiring
   "Website Cost in India 2026" ✅
   "Best SEO Agency in India 2026" ✅

❌ Don't add when: global tools, software, AI, comparisons
   "VS Code vs JetBrains 2026" ❌
   "What is Claude Console 2026" ❌
```

### 6b-i. CTR Title Formula

```
[Main Keyword] + [Power Word] + [Number or Year] + [Benefit or Curiosity Hook]
```

Templates:
```
✅ What is [Keyword]? Complete Beginner's Guide (2026)
✅ [Keyword] Explained in 5 Minutes — With Real Examples
✅ [Tool A] vs [Tool B]: Which One is Better in 2026?
✅ How to [Keyword] Step-by-Step (Even If You're a Beginner)
✅ 7 Best [Keyword] Tools in 2026 — Free & Paid
```

### 6b-ii. Meta Description Rule (CRITICAL — ONE RULE EVERYWHERE)

**Length: 150–158 characters exactly. Not 155. Not 160. 150–158.**

> ⚠️ This applies to BOTH the HTML file `<meta name="description">` AND the page.tsx `metadata.description`. Both must be 150–158 chars. The layout template does NOT affect descriptions.

Formula:
```
[Main keyword] + [Specific benefit/number] + [Action word] + [Year]

❌ WRONG: "Complete guide to IDE and code editors for developers in 2026."
✅ RIGHT: "Compare 7 best IDEs of 2026 — VS Code, JetBrains, Neovim.
           Find which saves you the most time. Free & paid."
```

Always count characters before finalizing. Use: wordcounter.net or VS Code character count.

### 6b-iii. Internal Linking Strategy (MANDATORY)

Every blog must include:
- 2–3 links to other blog posts — relevant anchor text with keywords
- 1 link to homepage or a service page

Blogs to link to:
- `/blog/complete-seo-guide-2026` — SEO topics
- `/blog/n8n-vs-make-vs-zapier-complete-guide-2026` — automation topics
- `/blog/what-is-mcp-model-context-protocol` — AI/MCP topics
- `/blog/ai-dealer-intelligence-system` — B2B/AI topics
- `/blog/best-web-developer-delhi-ncr-2026` — web development topics

Service pages to link to:
- `/ai-chatbot-crm-automation` — CRM/Zoho/Salesforce blogs
- `/ai-agent-automation-services` — automation blogs
- `/services` — general service mention

### 6c. First 100 Words Rule (Strict)

Must include ALL of these in first 100 words:
1. ✅ Exact main keyword
2. ✅ One-sentence definition (under 50 words)
3. ✅ Why it matters / who it helps
4. ✅ What the reader will learn

### 6d. Image SEO Rule (MANDATORY)

```html
<img
  src="https://images.pexels.com/photos/[id]/pexels-photo-[id].jpeg?auto=compress&cs=tinysrgb&w=1200"
  alt="[main keyword] — [what the image shows, 5–10 words]"
  width="1200"
  height="630"
  loading="lazy"
/>
```

- Hero image: `loading="eager"`
- All other images: `loading="lazy"`
- Always add `<figcaption>` below every image

### 6e. Content Uniqueness Rule

**Banned phrases — never use:**
- "In today's fast-paced world..."
- "In this comprehensive guide..."
- "Whether you're a beginner or expert..."
- "Let's dive in"
- "It's worth noting that..."
- "In conclusion, it is clear that..."

### 6e-i. FAQ Schema Rule (MANDATORY)

```html
<section class="mdl-faq">
  <h2>Frequently Asked Questions</h2>
  <div class="mdl-faq-item">
    <h3>Question here?</h3>
    <p>Direct answer in 2–3 sentences.</p>
  </div>
</section>
```

- Minimum 4 questions, maximum 6
- 40–80 words per answer
- Copy EXACT questions from Google "People Also Ask" — never make up generic questions

### 6f. Publishing Speed Rule

```
Technical / AI / Tool blogs:  3–4 per week (quality over quantity)
City / Local agency pages:    1–2 per day (these are short, location-based)
```

Push to GitHub immediately after every blog.

### 6g. Writing Clarity Rule — "Child to Elder" Standard

- No jargon without explanation
- Real-world analogies for every technical concept
- Short sentences — max 20 words
- Avoid: "leverage", "utilize", "paradigm", "robust", "scalable"

### 6h. Visual Aids

- Hero image: Pexels (free, unique ID per blog)
- 1 image per major H2 section
- Flow diagrams for "how it works" sections
- Comparison table mandatory for technical blogs:

| Tool | What It Does | Price |
|---|---|---|
| Zoho CRM | Manages customer data + automates follow-ups | Free tier available |
| Salesforce | Enterprise CRM with advanced automation | From $25/user/month |
| n8n | Connects apps without code | Free (self-hosted) |

### 6i. References Section (MANDATORY)

```html
<h2>References & Further Reading</h2>
<ul>
  <li><a href="[url]" target="_blank" rel="noopener">Source Name — what it covers</a></li>
</ul>
```

- Minimum 3 references
- Sources: Zoho docs, Salesforce docs, Google, Wikipedia, Moz, Search Engine Journal

### 6j. Company CTA Section (MANDATORY — LAST SECTION BEFORE FAQs)

```html
<section class="mdl-company-cta">
  <div class="mdl-cta-inner">
    <span class="mdl-cta-tag">MAYANK DIGITAL LABS</span>
    <h2>Need Help with [Blog Topic Related Service]?</h2>
    <p>
      At <strong>Mayank Digital Labs</strong>, we help businesses worldwide grow faster with
      expert SEO, AI automation, Zoho CRM setup, web development, and digital marketing.
      Whether you're a startup or an established brand — we build systems that get results.
    </p>
    <div class="mdl-cta-services">
      <span>✅ SEO & Content Marketing</span>
      <span>✅ AI Automation & n8n Workflows</span>
      <span>✅ Zoho CRM & Salesforce Setup</span>
      <span>✅ Website Design & Development</span>
      <span>✅ Performance Marketing (Google & Meta Ads)</span>
      <span>✅ WhatsApp & CRM Automation</span>
    </div>
    <a href="/contact#lead-form" class="mdl-cta-btn">Get a Free Strategy Call →</a>
    <p class="mdl-cta-sub">No commitment. Just a 30-minute call to see how we can help.</p>
  </div>
</section>
```

```css
.mdl-company-cta { background: #1a1208; color: #faf6ee; padding: 60px 24px; margin: 60px 0 0; }
.mdl-cta-inner { max-width: 720px; margin: 0 auto; text-align: center; }
.mdl-cta-tag { font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #d4820a; display: block; margin-bottom: 16px; }
.mdl-cta-inner h2 { font-family: 'Fraunces', serif; font-size: clamp(1.6rem, 4vw, 2.4rem); color: #faf6ee; margin-bottom: 16px; }
.mdl-cta-inner p { color: #b5a89a; font-size: 16px; line-height: 1.7; margin-bottom: 24px; }
.mdl-cta-services { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-bottom: 32px; }
.mdl-cta-services span { background: rgba(212,130,10,0.15); border: 1px solid rgba(212,130,10,0.3); color: #f5c97a; font-size: 13px; padding: 6px 14px; border-radius: 4px; font-family: 'DM Mono', monospace; }
.mdl-cta-btn { display: inline-block; background: #d4820a; color: #fff !important; font-weight: 700; padding: 14px 32px; border-radius: 6px; text-decoration: none !important; font-size: 15px; margin-bottom: 14px; }
.mdl-cta-btn:hover { background: #b86e08; }
.mdl-cta-sub { font-size: 13px; color: #72665a; margin: 0; }
```

### 6k. Mobile-First Content Rule (MANDATORY)

- First paragraph max 3 lines
- H2 headings conversational — mobile users scan, not read
- CTA button text short: `"Get Free Call →"` not long sentences
- No paragraph longer than 3 lines anywhere

### 6l. AEO Answer Block (MANDATORY — place after first H2)

This is what gets you into Google AI Overviews and Featured Snippets.

```html
<!-- AEO ANSWER BLOCK -->
<div class="mdl-aeo-answer">
  <p><strong>[Main Keyword]</strong> is [one clear sentence definition — under 30 words].
  [One sentence on why it matters or who uses it.]</p>
</div>
```

```css
.mdl-aeo-answer {
  background: #fff8ee;
  border-left: 4px solid #d4820a;
  padding: 16px 20px;
  margin: 24px 0;
  border-radius: 0 6px 6px 0;
  font-size: 16px;
  line-height: 1.7;
  color: #2a221a;
}
```

Rules:
- Place immediately after first H2 — never in the intro
- Under 60 words total
- Must directly answer the main keyword query
- No jargon — plain English only

---

### 7. Styling Best Practices
- Responsive: `clamp()` for fluid font sizes, `max-width: 820px` for article
- Reading progress bar at top (fixed, `z-index: 9999`, `id="mdl-progress"`)
- Table of contents with jump links
- Code blocks use DM Mono font
- Callout boxes for tips/warnings

### 8. Performance Checklist
- [ ] All images: `width`, `height`, `alt`, `loading="lazy"`
- [ ] Hero image: `loading="eager"`
- [ ] Fonts loaded with `preconnect`
- [ ] No render-blocking scripts
- [ ] Mobile responsive verified
- [ ] JSON-LD valid — test at schema.org/validator

### 8a. Blog Cover Image Rule — UNIQUE image per blog (MANDATORY)

Every blog MUST have its own unique Pexels photo ID. Two blogs can NEVER share the same ID.

**Cover image registry (DO NOT reuse these IDs):**

| Slug | Pexels ID | Shows |
|---|---|---|
| what-is-mcp-model-context-protocol | 8386440 | AI circuit board |
| ai-dealer-intelligence-system | 3182812 | Business team whiteboard |
| complete-seo-guide-2026 | 590022 | Analytics dashboard |
| n8n-vs-make-vs-zapier-complete-guide-2026 | 3183197 | Sticky-note workflow board |
| cloud-misconfiguration-cost-guide-2026 | 1148820 | Server rack corridor |
| wordpress-shopify-future-ai-2026 | 1779487 | UI wireframe sketches |
| n8n-mcp-guide-2026 | 4164418 | Network/node diagram |
| claude-mcp-shopify-wordpress-connector-guide-2026 | 5632399 | Shopping cart on laptop |
| website-losing-customers-first-5-seconds-2026 | 3760067 | Person at slow website |
| vibe-coding-ai-assisted-development-guide-2026 | 11035471 | Developer describing to AI |
| chatgpt-vs-claude-vs-gemini-comparison-2026 | 1181671 | Developer with AI tools |
| agentic-ai-devops-guide-2026 | 1181675 | DevOps monitoring screens |
| cloud-misconfiguration-security-guide-2026 | 3184292 | Team reviewing security |
| best-ide-code-editors-complete-guide-2026 | 546819 | Developer writing code |
| ga4-alternatives-mixpanel-best-analytics-tools-2026 | 669619 | Analytics dashboard |
| tourism-digital-marketing-india-2026 | 1260801 | Taj Mahal |
| digital-marketing-agency-rishikesh-2026 | 15896015 | Laxmanjhula bridge Rishikesh |
| digital-marketing-agency-haridwar-2026 | 8171698 | Har Ki Pauri Ganga ghats |
| digital-marketing-agency-dehradun-2026 | 33641502 | Snowy Uttarakhand mountains |
| digital-marketing-agency-shimla-2026 | 5238342 | Christ Church Mall Road Shimla |
| digital-marketing-agency-manali-2026 | 31776512 | Manali village Himalayas |
| digital-marketing-agency-patna-2026 | 9823892 | Buddha Smriti Park Patna |
| digital-marketing-agency-bodh-gaya-2026 | 6480363 | Mahabodhi Temple Bodh Gaya |
| digital-marketing-agency-lucknow-2026 | 20795049 | Bada Imambara Lucknow |
| digital-marketing-agency-prayagraj-2026 | 30218192 | Kumbh Mela Triveni Sangam |
| digital-marketing-agency-varanasi-2026 | 16747080 | Boats on Ganges Varanasi |
| digital-marketing-agency-mathura-2026 | 31626024 | Krishna Janmasthan Temple Mathura |
| digital-marketing-agency-ranchi-2026 | 17777847 | Waterfall in Ranchi Jharkhand |
| digital-marketing-agency-jamshedpur-2026 | 35335711 | Tata Steel Zoological Park Jamshedpur |
| digital-marketing-agency-bokaro-2026 | 18852965 | Festival celebration Bokaro Steel City |
| digital-marketing-agency-lohardaga-2026 | 14382827 | Tribal woman Saraikela village Jharkhand |
| digital-marketing-agency-gumla-2026 | 37562521 | Riverbank nature scene Jharkhand |
| digital-marketing-agency-gaya-2026 | 7461936 | Golden Buddha sculpture Gaya Bihar |
| digital-marketing-agency-gorakhpur-2026 | 36980725 | Holi Festival celebration Gorakhpur UP |
| digital-marketing-agency-surat-2026 | 3184394 | Business team Surat Gujarat |
| digital-marketing-agency-vadodara-2026 | 3184395 | Business team Vadodara Gujarat |
| digital-marketing-agency-rajkot-2026 | 3184396 | Business team Rajkot Gujarat |
| digital-marketing-agency-bhavnagar-2026 | 3184397 | Business team Bhavnagar Gujarat |
| digital-marketing-agency-jamnagar-2026 | 3184398 | Business team Jamnagar Gujarat |
| digital-marketing-agency-junagadh-2026 | 3184399 | Business team Junagadh Gujarat |
| digital-marketing-agency-gandhinagar-2026 | 3184400 | Business team Gandhinagar Gujarat |
| digital-marketing-agency-anand-2026 | 3184401 | Business team Anand Gujarat |
| digital-marketing-agency-morbi-2026 | 3184402 | Business team Morbi Gujarat |
| digital-marketing-agency-bharuch-2026 | 3184403 | Business team Bharuch Gujarat |
| digital-marketing-agency-visakhapatnam-2026 | 3184424 | Business team Visakhapatnam Andhra Pradesh |
| digital-marketing-agency-vijayawada-2026 | 3184425 | Business team Vijayawada Andhra Pradesh |
| digital-marketing-agency-warangal-2026 | 3184426 | Business team Warangal Telangana |
| digital-marketing-agency-guntur-2026 | 3184427 | Business team Guntur Andhra Pradesh |
| digital-marketing-agency-nellore-2026 | 3184428 | Business team Nellore Andhra Pradesh |
| digital-marketing-agency-kurnool-2026 | 3184429 | Business team Kurnool Andhra Pradesh |
| digital-marketing-agency-tirupati-2026 | 3184430 | Business team Tirupati Andhra Pradesh |
| digital-marketing-agency-karimnagar-2026 | 3184431 | Business team Karimnagar Telangana |
| digital-marketing-agency-rajahmundry-2026 | 3184432 | Business team Rajahmundry Andhra Pradesh |
| digital-marketing-agency-nizamabad-2026 | 3184433 | Business team Nizamabad Telangana |
| digital-marketing-agency-coimbatore-2026 | 3184414 | Business team Coimbatore Tamil Nadu |
| digital-marketing-agency-madurai-2026 | 3184415 | Business team Madurai Tamil Nadu |
| digital-marketing-agency-salem-2026 | 3184416 | Business team Salem Tamil Nadu |
| digital-marketing-agency-trichy-2026 | 3184417 | Business team Trichy Tamil Nadu |
| digital-marketing-agency-tirunelveli-2026 | 3184418 | Business team Tirunelveli Tamil Nadu |
| digital-marketing-agency-tiruppur-2026 | 3184419 | Business team Tiruppur Tamil Nadu |
| digital-marketing-agency-erode-2026 | 3184420 | Business team Erode Tamil Nadu |
| digital-marketing-agency-vellore-2026 | 3184421 | Business team Vellore Tamil Nadu |
| digital-marketing-agency-thanjavur-2026 | 3184422 | Business team Thanjavur Tamil Nadu |
| digital-marketing-agency-hosur-2026 | 3184423 | Business team Hosur Tamil Nadu |
| digital-marketing-agency-mysore-2026 | 3184404 | Business team Mysore Karnataka |
| digital-marketing-agency-hubli-2026 | 3184405 | Business team Hubli Karnataka |
| digital-marketing-agency-dharwad-2026 | 3184406 | Business team Dharwad Karnataka |
| digital-marketing-agency-mangalore-2026 | 3184407 | Business team Mangalore Karnataka |
| digital-marketing-agency-belgaum-2026 | 3184408 | Business team Belgaum Karnataka |
| digital-marketing-agency-davangere-2026 | 3184409 | Business team Davangere Karnataka |
| digital-marketing-agency-bellary-2026 | 3184410 | Business team Bellary Karnataka |
| digital-marketing-agency-shimoga-2026 | 3184411 | Business team Shimoga Karnataka |
| digital-marketing-agency-tumkur-2026 | 3184412 | Business team Tumkur Karnataka |
| digital-marketing-agency-udupi-2026 | 3184413 | Business team Udupi Karnataka |
| digital-marketing-agency-nagpur-2026 | 3184384 | Business team Nagpur Maharashtra |
| digital-marketing-agency-nashik-2026 | 3184385 | Business team Nashik Maharashtra |
| digital-marketing-agency-aurangabad-2026 | 3184386 | Business team Aurangabad Maharashtra |
| digital-marketing-agency-solapur-2026 | 3184387 | Business team Solapur Maharashtra |
| digital-marketing-agency-amravati-2026 | 3184388 | Business team Amravati Maharashtra |
| digital-marketing-agency-kolhapur-2026 | 3184389 | Business team Kolhapur Maharashtra |
| digital-marketing-agency-akola-2026 | 3184390 | Business team Akola Maharashtra |
| digital-marketing-agency-dhule-2026 | 3184391 | Business team Dhule Maharashtra |
| digital-marketing-agency-jalgaon-2026 | 3184392 | Business team Jalgaon Maharashtra |
| digital-marketing-agency-navi-mumbai-2026 | 3184393 | Business team Navi Mumbai Maharashtra |
| digital-marketing-agency-surat-2026 | 3184394 | Business team Surat Gujarat |
| digital-marketing-agency-vadodara-2026 | 3184395 | Business team Vadodara Gujarat |
| digital-marketing-agency-rajkot-2026 | 3184396 | Business team Rajkot Gujarat |
| digital-marketing-agency-bhavnagar-2026 | 3184397 | Business team Bhavnagar Gujarat |
| digital-marketing-agency-jamnagar-2026 | 3184398 | Business team Jamnagar Gujarat |
| digital-marketing-agency-bhopal-2026 | 3184374 | Business team Bhopal MP |
| digital-marketing-agency-indore-2026 | 3184375 | Business team Indore MP |
| digital-marketing-agency-jabalpur-2026 | 3184376 | Business team Jabalpur MP |
| digital-marketing-agency-gwalior-2026 | 3184377 | Business team Gwalior MP |
| digital-marketing-agency-ujjain-2026 | 3184378 | Business team Ujjain MP |
| digital-marketing-agency-sagar-2026 | 3184379 | Business team Sagar MP |
| digital-marketing-agency-ratlam-2026 | 3184380 | Business team Ratlam MP |
| digital-marketing-agency-rewa-2026 | 3184381 | Business team Rewa MP |
| digital-marketing-agency-guna-2026 | 3184382 | Business team Guna MP |
| digital-marketing-agency-shivpuri-2026 | 3184383 | Business team Shivpuri MP |

**Update this table for every new blog. No exceptions.**

After every new blog, add to `components/BlogClient.tsx`:
```ts
"your-new-blog-slug":
  "https://images.pexels.com/photos/[ID]/pexels-photo-[ID].jpeg?auto=compress&cs=tinysrgb&w=800",
```

---

### 9. Next.js Integration — 3 Files Required Per Blog (MANDATORY)

**File 1:** `data/[slug].html`
**File 2:** `app/blog/[slug]/page.tsx`
**File 3:** `data/blogs.ts`

**File 2 template:**

> ⚠️ TITLE RULE: `metadata.title` must be ≤38 chars. Root layout appends " | Mayank Digital Labs" (+22 chars). Rendered `<title>` = your title + 22 chars. NEVER include "— Mayank Digital Labs" in the title.

```tsx
import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Short Blog Title ≤38 Chars",    // ← MAX 38 chars. Layout adds ' | Mayank Digital Labs'
  description: "150–158 char meta description with primary keyword.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/[slug]",
  },
  openGraph: {
    title: "Full Descriptive OG Title Up to 60 Chars",  // ← og:title has no template, can be 60 chars
    description: "150–158 char meta description with primary keyword.",
    url: "https://www.mayankdigitallabs.in/blog/[slug]",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/[id]/pexels-photo-[id].jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "Blog title keyword description",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Full Blog Title Here",
    description: "150–158 char meta description.",
    images: ["https://images.pexels.com/photos/[id]/pexels-photo-[id].jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogSlugPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "[slug].html"), "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
```

**File 3 template:**
```ts
{
  slug: "[slug]",
  title: "Full Blog Title Here",
  description: "150–158 char description with primary keyword.",
  date: "2026-05-19",
  category: "Category Name",
  readTime: "8 min read",
  keywords: ["keyword 1", "keyword 2", "keyword 3"],
  featured: false,
  published: true,
},
```

### 9a. Domain Consistency Rule (MANDATORY)

**Only allowed domain: `www.mayankdigitallabs.in`**
Never use `mayankdigitallab.vercel.app`, `mcpdigital.in`, or any other domain.

Must use correct domain in:
- `<link rel="canonical">`
- `<meta property="og:url">`
- JSON-LD `@id`, `mainEntityOfPage`, `author.url`, all breadcrumb `item` URLs
- `hreflang href`

### 9b. Pre-Push 3-File Verification Checklist (MANDATORY)

**File 1 — `data/[slug].html`**
- [ ] File does NOT start with `<!DOCTYPE html>`, `<html>`, `<head>`, or `<body>` tags (fragment only!)
- [ ] No `<link rel="canonical">` tag anywhere in the file (set in page.tsx, not here)
- [ ] No `<link rel="alternate" hreflang>` tag anywhere in the file (set in page.tsx, not here)
- [ ] Domain is `www.mayankdigitallabs.in` everywhere (OG tags, JSON-LD, breadcrumb)
- [ ] No mention of `mayankdigitallab.vercel.app` or `mcpdigital.in`
- [ ] Author/Publisher: `Mayank Digital Labs`
- [ ] `datePublished` and `dateModified` = today in ISO 8601
- [ ] Slug in all URLs matches actual file name
- [ ] `wordCount` in JSON-LD = actual word count (not placeholder)
- [ ] Meta description = 150–158 characters
- [ ] AEO answer block present after first H2
- [ ] Word count: technical blogs ≥1200 words, city pages ≥600 words

**File 2 — `app/blog/[slug]/page.tsx`**
- [ ] `metadata` export exists
- [ ] Canonical = `www.mayankdigitallabs.in/blog/[slug]`
- [ ] `og:url` matches canonical
- [ ] `metadata.title` ≤ 38 characters (layout adds " | Mayank Digital Labs" = 22 chars → rendered ≤60)
- [ ] `metadata.title` does NOT contain "— Mayank Digital Labs" or "| Mayank Digital Labs" (double-branding!)
- [ ] `openGraph.title` ≤ 60 characters (og:title has no template, used as-is for social sharing)
- [ ] Description 150–158 characters
- [ ] No `robots: { index: false }` — public pages must be indexable

**File 3 — `data/blogs.ts`**
- [ ] New entry added to `blogPosts` array
- [ ] `published: true`
- [ ] `slug` matches folder name and HTML file name exactly
- [ ] `date` = today in `YYYY-MM-DD`

**After push — 4 mandatory steps:**
1. Open live URL → View Page Source → confirm canonical = `www.mayankdigitallabs.in`
2. GSC → URL Inspection → Request Indexing
3. `search.google.com/test/rich-results` → confirm JSON-LD zero errors
4. Share blog URL in 2–3 relevant Reddit posts or Quora answers same day

---

### 10. Deploy After Every Blog (MANDATORY)

```bash
git add data/[blog-slug].html app/blog/[blog-slug]/page.tsx data/blogs.ts
git commit -m "Add [blog title]: SEO optimized, all sections complete"
git push origin main
```

Vercel auto-deploys in ~1–2 minutes.

### 11. Save HTML File Locally (MANDATORY)

```bash
node -e "require('fs').copyFileSync('data/[blog-slug].html', 'C:/Users/Lenovo/Music/[blog-slug].html')"
```

---

### 12. Off-Page SEO — Backlink Status

| Source | Priority | Status | Notes |
|---|---|---|---|
| **Google Business Profile** | 🔴 Critical | ✅ DONE | Website URL added |
| **Clutch.co** | 🟠 High | ✅ DONE | Agency listing live |
| **LinkedIn Company Page** | 🔴 Critical | ✅ DONE | Listing created |
| **GoodFirms.co** | 🟠 High | ✅ DONE | Listing created |
| **JustDial** | 🟡 Medium | ✅ DONE | Listing created |
| **Sulekha** | 🟡 Medium | ✅ DONE | Listing created |
| **IndiaMART** | 🟡 Medium | ✅ DONE | Listing created |

---

### 13. Recommended Blog Topics

Add new topics here as identified. All previously listed topics have been published.

---

*V6 FINAL — 2026-06-05 | Domain: www.mayankdigitallabs.in | Brand: Mayank Digital Labs*
*Sources: Google Search Console docs · Google Search Status Dashboard ·
March 2026 Core Update Analysis · GSC Impression Bug Report (ALM Corp, April 2026) ·
CTR Studies (Backlinko + Advanced Web Ranking 2024–2025)*