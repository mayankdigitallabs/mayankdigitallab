import type { Metadata } from "next";
import Link from "next/link";
import { notFound }    from "next/navigation";
import { CheckCircle2, MessageCircle, Phone, ArrowRight, Star } from "lucide-react";
import { locationPages, getLocationPage, locations, locationServices } from "@/data/location-pages";
import { siteConfig }  from "@/data/site";

// ─── Static params: pre-render all location pages at build time ─────────────────────
export async function generateStaticParams() {
  return locationPages.map(p => ({ "location-service": p.slug }));
}

// No dynamic fallback - unknown slugs → 404
export const dynamicParams = false;

// ─── NCR cities (first batch added) - everything after this is not Delhi NCR ──
const NCR_CITY_SLUGS = new Set([
  "noida", "faridabad", "ghaziabad", "greater-noida", "delhi", "dwarka",
  "rohini", "saket", "indirapuram", "lajpat-nagar", "gurugram", "meerut",
  "muzaffarnagar", "rohtak", "panipat", "karnal", "alwar", "bharatpur",
  "sonipat", "hapur", "bulandshahr", "baghpat", "shamli", "jhajjar",
  "rewari", "palwal", "nuh", "bhiwani", "charkhi-dadri", "mahendragarh",
]);

// ─── Per-page metadata ────────────────────────────────────────────────────────
export async function generateMetadata(
  { params }: { params: Promise<{ "location-service": string }> }
): Promise<Metadata> {
  const { "location-service": slug } = await params;
  const page = getLocationPage(slug);
  if (!page) return {};

  const isNCR = NCR_CITY_SLUGS.has(page.location.citySlug);

  return {
    title: page.metaTitle,
    description: page.metaDesc,
    robots: { index: true, follow: true },
    keywords: [
      `${page.service.titleKeyword} ${page.location.city}`,
      `${page.service.shortName} ${page.location.city}`,
      `digital marketing ${page.location.city}`,
      "Mayank Digital Labs",
      isNCR ? `${page.service.name} Delhi NCR` : `${page.service.name} ${page.location.state}`,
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
    { title: "Link Building",         desc: "Earn high-DA backlinks with white-hat outreach - no black-hat shortcuts." },
  ],
  "web-developer": [
    { title: "Business Websites",     desc: "Clean, fast sites that build trust and generate enquiries from day one." },
    { title: "E-Commerce Stores",     desc: "WooCommerce and Shopify stores optimised for Indian payment gateways." },
    { title: "Landing Pages",         desc: "High-converting pages built for your Google Ads and Meta campaigns." },
    { title: "Website Redesigns",     desc: "Modernise your existing site without losing any current SEO equity." },
    { title: "SEO-Ready Architecture",desc: "Every site is structured for Google from launch - fast, clean, and crawlable." },
    { title: "Maintenance & Support", desc: "Ongoing hosting, security updates, and post-launch technical support." },
  ],
  "digital-marketing": [
    { title: "SEO & Content",         desc: "Rank organically and build traffic that compounds month over month." },
    { title: "Google Ads (PPC)",      desc: "Get immediate leads with expertly managed Search and Shopping campaigns." },
    { title: "Meta Ads",              desc: "Precision-targeted Facebook and Instagram campaigns with proven creative." },
    { title: "Social Media",          desc: "Consistent, brand-building content across Instagram, Facebook, LinkedIn." },
    { title: "Email Marketing",       desc: "Automated sequences that nurture leads and drive repeat purchases." },
    { title: "Analytics & Reporting", desc: "Monthly reports tied to business metrics - not just impressions." },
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
  "seo-agency":          [{ metric: "+250%", label: "Organic traffic" }, { metric: "3–6 mo", label: "To page 1" }, { metric: "40+", label: "Happy clients" }, { metric: "4.9★", label: "Rating" }],
  "web-developer":       [{ metric: "<2s",   label: "Page load" },       { metric: "100%",   label: "Mobile" },    { metric: "3–4wk", label: "Delivery" },   { metric: "4.9★", label: "Rating" }],
  "digital-marketing":   [{ metric: "+180%", label: "Lead volume" },     { metric: "-40%",   label: "Cost/lead" }, { metric: "40+",   label: "Clients" },    { metric: "4.9★", label: "Rating" }],
  "google-ads":          [{ metric: "Day 1", label: "Leads start" },     { metric: "3–5×",   label: "ROAS" },      { metric: "-35%",  label: "Avg. CPC" },   { metric: "4.9★", label: "Rating" }],
  "social-media-agency": [{ metric: "3–5×",  label: "Engagement" },      { metric: "+120%",  label: "Followers" }, { metric: "40+",   label: "Brands" },     { metric: "4.9★", label: "Rating" }],
};

// ─── Body content ─────────────────────────────────────────────────────────────
function getBodyParagraphs(slug: string, cityName: string, localRef1: string, localRef2: string, localRef3: string, businessProfile: string, marketContext: string, competitionNote: string): React.ReactNode {
  const paragraphs: Record<string, React.ReactNode> = {
    "seo-agency": (
      <>
        <p>{cityName} is {marketContext}. {competitionNote}. If your site is not on page one of Google, you lose sales to rivals every day. We do <strong>SEO for {cityName} businesses</strong> that want real results - more traffic, more leads, month after month.</p>
        <p>Local SEO works well for businesses in {localRef1} and {localRef2}. We set up your Google Business Profile, add your site to local lists, and target the exact search terms your buyers use. When someone types your service plus {cityName} or "near me", we put you at the top. We know your market and how to beat your rivals.</p>
        <p>{cityName}'s core business base is {businessProfile}. Each of these needs a different keyword strategy - a business near {localRef3} does not rank on the same terms as one built around {localRef1}. We map out {cityName}'s actual search demand before writing a single page, so your SEO plan matches what buyers here are really typing into Google.</p>
        <p>Every month you get a clear report. It shows which search terms went up, how much traffic grew, and how many leads came in. No jargon. No hidden work. Just real SEO results for your {cityName} business.</p>
      </>
    ),
    "web-developer": (
      <>
        <p>Your website works 24 hours a day. It is your best sales tool. In {cityName}'s {marketContext}, businesses near {localRef1} and {localRef2} win online before rivals get a chance. If your site is slow or old, you lose sales every day. We build <strong>fast, clean websites for {cityName} businesses</strong> that turn visits into leads.</p>
        <p>Our process is clear. We start with a call to learn your goals. Then we show you designs for your sign-off. Then we build, test on all devices, and launch. Most sites go live in 3 to 4 weeks. Every site is mobile-first, fast, and set up for Google from day one. You also get 30 days of support after launch.</p>
        <p>We design the site around who actually buys from you. For {businessProfile}, that usually means a homepage that answers a buyer's first three questions in seconds, clear service pages, and a contact form that is impossible to miss - whether your customer is browsing near {localRef3} or comparing you to a rival across {cityName}.</p>
        <p>{competitionNote}. A good website is the base for all your digital work. Whether you are near {localRef3} or across {cityName}, let us build yours right.</p>
      </>
    ),
    "digital-marketing": (
      <>
        <p>{cityName} is {marketContext}. {competitionNote}. Random posts and one-off ads do not grow a business. You need a clear plan that puts your brand in front of the right people every week. We are a full-service <strong>digital marketing agency in {cityName}</strong> that builds these plans for {businessProfile}.</p>
        <p>We do not use a set template. We look at your current results, study your rivals in {cityName}, and find where your best growth is. A shop near {localRef1} needs a very different plan from a B2B firm in {localRef2}. We build around your goals, your market, and your budget.</p>
        <p>For {businessProfile} specifically, the channel mix matters. Some campaigns lean on SEO and Google Business Profile for steady local search demand near {localRef1}; others need Google Ads or paid social running from day one to compete for buyers around {localRef3}. We decide the right mix from your numbers, not a one-size-fits-all package.</p>
        <p>You get weekly updates, monthly reports, and direct access to your account manager. We track real business results - not just likes and views. Businesses across {localRef3} and beyond have grown with us for years.</p>
      </>
    ),
    "google-ads": (
      <>
        <p>SEO takes months. Google Ads gets you leads this week. If your {cityName} business needs buyers <em>now</em>, Google Ads is the fastest path. Businesses in {localRef1} and {localRef2} use it to show up at the top of Google the moment someone searches for their service. We run <strong>Google Ads for {cityName} businesses</strong> that want a clear return on every rupee spent.</p>
        <p>{cityName} is {marketContext}, so search volumes for local services are high. {competitionNote}. We use {cityName} location targeting, ad scheduling for peak hours, and mobile bid settings to get more calls and leads. Most local searches in {localRef1} and {localRef2} come from phones.</p>
        <p>For {businessProfile}, budget waste usually comes from broad match keywords and the wrong radius setting - a campaign built for {localRef1} shouldn't spend the same way as one targeting {localRef3}. We set granular location targeting and negative keywords from day one so your budget only reaches buyers who can actually become customers.</p>
        <p>You get a monthly report with clicks, cost, and leads. No jargon. We work on your account every week. We can have your ads live in 48 hours.</p>
      </>
    ),
    "social-media-agency": (
      <>
        <p>A strong social media presence builds more than followers. It builds trust. {businessProfile} in {cityName} who post on Instagram, Facebook, and LinkedIn every week get more leads. From {localRef1} to {localRef2}, brands that show up daily win buyers before rivals do. We are a <strong>social media agency in {cityName}</strong> that makes content, runs paid ads, and builds real revenue from social media.</p>
        <p>We do not post generic content. We study what works for {businessProfile} in {cityName}. We use local topics and content styles that connect with your buyers. {competitionNote}. Posting on social every week is one of the best ways to win trust before your rivals do.</p>
        <p>{cityName} is {marketContext}, which shapes what actually performs here - the content that works for {businessProfile} near {localRef1} rarely looks the same as a generic national template. We build your calendar around what your specific buyers in {cityName} respond to, not a copy-paste playbook.</p>
        <p>Every client gets one account manager, a monthly content plan for sign-off before posting, and a report tied to real results. New brand near {localRef3} building from scratch, or old brand with a stale feed - we build the social plan that fits your goals and budget.</p>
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
  const isNCR    = NCR_CITY_SLUGS.has(loc.citySlug);
  const regionPhrase = isNCR ? "Delhi NCR" : loc.state;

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
      a: `Most ${svc.shortName} campaigns show early results in 2 to 4 weeks. Leads grow stronger after 60 to 90 days of steady work.`,
    },
    {
      q: `Do you provide services only in ${loc.city} or across India?`,
      a: `We serve businesses across India and worldwide, with local execution playbooks built around ${loc.city} and the wider ${regionPhrase} market.`,
    },
    {
      q: `How do I know your ${svc.shortName} strategy is working?`,
      a: `You get clear reports on rankings, traffic, leads, and lead quality. Each month you get an action plan tied to your goals.`,
    },
    {
      q: `What is your minimum contract period for ${svc.name} in ${loc.city}?`,
      a: `We work month to month. No long lock-in contracts. Most clients stay 6 to 12 months because results keep improving each month.`,
    },
    {
      q: `How much does ${svc.name} cost in ${loc.city}?`,
      a: `Plans start from ₹15,000 per month depending on your goals and scope of work. Book a free call and we will give you a clear quote with no obligation.`,
    },
    {
      q: `Can I see examples of your ${svc.shortName} work in ${loc.city}?`,
      a: `Yes. We share case studies from relevant industries on our first call. We have worked with businesses in real estate, healthcare, retail, and professional services across ${loc.city} and ${regionPhrase}.`,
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
          { "@type": "AdministrativeArea", name: isNCR ? "Delhi NCR" : loc.state },
        ],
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
            {serviceAccents[svc.slug] ?? svc.name} · {loc.city} · {regionPhrase}
          </div>

          <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl mb-5">
            {svc.titleKeyword} in {loc.city}
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mb-8">
            Trusted by {loc.businessProfile} across {loc.localRef1} and {loc.localRef2}.
            We build {svc.what} for {loc.city} businesses that want real growth.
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

        {/* How We Work */}
        <section className="mb-14">
          <h2 className="font-heading text-3xl font-bold text-ink-900 mb-8">
            How We Work with {loc.city} Businesses
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                step: "01",
                title: "Free Strategy Call",
                desc: `We start with a 30-minute call to understand your goals, your rivals in ${loc.city}, and what growth looks like for your business. No sales pitch - just a clear picture of what is achievable.`,
              },
              {
                step: "02",
                title: "Custom Plan Built for Your Market",
                desc: `We build a plan around your business - not a template. Your market in ${loc.city} is different from Mumbai or Bangalore. We use local data to find the fastest path to results.`,
              },
              {
                step: "03",
                title: "Execution with Weekly Updates",
                desc: `We get to work and keep you in the loop. You get a weekly summary of what was done and what comes next. No black box - you always know where things stand.`,
              },
              {
                step: "04",
                title: "Monthly Review and Scale",
                desc: `Every month we review results, share a clear report, and adjust the plan. When something works well, we do more of it. Your account manager is one message away at all times.`,
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-3 font-mono text-xs font-bold tracking-widest text-brand-600">{step}</div>
                <h3 className="font-semibold text-ink-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* WhatsApp CTA */}
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 p-8 text-center mb-14 shadow-xl shadow-brand-600/25">
          <h2 className="font-heading text-2xl font-bold text-white mb-3">
            Free {svc.name} Consultation in {loc.city}
          </h2>
          <p className="text-brand-100 mb-6">
            Talk to our {svc.shortName} expert today. No sales pitch - just a clear strategy for your business.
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
