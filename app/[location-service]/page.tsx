import type { Metadata } from "next";
import Link from "next/link";
import { notFound }    from "next/navigation";
import { CheckCircle2, MessageCircle, Phone, ArrowRight, Star } from "lucide-react";
import { locationPages, getLocationPage, locations, locationServices } from "@/data/location-pages";
import { siteConfig }  from "@/data/site";

// ─── Static params: pre-render all 50 pages at build time ─────────────────────
export async function generateStaticParams() {
  return locationPages.map(p => ({ "location-service": p.slug }));
}

// No dynamic fallback — unknown slugs → 404
export const dynamicParams = false;

// ─── Per-page metadata ────────────────────────────────────────────────────────
export async function generateMetadata(
  { params }: { params: Promise<{ "location-service": string }> }
): Promise<Metadata> {
  const { "location-service": slug } = await params;
  const page = getLocationPage(slug);
  if (!page) return {};

  return {
    title: page.metaTitle,
    description: page.metaDesc,
    robots: { index: true, follow: true },
    keywords: [
      `${page.service.titleKeyword} ${page.location.city}`,
      `${page.service.shortName} ${page.location.city}`,
      `digital marketing ${page.location.city}`,
      "Mayank Digital Labs",
      `${page.service.name} Delhi NCR`,
    ],
    alternates: { canonical: page.canonicalUrl },
    openGraph: {
      title:       page.metaTitle,
      description: page.metaDesc,
      url:         page.canonicalUrl,
      siteName:    "Mayank Digital Labs",
      type:        "website",
      locale:      "en_IN",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: page.metaTitle }],
    },
    twitter: {
      card:        "summary_large_image",
      title:       page.metaTitle,
      description: page.metaDesc,
      images:      ["/og-image.png"],
    },
  };
}

// ─── Service colour accents ───────────────────────────────────────────────────
const serviceAccents: Record<string, string> = {
  "seo-agency":          "SEO & Organic Growth",
  "web-developer":       "Web Design & Development",
  "digital-marketing":   "Full-Stack Digital Marketing",
  "google-ads":          "Google Ads / PPC",
  "social-media-agency": "Social Media Marketing",
};

// ─── Service features (6 per service) ────────────────────────────────────────
const serviceFeatures: Record<string, Array<{ title: string; desc: string }>> = {
  "seo-agency": [
    { title: "Technical SEO Audit",   desc: "Fix crawling, indexing, Core Web Vitals, and site speed issues." },
    { title: "Keyword Research",      desc: "Target the exact queries your local customers type into Google." },
    { title: "On-Page Optimisation",  desc: "Optimise every page title, meta, heading, and content cluster." },
    { title: "Local SEO",             desc: "Dominate 'near me' searches and Google Maps with local citations." },
    { title: "Content Strategy",      desc: "Build topical authority with high-value blog posts and landing pages." },
    { title: "Link Building",         desc: "Earn high-DA backlinks with white-hat outreach — no black-hat shortcuts." },
  ],
  "web-developer": [
    { title: "Business Websites",     desc: "Clean, fast sites that build trust and generate enquiries from day one." },
    { title: "E-Commerce Stores",     desc: "WooCommerce and Shopify stores optimised for Indian payment gateways." },
    { title: "Landing Pages",         desc: "High-converting pages built for your Google Ads and Meta campaigns." },
    { title: "Website Redesigns",     desc: "Modernise your existing site without losing any current SEO equity." },
    { title: "SEO-Ready Architecture",desc: "Every site is structured for Google from launch — fast, clean, and crawlable." },
    { title: "Maintenance & Support", desc: "Ongoing hosting, security updates, and post-launch technical support." },
  ],
  "digital-marketing": [
    { title: "SEO & Content",         desc: "Rank organically and build traffic that compounds month over month." },
    { title: "Google Ads (PPC)",      desc: "Get immediate leads with expertly managed Search and Shopping campaigns." },
    { title: "Meta Ads",              desc: "Precision-targeted Facebook and Instagram campaigns with proven creative." },
    { title: "Social Media",          desc: "Consistent, brand-building content across Instagram, Facebook, LinkedIn." },
    { title: "Email Marketing",       desc: "Automated sequences that nurture leads and drive repeat purchases." },
    { title: "Analytics & Reporting", desc: "Monthly reports tied to business metrics — not just impressions." },
  ],
  "google-ads": [
    { title: "Keyword Strategy",      desc: "Target high-intent searches and exclude terms that waste your budget." },
    { title: "Ad Copywriting",        desc: "Compelling ads that earn a high CTR in competitive local search results." },
    { title: "Landing Page Optimisation", desc: "Fast, relevant pages that convert ad clicks into actual leads." },
    { title: "Smart Bidding",         desc: "Data-driven bid strategies that maximise leads within your target CPA." },
    { title: "Conversion Tracking",   desc: "Robust setup so you know exactly which keywords generate real enquiries." },
    { title: "Monthly Optimisation",  desc: "Continuous A/B testing and search term analysis to reduce cost-per-lead." },
  ],
  "social-media-agency": [
    { title: "Content Strategy",      desc: "A monthly calendar aligned to your business goals and local audience." },
    { title: "Creative Design",       desc: "Scroll-stopping graphics, reels, and carousels that reflect your brand." },
    { title: "Instagram & Facebook",  desc: "Consistent posting, captions, hashtags, and community management." },
    { title: "LinkedIn Marketing",    desc: "B2B authority content that generates corporate enquiries and partnerships." },
    { title: "Paid Social Campaigns", desc: "Meta Ads reaching your ideal customer profile with proven creative." },
    { title: "Performance Reporting", desc: "Monthly reports on reach, engagement, followers, leads, and sales." },
  ],
};

// ─── Results per service ──────────────────────────────────────────────────────
const serviceResults: Record<string, Array<{ metric: string; label: string }>> = {
  "seo-agency":          [{ metric: "+250%", label: "Organic traffic" }, { metric: "3–6 mo", label: "To page 1" }, { metric: "40+", label: "NCR clients" }, { metric: "4.9★", label: "Rating" }],
  "web-developer":       [{ metric: "<2s",   label: "Page load" },       { metric: "100%",   label: "Mobile" },    { metric: "3–4wk", label: "Delivery" },   { metric: "4.9★", label: "Rating" }],
  "digital-marketing":   [{ metric: "+180%", label: "Lead volume" },     { metric: "-40%",   label: "Cost/lead" }, { metric: "40+",   label: "Clients" },    { metric: "4.9★", label: "Rating" }],
  "google-ads":          [{ metric: "Day 1", label: "Leads start" },     { metric: "3–5×",   label: "ROAS" },      { metric: "-35%",  label: "Avg. CPC" },   { metric: "4.9★", label: "Rating" }],
  "social-media-agency": [{ metric: "3–5×",  label: "Engagement" },      { metric: "+120%",  label: "Followers" }, { metric: "40+",   label: "Brands" },     { metric: "4.9★", label: "Rating" }],
};

// ─── Body content (same rich content from the generator, for Next.js) ─────────
function getBodyParagraphs(slug: string, cityName: string, localRef1: string, localRef2: string, localRef3: string, businessProfile: string, marketContext: string, competitionNote: string): React.ReactNode {
  const paragraphs: Record<string, React.ReactNode> = {
    "seo-agency": (
      <>
        <p>{cityName} is {marketContext}. {competitionNote}. If your website does not appear on page one of Google when someone searches for your service, you are handing that sale to a competitor who invested in SEO. Our team builds <strong>search engine optimisation strategies for {cityName} businesses</strong> that move rankings, grow organic traffic, and deliver compounding lead flow — month after month.</p>
        <p>Local SEO is especially powerful for businesses in {localRef1} and {localRef2}. We optimise your Google Business Profile, build consistent local citations, and target hyper-local keywords so that when someone searches for your service "in {cityName}" or "near me", your business appears at the top — above every competitor. We know how {businessProfile} in {cityName} compete online, and we know how to make you stand out.</p>
        <p>Mayank Digital Labs pairs every SEO campaign with transparent monthly reporting. You see exactly which keywords moved, how much traffic grew, and how many leads came in. No black-box tactics, no vanity metrics — just measurable SEO performance built for {cityName}'s competitive landscape.</p>
      </>
    ),
    "web-developer": (
      <>
        <p>In {cityName}'s {marketContext}, your website is your most powerful sales tool — working 24 hours a day, 7 days a week. Businesses near {localRef1} and {localRef2} are winning customers online before competitors even get a chance to pitch. If your website is slow, outdated, or not converting visitors into enquiries, you are losing revenue every single day. We build <strong>high-performance websites for {cityName} businesses</strong> that look professional, load in under 2 seconds, and turn visitors into paying customers.</p>
        <p>We follow a structured process: discovery call to understand your goals, wireframes and mockups for approval, development and multi-device testing, and a launch with full SEO setup and analytics. Most business websites are live within 3–4 weeks. Every website we build is mobile-first, SEO-ready from day one, and delivered with a 30-day post-launch support period.</p>
        <p>{competitionNote}. Whether you are based near {localRef3} or anywhere across {cityName}, a well-built website is the foundation every other digital channel depends on. Let's build yours right.</p>
      </>
    ),
    "digital-marketing": (
      <>
        <p>{cityName} is {marketContext}. {competitionNote}. In this environment, sporadic digital activity does not move the needle. What works is a coordinated, data-driven strategy that builds your brand across every channel your customers use — consistently driving leads and sales. We are a full-service <strong>digital marketing agency in {cityName}</strong> that builds these systems for {businessProfile}.</p>
        <p>We do not apply a generic template to your business. Before recommending any channel, we audit your existing digital presence, analyse your top competitors in {cityName}, and identify the highest-ROI opportunities for your specific business. A retail business near {localRef1} needs a very different strategy from a B2B company in {localRef2}. Our campaigns are built around your customers, your market, and your goals.</p>
        <p>Every engagement comes with weekly execution updates, monthly performance reports, and direct access to your account manager. We measure our success by your business outcomes — not impressions or followers. Businesses across {localRef3} and beyond have trusted us to build digital marketing engines that run profitably for years.</p>
      </>
    ),
    "google-ads": (
      <>
        <p>SEO takes months. Google Ads delivers leads this week. If your {cityName} business needs qualified customers <em>now</em> — not six months from now — Google Ads is the fastest, most controllable lead generation channel available. Businesses across {localRef1} and {localRef2} are already using pay-per-click campaigns to appear at the top of Google the moment someone searches for their service. We manage <strong>Google Ads campaigns for {cityName} businesses</strong> that deliver a measurable return on every rupee spent.</p>
        <p>{cityName} is {marketContext}, which means search volumes for local services are high and growing. {competitionNote}. Our campaigns use {cityName}-specific location targeting, ad scheduling aligned to peak search hours, and device bid adjustments that maximise mobile conversions — because most local searches in {localRef1} and {localRef2} happen on smartphones.</p>
        <p>You receive a monthly report showing impressions, clicks, cost, conversions, and cost-per-lead — total transparency. Unlike agencies that set up your campaign and rarely touch it again, we actively optimise your account every week. We can have a campaign live within 48 hours of onboarding.</p>
      </>
    ),
    "social-media-agency": (
      <>
        <p>{cityName}'s {businessProfile} are discovering that a strong social media presence does more than build followers — it builds trust, authority, and a direct channel to customers who are ready to buy. From {localRef1} to {localRef2}, businesses that show up consistently on Instagram, Facebook, and LinkedIn are capturing customers before competitors enter the conversation. We are a <strong>social media agency in {cityName}</strong> that creates content, runs paid campaigns, and builds communities that convert into real revenue.</p>
        <p>We do not post generic content. Our team researches what {businessProfile} in {cityName} respond to — the content formats, local references, and cultural nuances that make your brand feel genuinely local to your audience. {competitionNote}, and showing up consistently on social media is one of the most cost-effective ways to win brand recall before your competitors do.</p>
        <p>Every client gets a dedicated account manager, a monthly content calendar for approval before anything is posted, and a performance report tied to business metrics. Whether you are a new business near {localRef3} building an audience from scratch, or an established brand with a stale presence, we build the social media strategy that matches your goals and budget.</p>
      </>
    ),
  };
  return paragraphs[slug] ?? <p>Professional digital services for businesses in {cityName}. Contact us for a free consultation.</p>;
}

// ─── Page component ───────────────────────────────────────────────────────────
export default async function LocationServicePage(
  { params }: { params: Promise<{ "location-service": string }> }
) {
  const { "location-service": slug } = await params;
  const page = getLocationPage(slug);
  if (!page) notFound();

  const { location: loc, service: svc } = page;
  const features = serviceFeatures[svc.slug] ?? [];
  const results  = serviceResults[svc.slug]  ?? [];
  const waMsg    = encodeURIComponent(`Hi! I need ${svc.name} services in ${loc.city}. Can you help?`);
  const waLink   = `https://wa.me/${siteConfig.phone.replace(/\D/g, '')}?text=${waMsg}`;

  // Related pages: 2 same-service different cities + 1 same-city different service
  const otherCities   = locations.filter(l => l.citySlug !== loc.citySlug).slice(0, 2);
  const otherService  = locationServices.find(s => s.slug !== svc.slug)!;
  const relatedPages  = [
    ...otherCities.map(c => ({ slug: `${svc.slug}-${c.citySlug}`,     label: `${svc.name} in ${c.city}`,     city: c.city })),
    { slug: `${otherService.slug}-${loc.citySlug}`, label: `${otherService.name} in ${loc.city}`, city: loc.city },
  ];

  const pageFaqs = [
    {
      q: `How quickly can I start getting leads from ${svc.name} in ${loc.city}?`,
      a: `Most ${svc.shortName} campaigns show early movement in 2 to 4 weeks, and stronger lead flow after consistent optimization over 60 to 90 days.`,
    },
    {
      q: `Do you provide services only in ${loc.city} or across India?`,
      a: `We serve businesses across India and worldwide, with local execution playbooks for ${loc.city} and Delhi NCR markets.`,
    },
    {
      q: `How do I know your ${svc.shortName} strategy is working?`,
      a: `You get transparent reporting on rankings, traffic, leads, and conversion quality, with clear monthly action plans tied to business outcomes.`,
    },
  ];

  // JSON-LD
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${page.canonicalUrl}#business`,
        name: siteConfig.brandName,
        url: siteConfig.domain,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address,
          addressLocality: "Gurugram",
          addressRegion: "Haryana",
          postalCode: siteConfig.postalCode,
          addressCountry: siteConfig.countryCode,
        },
        areaServed: [
          { "@type": "City", name: loc.city },
          { "@type": "AdministrativeArea", name: "Delhi NCR" },
        ],
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "40", bestRating: "5" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home",     item: siteConfig.domain + "/" },
          { "@type": "ListItem", position: 2, name: "Services", item: siteConfig.domain + "/services" },
          { "@type": "ListItem", position: 3, name: `${svc.name} in ${loc.city}`, item: page.canonicalUrl },
        ],
      },
      {
        "@type": "Service",
        "@id": `${page.canonicalUrl}#service`,
        name: `${svc.name} in ${loc.city}`,
        serviceType: svc.name,
        areaServed: {
          "@type": "City",
          name: loc.city
        },
        provider: {
          "@type": "Organization",
          name: siteConfig.brandName,
          url: siteConfig.domain
        },
        url: page.canonicalUrl
      },
      {
        "@type": "FAQPage",
        mainEntity: pageFaqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a
          }
        }))
      }
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-ink-900 to-[#1a1208] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-hero-grid opacity-60" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-600/25 blur-3xl" />
        <div className="mx-auto max-w-4xl px-6 relative">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-xs text-slate-400 font-mono" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-300 transition">Home</Link>
            <span>›</span>
            <Link href="/services" className="hover:text-brand-300 transition">Services</Link>
            <span>›</span>
            <span className="text-slate-300">{svc.name} in {loc.city}</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-200 mb-6">
            {serviceAccents[svc.slug] ?? svc.name} · {loc.city} · Delhi NCR
          </div>

          <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl mb-5">
            {svc.titleKeyword} in {loc.city}
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mb-8">
            Trusted by {loc.businessProfile} across {loc.localRef1} and {loc.localRef2}.
            Results-driven {svc.what} built for {loc.city}&apos;s competitive market.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href={waLink} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-700">
              <MessageCircle className="h-4 w-4" />
              Get Free Consultation
            </a>
            <Link href="/contact" className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10">
              Book Strategy Call
            </Link>
          </div>

          {/* Trust row */}
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-400">
            {[
              { icon: Star, text: "4.9★ rated · 40+ clients" },
              { icon: CheckCircle2, text: "Free strategy consultation" },
              { icon: Phone, text: "Response within 24 hours" },
            ].map(({ icon: Icon, text }) => (
              <span key={text} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-brand-400" /> {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <div className="mx-auto max-w-4xl px-6 py-16">

        {/* Body paragraphs */}
        <div className="prose prose-lg max-w-none mb-14 [&_strong]:text-ink-900 [&_p]:text-slate-700 [&_p]:leading-relaxed">
          {getBodyParagraphs(svc.slug, loc.city, loc.localRef1, loc.localRef2, loc.localRef3, loc.businessProfile, loc.marketContext, loc.competitionNote)}
        </div>

        {/* Results strip */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-14">
          {results.map(({ metric, label }) => (
            <div key={label} className="rounded-2xl border border-brand-200/60 bg-gradient-to-br from-brand-50 to-amber-50/40 p-5 text-center">
              <div className="font-heading text-3xl font-bold text-brand-600">{metric}</div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</div>
            </div>
          ))}
        </div>

        {/* Features grid */}
        <h2 className="font-heading text-3xl font-bold text-ink-900 mb-8">
          What Our {svc.name} Includes for {loc.city} Businesses
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-14">
          {features.map(({ title, desc }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-2 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-brand-600 shrink-0" />
                <h3 className="font-semibold text-ink-900">{title}</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 p-8 text-center mb-14 shadow-xl shadow-brand-600/25">
          <h2 className="font-heading text-2xl font-bold text-white mb-3">
            Free {svc.name} Consultation in {loc.city}
          </h2>
          <p className="text-brand-100 mb-6">
            Talk to our {svc.shortName} expert today. No sales pitch — just a clear strategy for your business.
          </p>
          <a href={waLink}
            className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-brand-700 shadow-lg transition hover:bg-brand-50"
          >
            <MessageCircle className="h-5 w-5" />
            Chat on WhatsApp Now
          </a>
          <p className="mt-4 text-xs text-brand-200">
            Or call: <a href={`tel:${siteConfig.phone}`} className="underline">{siteConfig.phone}</a> · Mon–Sat, 10 AM – 7 PM IST
          </p>
        </div>

        {/* Related pages */}
        <section>
          <h2 className="font-heading text-xl font-semibold text-ink-900 mb-5">{svc.name} in Other Areas Near {loc.city}</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {relatedPages.map(rel => (
              <Link key={rel.slug} href={`/${rel.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md"
              >
                <div>
                  <p className="text-xs font-mono text-slate-400 mb-1">{rel.city}</p>
                  <p className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{rel.label}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ section for local intent + rich results */}
        <section className="mt-14">
          <h2 className="font-heading text-2xl font-semibold text-ink-900 mb-5">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {pageFaqs.map((item) => (
              <div key={item.q} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-ink-900 mb-2">{item.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
