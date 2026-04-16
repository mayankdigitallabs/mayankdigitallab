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
- `<meta name="description">` — 150–160 chars, compelling, includes keyword
- `<meta name="keywords">` — 8–12 comma-separated keywords
- Canonical URL tag
- Open Graph tags: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:locale`
- Twitter Card tags: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`

### 4a. Complete JSON-LD Schema Block (MANDATORY — paste into every blog)
Place this full block at the top of the HTML file, before the breadcrumb HTML:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://mayankdigitallab.vercel.app/blog/[slug]#article",
      "headline": "[Full Blog Title — exact match to H1]",
      "description": "[Meta description — 150–160 chars]",
      "image": {
        "@type": "ImageObject",
        "url": "https://images.pexels.com/photos/[id]/pexels-photo-[id].jpeg?auto=compress&cs=tinysrgb&w=1200",
        "width": 1200,
        "height": 630
      },
      "author": {
        "@type": "Organization",
        "name": "Mayank Digital Lab",
        "url": "https://mayankdigitallab.vercel.app"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Mayank Digital Lab",
        "logo": {
          "@type": "ImageObject",
          "url": "https://mayankdigitallab.vercel.app/logo.svg"
        }
      },
      "datePublished": "2026-04-09T08:00:00+00:00",
      "dateModified": "2026-04-09T08:00:00+00:00",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://mayankdigitallab.vercel.app/blog/[slug]"
      },
      "inLanguage": "en",
      "wordCount": 1500,
      "timeRequired": "PT8M",
      "articleSection": "[Category — e.g. SEO, AI & Automation, Web Development]",
      "keywords": ["keyword1", "keyword2", "keyword3"]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://mayankdigitallab.vercel.app/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://mayankdigitallab.vercel.app/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "[Blog Title Short]",
          "item": "https://mayankdigitallab.vercel.app/blog/[slug]"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is [main keyword]?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Plain English answer, under 50 words."
          }
        },
        {
          "@type": "Question",
          "name": "How does [main keyword] work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Simple step-by-step answer."
          }
        },
        {
          "@type": "Question",
          "name": "Is [main keyword] free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Answer about pricing / free options."
          }
        },
        {
          "@type": "Question",
          "name": "Who should use [main keyword]?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Target audience description."
          }
        }
      ]
    }
  ]
}
</script>
```

**Fill in for every blog:**
- `[slug]` → URL slug (e.g. `what-is-vibe-coding-2026`)
- `[Full Blog Title]` → exact H1 title
- `[id]` → Pexels photo ID
- `datePublished` + `dateModified` → today's date in ISO 8601
- `wordCount` → actual word count
- `timeRequired` → `PT5M` = 5 min, `PT8M` = 8 min, `PT12M` = 12 min
- `articleSection` → match the blog category
- `keywords` → same as meta keywords array

### 4b. Breadcrumb HTML Markup (MANDATORY — place right after JSON-LD block)
Every blog must show a visible breadcrumb navigation at the top of the content:

```html
<!-- ══ BREADCRUMB ══ -->
<nav class="mdl-breadcrumb" aria-label="Breadcrumb">
  <a href="/">Home</a>
  <span aria-hidden="true"> › </span>
  <a href="/blog">Blog</a>
  <span aria-hidden="true"> › </span>
  <span>[Blog Title Short — current page]</span>
</nav>
```

Add this CSS in the blog `<style>` block:
```css
.mdl-breadcrumb {
  max-width: 820px;
  margin: 20px auto 0;
  padding: 0 24px;
  font-family: 'DM Mono', monospace;
  font-size: 12px;
  color: #72665a;
  letter-spacing: 0.5px;
}
.mdl-breadcrumb a {
  color: #d4820a;
  text-decoration: none;
}
.mdl-breadcrumb a:hover {
  text-decoration: underline;
}
.mdl-breadcrumb span[aria-hidden] {
  margin: 0 6px;
  opacity: 0.5;
}
```

**Rules:**
- Always 3 levels: Home › Blog › [Current Page Title]
- Current page (last item) is NOT a link — it's just text
- `aria-label="Breadcrumb"` on `<nav>` for accessibility
- Breadcrumb matches the `BreadcrumbList` JSON-LD exactly

### 5. Global SEO (to get traffic from worldwide — MANDATORY)
Every blog must target a global audience, not just India or any single region:

- **`lang="en"`** on the wrapping article element (signals English to all global crawlers)
- **hreflang `x-default`** meta tag — tells Google this page targets all English speakers globally
  ```html
  <link rel="alternate" hreflang="x-default" href="https://mayankdigitallab.vercel.app/blog/[slug]" />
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

### 6a. Slug Rule (MANDATORY)
The URL slug must follow these rules — Google reads slugs as ranking signals:

```
✅ CORRECT: what-is-vibe-coding-guide-2026
✅ CORRECT: n8n-vs-zapier-comparison-2026
❌ WRONG:   whatIsVibeCoding (no camelCase)
❌ WRONG:   what-is-vibe-coding-a-complete-guide-for-beginners-in-2026 (too long)
❌ WRONG:   blog-post-1 (no keyword)
```

- Use lowercase letters and hyphens only — no underscores, no spaces
- Include exact main keyword in the slug
- Keep slug under 60 characters
- Include year at the end: `-2026`
- No stop words: remove "a", "an", "the", "and", "or", "but", "in", "on", "at"

### 6b-i. Exact Keyword Title Rule (CRITICAL for fast ranking)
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

### 6b-ii. CTR Title Formula (More Clicks = Higher Rankings)
A high CTR (Click-Through Rate) tells Google your result is popular → rankings go up automatically.

**The Formula:**
```
[Main Keyword] + [Power Word] + [Number or Year] + [Benefit or Curiosity Hook]
```

**Power Words that boost clicks:**
| Category | Words to Use |
|---|---|
| Speed | Fast, Quick, In 5 Minutes, Instantly |
| Easy | Simple, Beginner-Friendly, Step-by-Step, No Experience Needed |
| Value | Free, Without Paying, Best Free |
| Trust | Proven, Works in 2026, Expert, Real |
| Curiosity | You Didn't Know, Most People Miss, Secret, Hidden |
| Size | Complete, Ultimate, Full, Everything You Need |

**Title Templates that always get high CTR:**
```
✅ What is [Keyword]? Complete Beginner's Guide (2026)
✅ [Keyword] Explained in 5 Minutes — With Real Examples
✅ [Tool A] vs [Tool B]: Which One is Better in 2026?
✅ How to [Keyword] Step-by-Step (Even If You're a Beginner)
✅ 7 Best [Keyword] Tools in 2026 — Free & Paid
✅ [Keyword]: What It Is, How It Works, and Why It Matters
```

**Bracket trick — adds extra info without making title long:**
```
✅ What is Vibe Coding? Beginner's Guide 2026 [With Examples]
✅ n8n vs Zapier: Full Comparison 2026 [Free Tool Included]
```

**Rules:**
- Always include a number if possible (numbers increase CTR by 36%)
- Keep meta title under 60 characters — Google cuts it off after that
- Never use ALL CAPS — it looks spammy and reduces trust
- Test: read your title out loud — if it sounds boring, rewrite it

### 6b. Featured Snippet Optimization (Win Position 0 on Google)
Google shows "featured snippets" — the answer box at the very top. Every blog must be structured to win it:

**For "What is X" blogs:**
```html
<p><strong>[Main Keyword]</strong> is [one clear sentence definition in under 50 words].</p>
```
Place this in the first paragraph, immediately after H1.

**For "How to" blogs — use numbered steps:**
```html
<ol>
  <li><strong>Step 1:</strong> Do this first...</li>
  <li><strong>Step 2:</strong> Then do this...</li>
</ol>
```

**For "vs" comparison blogs — use a table:**
```html
<table>
  <tr><th>Feature</th><th>Tool A</th><th>Tool B</th></tr>
  <tr><td>Price</td><td>Free</td><td>$20/month</td></tr>
</table>
```

**For "Best X" or list blogs — use a bullet list with bolded answers:**
```html
<ul>
  <li><strong>Best for beginners:</strong> Tool A — because...</li>
</ul>
```

- Always include a direct answer in the first 100 words
- Use exact question phrases as H2/H3 headings (e.g. "What is Vibe Coding?", "How does Vibe Coding work?")
- These match exactly what people type in Google → higher chance of snippet

### 6b-ii. Internal Linking Strategy (MANDATORY)
Every blog must include exactly:
- **2–3 links to other MCP blog posts** — use relevant anchor text with keywords
- **1 link to homepage or a service page** (e.g. `/services`, `/ai-agent-automation-services`, `/`)

Current blogs to link to:
- `/blog/complete-seo-guide-2026` — for SEO-related topics
- `/blog/n8n-vs-make-vs-zapier-complete-guide-2026` — for automation topics
- `/blog/what-is-mcp-model-context-protocol` — for AI/MCP topics
- `/blog/ai-dealer-intelligence-system` — for B2B/AI topics

### 6c. First 100 Words Rule (Strict)
The first 100 words of every blog are the most important — Google reads them first.

**Must include ALL of these in the first 100 words:**
1. ✅ Exact main keyword (word-for-word, not paraphrased)
2. ✅ One-sentence definition of the topic (plain English, under 50 words)
3. ✅ Why it matters / who it helps (1 sentence)
4. ✅ What the reader will learn (1 sentence promise)

**Example (topic: "What is Vibe Coding"):**
> Vibe Coding is a new way of writing software where you describe what you want in plain English, and AI writes the code for you. It helps non-developers build real apps without learning programming. In this guide, you will learn what vibe coding is, how it works, and the best tools to start today.

- No filler phrases like "In today's fast-paced world..." or "Have you ever wondered..."
- Start strong — first sentence must contain the keyword
- Do NOT bury the definition in paragraph 3

### 6d. Image SEO Rule (MANDATORY)
Every image in the blog must be fully SEO-optimized — Google Images is a free traffic source:

```html
<img
  src="https://images.pexels.com/photos/[id]/pexels-photo-[id].jpeg?auto=compress&cs=tinysrgb&w=1200"
  alt="[main keyword] — [what the image shows, 5–10 words]"
  width="1200"
  height="630"
  loading="lazy"
/>
```

**Rules:**
- `alt` text MUST include the main keyword + a short description
  - ✅ `alt="what is vibe coding — developer using AI to write code"`
  - ❌ `alt="image1"` or `alt="photo"` or blank
- Always use Pexels images with `?auto=compress&cs=tinysrgb&w=1200` for fast loading
- Hero image: `loading="eager"` (above the fold, load immediately)
- All other images: `loading="lazy"`
- Add a caption below every image using a `<figcaption>` or styled `<p class="img-caption">`
- Never use images wider than 1200px

### 6e. Content Uniqueness Rule (No AI-Sounding Content)
Google penalises generic, repetitive, AI-sounding content. Every blog must feel original:

**Banned phrases — never use these:**
- "In today's fast-paced world..."
- "In this comprehensive guide..."
- "Whether you're a beginner or expert..."
- "Let's dive in"
- "It's worth noting that..."
- "As we can see..."
- "In conclusion, it is clear that..."

**What to do instead:**
- Start with a surprising fact, a question, or a bold statement
  - ✅ "Most people think you need to know Python to build an app. You don't anymore."
  - ✅ "Google processed 8.5 billion searches today. Here's how to get your share."
- Write like you're explaining to a friend — casual but knowledgeable
- Add your own opinion or recommendation at least once per blog
- Include 1 unique insight or data point not commonly found (cite it)
- Vary sentence length — mix short punchy sentences with slightly longer ones

### 6e-i. FAQ Schema Rule (Get Rich Results on Google — MANDATORY)
Every blog must have a FAQ section with proper JSON-LD schema — this gives you extra space in Google search results (people also ask + expandable answers).

**FAQ Section HTML (place before References section):**
```html
<section class="mdl-faq">
  <h2>Frequently Asked Questions</h2>
  <div class="mdl-faq-item">
    <h3>Question 1 — use exact Google search phrase?</h3>
    <p>Direct answer in 2–3 sentences. Plain English. No jargon.</p>
  </div>
  <div class="mdl-faq-item">
    <h3>Question 2?</h3>
    <p>Answer...</p>
  </div>
</section>
```

**FAQ JSON-LD Schema (add inside existing JSON-LD `@graph` array):**
```json
{
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is [main keyword]?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Direct answer in plain English, under 50 words."
      }
    },
    {
      "@type": "Question",
      "name": "How does [main keyword] work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Simple explanation..."
      }
    }
  ]
}
```

**FAQ Question Rules:**
- Write questions EXACTLY as people type them in Google (use Google's "People Also Ask" for ideas)
- Minimum 4 questions, maximum 6
- Questions must cover: What is it? How does it work? Is it free? Who should use it? What are alternatives?
- Each answer: 40–80 words — short enough for featured snippets, long enough to be useful
- Never repeat the same info already in the blog body

### 6e-ii. Content Refresh Rule (Keep Rankings Alive Long-Term)
Old blogs lose rankings over time if not updated. Google rewards fresh, updated content.

**When to refresh a blog:**
- Every 3 months — update date, add new info, check broken links
- When a new tool/version is released that's relevant to the blog topic
- When the blog drops from page 1 to page 2 in Google Search Console

**What to update during a refresh:**
1. ✅ Change `dateModified` in JSON-LD to today's date (ISO 8601)
2. ✅ Update year in title if needed (2025 → 2026)
3. ✅ Add 1–2 new paragraphs with latest information
4. ✅ Replace outdated stats or tool prices
5. ✅ Add new FAQ questions based on current Google searches
6. ✅ Update internal links — add any new blogs published since last refresh
7. ✅ Check all external links still work (fix any 404s)

**After refreshing — do all 3 steps automatically:**
- Commit with message: `"Refresh [blog title]: updated date, added [what was added]"`
- Push to GitHub → Vercel redeploys
- Save updated HTML to `C:\Users\Lenovo\Music\`

**Pro tip:** Refreshing an old blog is 5x faster than writing a new one and can recover lost rankings within 7–14 days.

### 6f. Publishing Speed Rule
- **Minimum 1 blog per day** — publishing frequency is the biggest ranking factor
- Never delay publishing — push to GitHub immediately after each blog is done
- Speed of indexing depends on publishing frequency: more blogs = faster Google trust

### 6g. Writing Clarity Rule — "Child to Elder" Standard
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

### 6h. Visual Aids — Images, Roadmaps & Diagrams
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

### 6i. References Section (MANDATORY)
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

### 6j. Company CTA Section — Mayank Digital Lab (MANDATORY, LAST SECTION)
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
.mdl-cta-btn { display: inline-block; background: #d4820a; color: #fff !important; font-weight: 700; padding: 14px 32px; border-radius: 6px; text-decoration: none !important; font-size: 15px; margin-bottom: 14px; }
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

### 8a. Blog Cover Image Rule — UNIQUE image per blog (MANDATORY)

Every blog MUST have its own unique, topic-relevant cover image. Two blogs can NEVER share the same Pexels photo ID.

**Why this matters:** The blog listing page (`/blog`) shows card thumbnails for every post. If two blogs use the same image, the grid looks broken and unprofessional. Google Images also de-duplicates identical images, reducing traffic.

**Step 1 — Choose the right image BEFORE writing the blog:**
- Search Pexels for a keyword matching the blog topic (e.g. "DevOps pipeline", "AI chatbot", "cloud security lock", "coding laptop")
- Pick an image that is **visually different** from all images already in use (listed below)
- Use the same Pexels photo ID for both the HTML hero image AND the blog card

**Step 2 — Add the image to the blog HTML:**
- Use the chosen Pexels ID in the hero `<img>` tag inside `data/[slug].html`
- Also use it in `og:image`, JSON-LD, and `page.tsx` `openGraph.images`

**Step 3 — Register the cover in `components/BlogClient.tsx`:**
After every new blog, add a line to the `coverImages` map:
```ts
// One-line description of what the image shows — topic relevance
"your-new-blog-slug":
  "https://images.pexels.com/photos/[ID]/pexels-photo-[ID].jpeg?auto=compress&cs=tinysrgb&w=800",
```
**NEVER publish a blog without adding its entry here.** Any slug missing from `coverImages` falls through to the generic `DEFAULT_COVER`, making it look identical to other unregistered blogs.

**Current cover image registry (DO NOT reuse these IDs):**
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
| best-ide-code-editors-complete-guide-2026 | 546819 | Developer writing code on screen |

**Update this table every time you add a new blog.**

### 9. Next.js Integration — 3 Files Required Per Blog (MANDATORY)

Every new blog requires exactly 3 files. Do all 3 automatically:

**File 1 — HTML content:** `data/[slug].html`
The full blog HTML fragment (no html/head/body tags).

**File 2 — Page route:** `app/blog/[slug]/page.tsx`
Always use this exact pattern (copy for every new blog):
```tsx
import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Full Blog Title Here — Mayank Digital Lab",
  description: "150–160 char meta description with primary keyword.",
  alternates: {
    canonical: "https://mayankdigitallab.vercel.app/blog/[slug]",
  },
  openGraph: {
    title: "Full Blog Title Here",
    description: "150–160 char meta description with primary keyword.",
    url: "https://mayankdigitallab.vercel.app/blog/[slug]",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/[id]/pexels-photo-[id].jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Blog title keyword description",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Full Blog Title Here",
    description: "150–160 char meta description.",
    images: ["https://images.pexels.com/photos/[id]/pexels-photo-[id].jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogSlugPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "[slug].html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
```

Fill in for every blog: `[slug]`, `[id]` (Pexels photo ID), title, description.
**Never skip `generateMetadata`** — a page.tsx without it is invisible to Google (no `<title>`, no canonical, no og tags in `<head>`).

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

### 9a. generateMetadata Rule — MANDATORY for Every Blog page.tsx

Every `app/blog/[slug]/page.tsx` MUST export a `generateMetadata` function or a `metadata` const. Never create a page.tsx with only `dangerouslySetInnerHTML` — without `generateMetadata`, Next.js never writes `<title>`, `<link rel="canonical">`, or any `<meta og:*>` tags into the HTML `<head>`. Google sees blank metadata and will not confidently index the page.

### 9b. Domain Consistency Rule — MANDATORY, Check Before Every Push

The **only allowed domain** across the entire site is: `mayankdigitallab.vercel.app`

Never use `mcpdigital.in`, `mcpdigital.com`, or any other domain anywhere in blog files. Before every `git push`, do a find-and-replace search in your editor for `mcpdigital` — if any result appears, fix it before pushing.

Every blog HTML file must use `mayankdigitallab.vercel.app` in ALL of these locations:
- ✅ `<link rel="canonical" href="https://mayankdigitallab.vercel.app/blog/[slug]" />`
- ✅ `<meta property="og:url" content="https://mayankdigitallab.vercel.app/blog/[slug]" />`
- ✅ JSON-LD `"@id": "https://mayankdigitallab.vercel.app/blog/[slug]#article"`
- ✅ JSON-LD `"mainEntityOfPage": "https://mayankdigitallab.vercel.app/blog/[slug]"`
- ✅ JSON-LD `"author.url": "https://mayankdigitallab.vercel.app"`
- ✅ JSON-LD `"publisher.name": "Mayank Digital Lab"`
- ✅ JSON-LD breadcrumb `"item"` URLs — all 3 levels
- ✅ `hreflang href="https://mayankdigitallab.vercel.app/blog/[slug]"`

Two different domains on the same site causes Google to split ranking signals and stall indexing entirely.

### 9c. Pre-Push 3-File Verification Checklist (MANDATORY)

Before every `git push`, verify all 3 files are correct. Do not push until all boxes are checked:

**File 1 — `data/[slug].html`**
- [ ] Domain is `mayankdigitallab.vercel.app` in canonical, og:url, JSON-LD, breadcrumbs, hreflang
- [ ] No mention of `mcpdigital.in` anywhere — search the file before pushing
- [ ] Author name is `Mayank Digital Lab` in JSON-LD (not "MCP Digital" or any other name)
- [ ] `datePublished` and `dateModified` are set to today's date in ISO 8601 format
- [ ] Slug in all URLs matches the actual file name exactly

**File 2 — `app/blog/[slug]/page.tsx`**
- [ ] `generateMetadata` export exists — not just the default page function
- [ ] Canonical URL in metadata says `mayankdigitallab.vercel.app/blog/[slug]`
- [ ] `og:url` matches canonical exactly
- [ ] Title is under 60 characters
- [ ] Description is 150–160 characters

**File 3 — `data/blogs.ts`**
- [ ] New entry added to `blogPosts` array
- [ ] `published: true` is set
- [ ] `slug` matches the folder name and HTML file name exactly
- [ ] `date` is today in `YYYY-MM-DD` format

**After push — always do these 3 steps:**
1. Open the live blog URL → right-click → View Page Source → confirm canonical says `mayankdigitallab.vercel.app`
2. Go to Search Console → URL Inspection → paste URL → click "Request Indexing"
3. Go to `search.google.com/test/rich-results` → paste URL → confirm JSON-LD has zero errors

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

---

## 12. Off-Page SEO — Backlink Checklist (One-Time Setup)

Do these once to build high-authority backlinks. Each gives a dofollow link that Google trusts.
Once completed, update `data/site.ts` with the real profile URLs.

| Source | Priority | Status | Action |
|---|---|---|---|
| **Google Business Profile** | 🔴 Critical | ❌ Pending | business.google.com → create profile → add website URL |
| **LinkedIn Company Page** | 🔴 Critical | ❌ Pending | linkedin.com/company → create page → add website URL → connect 50+ people |
| **Clutch.co** | 🟠 High | ❌ Pending | clutch.co → free agency listing → add website URL (high-DA dofollow) |
| **GoodFirms.co** | 🟠 High | ❌ Pending | goodfirms.co → free agency listing → high-DA backlink Google trusts |
| **JustDial** | 🟡 Medium | ❌ Pending | justdial.com → list agency → add website URL |
| **Sulekha** | 🟡 Medium | ❌ Pending | sulekha.com → list agency → add website URL |
| **IndiaMART** | 🟡 Medium | ❌ Pending | indiamart.com → list agency → add website URL |

**After completing each listing:**
1. Get the real profile URL (e.g. `https://linkedin.com/company/mayankdigitallab`)
2. Update `data/site.ts` → `socialLinks` array with the correct URLs
3. Commit and push — Vercel deploys automatically

**Why this matters:** Each of these platforms has a Domain Authority (DA) of 70–90+. A backlink from any of them tells Google your site is trusted — which boosts ALL your blog rankings, not just one page.
