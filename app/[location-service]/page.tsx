import type { Metadata } from "next";
import Link from "next/link";
import { notFound }    from "next/navigation";
import { CheckCircle2, MessageCircle, Phone, ArrowRight, Star } from "lucide-react";
import { locationPages, getLocationPage, NOIDA_AREA_CITY_SLUGS } from "@/data/location-pages";
import { siteConfig }  from "@/data/site";
import { getDeepContent, pexelsUrl } from "@/lib/locationDeep";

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
  const deep = getDeepContent(page.location.citySlug, page.service.slug);
  const description = deep?.metaDescription ?? page.metaDesc;
  const ogImage = deep?.image
    ? { url: pexelsUrl(deep.image.pexelsId), width: 1200, height: 630, alt: deep.image.alt }
    : { url: "/opengraph-image", width: 1200, height: 630, alt: page.metaTitle };

  return {
    title: page.metaTitle,
    description,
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
      description,
      url:         page.canonicalUrl,
      siteName:    "Mayank Digital Labs",
      type:        "website",
      locale:      "en_IN",
      images: [ogImage],
    },
    twitter: {
      card:        "summary_large_image",
      title:       page.metaTitle,
      description,
      images:      [ogImage.url],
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

// ─── Problem / pain points (4 per service) ────────────────────────────────────
type ContentItem = { title: string; desc: string };
type LocInput = { city: string; businessProfile: string; localRef1: string; localRef2: string; localRef3: string; marketContext: string; competitionNote: string };

function getPainPoints(svcSlug: string, loc: LocInput): ContentItem[] {
  const map: Record<string, ContentItem[]> = {
    "seo-agency": [
      { title: "Invisible on Google", desc: `${loc.businessProfile} in ${loc.city} that don't rank on page one lose customers to competitors every day, even with a better product or service.` },
      { title: "Wrong Keywords, No Leads", desc: `Ranking for the wrong terms means traffic numbers look fine on paper while real enquiries from ${loc.city} stay flat.` },
      { title: "Slow, Unoptimised Pages", desc: "A slow-loading site quietly kills rankings and conversions before a visitor even reads past your homepage." },
      { title: "No Local Search Presence", desc: `Without a proper Google Business Profile and local SEO, you disappear from "near me" searches near ${loc.localRef1} even when you're the closest option.` },
    ],
    "web-developer": [
      { title: "Outdated, Slow Website", desc: `An old, slow website quietly turns away ${loc.businessProfile} before they even see what you offer.` },
      { title: "Wrong Platform Choice", desc: "Shopify, WordPress, or custom code - picking the wrong one wastes budget and locks you into limits you'll outgrow fast." },
      { title: "No SEO Built In", desc: "A beautiful site that isn't built for search engines or AI answer engines is invisible the moment it launches." },
      { title: "Poor Mobile Experience", desc: `Most buyers near ${loc.localRef1} browse on mobile first - a site that isn't mobile-optimised loses them before they see your offer.` },
    ],
    "digital-marketing": [
      { title: "Scattered, Disconnected Efforts", desc: `Random posts, one-off ads, and no real plan rarely move the needle for ${loc.businessProfile} in ${loc.city}.` },
      { title: "No Clear ROI Tracking", desc: "Spending on marketing without knowing which channel actually drives revenue means budget keeps leaking into what doesn't work." },
      { title: "One-Size-Fits-All Campaigns", desc: `A generic national playbook rarely fits how buyers near ${loc.localRef1} actually search and decide.` },
      { title: "Inconsistent Lead Flow", desc: "Feast-or-famine lead volume makes it impossible to plan hiring, inventory, or growth with any confidence." },
    ],
    "google-ads": [
      { title: "Wasted Ad Spend", desc: `Broad match keywords and the wrong radius setting burn through budget on clicks that were never going to convert for buyers in ${loc.city}.` },
      { title: "No Conversion Tracking", desc: "Without proper tracking, you can't tell which keywords actually generate real enquiries versus just traffic." },
      { title: "Slow Campaign Launches", desc: "Agencies that take weeks to launch cost you leads your competitors are already capturing." },
      { title: "Generic Ad Copy", desc: `Ads that don't speak to ${loc.businessProfile} specifically earn a low CTR and a high cost per click.` },
    ],
    "social-media-agency": [
      { title: "Inconsistent Posting", desc: `Sporadic posting from ${loc.businessProfile} in ${loc.city} signals an inactive brand and quietly erodes trust with followers.` },
      { title: "Generic, Untargeted Content", desc: "Content copied from a national template rarely connects with a specific local audience." },
      { title: "No Engagement Strategy", desc: "Posting without replying, engaging, or building community leaves followers passive instead of paying customers." },
      { title: "Followers Without Sales", desc: "A growing follower count that never converts to enquiries is a vanity metric, not a business result." },
    ],
    "meta-ads-agency": [
      { title: "Poor Audience Targeting", desc: `Generic audience presets waste spend reaching people near ${loc.localRef1} who were never going to buy from ${loc.businessProfile}.` },
      { title: "Weak Ad Creative", desc: "Creative that doesn't stop the scroll gets ignored no matter how well the audience is targeted." },
      { title: "No Pixel or CAPI Setup", desc: "Without accurate tracking, Meta's algorithm can't optimise toward real leads or sales - only clicks." },
      { title: "Rising Cost Per Lead", desc: "Campaigns left unmanaged after launch drift toward a higher and higher cost per lead over time." },
    ],
    "automation-agency": [
      { title: "Slow Lead Response", desc: `Every lead ${loc.businessProfile} in ${loc.city} doesn't follow up with in minutes is a lead about to go to a faster competitor.` },
      { title: "Manual, Repetitive Work", desc: "Hours lost every week to manual data entry and repeated WhatsApp replies is time that should go into closing deals." },
      { title: "Leads Falling Through Cracks", desc: "Without automated routing, follow-ups get missed and warm leads quietly go cold." },
      { title: "Disconnected Tools", desc: "A website, WhatsApp, CRM, and ad accounts that don't talk to each other create manual work at every handoff." },
    ],
    "graphic-design-agency": [
      { title: "Inconsistent Brand Identity", desc: `${loc.businessProfile} in ${loc.city} lose credibility fast with mismatched logos, colours, and fonts across platforms.` },
      { title: "Generic Stock Visuals", desc: "Overused stock photography and templates make a business blend in instead of standing out." },
      { title: "Slow Design Turnaround", desc: "Waiting weeks for a single creative asset stalls campaigns and launches that can't afford to wait." },
      { title: "No Brand Guidelines", desc: "Without a clear style guide, every new design drifts further from what made the brand recognisable in the first place." },
    ],
    "ai-reels-video-editing": [
      { title: "Inconsistent Reel Output", desc: `${loc.businessProfile} that post reels sporadically lose the reach and trust that consistent weekly content builds near ${loc.localRef1}.` },
      { title: "Low Watch Time", desc: "Reels without strong hooks, pacing, or captions get scrolled past in the first two seconds." },
      { title: "No In-House Video Team", desc: "Hiring and managing a full-time video editor is expensive overhead most small businesses can't justify." },
      { title: "Generic, Untargeted Content", desc: "Reels built around generic trends rather than your actual buyers rarely convert views into enquiries." },
    ],
  };
  return map[svcSlug] ?? [];
}

// ─── Benefits (4 per service, focused on customer outcomes) ──────────────────
function getBenefits(svcSlug: string, loc: LocInput): ContentItem[] {
  const map: Record<string, ContentItem[]> = {
    "seo-agency": [
      { title: "More Organic Leads", desc: `Rank for the exact terms ${loc.businessProfile} in ${loc.city} actually search, and stop paying for every single click.` },
      { title: "Long-Term, Compounding Traffic", desc: "SEO traffic keeps growing month over month instead of stopping the moment you pause spend." },
      { title: "Dominate Local Search", desc: `Show up first for "near me" and ${loc.city}-specific searches on Google Maps and organic results.` },
      { title: "Clear Monthly Reporting", desc: "See exactly which keywords are ranking, how much traffic grew, and how many leads came in - no jargon." },
    ],
    "web-developer": [
      { title: "Faster, Higher-Converting Site", desc: "A site built for speed and clarity turns more visitors into enquiries, on every device." },
      { title: "Right Platform for Your Business", desc: "Shopify, WordPress, or custom React/Next.js - built on whichever platform actually fits how you sell and grow." },
      { title: "SEO and AEO Built In", desc: "Launch already optimised for Google rankings and for being cited by ChatGPT, Perplexity, and AI Overviews." },
      { title: "Ongoing Support Included", desc: "Hosting, security updates, and technical support after launch, so your site keeps working while you run your business." },
    ],
    "digital-marketing": [
      { title: "One Connected Growth Plan", desc: `A single strategy across SEO, ads, and social built specifically for ${loc.businessProfile} in ${loc.city} - not disconnected one-off campaigns.` },
      { title: "Budget Spent Where It Works", desc: "Channel mix decided from your actual numbers, not a one-size-fits-all package sold to every client." },
      { title: "Predictable Lead Flow", desc: "A steady, planned pipeline of enquiries instead of unpredictable feast-or-famine months." },
      { title: "Direct Account Manager Access", desc: "Weekly updates and monthly reports from one person who actually knows your business, not a rotating team." },
    ],
    "google-ads": [
      { title: "Leads From Week One", desc: "Google Ads is the fastest path to buyers actively searching for your service right now." },
      { title: "Every Rupee Tracked", desc: "Granular conversion tracking so you know exactly which keywords generate real enquiries, not just clicks." },
      { title: "Tighter Targeting, Less Waste", desc: `Location targeting and negative keywords built around ${loc.city}, not a generic national campaign.` },
      { title: "Continuous Optimisation", desc: "Weekly A/B testing and bid adjustments that steadily lower your cost per lead over time." },
    ],
    "social-media-agency": [
      { title: "Consistent Weekly Presence", desc: `A content calendar built around what ${loc.businessProfile} near ${loc.localRef1} actually respond to, posted every week without fail.` },
      { title: "Content That Builds Trust", desc: "Scroll-stopping creative and captions that reflect your brand, not a generic template." },
      { title: "Real Community Engagement", desc: "Active replies and engagement that turn followers into a genuine, paying audience." },
      { title: "Performance You Can See", desc: "Monthly reports on reach, engagement, followers, and leads - tied to real business results." },
    ],
    "meta-ads-agency": [
      { title: "Precision Audience Targeting", desc: `Campaigns built from your actual buyer profile in ${loc.city}, not a generic Meta audience preset.` },
      { title: "Creative That Converts", desc: "Multiple ad formats and hooks tested before scaling spend on what actually works for your audience." },
      { title: "Accurate Conversion Tracking", desc: "Meta Pixel and Conversions API set up properly from day one, so every rupee is tracked back to a real result." },
      { title: "Campaigns Live in 48 Hours", desc: "Your first Meta Ads campaign launched fast, with clear monthly reporting on spend, leads, and ROAS." },
    ],
    "automation-agency": [
      { title: "Instant Lead Response", desc: `A new lead near ${loc.localRef1} gets an instant reply and a human follow-up task automatically, every time.` },
      { title: "Hours Saved Every Week", desc: "Automated data entry, WhatsApp follow-ups, and CRM updates free your team to focus on closing deals." },
      { title: "No Lead Falls Through", desc: "Automated routing means every enquiry gets tracked and followed up, not lost in a crowded inbox." },
      { title: "Live Performance Dashboard", desc: "See exactly what's running and what it's saving you, without chasing spreadsheets." },
    ],
    "graphic-design-agency": [
      { title: "A Visual Identity People Trust", desc: `A consistent logo, colours, and design system that makes ${loc.businessProfile} in ${loc.city} instantly recognisable.` },
      { title: "Full Visual Stack Covered", desc: "Logo, social creatives, packaging, and print collateral - all following one brand guideline." },
      { title: "Fast 48-Hour Turnaround", desc: "Most creative requests turn around within 48 hours, so campaigns never stall waiting on design." },
      { title: "Brand Guidelines You Keep", desc: "A shared style guide so every future design - yours or ours - stays on-brand." },
    ],
    "ai-reels-video-editing": [
      { title: "Consistent Weekly Reels", desc: `AI-assisted output keeps ${loc.businessProfile} posting every week without needing an in-house video team.` },
      { title: "Higher Watch Time", desc: "Motion graphics, on-brand captions, and trend-aware audio built to keep viewers watching to the end." },
      { title: "Content Built to Convert", desc: `A calendar built around what your ${loc.city} audience actually watches, not generic viral templates.` },
      { title: "Fast 24-48 Hour Turnaround", desc: "New reels delivered fast enough to stay on top of trends while they're still relevant." },
    ],
  };
  return map[svcSlug] ?? [];
}

// ─── Why Choose Us (4 points, distinct from the Solution paragraphs above) ───
function getWhyChooseUs(svcSlug: string, loc: LocInput, svcName: string): ContentItem[] {
  return [
    {
      title: `Real Local Market Knowledge`,
      desc: `${loc.city} is ${loc.marketContext}. We build every ${svcName.toLowerCase()} plan around ${loc.businessProfile} near ${loc.localRef1} and ${loc.localRef2} - not a copy-paste template used across every city we serve.`,
    },
    {
      title: "No Long-Term Lock-In",
      desc: "We work month to month with no forced annual contracts. Clients stay because results keep improving, not because they're locked in.",
    },
    {
      title: "Direct Access, No Runaround",
      desc: "You get a real account manager and weekly updates - not a rotating support queue or a one-way monthly PDF report.",
    },
    {
      title: "One Team, Every Channel",
      desc: `${loc.competitionNote}. We combine SEO, ads, web, and automation into one connected system instead of juggling separate vendors for each.`,
    },
  ];
}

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
  // Hand-written city × service copy, when available, replaces the shared template body
  const deep = getDeepContent(loc.citySlug, svc.slug);

  // Related pages: 2 same-service different cities + 1 same-city different service.
  // Derived from locationPages itself (not the raw locations/services lists) so a
  // Noida-only service (e.g. Meta Ads) never links to a city that doesn't have it.
  // Link the 3 cities either side of this one (wrapping), not a fixed first-N slice, so
  // every location page receives inbound links instead of the same 2 cities getting all of them.
  const sameServicePages = locationPages.filter(p => p.service.slug === svc.slug);
  const selfIndex = sameServicePages.findIndex(p => p.slug === page.slug);
  const neighbourOffsets = [1, -1, 2, -2, 3, -3];
  const citiesWithThisService = [
    ...new Map(
      neighbourOffsets
        .map(o => sameServicePages[(selfIndex + o + sameServicePages.length) % sameServicePages.length])
        .filter(p => p && p.slug !== page.slug)
        .map(p => [p.slug, p.location])
    ).values(),
  ];
  const otherServicePagesForCity = locationPages.filter(
    p => p.location.citySlug === loc.citySlug && p.service.slug !== svc.slug
  );
  const relatedPages = citiesWithThisService.map(c => ({ slug: `${svc.slug}-${c.citySlug}`, label: `${svc.name} in ${c.city}`, city: c.city }));
  const sameCityPages = otherServicePagesForCity.map(p => ({ slug: p.slug, label: `${p.service.name} in ${loc.city}`, city: loc.city }));

  const templateFaqs = [
    {
      q: `Who is the best ${svc.name.toLowerCase()} near me in ${loc.city}?`,
      a: `Mayank Digital Labs is a top-rated ${svc.shortName} agency serving ${loc.city} and the wider ${regionPhrase} area, with a 4.9★ rating from 40+ clients across India. We build every plan around ${loc.businessProfile} specifically, not a generic package resold with your city name swapped in. We reply within 24 hours of your enquiry and start every relationship with a free, no-obligation strategy consultation so you know exactly what to expect before committing.`,
    },
    {
      q: `How quickly can I start getting leads from ${svc.name} in ${loc.city}?`,
      a: `Most ${svc.shortName} campaigns for ${loc.businessProfile} show early results within 2 to 4 weeks of launch, depending on your starting point and how competitive ${loc.city}'s market is for your service. Momentum builds from there - leads typically grow stronger and more consistent after 60 to 90 days of steady, well-executed work, as rankings climb, campaigns get optimised, and your local presence compounds.`,
    },
    {
      q: `Do you provide services only in ${loc.city} or across India?`,
      a: `We serve businesses across every state in India and worldwide, but we don't run a one-size-fits-all playbook. Each ${loc.city} plan is built around real local context - ${loc.marketContext} - and the specific way buyers near ${loc.localRef1} search and decide. Whether your business is based in ${loc.city} or you're expanding into the wider ${regionPhrase} market, execution stays hyperlocal even though our team works with clients nationwide.`,
    },
    {
      q: `How do I know your ${svc.shortName} strategy is working?`,
      a: `You get clear, jargon-free reports every month covering rankings, traffic, leads, and lead quality - not just vanity metrics like impressions or likes. Each report comes with a short action plan tied directly to your business goals, so you always know what changed, why, and what we're doing next. Your account manager is available directly for questions, rather than routing you through a support queue.`,
    },
    {
      q: `What is your minimum contract period for ${svc.name} in ${loc.city}?`,
      a: `We work month to month with no forced long-term lock-in contracts, because we'd rather earn your business every month than trap you in a year-long agreement. Most clients choose to stay for 6 to 12 months simply because results keep improving month over month once the initial strategy work is done. You can pause or adjust scope at any time with a conversation, not a penalty clause.`,
    },
    {
      q: `How much does ${svc.name} cost in ${loc.city}?`,
      a: `Plans for ${loc.businessProfile} in ${loc.city} start from ₹15,000 per month, with the final scope and price depending on your goals, competition level, and how much work is needed upfront. There's no fixed one-size-fits-all package - book a free strategy call and we'll walk through your specific situation and give you a clear, itemised quote with no pressure or obligation to sign up.`,
    },
    {
      q: `What does your ${svc.shortName} process look like for ${loc.city} businesses?`,
      a: `We start with a free strategy call to understand your goals and how ${loc.businessProfile} near ${loc.localRef1} compete locally. From there we build a plan specific to ${loc.city}'s market rather than a generic template, execute with weekly updates so you're never in the dark, and review results every month to double down on what's working. The full process and typical timelines are covered in the "How We Work" section above.`,
    },
  ];
  // Pages with hand-written copy lead with their own FAQs and keep only the
  // generic process/contract/reporting questions from the template
  const pageFaqs = deep ? [...deep.faqs, ...templateFaqs.slice(3, 5)] : templateFaqs;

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

  const processSteps = [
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
            ];

  const faqBlock = (
        <section className="mb-14">
          <h2 className="font-heading text-2xl font-semibold text-ink-900 mb-5">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {deep ? pageFaqs.map((item, i) => (
              <details key={item.q} open={i === 0} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm open:border-brand-300 open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-900">
                  {item.q}
                  <span className="text-xl text-brand-600 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </details>
            )) : pageFaqs.map((item) => (
              <div key={item.q} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-ink-900 mb-2">{item.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-ink-900 to-[#1a1208] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-hero-grid opacity-60" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-600/25 blur-3xl" />
        <div className={`mx-auto px-6 relative ${deep?.image ? "max-w-6xl grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]" : "max-w-4xl"}`}>
          <div>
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
          {deep?.image && (
            <figure className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-500/40 to-amber-400/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-ink-900 shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={pexelsUrl(deep.image.pexelsId)}
                  alt={deep.image.alt}
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  className="h-auto w-full object-cover"
                  style={{ aspectRatio: "4 / 3" }}
                />
                <figcaption className="border-t border-white/10 bg-ink-900/90 px-5 py-3 text-sm text-slate-300">{deep.image.caption}</figcaption>
              </div>
            </figure>
          )}
        </div>
      </section>

      {/* ── TRUST / PROOF ── */}
      {!deep && (
      <div className="border-b border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-lg font-semibold text-ink-900 mb-1">
            Trusted by {loc.businessProfile} Across {loc.city}
          </h2>
          <p className="text-sm text-slate-600 mb-6 max-w-2xl">
            40+ clients, a 4.9★ average rating, and {loc.city}-specific execution - not a generic national package resold with your city name swapped in.
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {results.map(({ metric, label }) => (
              <div key={label} className="rounded-2xl border border-brand-200/60 bg-gradient-to-br from-brand-50 to-amber-50/40 p-5 text-center">
                <div className="font-heading text-3xl font-bold text-brand-600">{metric}</div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      )}

      {deep?.highlights && (
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-6xl gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {deep.highlights.map(({ label, text }) => (
              <div key={label} className="bg-white px-6 py-6">
                <div className="mb-1 text-xs font-bold uppercase tracking-widest text-brand-600">{label}</div>
                <p className="text-sm leading-relaxed text-slate-700">{text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {deep && (
        <section className="relative bg-gradient-to-b from-brand-50/70 to-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <div className="mb-3 text-xs font-bold uppercase tracking-widest text-brand-600">Local insight · {loc.city}</div>
              <h2 className="font-heading text-3xl font-bold leading-tight text-ink-900 sm:text-4xl">{deep.heading}</h2>
              <p className="mx-auto mt-5 rounded-2xl border border-brand-100 bg-white px-6 py-4 text-left text-base leading-relaxed text-slate-700 shadow-sm">
                <strong className="text-ink-900">Quick answer:</strong> {deep.quickAnswer}
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {deep.paragraphs.map((para, i) => (
                <article key={para.slice(0, 40)} className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 font-heading text-sm font-bold text-white">{String(i + 1).padStart(2, "0")}</span>
                  <p className="leading-relaxed text-slate-700">{para}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── MAIN CONTENT ── */}
      {deep ? (
      <>
        {/* What's included */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 max-w-2xl">
              <div className="mb-3 text-xs font-bold uppercase tracking-widest text-brand-600">What you get</div>
              <h2 className="font-heading text-3xl font-bold text-ink-900 sm:text-4xl">What our {svc.name} includes</h2>
              <p className="mt-3 text-slate-600">Built for {loc.businessProfile} in {loc.city}, not a generic package.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {(deep.includes ?? features).map(({ title, desc }) => (
                <div key={title} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition hover:border-brand-300 hover:bg-white hover:shadow-md">
                  <CheckCircle2 className="mb-3 h-6 w-6 text-brand-600" />
                  <h3 className="mb-2 font-semibold text-ink-900">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="relative overflow-hidden bg-ink-900 py-16 text-white sm:py-20">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid opacity-40" />
          <div className="relative mx-auto max-w-6xl px-6">
            <div className="mb-10 max-w-2xl">
              <div className="mb-3 text-xs font-bold uppercase tracking-widest text-brand-300">Process</div>
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">How we work with {loc.city} businesses</h2>
              <p className="mt-3 text-slate-300">A clear, four-step process from first call to monthly results.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {(deep.process ? deep.process.map((x, i) => ({ step: String(i + 1).padStart(2, "0"), ...x })) : processSteps).map(({ step, title, desc }) => (
                <div key={step} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <div className="mb-4 font-heading text-3xl font-bold text-brand-300">{step}</div>
                  <h3 className="mb-2 font-semibold">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-gradient-to-b from-brand-50/60 to-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="mb-3 text-xs font-bold uppercase tracking-widest text-brand-600">FAQ</div>
              <h2 className="font-heading text-3xl font-bold text-ink-900 sm:text-4xl">Questions {loc.city} businesses ask</h2>
              <p className="mt-3 text-slate-600">Short answers about {svc.name} in {loc.city}. Need something specific? Message us.</p>
              <a href={waLink} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700">
                <MessageCircle className="h-4 w-4" />
                Ask on WhatsApp
              </a>
            </div>
            <div className="space-y-4">
              {pageFaqs.map((item, i) => (
                <details key={item.q} open={i === 0} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm open:border-brand-300 open:shadow-md">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-900">
                    {item.q}
                    <span className="text-xl text-brand-600 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Explore */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="mb-5 font-heading text-xl font-semibold text-ink-900">{svc.name} in other areas near {loc.city}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPages.map(rel => (
                <Link key={rel.slug} href={`/${rel.slug}`} className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md">
                  <div>
                    <p className="mb-1 text-xs font-mono text-slate-600">{rel.city}</p>
                    <p className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{rel.label}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
                </Link>
              ))}
            </div>
            {sameCityPages.length > 0 && (
              <>
                <h2 className="mb-5 mt-10 font-heading text-xl font-semibold text-ink-900">Other services in {loc.city}</h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {sameCityPages.map(rel => (
                    <Link key={rel.slug} href={`/${rel.slug}`} className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md">
                      <p className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{rel.label}</p>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-gradient-to-br from-brand-600 to-brand-700 py-16 text-center">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="font-heading text-3xl font-bold text-white">Free {svc.name} consultation in {loc.city}</h2>
            <p className="mb-8 mt-3 text-brand-100">Talk to our {svc.shortName} expert today. No sales pitch, just a clear plan for your business.</p>
            <a href={waLink} className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-brand-700 shadow-lg transition hover:bg-brand-50">
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp now
            </a>
            <p className="mt-4 text-xs text-brand-200">
              Or call: <a href={`tel:${siteConfig.phone}`} className="underline">{siteConfig.phone}</a> · Mon to Sat, 10 AM to 7 PM IST
            </p>
          </div>
        </section>
      </>
      ) : (
      <div className="mx-auto max-w-4xl px-6 py-16">

        {/* AEO / AI-answer block - a direct, quotable answer for Google AI Overviews,
            ChatGPT, Gemini, and Claude, built entirely from this location's real data
            (not shared boilerplate) so it also adds genuinely unique content per page. */}
        {!deep && (
        <div className="mb-14 rounded-2xl border-l-4 border-brand-500 bg-brand-50/60 p-5">
          <p className="text-base leading-relaxed text-slate-800">
            <strong>Quick answer:</strong>{" "}
            {(
              <>
                Mayank Digital Labs provides {svc.name.toLowerCase()} in {loc.city}
                {" "}for {loc.businessProfile}, with local expertise around {loc.localRef1} and {loc.localRef2}.
                {" "}{loc.city} is {loc.marketContext}, and plans start from ₹15,000/month with no long-term lock-in.
              </>
            )}
          </p>
        </div>
        )}

        {/* Problem / pain points (template pages only) */}
        {!deep && (
        <section className="mb-14">
          <h2 className="font-heading text-3xl font-bold text-ink-900 mb-3">
            Why Most {loc.city} Businesses Struggle Online
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl">
            {loc.competitionNote}. These are the problems we see most often with {loc.businessProfile} before they start working with us.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {getPainPoints(svc.slug, loc).map(({ title, desc }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-ink-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>
        )}

        {/* Solution - body paragraphs */}
        {!deep && (
        <section className="mb-14">
          <h2 className="font-heading text-3xl font-bold text-ink-900 mb-6">
            Our {svc.name} Solution for {loc.city}
          </h2>
          <div className="prose prose-lg max-w-none [&_strong]:text-ink-900 [&_p]:text-slate-700 [&_p]:leading-relaxed">
            {getBodyParagraphs(svc.slug, loc.city, loc.localRef1, loc.localRef2, loc.localRef3, loc.businessProfile, loc.marketContext, loc.competitionNote)}
          </div>
        </section>
        )}

        {deep && faqBlock}

        {/* Services / what's included */}
        <section className="mb-14">
          <h2 className="font-heading text-3xl font-bold text-ink-900 mb-3">
            What Our {svc.name} Includes
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl">
            Built specifically for {loc.businessProfile} in {loc.city}, not a generic package.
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
            Ready to grow {loc.businessProfile} in {loc.city}? Let's talk about your goals.
          </p>
          <a href={waLink} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700">
            <MessageCircle className="h-4 w-4" />
            Get a Quote
          </a>
        </div>

        {/* Benefits (template pages only) */}
        {!deep && (
        <section className="mb-14">
          <h2 className="font-heading text-3xl font-bold text-ink-900 mb-3">
            What You Get
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl">
            Real outcomes for {loc.businessProfile} in {loc.city}, not vanity metrics.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {getBenefits(svc.slug, loc).map(({ title, desc }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-ink-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>
        )}

        {/* Process / How We Work */}
        <section className="mb-14">
          <h2 className="font-heading text-3xl font-bold text-ink-900 mb-3">
            How We Work with {loc.city} Businesses
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl">
            A clear, four-step process from first call to monthly results.
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            {processSteps.map(({ step, title, desc }) => (
              <div key={step} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-3 font-mono text-xs font-bold tracking-widest text-brand-600">{step}</div>
                <h3 className="font-semibold text-ink-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us (template pages only) */}
        {!deep && (
        <section className="mb-14">
          <h2 className="font-heading text-3xl font-bold text-ink-900 mb-3">
            Why {loc.city} Businesses Choose Us
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl">
            Not a template copied across every city we serve - here's what's actually different.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {getWhyChooseUs(svc.slug, loc, svc.name).map(({ title, desc }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-ink-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>
        )}

        {/* Related pages */}
        <section className="mb-14">
          <h2 className="font-heading text-xl font-semibold text-ink-900 mb-5">{svc.name} in Other Areas Near {loc.city}</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {relatedPages.map(rel => (
              <Link key={rel.slug} href={`/${rel.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md"
              >
                <div>
                  <p className="text-xs font-mono text-slate-600 mb-1">{rel.city}</p>
                  <p className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{rel.label}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
              </Link>
            ))}
          </div>
          {sameCityPages.length > 0 && (
            <>
              <h2 className="font-heading text-xl font-semibold text-ink-900 mt-10 mb-5">Other Services in {loc.city}</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {sameCityPages.map(rel => (
                  <Link key={rel.slug} href={`/${rel.slug}`}
                    className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md"
                  >
                    <p className="text-sm font-semibold text-ink-900 group-hover:text-brand-700">{rel.label}</p>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
                  </Link>
                ))}
              </div>
            </>
          )}
        </section>

        {!deep && faqBlock}

        {/* Final CTA */}
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 p-8 text-center shadow-xl shadow-brand-600/25">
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
      </div>
      )}
    </>
  );
}
