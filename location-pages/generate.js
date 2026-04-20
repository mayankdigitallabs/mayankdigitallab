/**
 * Location Landing Page Generator
 * Mayank Digital Labs — https://www.mayankdigitallabs.in
 *
 * Usage:
 *   node generate.js
 *
 * Output:
 *   ./output/[slug]/index.html  (50 HTML files)
 *   ./output/sitemap-locations.xml
 *
 * No npm packages required — only Node.js built-ins (fs, path).
 */

const fs   = require('fs');
const path = require('path');

// ─── Load data ────────────────────────────────────────────────────────────────
const data     = JSON.parse(fs.readFileSync(path.join(__dirname, 'data.json'), 'utf8'));
const template = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');

// ─── Helpers ──────────────────────────────────────────────────────────────────
function slugify(str) {
  return str.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

function encode(str) {
  return encodeURIComponent(str);
}

// ─── Internal link selection (3 per page: 2 same-service diff-city, 1 same-city diff-service) ──
function getRelatedLinks(loc, svc) {
  const links = [];

  // Same service, 2 other cities
  const otherCities = data.locations.filter(l => l.citySlug !== loc.citySlug).slice(0, 2);
  for (const other of otherCities) {
    links.push({
      slug:  `${svc.slug}-${other.citySlug}`,
      city:  other.city,
      title: `${svc.name} in ${other.city}`
    });
  }

  // Same city, 1 other service
  const otherSvc = data.services.find(s => s.slug !== svc.slug);
  links.push({
    slug:  `${otherSvc.slug}-${loc.citySlug}`,
    city:  loc.city,
    title: `${otherSvc.name} in ${loc.city}`
  });

  return links;
}

// ─── Body content engine ──────────────────────────────────────────────────────
// Each service has 6 unique paragraphs using location variables.
// This guarantees ≥ 3 unique sentences per page (each page has 18–24 unique sentences).

const contentEngines = {

  'seo-agency': (loc, svc) => `
<h2>Why Your ${loc.city} Business Needs a Specialist SEO Agency</h2>
<p>${loc.city} is ${loc.marketContext}. ${loc.competitionNote}. If your website does not appear on page one of Google when a potential customer searches for your service, you are effectively handing that sale to a competitor who invested in SEO. Mayank Digital Labs is a specialist <strong>SEO agency in ${loc.city}</strong> that turns that situation around — with proven strategies built for Delhi NCR's most competitive markets.</p>

<div class="mdl-callout">
  <strong>Simple truth:</strong> 92% of clicks on Google go to the first page. Everything below page one gets less than 8% of all traffic. If your business ranks on page two or three, you are invisible to the market.
</div>

<h2>What Our SEO Services Include for ${loc.city} Businesses</h2>
<p>We offer a complete, end-to-end SEO service tailored to businesses operating in ${loc.localRef1}, ${loc.localRef2}, and across ${loc.city}. Our approach combines technical rigour with creative content strategy to build rankings that compound over time.</p>

<div class="mdl-services-grid">
  <div class="mdl-service-card">
    <h4>Technical SEO Audit</h4>
    <p>Fix crawling, indexing, site speed, Core Web Vitals, and mobile usability issues that hold your rankings back.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Keyword Research</h4>
    <p>Identify the exact search terms your ${loc.city} customers use — including local intent keywords specific to your area.</p>
  </div>
  <div class="mdl-service-card">
    <h4>On-Page Optimisation</h4>
    <p>Optimise title tags, meta descriptions, headings, internal linking, and content for every target keyword.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Local SEO</h4>
    <p>Dominate "near me" and "${loc.city}" searches with Google Business Profile optimisation and local citation building.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Content Strategy</h4>
    <p>Build topical authority with SEO-optimised blog posts, service pages, and landing pages that rank and convert.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Link Building</h4>
    <p>Earn high-authority backlinks through white-hat outreach and content partnerships — no black-hat shortcuts.</p>
  </div>
</div>

<h2>Local SEO: The ${loc.city} Advantage</h2>
<p>Local SEO is especially powerful for ${loc.businessProfile} operating in ${loc.city}. When someone in ${loc.localRef1} or near ${loc.localRef2} searches for your service on Google, a well-optimised local presence means your business appears in the Google Maps pack and the top organic results — before every competitor. We understand how ${loc.city}'s local market is structured, what keywords drive real footfall and leads, and how to build a local SEO presence that delivers month after month.</p>

<div class="mdl-results">
  <div class="mdl-result-item"><span class="number">+250%</span><span class="label">Avg. organic traffic lift</span></div>
  <div class="mdl-result-item"><span class="number">3–6</span><span class="label">Months to page 1</span></div>
  <div class="mdl-result-item"><span class="number">40+</span><span class="label">Clients across NCR</span></div>
  <div class="mdl-result-item"><span class="number">4.9★</span><span class="label">Client rating</span></div>
</div>

<h2>Why Choose Mayank Digital Labs for SEO in ${loc.city}?</h2>
<p>We are a Delhi NCR-based agency with deep experience in competitive local markets like ${loc.city}. Unlike large agencies where your account gets handed to a junior executive, you work directly with our senior SEO strategists. We deliver monthly reports that clearly show keyword movement, traffic growth, and lead attribution — so you always know exactly what your investment is producing. No jargon, no vanity metrics. Just measurable SEO results built for ${loc.city}'s competitive landscape.</p>`,

  'web-developer': (loc, svc) => `
<h2>Why Your ${loc.city} Business Needs a High-Performance Website</h2>
<p>In ${loc.city}'s ${loc.marketContext}, your website is your most powerful sales tool — working 24 hours a day, 7 days a week. Businesses near ${loc.localRef1} and ${loc.localRef2} are increasingly winning customers online before competitors even get a chance to pitch. If your website is slow, outdated, or not converting visitors into leads, you are losing revenue every single day. Mayank Digital Labs builds <strong>high-performance websites for ${loc.city} businesses</strong> that look professional, load fast, and turn visitors into paying customers.</p>

<div class="mdl-callout">
  <strong>Did you know?</strong> 53% of mobile visitors abandon a website that takes longer than 3 seconds to load. A slow website in ${loc.city}'s competitive market doesn't just frustrate visitors — it directly costs you sales.
</div>

<h2>What We Build for ${loc.city} Businesses</h2>
<p>Whether you are a ${loc.businessProfile} based in ${loc.localRef1}, operate from ${loc.localRef2}, or serve customers across all of ${loc.city}, we design and develop websites tailored to your business goals — not generic templates.</p>

<div class="mdl-services-grid">
  <div class="mdl-service-card">
    <h4>Business Websites</h4>
    <p>Clean, professional websites that build trust and generate leads from your first day live.</p>
  </div>
  <div class="mdl-service-card">
    <h4>E-Commerce Stores</h4>
    <p>Fast, secure online stores built on WooCommerce or Shopify, optimised for Indian payment gateways.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Landing Pages</h4>
    <p>Conversion-focused landing pages for your Google Ads and Meta Ads campaigns — designed to maximise leads.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Website Redesigns</h4>
    <p>Transform your outdated website into a modern, fast, mobile-first platform without losing your existing SEO.</p>
  </div>
  <div class="mdl-service-card">
    <h4>SEO-Ready Architecture</h4>
    <p>Every website we build is structured for Google from day one — fast loading, clean code, and proper schema markup.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Maintenance & Support</h4>
    <p>Ongoing hosting, security updates, and support so your website always performs at its best.</p>
  </div>
</div>

<h2>Our Web Development Process for ${loc.city} Clients</h2>
<p>We follow a structured 4-step process for every ${loc.city} web development project. First, we understand your business, target customers, and goals in a discovery call. Second, we design wireframes and mockups for your approval before writing a single line of code. Third, we develop and test the website across all devices and browsers. Fourth, we launch with proper SEO setup, analytics, and a handover training session. Most business websites are live within 3–4 weeks of starting.</p>

<div class="mdl-results">
  <div class="mdl-result-item"><span class="number">&lt;2s</span><span class="label">Avg. page load time</span></div>
  <div class="mdl-result-item"><span class="number">100%</span><span class="label">Mobile responsive</span></div>
  <div class="mdl-result-item"><span class="number">3–4wk</span><span class="label">Avg. delivery time</span></div>
  <div class="mdl-result-item"><span class="number">4.9★</span><span class="label">Client rating</span></div>
</div>

<h2>Why Choose Mayank Digital Labs for Web Development in ${loc.city}?</h2>
<p>Mayank Digital Labs is a trusted web development partner for ${loc.businessProfile} across ${loc.city} and the wider Delhi NCR region. We do not just hand you a website and disappear — every project includes proper SEO setup, Google Analytics configuration, and a 30-day post-launch support period. We build websites that perform, convert, and grow with your business. Whether you are based near ${loc.localRef3} or anywhere else in ${loc.city}, we would love to build something powerful for you.</p>`,

  'digital-marketing': (loc, svc) => `
<h2>Digital Marketing That Drives Real Business Growth in ${loc.city}</h2>
<p>${loc.city} is ${loc.marketContext}. ${loc.competitionNote}. In this environment, sporadic digital activity does not move the needle. What works is a coordinated, data-driven digital marketing strategy that builds your brand across every channel your customers use — while consistently driving leads and sales. Mayank Digital Labs is a full-service <strong>digital marketing agency in ${loc.city}</strong> that builds these systems for ${loc.businessProfile}.</p>

<div class="mdl-callout">
  <strong>The problem with piecemeal marketing:</strong> Hiring one agency for SEO, another for ads, and a freelancer for social media creates fragmented messaging, wasted budget, and zero cohesion. An integrated approach from a single partner produces 3–5× better results.
</div>

<h2>Our Full Digital Marketing Services for ${loc.city}</h2>
<p>We offer every digital marketing channel under one roof — from organic SEO to paid ads to social media — for businesses operating in ${loc.localRef1}, ${loc.localRef2}, and across ${loc.city}.</p>

<div class="mdl-services-grid">
  <div class="mdl-service-card">
    <h4>SEO & Content Marketing</h4>
    <p>Rank on Google for your most valuable keywords and build organic traffic that compounds over time.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Google Ads (PPC)</h4>
    <p>Get immediate, high-intent leads with expertly managed Search, Display, and Shopping campaigns.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Meta Ads (Facebook & Instagram)</h4>
    <p>Reach your ideal customers in ${loc.city} with precise audience targeting and compelling creative ads.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Social Media Management</h4>
    <p>Build brand authority and community on Instagram, Facebook, and LinkedIn with consistent, high-quality content.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Email Marketing</h4>
    <p>Nurture leads and retain customers with automated email sequences that drive repeat business.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Analytics & Reporting</h4>
    <p>Clear monthly reports showing exactly what is working, what it cost, and what it earned your business.</p>
  </div>
</div>

<h2>A Digital Marketing Strategy Built for ${loc.city}</h2>
<p>We do not apply a generic template to your business. Before recommending any channel, we audit your existing digital presence, analyse your top competitors in ${loc.city}, and identify the highest-ROI opportunities for your specific business type. A retail business near ${loc.localRef1} needs a very different strategy from a B2B service company in ${loc.localRef2}. Our campaigns are built around your customers, your market, and your goals — not a standard package.</p>

<div class="mdl-results">
  <div class="mdl-result-item"><span class="number">+180%</span><span class="label">Avg. lead increase</span></div>
  <div class="mdl-result-item"><span class="number">-40%</span><span class="label">Cost per acquisition</span></div>
  <div class="mdl-result-item"><span class="number">40+</span><span class="label">Active clients</span></div>
  <div class="mdl-result-item"><span class="number">4.9★</span><span class="label">Client rating</span></div>
</div>

<h2>Why Choose Mayank Digital Labs for Digital Marketing in ${loc.city}?</h2>
<p>We are a results-first digital marketing agency serving ${loc.city} and the broader Delhi NCR region. Our team has spent years building digital marketing campaigns for ${loc.businessProfile} across some of NCR's most competitive markets, including ${loc.localRef3}. Every engagement comes with weekly execution updates, monthly performance reports, and direct access to your account manager. We measure our success by your business outcomes — not impressions or followers.</p>`,

  'google-ads': (loc, svc) => `
<h2>Google Ads That Generate Leads Immediately in ${loc.city}</h2>
<p>SEO takes months. Google Ads delivers leads this week. If your ${loc.city} business needs qualified customers now — not six months from now — Google Ads is the fastest, most controllable lead generation channel available. Businesses across ${loc.localRef1} and ${loc.localRef2} are already using targeted pay-per-click campaigns to appear at the top of Google the moment someone searches for their service. Mayank Digital Labs manages <strong>Google Ads campaigns for ${loc.city} businesses</strong> that deliver a measurable return on every rupee spent.</p>

<div class="mdl-callout">
  <strong>Why Google Ads works:</strong> You only pay when someone clicks your ad. Every click is from a person actively searching for what you offer right now — the highest-quality lead source in digital marketing.
</div>

<h2>What Our Google Ads Management Includes for ${loc.city}</h2>
<p>We manage every aspect of your Google Ads account — from initial strategy and setup to daily optimisation — so you can focus on your business while qualified leads arrive in your inbox.</p>

<div class="mdl-services-grid">
  <div class="mdl-service-card">
    <h4>Keyword Strategy</h4>
    <p>Identify high-intent keywords your ${loc.city} customers actually type — and exclude irrelevant searches that waste budget.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Ad Copywriting</h4>
    <p>Write compelling ads that stand out in ${loc.city}'s competitive search results and earn a high click-through rate.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Landing Page Optimisation</h4>
    <p>Ensure clicks convert into leads with fast, relevant landing pages designed around your offer.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Smart Bidding Management</h4>
    <p>Use data-driven bid strategies to maximise leads while keeping your cost-per-click under control.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Conversion Tracking</h4>
    <p>Set up robust tracking so you know exactly how many calls, form fills, and purchases each campaign generates.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Monthly Optimisation</h4>
    <p>Continuous A/B testing, search term analysis, and bid adjustments to improve performance every month.</p>
  </div>
</div>

<h2>Google Ads for ${loc.city}: Targeting That Matters</h2>
<p>${loc.city} is ${loc.marketContext}, which means search volumes for local services are high and growing. ${loc.competitionNote}. Our campaigns use ${loc.city}-specific location targeting, ad scheduling aligned to when ${loc.businessProfile} search most actively, and device bid adjustments that maximise mobile conversions — because most searches in ${loc.localRef1} and ${loc.localRef2} happen on smartphones. We build campaigns that attract customers ready to buy, not tyre-kickers.</p>

<div class="mdl-results">
  <div class="mdl-result-item"><span class="number">Day 1</span><span class="label">Leads start arriving</span></div>
  <div class="mdl-result-item"><span class="number">3–5×</span><span class="label">Typical ROAS</span></div>
  <div class="mdl-result-item"><span class="number">-35%</span><span class="label">Avg. CPC reduction</span></div>
  <div class="mdl-result-item"><span class="number">4.9★</span><span class="label">Client rating</span></div>
</div>

<h2>Why Choose Mayank Digital Labs for Google Ads in ${loc.city}?</h2>
<p>We are a certified Google Ads partner with a track record of managing profitable PPC campaigns for ${loc.businessProfile} across Delhi NCR. Unlike agencies that set up your campaign and rarely touch it again, we actively optimise your account weekly. You receive a monthly performance report showing impressions, clicks, cost, conversions, and cost-per-lead — total transparency on every rupee spent. Whether your business is near ${loc.localRef3} or anywhere across ${loc.city}, we can have a campaign live within 48 hours of onboarding.</p>`,

  'social-media-agency': (loc, svc) => `
<h2>Social Media Marketing That Builds Real Business in ${loc.city}</h2>
<p>${loc.city}'s ${loc.businessProfile} are discovering that a strong social media presence does more than build followers — it builds trust, authority, and a direct channel to customers who buy. From ${loc.localRef1} to ${loc.localRef2}, businesses that show up consistently on Instagram, Facebook, and LinkedIn are capturing customers before competitors even enter the conversation. Mayank Digital Labs is a <strong>social media agency in ${loc.city}</strong> that creates content, runs paid campaigns, and builds communities that convert into real revenue.</p>

<div class="mdl-callout">
  <strong>Key insight:</strong> 81% of Indian consumers research a brand on social media before making a purchase decision. If your ${loc.city} business has a weak or inactive social presence, you are losing customers at the consideration stage — before they even visit your website.
</div>

<h2>Our Social Media Services for ${loc.city} Businesses</h2>
<p>We offer a complete social media solution — from strategy and content creation to paid amplification and community management — for businesses across ${loc.city} and the Delhi NCR region.</p>

<div class="mdl-services-grid">
  <div class="mdl-service-card">
    <h4>Content Strategy</h4>
    <p>A clear monthly content calendar aligned to your business goals, audience, and the seasonal trends in ${loc.city}.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Creative Design</h4>
    <p>Scroll-stopping graphics, reels, and carousel posts that reflect your brand identity and get saved and shared.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Instagram & Facebook Management</h4>
    <p>Consistent posting, caption writing, hashtag strategy, and comment management to build your community.</p>
  </div>
  <div class="mdl-service-card">
    <h4>LinkedIn Marketing</h4>
    <p>Build B2B authority for your ${loc.city} business with thought leadership content that generates corporate enquiries.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Paid Social Campaigns</h4>
    <p>Targeted Meta Ads reaching your ideal customer profiles in ${loc.city} and nearby areas with proven ad creative.</p>
  </div>
  <div class="mdl-service-card">
    <h4>Performance Reporting</h4>
    <p>Monthly reports on reach, engagement, follower growth, and — most importantly — leads and sales generated.</p>
  </div>
</div>

<h2>Social Media Built for ${loc.city}'s Market</h2>
<p>We do not post generic content. Our team researches what ${loc.businessProfile} in ${loc.city} respond to — the content formats, local references, and cultural nuances that make your brand feel genuinely local to your audience. A business near ${loc.localRef1} needs content that resonates with ${loc.city}'s specific demographics. We build that understanding into every post, story, and ad creative. ${loc.competitionNote}, and showing up consistently on social media is one of the most cost-effective ways to win brand recall before your competitors do.</p>

<div class="mdl-results">
  <div class="mdl-result-item"><span class="number">3–5×</span><span class="label">Avg. engagement lift</span></div>
  <div class="mdl-result-item"><span class="number">+120%</span><span class="label">Avg. follower growth</span></div>
  <div class="mdl-result-item"><span class="number">40+</span><span class="label">Brands managed</span></div>
  <div class="mdl-result-item"><span class="number">4.9★</span><span class="label">Client rating</span></div>
</div>

<h2>Why Choose Mayank Digital Labs for Social Media in ${loc.city}?</h2>
<p>We are a full-service social media agency serving ${loc.city} and all of Delhi NCR. Our in-house creative team produces content that genuinely performs — not just looks good on a grid. Every client gets a dedicated account manager, a monthly content calendar for approval, and a performance report tied to business metrics, not just vanity numbers. Whether you are a new business near ${loc.localRef3} building an audience from scratch, or an established brand looking to revive a stale presence, we build the social media strategy that matches your goals and budget.</p>`
};

// ─── Meta description generator ───────────────────────────────────────────────
function generateMetaDescription(loc, svc) {
  const descs = {
    'seo-agency':        `Looking for a trusted SEO agency in ${loc.city}? Mayank Digital Labs helps ${loc.businessProfile} in ${loc.localRef1} and ${loc.localRef2} rank on Google page 1. Free consultation available.`,
    'web-developer':     `Need a web developer in ${loc.city}? Mayank Digital Labs builds fast, mobile-first websites for ${loc.businessProfile} near ${loc.localRef1}. Get a free consultation today.`,
    'digital-marketing': `Top digital marketing agency in ${loc.city}. We help ${loc.businessProfile} near ${loc.localRef1} grow with SEO, Google Ads, and social media. Book a free strategy call.`,
    'google-ads':        `Expert Google Ads management in ${loc.city}. We create and manage PPC campaigns for ${loc.businessProfile} in ${loc.localRef1}. Start getting leads this week — free consultation.`,
    'social-media-agency': `Leading social media agency in ${loc.city}. We manage Instagram, Facebook & LinkedIn for ${loc.businessProfile} near ${loc.localRef1}. Creative content + paid ads. Free strategy call.`
  };
  return descs[svc.slug];
}

// ─── Schema generator ─────────────────────────────────────────────────────────
function generateSchema(loc, svc, cfg) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${cfg.site.url}/${svc.slug}-${loc.citySlug}#business`,
        "name": cfg.site.name,
        "url": cfg.site.url,
        "telephone": cfg.site.phone,
        "email": cfg.site.email,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": cfg.site.address,
          "addressLocality": "Gurugram",
          "addressRegion": "Haryana",
          "postalCode": "122022",
          "addressCountry": "IN"
        },
        "areaServed": [
          { "@type": "City", "name": loc.city },
          { "@type": "City", "name": "Gurugram" },
          { "@type": "AdministrativeArea", "name": "Delhi NCR" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": `${svc.name} in ${loc.city}`,
          "itemListElement": [{
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": `${svc.name} in ${loc.city}`,
              "description": `Professional ${svc.what} services for businesses in ${loc.city}, Delhi NCR. ${svc.approach}.`
            }
          }]
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "40",
          "bestRating": "5"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": cfg.site.url + "/" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": cfg.site.url + "/services" },
          { "@type": "ListItem", "position": 3, "name": `${svc.name} in ${loc.city}`, "item": `${cfg.site.url}/${svc.slug}-${loc.citySlug}` }
        ]
      }
    ]
  };
  return `<script type="application/ld+json">${JSON.stringify(schema, null, 2)}</script>`;
}

// ─── Related links HTML ────────────────────────────────────────────────────────
function buildRelatedLinksHtml(relatedLinks, cfg) {
  return relatedLinks.map(link => `
    <a href="${cfg.site.url}/${link.slug}" class="mdl-related-link">
      <span class="city">Delhi NCR</span>
      <span class="title">${link.title}</span>
    </a>`.trim()).join('\n          ');
}

// ─── Build all 50 pages ────────────────────────────────────────────────────────
const pages = [];
for (const loc of data.locations) {
  for (const svc of data.services) {
    const slug        = `${svc.slug}-${loc.citySlug}`;
    const canonicalUrl = `${data.site.url}/${slug}`;
    const metaTitle   = `${svc.titleKeyword} in ${loc.city} | Mayank Digital Labs`;
    const metaDesc    = generateMetaDescription(loc, svc);
    const h1          = `${svc.titleKeyword} in ${loc.city} — Mayank Digital Labs`;
    const heroSubtext = `Trusted by ${loc.businessProfile} across ${loc.localRef1} and ${loc.localRef2}. Results-driven ${svc.what} built for ${loc.city}'s competitive market.`;
    const waMsg       = encode(`Hi! I need ${svc.name} services in ${loc.city}. Can you help?`);
    const relatedLinks = getRelatedLinks(loc, svc);

    pages.push({
      slug, loc, svc, canonicalUrl, metaTitle, metaDesc, h1, heroSubtext, waMsg, relatedLinks
    });
  }
}

// ─── Generate HTML files ───────────────────────────────────────────────────────
const outputDir = path.join(__dirname, 'output');
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

let generatedCount = 0;

for (const page of pages) {
  const { slug, loc, svc, canonicalUrl, metaTitle, metaDesc, h1, heroSubtext, waMsg, relatedLinks } = page;

  const bodyContent   = (contentEngines[svc.slug] || (() => '<p>Content coming soon.</p>'))(loc, svc);
  const schema        = generateSchema(loc, svc, data);
  const relatedHtml   = buildRelatedLinksHtml(relatedLinks, data);
  const metaKeywords  = `${svc.titleKeyword} ${loc.city}, ${svc.keyword} ${loc.city}, ${svc.keyword} near me, digital marketing ${loc.city}, Mayank Digital Labs`;

  let html = template
    .replace(/\{\{META_TITLE\}\}/g,        metaTitle)
    .replace(/\{\{META_DESCRIPTION\}\}/g,  metaDesc)
    .replace(/\{\{META_KEYWORDS\}\}/g,     metaKeywords)
    .replace(/\{\{CANONICAL_URL\}\}/g,     canonicalUrl)
    .replace(/\{\{JSON_LD_SCHEMA\}\}/g,    schema)
    .replace(/\{\{H1\}\}/g,               h1)
    .replace(/\{\{HERO_SUBTEXT\}\}/g,      heroSubtext)
    .replace(/\{\{CITY\}\}/g,             loc.city)
    .replace(/\{\{SERVICE_SHORT\}\}/g,     svc.shortName)
    .replace(/\{\{BODY_CONTENT\}\}/g,      bodyContent)
    .replace(/\{\{RELATED_LINKS\}\}/g,     relatedHtml)
    .replace(/\{\{WHATSAPP\}\}/g,          data.site.whatsapp)
    .replace(/\{\{WA_MESSAGE\}\}/g,        waMsg)
    .replace(/\{\{BREADCRUMB_CURRENT\}\}/g, `${svc.name} in ${loc.city}`);

  // Write to output/[slug]/index.html
  const pageDir = path.join(outputDir, slug);
  if (!fs.existsSync(pageDir)) fs.mkdirSync(pageDir, { recursive: true });
  fs.writeFileSync(path.join(pageDir, 'index.html'), html, 'utf8');

  generatedCount++;
  console.log(`✓ [${generatedCount.toString().padStart(2,'0')}/50] ${slug}`);
}

// ─── Generate sitemap-locations.xml ───────────────────────────────────────────
const today    = new Date().toISOString().split('T')[0];
const sitemapEntries = pages.map(p => `
  <url>
    <loc>${p.canonicalUrl}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`).join('');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Generated by Mayank Digital Labs Location Page Generator -->
  <!-- Total: ${pages.length} location pages · Generated: ${today} -->${sitemapEntries}
</urlset>`;

fs.writeFileSync(path.join(outputDir, 'sitemap-locations.xml'), sitemap, 'utf8');

console.log(`\n✅ Done! Generated ${generatedCount} HTML pages + sitemap-locations.xml`);
console.log(`📁 Output folder: ${outputDir}`);
console.log(`\nNext steps:`);
console.log(`  1. Upload the contents of output/ to your web server`);
console.log(`  2. Submit sitemap-locations.xml in Google Search Console`);
console.log(`  3. Add sitemap-locations.xml to your main sitemap index`);
