import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle, ArrowRight, Star, Globe2 } from "lucide-react";
import { globalCities, getGlobalCity, GlobalCity } from "@/data/global-locations";
import { siteConfig } from "@/data/site";

// ─── Static params: pre-render all 45 country/city pages at build time ──────
export async function generateStaticParams() {
  return globalCities.map((c) => ({ "country-city": c.slug }));
}

export const dynamicParams = false;

// ─── Per-page metadata ────────────────────────────────────────────────────
export async function generateMetadata(
  { params }: { params: Promise<{ "country-city": string }> }
): Promise<Metadata> {
  const { "country-city": slug } = await params;
  const c = getGlobalCity(slug);
  if (!c) return {};

  const canonicalUrl = `${siteConfig.domain}/website-development/${c.slug}`;
  const title = `Website Developer in ${c.city}`;
  const ogTitle = `Website Development Company in ${c.city}, ${c.country}`;

  return {
    title,
    description: c.metaDesc,
    robots: { index: true, follow: true },
    keywords: [
      `website development company ${c.city}`,
      `website developer ${c.city}`,
      `web design company ${c.city}`,
      `custom website development ${c.city}`,
      `ecommerce website development ${c.city}`,
      `${c.city} web design agency`,
      `website development company ${c.country}`,
      `B2B website design ${c.city}`,
      `B2C ecommerce website ${c.city}`,
      `SaaS landing page design ${c.city}`,
      `AEO answer engine optimization ${c.city}`,
      `GEO generative engine optimization ${c.city}`,
      `AI search optimized website ${c.city}`,
      "Mayank Digital Labs",
    ],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: ogTitle,
      description: c.metaDesc,
      url: canonicalUrl,
      siteName: "Mayank Digital Labs",
      type: "website",
      locale: "en_US",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: c.metaDesc,
      images: ["/opengraph-image"],
    },
  };
}

// ─── Shared content blocks (parameterized by city) ───────────────────────
const features = [
  { title: "Shopify & WordPress", desc: "Full Shopify and WordPress builds for stores, business sites, and blogs, done right." },
  { title: "Custom React & Next.js", desc: "Fully custom-coded sites in React and Next.js for businesses that need more than a template." },
  { title: "B2B, B2C & E-Commerce", desc: "Corporate and agency sites, D2C/e-commerce stores, and SaaS landing pages: every type of website." },
  { title: "Technical SEO + AEO/GEO", desc: "Full SEO from launch so you rank on Google and get cited by ChatGPT, Perplexity, and AI Overviews." },
  { title: "Website Redesigns", desc: "Modernize your existing site without losing any current SEO equity." },
  { title: "Maintenance & Support", desc: "Ongoing hosting, security updates, and post-launch technical support, across time zones." },
];

// Deterministic per-city hash so each page lands on a different wording
// variant instead of only swapping the city name into one fixed template.
// Uses a Murmur3-style avalanche finalizer: a plain polynomial hash alone
// produces near-arithmetic output for similar tag strings (e.g. "pp1" vs
// "pp2"), which collapses variant picks into a handful of rotated
// combinations across pages. The finalizer breaks that correlation so each
// tag genuinely picks independently.
function hashOf(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (Math.imul(h, 31) + seed.charCodeAt(i)) | 0;
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}
function pick<T>(variants: T[], c: GlobalCity, tag: string): T {
  return variants[hashOf(c.slug + "::" + tag) % variants.length];
}

function getPainPoints(c: GlobalCity) {
  const slot1 = [
    { title: "Outdated, Slow Website", desc: `An old, slow website quietly turns away ${c.businessProfile} in ${c.city} before they even see what you offer.` },
    { title: "Slow-Loading Pages", desc: `Every extra second a page takes to load costs you buyers among ${c.businessProfile} in ${c.city} who simply move to a faster competitor.` },
    { title: "A Site That Looks Dated", desc: `First impressions form in seconds; an outdated design quietly tells ${c.businessProfile} near ${c.localRef1} to look elsewhere.` },
    { title: "Downtime and Broken Links", desc: `Unreliable hosting and broken pages cost ${c.businessProfile} in ${c.city} real enquiries, usually without anyone noticing until it's too late.` },
  ];
  const slot2 = [
    { title: "Wrong Platform Choice", desc: "Shopify, WordPress, or custom code: picking the wrong one wastes budget and locks you into limits you'll outgrow fast." },
    { title: "Platform Mismatch", desc: "Choosing a platform that doesn't fit your sales model means paying developers later just to undo the original decision." },
    { title: "Outgrowing a Template", desc: "A drag-and-drop builder that worked at launch often can't handle the catalog size or custom flow a growing business needs." },
    { title: "Locked Into a Vendor", desc: "Proprietary platforms can trap your content and design behind high migration costs the moment you want to switch." },
  ];
  const slot3 = [
    { title: "No SEO Built In", desc: "A beautiful site that isn't built for search engines or AI answer engines is invisible the moment it launches." },
    { title: "Invisible to Search", desc: "Skipping technical SEO at launch means months of lost visibility before anyone even notices the gap." },
    { title: "Missing From AI Answers", desc: "Sites without AEO/GEO structure never get cited by ChatGPT, Perplexity, or Google AI Overviews, a growing share of discovery." },
    { title: "No Clear Site Structure", desc: "Search engines and AI tools both struggle to understand a site with no clean heading hierarchy or internal linking." },
  ];
  const slot4 = [
    { title: "Poor Mobile Experience", desc: `Most buyers near ${c.localRef1} browse on mobile first, and a site that isn't mobile-optimized loses them before they see your offer.` },
    { title: "Clunky on Mobile", desc: `In ${c.region}, most first visits happen on a phone; a layout that only works on desktop quietly bleeds enquiries from ${c.businessProfile}.` },
    { title: "Forms That Don't Convert", desc: `A contact or checkout form with too many fields loses ${c.businessProfile} near ${c.localRef2} right at the final step.` },
    { title: "No Clear Call to Action", desc: "Visitors who can't find the next step within seconds simply leave, no matter how good the page above it looks." },
  ];
  return [pick(slot1, c, "pp1"), pick(slot2, c, "pp2"), pick(slot3, c, "pp3"), pick(slot4, c, "pp4")];
}

function getBenefits(c: GlobalCity) {
  const slot1 = [
    { title: "Faster, Higher-Converting Site", desc: "A site built for speed and clarity turns more visitors into enquiries, on every device." },
    { title: "Built to Convert, Not Just Load", desc: "Speed is the floor, not the goal: every page is structured so a visitor finds the next step in seconds." },
    { title: "Core Web Vitals Handled", desc: "Image optimization, caching, and clean code keep load times fast as your site and traffic grow." },
    { title: "Designed Around One Goal", desc: "Every section earns its place by moving a visitor closer to contacting you or completing a purchase." },
  ];
  const slot2 = [
    { title: "Right Platform for Your Business", desc: "Shopify, WordPress, or custom React/Next.js, built on whichever platform actually fits how you sell and grow." },
    { title: "Platform Picked for Your Model", desc: "We match the stack to how you actually sell, store, catalog, or lead-gen, instead of defaulting to one tool for everyone." },
    { title: "Room to Grow", desc: "The platform choice accounts for where your business is heading, not just where it is today." },
    { title: "You Own the Code", desc: "No vendor lock-in: your site, content, and data stay portable and yours to move whenever you choose." },
  ];
  const slot3 = [
    { title: "SEO and AEO Built In", desc: "Launch already optimized for Google rankings and for being cited by ChatGPT, Perplexity, and Google AI Overviews." },
    { title: "Search-Ready From Day One", desc: "Technical SEO, on-page structure, and AEO/GEO signals ship with the site, not as a bolt-on project months later." },
    { title: "Built for AI Discovery Too", desc: "Clean structure and clear answers mean AI tools can actually cite your site, not just crawl past it." },
    { title: "A Foundation That Compounds", desc: "Every new page you add after launch inherits the same SEO foundation, instead of starting from zero." },
  ];
  const slot4 = [
    { title: "Remote-Friendly Delivery", desc: `Async communication and clear weekly updates across time zones, so distance from ${c.localRef2} never slows the project down.` },
    { title: "No Time-Zone Friction", desc: `Scheduled calls and recorded walkthroughs keep ${c.timezoneNote} hours and ours in sync without either side losing a week waiting on replies.` },
    { title: "Clear Weekly Visibility", desc: `A short written update every week means you always know project status, with no need for a live call to get it.` },
    { title: "Support After Launch", desc: `Hosting, security updates, and technical support continue after go-live, whatever time zone your team works in.` },
  ];
  return [pick(slot1, c, "bn1"), pick(slot2, c, "bn2"), pick(slot3, c, "bn3"), pick(slot4, c, "bn4")];
}

function getBodyParagraphs(c: GlobalCity) {
  const p1 = [
    <p key="p1a">Your website works 24 hours a day. It is your best sales tool. {c.city} is {c.marketContext}, home to {c.businessProfile} who increasingly win customers online before a competitor even gets a chance. If your site is slow or dated, you lose business every day. We are a <strong>website development company serving {c.city} businesses</strong>, building on Shopify, WordPress, or fully custom React and Next.js code, whichever platform actually fits your business.</p>,
    <p key="p1b">In {c.region}, {c.businessProfile} increasingly compete online before a buyer ever picks up the phone. {c.city} is {c.marketContext}, which raises the bar for what a first impression has to do. We build <strong>websites for {c.city} businesses</strong> on Shopify, WordPress, or fully custom React and Next.js, whichever stack actually matches how you sell.</p>,
    <p key="p1c">A website is rarely the first thing a business budgets for properly, yet it carries more of the sales conversation than almost anything else. For {c.businessProfile} in {c.city}, part of {c.marketContext}, that conversation now happens online first. We build <strong>sites for {c.city} businesses</strong> on Shopify, WordPress, or fully custom React and Next.js, matched to how the business actually operates.</p>,
    <p key="p1d">{c.city} businesses, especially {c.businessProfile}, are judged online before anyone picks up the phone. Being part of {c.marketContext} means that judgment happens fast and often. We design and build <strong>websites for {c.city}</strong> on Shopify, WordPress, or fully custom React and Next.js code, chosen to fit the business rather than the other way around.</p>,
  ];
  const p2 = [
    <p key="p2a">Our process is simple. We start with a call to learn your goals and pick the right platform: Shopify for a store, WordPress for content-heavy sites, or custom React/Next.js when you need full control and speed. Then we share designs for your sign-off, build, test across devices, and launch. Most sites go live in 3 to 4 weeks. Every site ships with SEO built in from day one, including technical SEO, on-page SEO, AEO (answer engine optimization), and GEO (generative engine optimization), so you show up on Google and get cited by AI tools like ChatGPT, Perplexity, and Google AI Overviews.</p>,
    <p key="p2b">The build itself stays straightforward: a discovery call to lock in goals and platform, design sign-off, then build, cross-device testing, and launch, usually inside 3 to 4 weeks. What's different is what ships with it. Technical SEO, on-page structure, and AEO/GEO (answer engine and generative engine optimization) go in from the start, so the site is positioned to rank on Google and get cited by tools like ChatGPT, Perplexity, and Google AI Overviews from day one, not months later.</p>,
    <p key="p2c">We keep the process to four steps: a call to understand goals and settle on a platform, a design round you sign off on, the build and cross-device testing, then launch, typically 3 to 4 weeks start to finish. SEO is never an afterthought here. Technical SEO, on-page SEO, and AEO/GEO (answer engine and generative engine optimization) are part of the build itself, so the site is ready to rank on Google and be cited by ChatGPT, Perplexity, and Google AI Overviews the day it goes live.</p>,
    <p key="p2d">There's no long onboarding. A short call establishes goals and the right platform, whether that's Shopify, WordPress, or custom React/Next.js, then design, build, cross-device testing, and launch follow over roughly 3 to 4 weeks. Every one of those sites launches with technical SEO, on-page SEO, and AEO/GEO (answer engine and generative engine optimization) already in place, built to rank on Google and get picked up by ChatGPT, Perplexity, and Google AI Overviews.</p>,
  ];
  const p3 = [
    <p key="p3a">We design around who actually buys from you. For {c.businessProfile} near {c.localRef1} and {c.localRef2}, that usually means a homepage that answers a buyer's first three questions in seconds, clear service or product pages, and a contact or checkout flow that is impossible to miss.</p>,
    <p key="p3b">Design decisions trace back to your actual buyer, not a template. {c.businessProfile} around {c.localRef1} and {c.localRef2} typically need a homepage that answers the first three questions a visitor has within seconds, service or product pages that stay specific, and a contact or checkout path that's never more than one click away.</p>,
    <p key="p3c">Every layout choice starts with who is actually buying. Near {c.localRef1} and {c.localRef2}, that's usually {c.businessProfile}, which shapes a homepage built to answer a visitor's first three questions in seconds, product or service pages that stay concrete rather than generic, and a checkout or contact step that's never buried.</p>,
    <p key="p3d">We don't start from a template; we start from your buyer. {c.businessProfile} near {c.localRef1} and {c.localRef2} tend to need the same things fast: a homepage that answers the obvious first questions, product or service pages with real specifics, and a path to contact or checkout that takes one click, not three.</p>,
  ];
  const p4 = [
    <p key="p4a">We work with clients across {c.timezoneNote.split(" ")[0]} and every other time zone. Async updates and a clear weekly summary mean distance never slows your project down. A good website is the base for everything else: SEO, paid ads, and automation all convert better on a site built right. Whether your business is based in {c.city} or you're a {c.country}-based brand expanding online, let's build yours right.</p>,
    <p key="p4b">Working across {c.timezoneNote} is routine for us: async updates and a short weekly summary keep the project moving without either side waiting on a live call. A site built right also pays off elsewhere, since SEO, paid ads, and automation all convert better once the foundation is solid. If your business is in {c.city} or anywhere else in {c.country}, that foundation is what we build first.</p>,
    <p key="p4c">{c.timezoneNote} is just one of many time zones we work across daily; async updates and a short weekly note keep things moving without forcing a live call into either side's day. A solid website also lifts everything downstream of it, since SEO, paid ads, and automation all perform better once the foundation holds up. That foundation is the first thing we build, whether your business sits in {c.city} or elsewhere in {c.country}.</p>,
    <p key="p4d">Time zones rarely slow a project down here; {c.timezoneNote} and ours overlap enough for scheduled calls, and async updates cover the rest. Getting the website right first matters because SEO, paid ads, and automation all compound on top of it rather than around it. That's true whether you're building from {c.city} or scaling a {c.country}-based brand into new markets.</p>,
  ];
  const p5 = [
    <p key="p5a">What makes {c.city} different is worth planning around, not ignoring. As {c.marketContext}, the mix of {c.businessProfile} here has specific expectations, and a site that ignores {c.region}'s market reality underperforms no matter how polished it looks. We bake that context into the brief before a single page gets designed.</p>,
    <p key="p5b">{c.region} isn't a generic market, and a generic site reads that way immediately to {c.businessProfile} evaluating you against local competitors near {c.localRef1}. Understanding that {c.city} is {c.marketContext} changes real decisions: page structure, proof points, and what counts as a credible call to action.</p>,
    <p key="p5c">Treating {c.city} like any other market is the fastest way to build a site that underperforms. {c.marketContext} shapes what {c.businessProfile} actually expect to see, and that expectation gets reflected in the brief, not bolted on afterward near launch.</p>,
    <p key="p5d">Context changes outcomes here. {c.city} being {c.marketContext} means {c.businessProfile} near {c.localRef2} judge a website against a specific local bar, not a global average, and that bar is part of the brief from the first call, not a late-stage adjustment.</p>,
  ];
  return (
    <>
      {pick(p1, c, "bp1")}
      {pick(p2, c, "bp2")}
      {pick(p3, c, "bp3")}
      {pick(p5, c, "bp5")}
      {pick(p4, c, "bp4")}
    </>
  );
}

// ─── Page component ────────────────────────────────────────────────────────
export default async function GlobalWebsiteDevelopmentPage(
  { params }: { params: Promise<{ "country-city": string }> }
) {
  const { "country-city": slug } = await params;
  const c = getGlobalCity(slug);
  if (!c) notFound();

  const waMsg = encodeURIComponent(`Hi! I need website development services for my business in ${c.city}, ${c.country}. Can you help?`);
  const waLink = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}?text=${waMsg}`;

  const otherCitiesSameCountry = globalCities
    .filter((o) => o.countrySlug === c.countrySlug && o.slug !== c.slug)
    .slice(0, 3);
  const otherCountries = globalCities
    .filter((o) => o.countrySlug !== c.countrySlug)
    .filter((o, i, arr) => arr.findIndex((x) => x.countrySlug === o.countrySlug) === i)
    .slice(0, 3);

  const faqProcessVariants = [
    `Most website projects for ${c.city} businesses go live in 3 to 4 weeks from kickoff, depending on page count, integrations, and revision cycles. A simple landing page can launch faster; a full e-commerce or multi-page corporate site may take longer.`,
    `For ${c.businessProfile} in ${c.city}, most website projects launch within 3 to 4 weeks of kickoff. Timeline depends mainly on page count and integrations: a single landing page moves faster, while a full e-commerce catalog takes longer.`,
    `Typical turnaround for a ${c.city} business is 3 to 4 weeks from the first call to launch, though a straightforward landing page can ship sooner and a larger e-commerce or multi-page build may need more time.`,
  ];
  const faqRankVariants = [
    `Yes. Every site we build includes technical SEO, on-page SEO, and AEO/GEO (answer engine and generative engine optimization) from launch, so you have the foundation to rank on Google and be cited by tools like ChatGPT, Perplexity, and Google AI Overviews.`,
    `Yes. Technical SEO, on-page SEO, and AEO/GEO (answer engine and generative engine optimization) ship with every site we build for ${c.city} businesses, giving you a real foundation to rank on Google and get cited by ChatGPT, Perplexity, and Google AI Overviews.`,
    `Yes. For ${c.businessProfile} in ${c.city}, we build in technical SEO, on-page SEO, and AEO/GEO from day one, so the site has what it needs to rank on Google and show up in AI tools like ChatGPT, Perplexity, and Google AI Overviews.`,
  ];
  const faqCostVariants = [
    `Plans start at USD $300 per project, with final scope and price depending on page count, platform, and integrations needed. Book a free strategy call and we'll give you a clear, itemized quote with no pressure to sign up.`,
    `For ${c.businessProfile} in ${c.city}, plans start at USD $300 per project. The final number depends on page count, platform choice, and integrations, and a free strategy call gets you an itemized quote with no pressure to sign up.`,
    `Pricing for ${c.city} businesses starts at USD $300 per project, scaling with page count, platform, and integrations. A free strategy call gets you a clear, itemized quote before you commit to anything.`,
  ];

  const pageFaqs = [
    {
      q: `Do you build websites for businesses based in ${c.city}?`,
      a: `Yes. Mayank Digital Labs works with ${c.businessProfile} in ${c.city} and across ${c.country} remotely, with clear async communication, weekly progress updates, and a free strategy call before any commitment. We design around how your local market actually buys: ${c.marketContext} shapes how we approach your site.`,
    },
    {
      q: `How long does a website project take?`,
      a: pick(faqProcessVariants, c, "faqProcess"),
    },
    {
      q: `Will my website rank on Google and show up in AI search results?`,
      a: pick(faqRankVariants, c, "faqRank"),
    },
    {
      q: `Do you work with clients remotely across time zones?`,
      a: `Yes. We work with clients across ${c.timezoneNote} and every other time zone, using async updates, recorded loom walkthroughs, and scheduled calls that fit your working hours, so distance never slows the project down.`,
    },
    {
      q: `How much does website development cost in ${c.city}?`,
      a: pick(faqCostVariants, c, "faqCost"),
    },
    {
      q: `Can you build B2B, B2C, and e-commerce websites?`,
      a: `Yes. We build every type of website: B2B corporate and agency sites, B2C and D2C e-commerce stores, SaaS and startup landing pages, portfolios, and lead-gen funnels, for businesses in ${c.city} and worldwide.`,
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.domain}/website-development/${c.slug}#webpage`,
        url: `${siteConfig.domain}/website-development/${c.slug}`,
        name: `Website Developer in ${c.city}`,
        description: c.metaDesc,
        inLanguage: "en",
        isPartOf: { "@id": `${siteConfig.domain}/#website` },
        about: { "@id": `${siteConfig.domain}/#organization` },
        keywords: [
          `website development company ${c.city}`,
          `B2B website design ${c.city}`,
          `B2C ecommerce website ${c.city}`,
          `AEO answer engine optimization`,
          `GEO generative engine optimization`,
        ],
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", ".mdl-aeo-answer"] },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.domain}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.domain}/services` },
          { "@type": "ListItem", position: 3, name: "Website Development Worldwide", item: `${siteConfig.domain}/website-development` },
          { "@type": "ListItem", position: 4, name: `Website Developer in ${c.city}`, item: `${siteConfig.domain}/website-development/${c.slug}` },
        ],
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.domain}/website-development/${c.slug}#service`,
        name: `Website Development in ${c.city}, ${c.country}`,
        serviceType: "Website Design & Development",
        areaServed: { "@type": "City", name: c.city, containedInPlace: { "@type": "Country", name: c.country } },
        provider: {
          "@type": "Organization",
          name: siteConfig.brandName,
          url: siteConfig.domain,
          address: {
            "@type": "PostalAddress",
            addressLocality: siteConfig.businessLocality,
            addressRegion: siteConfig.businessRegion,
            addressCountry: siteConfig.countryCode,
          },
        },
        url: `${siteConfig.domain}/website-development/${c.slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: pageFaqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ── HERO (text/gradient, no stock image) ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-ink-900 to-[#1a1208] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-600/25 blur-3xl" />
        <div className="mx-auto max-w-4xl px-6 relative">
          <nav className="mb-6 flex items-center gap-2 text-xs text-slate-400 font-mono" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-300 transition">Home</Link>
            <span>›</span>
            <Link href="/services" className="hover:text-brand-300 transition">Services</Link>
            <span>›</span>
            <Link href="/website-development" className="hover:text-brand-300 transition">Worldwide</Link>
            <span>›</span>
            <span className="text-slate-300">{c.city}</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-brand-400/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-200 mb-6">
            <Globe2 className="h-3.5 w-3.5" /> Website Development · {c.city}, {c.country}
          </div>

          <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl mb-5">
            Website Development Company in {c.city}
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mb-8">
            Trusted by {c.businessProfile} across {c.localRef1} and {c.localRef2}. We build B2B, B2C,
            and e-commerce websites for {c.city} businesses, delivered remotely, on time.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href={waLink} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-700">
              <MessageCircle className="h-4 w-4" />
              Get Free Consultation
            </a>
            <Link href="/contact#lead-form" className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10">
              Book Strategy Call
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-400">
            {[
              { icon: Star, text: "4.9★ rated · 40+ clients worldwide" },
              { icon: CheckCircle2, text: "Free strategy consultation" },
              { icon: Globe2, text: `Remote delivery · ${c.timezoneNote}` },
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

        {/* AEO answer block */}
        <div className="mdl-aeo-answer mb-14 rounded-2xl border-l-4 border-brand-500 bg-brand-50/60 p-5">
          <p className="text-base leading-relaxed text-slate-800">
            <strong>Quick answer:</strong> Mayank Digital Labs builds websites for {c.businessProfile} in {c.city}, {c.country},
            {" "}covering B2B, B2C, e-commerce, and SaaS sites on Shopify, WordPress, or custom React/Next.js.
            {" "}Plans start at USD $300 per project, delivered in 3-4 weeks, with remote-friendly delivery across {c.timezoneNote}.
          </p>
        </div>

        {/* Pain points */}
        <section className="mb-14">
          <h2 className="font-heading text-3xl font-bold text-ink-900 mb-3">
            Why Many {c.city} Businesses Lose Customers Online
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl">
            {c.city} is {c.marketContext}. These are the problems we see most often with {c.businessProfile} before they fix their website.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {getPainPoints(c).map(({ title, desc }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-ink-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Solution */}
        <section className="mb-14">
          <h2 className="font-heading text-3xl font-bold text-ink-900 mb-6">
            Our Website Development Solution for {c.city}
          </h2>
          <div className="prose prose-lg max-w-none [&_strong]:text-ink-900 [&_p]:text-slate-700 [&_p]:leading-relaxed">
            {getBodyParagraphs(c)}
          </div>
        </section>

        {/* What's included */}
        <section className="mb-14">
          <h2 className="font-heading text-3xl font-bold text-ink-900 mb-3">
            What Our Website Development Includes
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl">
            Every type of website, built specifically for {c.businessProfile}, not a generic template.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
        </section>

        {/* Mid-page CTA */}
        <div className="mb-14 flex flex-col items-center gap-4 rounded-2xl border border-brand-200 bg-brand-50/60 p-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm font-medium text-ink-900">
            Ready to launch a website for your {c.city} business? Let's talk about your goals.
          </p>
          <a href={waLink} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700">
            <MessageCircle className="h-4 w-4" />
            Get a Quote
          </a>
        </div>

        {/* Benefits */}
        <section className="mb-14">
          <h2 className="font-heading text-3xl font-bold text-ink-900 mb-3">What You Get</h2>
          <p className="text-slate-600 mb-8 max-w-2xl">Real outcomes for {c.businessProfile} in {c.city}, not vanity metrics.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {getBenefits(c).map(({ title, desc }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-ink-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Explore related services */}
        <section className="mb-14">
          <h2 className="font-heading text-xl font-semibold text-ink-900 mb-5">Pair Your Website With</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "All Services", href: "/services" },
              { label: "Website Pricing Plans", href: "/pricing?category=website-packages" },
              { label: "AI Agent Automation", href: "/ai-agent-automation-services" },
            ].map((item) => (
              <Link key={item.href} href={item.href}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md"
              >
                <span className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{item.label}</span>
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
              </Link>
            ))}
          </div>
        </section>

        {/* Other locations */}
        <section className="mb-14">
          <h2 className="font-heading text-xl font-semibold text-ink-900 mb-5">
            Website Development in Other {c.country} Cities
          </h2>
          <div className="grid gap-3 sm:grid-cols-3 mb-6">
            {otherCitiesSameCountry.map((o) => (
              <Link key={o.slug} href={`/website-development/${o.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md"
              >
                <div>
                  <p className="text-xs font-mono text-slate-600 mb-1">{o.country}</p>
                  <p className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{o.city}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
              </Link>
            ))}
          </div>
          <h3 className="font-heading text-lg font-semibold text-ink-900 mb-4">We Also Serve</h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {otherCountries.map((o) => (
              <Link key={o.slug} href={`/website-development/${o.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md"
              >
                <div>
                  <p className="text-xs font-mono text-slate-600 mb-1">{o.country}</p>
                  <p className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{o.city}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-14">
          <h2 className="font-heading text-2xl font-semibold text-ink-900 mb-5">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {pageFaqs.map((item) => (
              <div key={item.q} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-ink-900 mb-2">{item.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 p-8 text-center shadow-xl shadow-brand-600/25">
          <h2 className="font-heading text-2xl font-bold text-white mb-3">
            Free Website Development Consultation in {c.city}
          </h2>
          <p className="text-brand-100 mb-6">
            Talk to our team today. No sales pitch, just a clear plan for your business.
          </p>
          <a href={waLink} className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-brand-700 shadow-lg transition hover:bg-brand-50">
            <MessageCircle className="h-5 w-5" />
            Chat on WhatsApp Now
          </a>
          <p className="mt-4 text-xs text-brand-200">
            Or email: <a href={`mailto:${siteConfig.email}`} className="underline">{siteConfig.email}</a>
          </p>
        </div>
      </div>
    </>
  );
}
