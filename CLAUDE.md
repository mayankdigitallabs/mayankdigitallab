# Blog Standards V7 — Mayank Digital Labs

**Site:** https://www.mayankdigitallabs.in
**Owner:** Mayank Kumar Prajapati
**Stack:** Next.js + TypeScript + Tailwind (App Router, SSG)
**Last Updated:** 2026-06-06

---

## CRITICAL RULES (read first)

1. `metadata.title` in page.tsx ≤ 38 chars. Layout adds " | Mayank Digital Labs" (+22). Rendered ≤ 60.
2. Never put "— Mayank Digital Labs" or "| Mayank Digital Labs" in `metadata.title`.
3. Meta description: 150–158 chars. First 120 chars must complete a thought.
4. HTML files in `/data/` are fragments. No `<!DOCTYPE>`, `<html>`, `<head>`, `<body>`, `<meta>`, `<link rel=canonical>`, `<link rel=alternate hreflang>`.
5. Canonical, OG, Twitter, hreflang go ONLY in page.tsx `metadata` export.
6. Author in JSON-LD: `@type: Person`, name: "Mayank Kumar Prajapati".
7. Domain: `www.mayankdigitallabs.in` only. Never `mayankdigitallab.vercel.app` or `mcpdigital.in`.
8. Never block `/_next/` in robots.txt.
9. Never add `robots: { index: false }` to public pages.
10. No em dashes (—) anywhere.

---

## SLUG RULES

**Golden format: `[service]-[city]-[content-type]`**

Every new blog slug must follow this pattern. Drop the city segment only when the topic is genuinely global (tool reviews, AI explainers).

```
✅ seo-agency-delhi-guide
✅ google-ads-agency-noida-buyers-guide
✅ meta-ads-agency-ghaziabad-guide
✅ ai-automation-agency-delhi-ncr
✅ website-development-company-gurugram
✅ digital-marketing-agency-gurugram-buyers-guide
```

Other rules:
- Lowercase + hyphens only
- Under 60 characters
- No camelCase, no stop words
- Evergreen content: NO year in slug
- Yearly content (annual reports, predictions): year IN slug

```
✅ /blog/seo-trends-2026          (yearly content)
✅ /blog/state-of-ai-india-2026   (yearly content)
❌ /blog/whatIsZohoCRM
❌ /blog/zoho-crm-automation-small-business-2026   (evergreen with year)
```

**Where "2026" goes:**

| Slot | Year goes here? |
|---|---|
| H1 title | ✅ Yes |
| `metadata.title` | ✅ Yes |
| Meta description | ✅ Yes |
| FAQ schema | ✅ Yes |
| JSON-LD dates | ✅ Yes |
| AEO answer block | ✅ Yes |
| Body content | ✅ Yes |
| Slug / URL (evergreen) | ❌ No |
| Slug / URL (yearly content) | ✅ Yes |
| Canonical / og:url | Matches slug |

---

## TITLE RULES

| Field | Max Length | Notes |
|---|---|---|
| `metadata.title` in page.tsx | 38 chars (35 if wide chars: M, W, capitals) | Layout adds brand |
| `openGraph.title` | 60 chars | No layout template |
| H1 | Flexible, fully descriptive | Match keyword |

```
✅ "Zoho CRM Automation 2026"           (24)
✅ "Salesforce vs Zoho CRM 2026"        (27)
✅ "AI Marketing Automation SMBs 2026"  (33)
❌ "Zoho CRM Automation for Small Business 2026"  (43)
❌ "Claude Agent SDK Guide 2026 — Mayank Digital Labs"  (double brand)
```

**CTR title formulas:**
```
What is [Keyword]? Complete Beginner's Guide (2026)
[Keyword] Explained in 5 Minutes — With Real Examples
[Tool A] vs [Tool B]: Which One is Better in 2026?
How to [Keyword] Step-by-Step (Even If You're a Beginner)
7 Best [Keyword] Tools in 2026 — Free & Paid
```

**Add "India" in title when:** pricing, local services, agency, cost, hiring
**Don't add "India" when:** global tools, software, AI, comparisons

---

## META DESCRIPTION RULES

- Length: 150–158 chars exactly
- First 120 chars complete a thought (mobile cutoff)
- Last 30–38 chars = desktop bonus
- Formula: `[Main keyword] + [Specific benefit/number] + [Action word] + [Year]`
- Unique per page (no template + city-name swap)
- Use the LONGEST possible dynamic value when testing templates

```
✅ "Compare 7 best IDEs of 2026 — VS Code, JetBrains, Neovim. Find which saves you the most time. | Free & paid options inside."
❌ "Complete guide to IDE and code editors for developers in 2026."
```

---

## WORD COUNT

**Target: 1800–2200 words per blog (uniform standard across all types).**

Measured as article body only — excludes Company CTA, Author Bio, and FAQ boilerplate. Applies to technical, AI/tool, comparison, city, and pillar blogs alike.

**If a blog is already over 2200 words, leave it alone.** Don't trim, don't rewrite to fit the band. The cap is for new blogs; existing longer blogs stay as-is.

**City tier reference:**
- T1: Mumbai, Bangalore, Chennai, Hyderabad, Kolkata, Pune, Ahmedabad
- T2: Jaipur, Chandigarh, Indore, Kanpur, Lucknow, Surat, Coimbatore
- T3: Bhopal, Gwalior, Bareilly, Aligarh, Moradabad, Jhansi
- T4: Manali, Akola, Solapur, Dhule, Shimla, Dehradun, Sagar, Ratlam

---

## STRUCTURE ORDER

Every blog HTML file:
1. Google Fonts preconnect + link
2. `<style>` block
3. JSON-LD `<script>` block
4. `<nav class="mdl-breadcrumb">`
5. Hero image
6. H1
7. Meta bar (`mdl-meta-bar` — author + last reviewed + read time)
8. Table of contents (optional)
9. Intro paragraph
10. First H2
11. AEO answer block (`mdl-aeo-answer`)
12. Body sections
13. References section
14. Company CTA (`mdl-company-cta`)
15. Author bio (`mdl-author-box`)
16. FAQ section (`mdl-faq`)

---

## FIRST 100 WORDS RULE

Must contain:
- Exact main keyword
- One-sentence definition (under 50 words)
- Why it matters / who it helps
- What the reader will learn

---

## JSON-LD SCHEMA (MANDATORY)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://www.mayankdigitallabs.in/blog/[slug]#article",
      "headline": "[Full H1 — exact match]",
      "description": "[150–158 char meta description]",
      "image": {
        "@type": "ImageObject",
        "url": "https://images.pexels.com/photos/[id]/pexels-photo-[id].jpeg?auto=compress&cs=tinysrgb&w=1200",
        "width": 1200,
        "height": 630
      },
      "author": {
        "@type": "Person",
        "name": "Mayank Kumar Prajapati",
        "url": "https://www.mayankdigitallabs.in/about",
        "jobTitle": "Founder, Mayank Digital Labs",
        "sameAs": ["https://www.linkedin.com/company/mayankdigital-lab-6847b6401/"]
      },
      "publisher": {
        "@type": "Organization",
        "name": "Mayank Digital Labs",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.mayankdigitallabs.in/mayank-digital-labs-logo.svg"
        }
      },
      "datePublished": "YYYY-MM-DDTHH:MM:SS+00:00",
      "dateModified": "YYYY-MM-DDTHH:MM:SS+00:00",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.mayankdigitallabs.in/blog/[slug]"
      },
      "inLanguage": "en",
      "wordCount": [actual count],
      "timeRequired": "PT[N]M",
      "articleSection": "[Category]",
      "keywords": ["k1", "k2", "k3"]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mayankdigitallabs.in/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.mayankdigitallabs.in/blog" },
        { "@type": "ListItem", "position": 3, "name": "[Short Title]", "item": "https://www.mayankdigitallabs.in/blog/[slug]" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "[Question 1]?", "acceptedAnswer": { "@type": "Answer", "text": "[Answer]" } }
      ]
    }
  ]
}
</script>
```

`timeRequired` mapping: 250 words = 1 min (PT5M, PT8M, PT12M, etc.)

**JSON-LD must live inside `data/[slug].html`** as a `<script type="application/ld+json">` block, per the FILE 1 structure order below — not generated inside `page.tsx` via a `jsonLd` object + `dangerouslySetInnerHTML`. A few older blogs (found: `seo-services-india-pricing-guide-2026`, since fixed) built it in `page.tsx` instead; move it into the HTML file when you touch one of these for consistency and so the standard grep-based audits (author schema, logo path, etc.) actually find it.

---

## BREADCRUMB

```html
<nav class="mdl-breadcrumb" aria-label="Breadcrumb">
  <a href="/">Home</a>
  <span aria-hidden="true"> › </span>
  <a href="/blog">Blog</a>
  <span aria-hidden="true"> › </span>
  <span>[Short Title]</span>
</nav>
```

```css
.mdl-breadcrumb { max-width: 820px; margin: 20px auto 0; padding: 0 24px; font-family: 'DM Mono', monospace; font-size: 12px; color: #72665a; letter-spacing: 0.5px; }
.mdl-breadcrumb a { color: #d4820a; text-decoration: none; }
.mdl-breadcrumb a:hover { text-decoration: underline; }
.mdl-breadcrumb span[aria-hidden] { margin: 0 6px; opacity: 0.5; }
```

---

## META BAR (under H1)

```html
<div class="mdl-meta-bar">
  <span class="mdl-meta-label">By</span>
  <a href="/about" class="mdl-meta-author">Mayank Kumar Prajapati</a>
  <span class="mdl-meta-sep">·</span>
  <span class="mdl-meta-label">Last reviewed</span>
  <time datetime="YYYY-MM-DD" class="mdl-meta-date">[Month D, YYYY]</time>
  <span class="mdl-meta-sep">·</span>
  <span class="mdl-meta-readtime">[N] min read</span>
</div>
```

```css
.mdl-meta-bar { max-width: 820px; margin: 12px auto 32px; padding: 0 24px; font-family: 'DM Mono', monospace; font-size: 12px; color: #72665a; letter-spacing: 0.3px; }
.mdl-meta-author { color: #d4820a; text-decoration: none; font-weight: 500; }
.mdl-meta-date { color: #1a1208; font-weight: 500; }
.mdl-meta-sep { margin: 0 8px; opacity: 0.5; }
```

---

## AEO ANSWER BLOCK (after first H2)

```html
<div class="mdl-aeo-answer">
  <p><strong>[Main Keyword]</strong> is [definition under 30 words]. [One sentence on why it matters].</p>
</div>
```

```css
.mdl-aeo-answer { background: #fff8ee; border-left: 4px solid #d4820a; padding: 16px 20px; margin: 24px 0; border-radius: 0 6px 6px 0; font-size: 16px; line-height: 1.7; color: #2a221a; }
```

Max 60 words. Plain English. Directly answers the main keyword query.

---

## COMPANY CTA

```html
<section class="mdl-company-cta">
  <div class="mdl-cta-inner">
    <span class="mdl-cta-tag">MAYANK DIGITAL LABS</span>
    <h2>Need Help with [Service]?</h2>
    <p>At <strong>Mayank Digital Labs</strong>, we help businesses worldwide grow faster with expert SEO, AI automation, Zoho CRM setup, web development, and digital marketing. Whether you're a startup or an established brand, we build systems that get results.</p>
    <div class="mdl-cta-services">
      <span>✅ SEO & Content Marketing</span>
      <span>✅ AI Automation & n8n Workflows</span>
      <span>✅ Zoho CRM & Salesforce Setup</span>
      <span>✅ Website Design & Development</span>
      <span>✅ Performance Marketing</span>
      <span>✅ WhatsApp & CRM Automation</span>
    </div>
    <a href="/contact#lead-form" class="mdl-cta-btn">Get a Free Strategy Call →</a>
    <p class="mdl-cta-sub">No commitment. Just a 30-minute call.</p>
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

---

## AUTHOR BIO BLOCK

```html
<section class="mdl-author-box">
  <img src="/mayank-digital-labs-logo.svg" alt="Mayank Kumar Prajapati — Founder, Mayank Digital Labs" width="80" height="80" loading="lazy" />
  <div class="mdl-author-content">
    <h4>Written by Mayank Kumar Prajapati</h4>
    <p class="mdl-author-title">Founder, Mayank Digital Labs</p>
    <p>7+ years building digital marketing systems for businesses across India and 12+ countries. I write about SEO, AI automation, and growth strategy I've personally tested with real clients.</p>
    <div class="mdl-author-links">
      <a href="https://www.linkedin.com/company/mayankdigital-lab-6847b6401/" target="_blank" rel="noopener">LinkedIn</a>
      <span aria-hidden="true">·</span>
      <a href="/about">About</a>
      <span aria-hidden="true">·</span>
      <a href="/contact">Get in touch</a>
    </div>
  </div>
</section>
```

```css
.mdl-author-box { display: flex; gap: 20px; align-items: flex-start; max-width: 820px; margin: 48px auto 32px; padding: 24px; background: #faf6ee; border: 1px solid #e8dfcd; border-radius: 8px; }
.mdl-author-box img { border-radius: 50%; flex-shrink: 0; }
.mdl-author-content h4 { font-family: 'Fraunces', serif; font-size: 17px; color: #1a1208; margin: 0 0 4px; }
.mdl-author-title { font-family: 'DM Mono', monospace; font-size: 11px; color: #d4820a; text-transform: uppercase; letter-spacing: 1.5px; margin: 0 0 12px; }
.mdl-author-content p { font-size: 14px; line-height: 1.6; color: #2a221a; margin: 0 0 12px; }
.mdl-author-links { font-family: 'DM Mono', monospace; font-size: 12px; color: #72665a; }
.mdl-author-links a { color: #d4820a; text-decoration: none; }
.mdl-author-links span { margin: 0 8px; opacity: 0.5; }
@media (max-width: 600px) { .mdl-author-box { flex-direction: column; align-items: center; text-align: center; } }
```

---

## FAQ SECTION

```html
<section class="mdl-faq">
  <h2>Frequently Asked Questions</h2>
  <div class="mdl-faq-item">
    <h3>[Question]?</h3>
    <p>[40–80 word answer]</p>
  </div>
</section>
```

- 4–6 questions
- 40–80 words per answer
- Copy EXACT questions from Google "People Also Ask"

---

## BANNED PHRASES

Never use:
- "In today's fast-paced world..."
- "In this comprehensive guide..."
- "Whether you're a beginner or expert..."
- "Let's dive in"
- "It's worth noting that..."
- "In conclusion, it is clear that..."
- "comprehensive guide"
- "ultimate guide"
- "everything you need to know"
- "in this article we will explore"
- "let's explore"
- "as we mentioned earlier"

Also avoid: "leverage", "utilize", "paradigm", "robust", "scalable".

---

## INTERNAL LINKING

Every blog: 2–3 blog links + 1 service page link.

**Blogs to link:**
- `/blog/complete-seo-guide-2026` — SEO topics
- `/blog/n8n-vs-make-vs-zapier-complete-guide-2026` — automation
- `/blog/what-is-mcp-model-context-protocol` — AI/MCP
- `/blog/ai-dealer-intelligence-system` — B2B/AI
- `/blog/best-web-developer-delhi-ncr-2026` — web dev

**Services to link:**
- `/ai-chatbot-crm-automation`
- `/ai-agent-automation-services`
- `/services`

---

## IMAGES

```html
<img
  src="https://images.pexels.com/photos/[ID]/pexels-photo-[ID].jpeg?auto=compress&cs=tinysrgb&w=1200"
  alt="[main keyword] — [5–10 word description]"
  width="1200"
  height="630"
  loading="lazy"
/>
```

- Hero: `loading="eager"`
- All others: `loading="lazy"`
- Always add `<figcaption>` below every image
- Verify Pexels ID loads before publishing
- Unique Pexels ID per blog — no reuse
- Registry stored in `components/BlogClient.tsx`. Check there before picking an ID.

---

## TYPOGRAPHY

| Font | Usage |
|---|---|
| Fraunces | Headings |
| Instrument Sans | Body |
| DM Mono | Tags, mono, code |

H1: `clamp(2rem, 5vw, 3.2rem)`. Scale down for H2/H3.

---

## BRAND COLORS

| Token | Hex |
|---|---|
| Primary orange | `#d4820a` |
| Dark brown | `#1a1208` |
| Cream | `#faf6ee` |
| Body text | `#2a221a` |
| Muted | `#72665a` |
| Border | `#e8dfcd` |

---

## FILE 1 — `data/[slug].html`

Fragment only. Order:
```
Google Fonts <link> tags
<style>
<script type="application/ld+json">
<nav class="mdl-breadcrumb">
<article lang="en" class="mdl-article">
  Hero image
  <h1>
  <div class="mdl-meta-bar">
  Intro
  <h2>
  <div class="mdl-aeo-answer">
  Body
  References
  <section class="mdl-company-cta">
  <section class="mdl-author-box">
  <section class="mdl-faq">
</article>
```

Forbidden in this file:
- `<!DOCTYPE>`, `<html>`, `<head>`, `<body>`
- `<meta>` of any kind
- `<link rel="canonical">`
- `<link rel="alternate" hreflang>`
- `<meta charset>`
- OG / Twitter tags

---

## FILE 2 — `app/blog/[slug]/page.tsx`

```tsx
import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "[≤38 chars, no brand]",
  description: "[150–158 chars, first 120 complete a thought]",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/[slug]",
  },
  openGraph: {
    title: "[≤60 chars descriptive title]",
    description: "[150–158 chars]",
    url: "https://www.mayankdigitallabs.in/blog/[slug]",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/[id]/pexels-photo-[id].jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "[alt text]",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "[≤60 chars]",
    description: "[150–158 chars]",
    images: ["https://images.pexels.com/photos/[id]/pexels-photo-[id].jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogSlugPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "[slug].html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
```

---

## FILE 3 — `data/blogs.ts`

```ts
{
  slug: "[slug]",
  title: "[Full Title]",
  description: "[150–158 char description]",
  date: "YYYY-MM-DD",
  category: "[Category]",
  readTime: "[N] min read",
  keywords: ["k1", "k2", "k3"],
  featured: false,
  published: true,
},
```

---

## PRE-PUSH CHECKLIST

**File 1 — `data/[slug].html`:**
- [ ] No `<!DOCTYPE>`, `<html>`, `<head>`, `<body>` tags
- [ ] No `<meta>` tags
- [ ] No `<link rel="canonical">` or `<link rel="alternate">`
- [ ] Domain = `www.mayankdigitallabs.in` everywhere
- [ ] Author in JSON-LD: Person, name "Mayank Kumar Prajapati"
- [ ] `datePublished` + `dateModified` = ISO 8601
- [ ] `wordCount` = actual count
- [ ] AEO block after first H2
- [ ] Meta bar with last reviewed date under H1
- [ ] Author bio block before FAQs
- [ ] Word count matches type/tier
- [ ] No banned phrases
- [ ] Hero image Pexels URL verified to load

**File 2 — `app/blog/[slug]/page.tsx`:**
- [ ] `metadata.title` ≤ 38 chars (≤35 if wide chars)
- [ ] `metadata.title` does NOT contain brand
- [ ] `openGraph.title` ≤ 60 chars
- [ ] Description = 150–158 chars
- [ ] First 120 chars of description complete a thought
- [ ] Canonical = `www.mayankdigitallabs.in/blog/[slug]`
- [ ] `og:url` matches canonical
- [ ] No `robots: { index: false }`

**File 3 — `data/blogs.ts`:**
- [ ] Entry added to `blogPosts` array
- [ ] `published: true`
- [ ] `slug` matches HTML file + folder name
- [ ] `date` = today, format `YYYY-MM-DD`
- [ ] Slug has no `-2026` unless content is genuinely yearly

**After push:**
1. View page source → confirm canonical = `www.mayankdigitallabs.in`
2. GSC → URL Inspection → Request Indexing
3. `search.google.com/test/rich-results` → zero errors
4. Confirm hero image loads on live page
5. Share URL on 2–3 Reddit/Quora posts same day

---

## DEPLOY

```bash
git add data/[slug].html app/blog/[slug]/page.tsx data/blogs.ts
git commit -m "Add [title]"
git push origin main
```

```bash
node -e "require('fs').copyFileSync('data/[slug].html', 'C:/Users/Mayank/Music/[slug].html')"
```

---

## KNOWN RECURRING BUGS (found during Aug 2026 low-read blog refresh pass)

A sitewide audit of ~200 non-city blogs found the same handful of bugs repeated across dozens of files, mostly from a batch of pages published 2026-04-21. Before writing or refreshing any blog, grep for these:

1. **`author` schema wrong.** 135 blogs had `"author": {"@type": "Organization", "name": "Mayank Digital Labs", ...}` instead of the required `Person` schema (CRITICAL RULE 6). Check: `grep -l '"@type": "Organization"' data/*.html` near an `"author"` key. Fixed sitewide 2026-08-05, but re-check on any new/old file before trusting it.
2. **Broken publisher logo path.** 15 blogs had `"logo": {"url": "https://www.mayankdigitallabs.in/logo.svg"}` — that file doesn't exist and 404s. The real asset is `/mayank-digital-labs-logo.svg`. Check: `grep -rl 'mayankdigitallabs.in/logo.svg' data/*.html`.
3. **Raw `<meta>` tags inside the HTML fragment.** A few files (`err-connection-closed-wordpress-fix-2026`, `agentic-ai-devops-guide-2026`) had `<meta name="robots">`, `<meta property="article:*">` etc. hardcoded at the top of `data/[slug].html` — forbidden by CRITICAL RULE 4. Check: `grep -rl '<meta ' data/*.html`.
4. **Stray CSS artifact `` }`n ``.** A find/replace error in a few files left a literal backtick-n inside a `<style>` block (e.g. `strong { color: #1a1208; }` n  .mdl-cta-inner...`), which silently breaks that CSS rule. Check: `` grep -rl '}`n' data/*.html ``.
5. **"MAYANK DIGITAL LAB" typo (missing "s").** Shows up both as the CTA `<span class="mdl-cta-tag">` (all caps, case-sensitive — a lowercase-first typo regex will miss it) and as `siteName: "Mayank Digital Lab"` in `page.tsx` OpenGraph blocks. Check both: `grep -rlE 'MAYANK DIGITAL LAB</span>' data/*.html` and `grep -rl 'siteName: "Mayank Digital Lab"' app/blog/*/page.tsx`.
6. **Thin stub content disguised as a full blog.** A handful of blogs (e.g. the original `seo-services-india-pricing-guide-2026`) were ~150-word placeholders with generic filler ("Prioritize outcome metrics...") instead of real numbers/structure, despite having a full `page.tsx` and being live and indexed. No easy grep for this — spot-check any blog under ~500 words in the article body.
7. **Some blogs generate JSON-LD inside `page.tsx`** (via a `jsonLd` object + `dangerouslySetInnerHTML`) instead of the standard pattern of putting the `<script type="application/ld+json">` block inside `data/[slug].html`. Prefer moving it into the HTML file when refreshing one of these for consistency with the rest of the site.

**Workflow note:** while git's own `git push`/`git fetch` over https are broken on this dev machine (`libcurl-4.dll` blocked by an Application Control policy), pushes were done via GitHub's REST API directly (blobs/trees/commits/refs) using the token from `git remote get-url origin`, bypassing git's HTTP transport. This means local git history can silently diverge from GitHub — worse, a concurrent session doing `git reset`/`git merge` can wipe **uncommitted** local edits that haven't been API-pushed yet. Lesson: push each file immediately after editing it, don't batch multiple edits before pushing.

---

## REFRESH RULE

Refresh any blog where impressions >= 200 and CTR < 0.5%:
1. Rewrite title (use CTR formula)
2. Rewrite meta description (150–158 chars)
3. Update `dateModified` in JSON-LD to today
4. Update visible "Last reviewed" date
5. Rewrite first 100 words
6. GSC → URL Inspection → Request Indexing

**Current priority queue:**

| Page | Status |
|---|---|
| /blog/notion-complete-guide-2026 | 🔴 0 clicks, 2,960 imp |
| /blog/best-ide-code-editors-complete-guide-2026 | 🔴 0.23% CTR, 4,816 imp |
| /blog/n8n-vs-make-vs-zapier-complete-guide-2026 | 🔴 0 clicks, 1,560 imp |
| /blog/docker-vs-xampp-vs-laragon-local-dev-2026 | 🟠 0.22% CTR, 1,811 imp |
| /blog/how-to-do-affiliate-marketing-with-hostinger-2026 | 🟠 0.08% CTR, 1,311 imp |
| /blog/n8n-mcp-guide-2026 | 🟡 0.19% CTR, 1,066 imp |
| /blog/claude-mcp-shopify-wordpress-connector-guide-2026 | 🟡 0.27% CTR, 751 imp |
| /blog/deploy-wordpress-vercel-guide-2026 | 🟡 0.67% CTR, 748 imp |

**Second signal — internal read counter (not GSC):** the site tracks real pageviews independently of Search Console, via `/api/views/[slug]` backed by Upstash Redis (see [lib/views.ts](../lib/views.ts), key `blog:views:{slug}`). This is what renders as the "N reads" eye-icon badge on `/blog` cards and on each post ([components/ViewCounter.tsx](../components/ViewCounter.tsx)). It measures actual visits, not search impressions, so it catches blogs GSC data might not flag (e.g. thin/stub content nobody reads even if it gets a few impressions). To pull current counts for every blog and sort by lowest-read: `POST https://www.mayankdigitallabs.in/api/views` with `{"slugs": [...]}` (public endpoint, no auth) returns `{"counts": {slug: n}}`. Cross-reference against `data/blogs.ts` `showInListing !== false` (excludes hidden city pages) and `date` (skip anything published in the last ~15 days — too new to have earned traffic yet) before treating a low count as a real problem.

---

## RANKING DROP RECOVERY

Drop confirmed? Check in order:

1. **Core update?** → status.search.google.com → wait 4–6 weeks, add original data + E-E-A-T signals
2. **Site change?** → Check noindex, canonical, robots.txt → fix → Request Indexing
3. **Competitor outranking?** → Audit their page → add missing sections + something unique
4. **Not indexed?** → URL Inspection → fix specific error
5. **Gradual decline?** → Check cannibalization first: `site:mayankdigitallabs.in [keyword]`

---

## MONTHLY AUDITS

- Run Screaming Frog
- Verify 10 random Pexels image URLs load
- Search `site:mayankdigitallabs.in [city]` for each city in sitemap — flag 2+ matches (cannibalization)
- GSC → find pages with impressions >= 200 + CTR < 0.5% → add to refresh queue
- Check backlinks count via GSC

---

## PUBLISHING CADENCE

| Type | Frequency |
|---|---|
| Technical / AI / Tool | 3–4 per week |
| City T3 + T4 | 2–3 per week |
| City T2 | 1 per week (service page format) |
| City T1 | Skip |

---

## DOMAIN RULE

Only `www.mayankdigitallabs.in`. Never:
- `mayankdigitallab.vercel.app`
- `mcpdigital.in`
- Any other domain

Must use correct domain in: canonical, og:url, JSON-LD `@id`, breadcrumb items, hreflang.

---

## OFF-PAGE STATUS

| Source | Status |
|---|---|
| Google Business Profile | ✅ (1 review — target 25 in 60 days) |
| LinkedIn | ✅ |
| Clutch.co | ✅ |
| GoodFirms | ✅ |
| JustDial | ✅ |
| Sulekha | ✅ |
| IndiaMART | ✅ |
| DesignRush | Pending |
| TopDevelopers | Pending |
| AgencySpotter | Pending |
| TradeIndia | Pending |
| MouthShut | Pending |
| YourStory guest post | Pending |
| Inc42 guest post | Pending |

---

## STRATEGIC DIRECTION

**Write more of:**
- "How much does SEO cost in [city]"
- "Best digital marketing strategies for [industry] in India"
- "Common mistakes [industry] make on Google Ads"
- Real client case studies with numbers
- "How to choose a digital marketing agency in [city]"

**Stop writing:**
- AI tutorials (Claude console, IDE editors, Docker, n8n) unless tied to client services
- Generic AI explainers (AI in agriculture, defense, etc.)
- T1 metro city pages in /blog/ format

---

## FULL SITE AUDIT STANDARD (added 2026-08-22, standing rule — apply every session)

Whenever asked to audit or fix "the blog" / "all posts": pull the latest Search Console Pages export, skip posts that are already ranking well (top ~10 position with real clicks) or clearly trending toward page 1 (improving position, meaningful impressions) — don't touch those. For every other post, check all of:

- **Thin/weak content** — word count vs the 1800-2200 target, does it actually cover the topic with specifics (numbers, steps, examples) or is it generic filler
- **On-page SEO** — `metadata.title` (≤38 chars, no brand), meta description (150-158 chars, first 120 complete a thought), canonical tag matches slug, OG/Twitter tags present and correct
- **Internal linking** — 2-3 blog links + 1 service page link present and relevant (see INTERNAL LINKING section)
- **AEO** — `mdl-aeo-answer` block present after first H2, ≤60 words, directly answers the main keyword
- **GEO / structured data** — JSON-LD Article + BreadcrumbList + FAQPage present and valid, author is `Person` (not `Organization`), publisher logo path correct (`/mayank-digital-labs-logo.svg`), dates in ISO 8601
- **Images** — hero (and any inline images) must actually match the post's topic. Never drop in a random/generic stock photo just to fill the slot — pick or verify an image that's topically relevant, unique (no reuse — check `components/BlogClient.tsx` registry), and confirmed loading before using it

Fix what's found, keep the site's existing standards (rest of this file) while doing it, and don't skip the image-relevance check even when it's not the specific bug being hunted for.
