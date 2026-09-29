import type { Metadata } from "next";
import Link from "next/link";
import { notFound }    from "next/navigation";
import { CheckCircle2, MessageCircle, Phone, ArrowRight, Star } from "lucide-react";
import { locationPages, getLocationPage, NOIDA_AREA_CITY_SLUGS } from "@/data/location-pages";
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
  ...NOIDA_AREA_CITY_SLUGS,
]);

// ─── Broader keyword coverage per service (so more search queries match) ──────
const EXTRA_KEYWORDS: Record<string, string[]> = {
  "web-developer": [
    "Shopify website development", "WordPress website design", "React Next.js website development",
    "custom website development company", "ecommerce website development", "AEO answer engine optimisation",
    "GEO generative engine optimisation", "AI search SEO", "LLM SEO", "website design company",
    "top 10 website designer", "top website designer", "best website designer", "free website designer",
    "freelance website designer", "website designer fees", "website designer near me",
    "top 10 website developer", "affordable website designer", "cheap website designer",
    "website agency", "web design agency", "website design agency", "website designing company",
    "website designing company near me", "website designing company with price", "website design company",
    "website development company", "best website agency", "website developer near me", "hire website developer",
    "website development company reviews", "website development cost", "website development packages",
    "website redesign company", "website maintenance company", "ecommerce website developer",
    "landing page design company", "responsive website design company", "mobile app website developer",
    "website agency in India", "best website design company", "top 5 website design company",
    "website designer India", "near me website designer", "best website development company",
    "website development company in Delhi NCR", "website making company", "website making company near me",
  ],
  "seo-agency": [
    "technical SEO agency", "AEO agency", "GEO agency", "AI search optimisation agency",
    "best SEO agency near me", "top 10 SEO company", "top SEO agency", "SEO agency near me",
    "SEO services near me", "SEO agency near me reviews", "SEO agency contact number", "SEO company fees",
    "SEO cost per month", "affordable SEO agency", "cheap SEO services", "freelance SEO expert",
    "best SEO company for small business", "local SEO agency", "SEO agency packages", "SEO consultant near me",
    "Google ranking agency", "SEO agency reviews", "monthly SEO packages", "SEO expert near me",
  ],
  "digital-marketing": [
    "best digital marketing agency near me", "top 10 digital marketing agency", "digital marketing agency near me",
    "digital marketing company fees", "digital marketing agency cost", "digital marketing agency for small business",
    "digital marketing consultant near me", "freelance digital marketer", "affordable digital marketing agency",
    "digital marketing packages", "full service digital marketing agency", "digital marketing agency reviews",
    "digital marketing company near me", "best digital marketing company", "digital marketing agency contact number",
  ],
  "google-ads": [
    "best Google Ads agency near me", "top Google Ads company", "Google Ads agency near me",
    "Google Ads management fees", "PPC agency near me", "Google Ads expert near me", "Google Ads consultant",
    "affordable Google Ads agency", "Google Ads agency cost", "certified Google Ads agency",
    "Google Ads agency reviews", "Google Ads management company", "PPC management agency near me",
  ],
  "social-media-agency": [
    "best social media agency near me", "social media marketing agency near me", "social media management company",
    "Instagram marketing agency near me", "social media agency fees", "social media agency cost",
    "affordable social media marketing", "freelance social media manager", "social media agency packages",
    "social media agency reviews", "social media management company near me", "Instagram growth agency",
  ],
  "meta-ads-agency": [
    "Facebook ads agency", "Instagram ads agency", "Meta advertising agency", "meta ad agency near me",
    "best meta ad agency near me", "best meta ads agency", "meta ads agency near me reviews",
    "meta ads agency near me contact number", "social media marketing agency near me",
    "Facebook ads agency near me", "Instagram ads company", "Meta ads management fees", "Meta ads agency cost",
    "affordable Meta ads agency", "Meta ads expert near me", "Meta ads agency packages", "Meta ads agency in Delhi",
  ],
  "automation-agency": [
    "AI automation agency", "n8n automation agency", "WhatsApp automation agency", "CRM automation agency",
    "AI automation agency near me", "marketing automation company", "business automation agency",
    "WhatsApp automation company near me", "CRM automation cost", "chatbot development company",
    "automation agency fees", "affordable automation services", "n8n developer near me", "Zapier expert",
    "automation consultant near me", "AI chatbot company", "workflow automation company",
  ],
  "graphic-design-agency": [
    "logo design agency", "AI image graphics", "social media creative design",
    "graphic design agency near me", "best graphic designer near me", "logo design company near me",
    "freelance graphic designer", "graphic design fees", "affordable graphic design agency",
    "graphic design agency cost", "branding agency near me", "graphic design company reviews",
    "creative design agency", "logo design company", "brand identity design agency",
  ],
  "ai-reels-video-editing": [
    "reels editing agency", "video editing agency", "AI video generation", "short form video agency",
    "reels editing near me", "video editor near me", "best video editing agency", "freelance video editor",
    "reels editing cost", "video editing agency fees", "Instagram reels agency", "short video maker near me",
    "affordable video editing services", "AI video generation agency", "YouTube shorts editing agency",
  ],
};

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
      ...(EXTRA_KEYWORDS[page.service.slug]?.map(k => `${k} ${page.location.city}`) ?? []),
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
  "seo-agency":            "SEO & Organic Growth",
  "web-developer":         "Web Design & Development",
  "digital-marketing":     "Full-Stack Digital Marketing",
  "google-ads":            "Google Ads / PPC",
  "social-media-agency":   "Social Media Marketing",
  "meta-ads-agency":       "Meta Ads / Facebook & Instagram",
  "automation-agency":     "AI & Marketing Automation",
  "graphic-design-agency": "Graphic Design & Branding",
  "ai-reels-video-editing":"AI Reels & Video Editing",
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
    { title: "Shopify & WordPress",   desc: "Full Shopify and WordPress builds - stores, business sites, and blogs, done right." },
    { title: "Custom React & Next.js",desc: "Fully custom-coded sites in React and Next.js for businesses that need more than a template." },
    { title: "E-Commerce Stores",     desc: "WooCommerce and Shopify stores optimised for Indian payment gateways." },
    { title: "Technical SEO + AEO/GEO",desc: "Full SEO from launch - technical SEO, on-page SEO, AEO and GEO so AI tools cite you too." },
    { title: "Website Redesigns",     desc: "Modernise your existing site without losing any current SEO equity." },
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
  "meta-ads-agency": [
    { title: "Audience Research",     desc: "Precise targeting built from your actual buyer profile, not guesswork." },
    { title: "Creative Ad Design",    desc: "Scroll-stopping static, carousel, and video ad creative that converts." },
    { title: "Pixel & CAPI Setup",    desc: "Accurate conversion tracking with Meta Pixel and Conversions API." },
    { title: "Instagram & Facebook Ads", desc: "Campaigns across Feed, Stories, and Reels placements." },
    { title: "A/B Testing",           desc: "Continuous creative and audience testing to lower your cost per lead." },
    { title: "ROAS Reporting",        desc: "Clear monthly reports tied to spend, leads, and return on ad spend." },
  ],
  "automation-agency": [
    { title: "n8n & Zapier Workflows",desc: "Custom automation workflows that connect your tools and eliminate manual work." },
    { title: "AI Chatbots",           desc: "AI-powered chatbots that qualify leads and answer FAQs around the clock." },
    { title: "CRM Integration",       desc: "Zoho, Salesforce, and HubSpot setup with automated lead routing." },
    { title: "WhatsApp Automation",   desc: "Automated WhatsApp follow-ups, reminders, and order updates." },
    { title: "Email Sequences",       desc: "Automated nurture sequences that convert leads without manual effort." },
    { title: "Reporting Dashboards",  desc: "Automated reports so you see performance without chasing spreadsheets." },
  ],
  "graphic-design-agency": [
    { title: "Logo & Brand Identity", desc: "A distinct visual identity that makes your business instantly recognisable." },
    { title: "Social Media Creatives",desc: "On-brand posts, carousels, and story templates ready to publish." },
    { title: "AI Image Graphics",     desc: "AI-assisted image graphics produced fast without losing brand quality." },
    { title: "Packaging Design",      desc: "Product packaging and label design that stands out on the shelf." },
    { title: "Print & Digital Collateral", desc: "Brochures, business cards, banners, and presentation decks." },
    { title: "Brand Guidelines",      desc: "A clear style guide so every future design stays on-brand." },
  ],
  "ai-reels-video-editing": [
    { title: "AI-Assisted Reels",     desc: "AI-generated and AI-edited reels produced faster than manual editing." },
    { title: "Short-Form Video Editing", desc: "Fast-turnaround editing for Instagram Reels and YouTube Shorts." },
    { title: "Motion Graphics",       desc: "Animated text, transitions, and overlays that boost watch time." },
    { title: "Trend-Based Content",   desc: "Reels built around current trends and audio for maximum reach." },
    { title: "Captions & Subtitles",  desc: "Auto-generated, on-brand captions for silent, mobile-first viewing." },
    { title: "Content Calendar",      desc: "A steady publishing schedule so your reels post consistently." },
  ],
};

// ─── Results per service ──────────────────────────────────────────────────────
const serviceResults: Record<string, Array<{ metric: string; label: string }>> = {
  "seo-agency":            [{ metric: "+250%", label: "Organic traffic" }, { metric: "3–6 mo", label: "To page 1" }, { metric: "40+", label: "Happy clients" }, { metric: "4.9★", label: "Rating" }],
  "web-developer":         [{ metric: "<2s",   label: "Page load" },       { metric: "100%",   label: "Mobile" },    { metric: "3–4wk", label: "Delivery" },   { metric: "4.9★", label: "Rating" }],
  "digital-marketing":     [{ metric: "+180%", label: "Lead volume" },     { metric: "-40%",   label: "Cost/lead" }, { metric: "40+",   label: "Clients" },    { metric: "4.9★", label: "Rating" }],
  "google-ads":            [{ metric: "Day 1", label: "Leads start" },     { metric: "3–5×",   label: "ROAS" },      { metric: "-35%",  label: "Avg. CPC" },   { metric: "4.9★", label: "Rating" }],
  "social-media-agency":   [{ metric: "3–5×",  label: "Engagement" },      { metric: "+120%",  label: "Followers" }, { metric: "40+",   label: "Brands" },     { metric: "4.9★", label: "Rating" }],
  "meta-ads-agency":       [{ metric: "3–5×",  label: "ROAS" },            { metric: "-30%",   label: "Cost/lead" }, { metric: "48hrs", label: "To launch" },  { metric: "4.9★", label: "Rating" }],
  "automation-agency":     [{ metric: "10+hrs",label: "Saved/week" },      { metric: "24/7",   label: "Lead capture" }, { metric: "2–3wk", label: "Setup time" }, { metric: "4.9★", label: "Rating" }],
  "graphic-design-agency": [{ metric: "48hrs", label: "Turnaround" },      { metric: "100%",   label: "Brand-fit" },    { metric: "40+",   label: "Brands" },     { metric: "4.9★", label: "Rating" }],
  "ai-reels-video-editing":[{ metric: "24–48hrs", label: "Turnaround" },   { metric: "3–5×",   label: "Watch time" },   { metric: "40+",   label: "Brands" },     { metric: "4.9★", label: "Rating" }],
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
        <p>Your website works 24 hours a day. It is your best sales tool. In {cityName}'s {marketContext}, businesses near {localRef1} and {localRef2} win online before rivals get a chance. If your site is slow or old, you lose sales every day. We are a <strong>website development company for {cityName} businesses</strong> that builds on Shopify, WordPress, or fully custom React and Next.js code, whichever platform actually fits your business.</p>
        <p>Our process is clear. We start with a call to learn your goals and pick the right platform - Shopify for a store, WordPress for content-heavy sites, or custom React/Next.js when you need full control and speed. Then we show you designs for your sign-off, build, test on all devices, and launch. Most sites go live in 3 to 4 weeks. Every site ships with full-spectrum SEO built in from day one - technical SEO, on-page SEO, AEO (answer engine optimisation), and GEO (generative engine optimisation) - so you show up on Google and get cited by AI tools like ChatGPT, Perplexity, and Google AI Overviews.</p>
        <p>We design the site around who actually buys from you. For {businessProfile}, that usually means a homepage that answers a buyer's first three questions in seconds, clear service pages, and a contact form that is impossible to miss - whether your customer is browsing near {localRef3} or comparing you to a rival across {cityName}.</p>
        <p>{competitionNote}. A good website is the base for all your digital work - SEO, Google Ads, Meta Ads, and automation all convert better on a site built right. Whether you are near {localRef3} or across {cityName}, let us build yours right.</p>
      </>
    ),
    "digital-marketing": (
      <>
        <p>{cityName} is {marketContext}. {competitionNote}. Random posts and one-off ads do not grow {businessProfile} in {cityName} - you need a clear plan that puts your brand in front of the right people every week. We are a full-service <strong>digital marketing agency in {cityName}</strong> that builds these plans for {businessProfile}.</p>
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
        <p>You get a monthly report with clicks, cost, and leads for your {cityName} campaigns. No jargon. We work on your account every week and can have ads live for {businessProfile} within 48 hours.</p>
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
    "meta-ads-agency": (
      <>
        <p>Facebook and Instagram put your business in front of exactly the people who are likely to buy - if the targeting and creative are right. {cityName} is {marketContext}, and {businessProfile} near {localRef1} and {localRef2} are increasingly won on Meta before a buyer ever searches on Google. We run <strong>Meta Ads for {cityName} businesses</strong> that want real return on every rupee spent.</p>
        <p>We start with the actual buyer profile for {businessProfile} near {localRef2}, not a generic audience preset. We set up Meta Pixel and Conversions API properly from day one so every rupee of spend is tracked back to a real lead or sale - not just a click. {competitionNote}, so campaigns that look good on paper but do not convert get cut fast.</p>
        <p>For {businessProfile}, creative decides most of your result. A carousel that works for a business near {localRef1} often falls flat for one near {localRef3} - so we test multiple ad formats, hooks, and offers before scaling spend on what actually works for your {cityName} audience.</p>
        <p>You get a monthly report on spend, leads, cost per lead, and ROAS for your {cityName} audience - in plain language. We can have your first Meta Ads campaign for {businessProfile} live within 48 hours.</p>
      </>
    ),
    "automation-agency": (
      <>
        <p>Every lead you do not follow up with in minutes is a lead you are about to lose to a competitor. {businessProfile} in {cityName} lose hours every week to manual data entry, repeated WhatsApp replies, and follow-ups that fall through the cracks. We build <strong>AI and marketing automation for {cityName} businesses</strong> that removes that manual work entirely.</p>
        <p>{cityName} is {marketContext}. {competitionNote}, and the businesses that respond to a lead first usually win it. We build automated workflows using n8n and Zapier that connect your website, WhatsApp, CRM, and ad accounts, so a new lead near {localRef1} gets an instant reply and a human follow-up task - automatically, every time.</p>
        <p>For {businessProfile}, the highest-impact automations are usually lead routing, WhatsApp follow-up sequences, and CRM setup in Zoho or Salesforce. We map your actual workflow first - what happens when a lead comes in near {localRef3} - then automate the repetitive parts and leave the judgment calls to your team.</p>
        <p>Most automation systems go live in 2 to 3 weeks. You get a dashboard showing exactly what is running and what it is saving you, whether your business operates near {localRef1} or across {cityName}.</p>
      </>
    ),
    "graphic-design-agency": (
      <>
        <p>Buyers judge your business by how it looks online before they ever speak to you. {businessProfile} in {cityName} lose credibility fast with inconsistent logos, mismatched colours, and generic stock graphics. We are a <strong>graphic design agency for {cityName} businesses</strong> that builds a visual identity people actually trust.</p>
        <p>{cityName} is {marketContext}. {competitionNote}, so a scroll-stopping creative near {localRef1} needs to look different from what works near {localRef3} - we design around your actual audience, not a generic template pack.</p>
        <p>For {businessProfile}, we cover the full visual stack - logo and brand identity, social media creatives, packaging, and print collateral - plus AI-assisted image graphics for when you need high volume fast without losing quality. Every asset follows one brand guideline so your business looks the same whether someone finds you near {localRef2} or on Instagram.</p>
        <p>Most creative requests turn around in 48 hours. You get a shared brand guideline document so every future design - yours or ours - stays on-brand, across {cityName} and beyond.</p>
      </>
    ),
    "ai-reels-video-editing": (
      <>
        <p>Reels are how most people in {cityName} discover new businesses now - not search, not ads, just their Instagram and YouTube feed. {businessProfile} that post reels consistently near {localRef1} and {localRef2} build reach that ads alone cannot buy. We produce <strong>AI reels and short-form video editing for {cityName} businesses</strong> that want to show up in the feed every week.</p>
        <p>{cityName} is {marketContext}. {competitionNote}, so we use AI-assisted generation and editing to keep your reel output consistent without needing an in-house video team. Every reel gets motion graphics, on-brand captions, and trend-aware audio so it performs, not just publishes.</p>
        <p>For {businessProfile}, the reels that actually convert usually mix behind-the-scenes content, customer proof, and quick tips relevant to buyers near {localRef3} - we build your content calendar around what your specific {cityName} audience actually watches to the end, not generic viral templates.</p>
        <p>Most reels turn around in 24 to 48 hours. You get a steady publishing calendar so your feed never goes quiet, whether you are building a following near {localRef1} or across {cityName}.</p>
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

  // Related pages: 2 same-service different cities + 1 same-city different service.
  // Derived from locationPages itself (not the raw locations/services lists) so a
  // Noida-only service (e.g. Meta Ads) never links to a city that doesn't have it.
  const citiesWithThisService = locationPages
    .filter(p => p.service.slug === svc.slug && p.location.citySlug !== loc.citySlug)
    .map(p => p.location)
    .slice(0, 2);
  const otherServicePageForCity = locationPages.find(
    p => p.location.citySlug === loc.citySlug && p.service.slug !== svc.slug
  );
  const relatedPages = [
    ...citiesWithThisService.map(c => ({ slug: `${svc.slug}-${c.citySlug}`, label: `${svc.name} in ${c.city}`, city: c.city })),
    ...(otherServicePageForCity
      ? [{ slug: otherServicePageForCity.slug, label: `${otherServicePageForCity.service.name} in ${loc.city}`, city: loc.city }]
      : []),
  ];

  const pageFaqs = [
    {
      q: `Who is the best ${svc.name.toLowerCase()} near me in ${loc.city}?`,
      a: `Mayank Digital Labs is a top-rated ${svc.shortName} agency serving ${loc.city} and the wider ${regionPhrase} area, with a 4.9★ rating from 40+ clients. We reply within 24 hours and start with a free, no-obligation consultation.`,
    },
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

        {/* AEO / AI-answer block - a direct, quotable answer for Google AI Overviews,
            ChatGPT, Gemini, and Claude, built entirely from this location's real data
            (not shared boilerplate) so it also adds genuinely unique content per page. */}
        <div className="mb-10 rounded-2xl border-l-4 border-brand-500 bg-brand-50/60 p-5">
          <p className="text-base leading-relaxed text-slate-800">
            <strong>Quick answer:</strong> Mayank Digital Labs provides {svc.name.toLowerCase()} in {loc.city}
            {" "}for {loc.businessProfile}, with local expertise around {loc.localRef1} and {loc.localRef2}.
            {" "}{loc.city} is {loc.marketContext}, and plans start from ₹15,000/month with no long-term lock-in.
          </p>
        </div>

        {/* Body paragraphs */}
        <div className="prose prose-lg max-w-none mb-10 [&_strong]:text-ink-900 [&_p]:text-slate-700 [&_p]:leading-relaxed">
          {getBodyParagraphs(svc.slug, loc.city, loc.localRef1, loc.localRef2, loc.localRef3, loc.businessProfile, loc.marketContext, loc.competitionNote)}
        </div>

        {/* Why this city's businesses work with us - a second, freshly-composed
            paragraph using all of this location's real local data, distinct from
            the service paragraphs above, to add further genuine per-page depth. */}
        <div className="prose prose-lg max-w-none mb-14 [&_strong]:text-ink-900 [&_p]:text-slate-700 [&_p]:leading-relaxed">
          <h2 className="font-heading text-2xl font-bold text-ink-900 mb-4">Why {loc.city} Businesses Work With Us</h2>
          <p>
            {loc.city} is {loc.marketContext}, built around {loc.businessProfile}. {loc.competitionNote}.
            From {loc.localRef1} to {loc.localRef2}, and around {loc.localRef3}, we build {svc.what} that fits
            how buyers in {loc.city} actually search and decide - not a template copied across every city we serve.
          </p>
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
                desc: `We start with a 30-minute call to understand your goals and how ${loc.businessProfile} compete around ${loc.localRef1}. No sales pitch - just a clear picture of what is achievable.`,
              },
              {
                step: "02",
                title: "Custom Plan Built for Your Market",
                desc: `We build a plan around your business, not a template. ${loc.city} is ${loc.marketContext}, so we use that local data - not a Mumbai or Bangalore playbook - to find the fastest path to results.`,
              },
              {
                step: "03",
                title: "Execution with Weekly Updates",
                desc: `We get to work near ${loc.localRef2} and beyond, and keep you in the loop. You get a weekly summary of what was done and what comes next. No black box - you always know where things stand.`,
              },
              {
                step: "04",
                title: "Monthly Review and Scale",
                desc: `Every month we review results against ${loc.city}'s real market - ${loc.competitionNote} - and adjust the plan. When something works, we do more of it. Your account manager is one message away.`,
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
