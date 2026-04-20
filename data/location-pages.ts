/**
 * Location Landing Pages — Data
 * 50 pages: 10 Delhi NCR locations × 5 services
 * Used by: app/[location-service]/page.tsx
 */

export interface LocationData {
  city:            string;
  citySlug:        string;
  state:           string;
  localRef1:       string;
  localRef2:       string;
  localRef3:       string;
  businessProfile: string;
  marketContext:   string;
  competitionNote: string;
}

export interface ServiceData {
  name:          string;
  shortName:     string;
  slug:          string;
  titleKeyword:  string;
  what:          string;
  benefit:       string;
  outcome:       string;
  approach:      string;
  audience:      string;
}

export interface LocationPageConfig {
  slug:          string;
  metaTitle:     string;
  metaDesc:      string;
  h1:            string;
  heroSubtext:   string;
  canonicalUrl:  string;
  location:      LocationData;
  service:       ServiceData;
}

// ─── Locations ────────────────────────────────────────────────────────────────
export const locations: LocationData[] = [
  {
    city: "Noida", citySlug: "noida", state: "Uttar Pradesh",
    localRef1: "Sector 62 tech hub", localRef2: "Sector 18 commercial strip", localRef3: "Film City creative corridor",
    businessProfile: "IT firms, BPOs, startups, and retail businesses",
    marketContext: "one of India's fastest-growing IT and e-commerce corridors",
    competitionNote: "Noida's digital landscape grows more competitive every quarter as thousands of new businesses launch online"
  },
  {
    city: "Faridabad", citySlug: "faridabad", state: "Haryana",
    localRef1: "NIT industrial area", localRef2: "Sector 28 commercial hub", localRef3: "Crown Interiorz Mall business zone",
    businessProfile: "manufacturing firms, local retailers, and service businesses",
    marketContext: "a major industrial and manufacturing hub rapidly shifting customer acquisition to digital channels",
    competitionNote: "Faridabad businesses that delay going digital risk losing customers to competitors who already rank on Google"
  },
  {
    city: "Ghaziabad", citySlug: "ghaziabad", state: "Uttar Pradesh",
    localRef1: "Indirapuram township", localRef2: "Kaushambi business district", localRef3: "NH-9 commercial corridor",
    businessProfile: "traders, SMEs, healthcare providers, and educational institutes",
    marketContext: "a rapidly urbanising gateway city between Delhi and western UP with a growing online-first consumer base",
    competitionNote: "Ghaziabad's expanding middle class researches every purchase on Google before spending a rupee"
  },
  {
    city: "Greater Noida", citySlug: "greater-noida", state: "Uttar Pradesh",
    localRef1: "Knowledge Park tech corridor", localRef2: "Alpha commercial street", localRef3: "Expo Mart business district",
    businessProfile: "tech companies, educational institutions, real estate developers, and startups",
    marketContext: "a planned smart city attracting investment and skilled talent from across India",
    competitionNote: "Greater Noida's rapid infrastructure boom makes digital visibility critical for every new business entering the market"
  },
  {
    city: "Delhi", citySlug: "delhi", state: "Delhi",
    localRef1: "Connaught Place business hub", localRef2: "Karol Bagh commercial market", localRef3: "Rajouri Garden trade zone",
    businessProfile: "enterprises, D2C brands, healthcare providers, and B2B service companies",
    marketContext: "India's capital and one of the world's most competitive digital markets",
    competitionNote: "Delhi's massive and diverse consumer base makes Google visibility non-negotiable for any business that wants sustainable growth"
  },
  {
    city: "Dwarka", citySlug: "dwarka", state: "Delhi",
    localRef1: "Dwarka Sector 10 business district", localRef2: "Dwarka Expressway commercial corridor", localRef3: "Sector 12 retail zone",
    businessProfile: "residential service providers, educational institutes, clinics, and local retailers",
    marketContext: "one of Delhi's largest planned sub-cities with a high-income, digitally-active residential base",
    competitionNote: "Dwarka's affluent residents actively search online for every service they need"
  },
  {
    city: "Rohini", citySlug: "rohini", state: "Delhi",
    localRef1: "Rohini Sector 18 market", localRef2: "Rithala metro commercial zone", localRef3: "Pacific Mall Rohini district",
    businessProfile: "local retailers, coaching centres, clinics, and food and beverage businesses",
    marketContext: "one of Delhi's most densely populated and commercially active residential districts",
    competitionNote: "Rohini's dense, digitally-connected population is searching for local services on Google every single day"
  },
  {
    city: "Saket", citySlug: "saket", state: "Delhi",
    localRef1: "Select Citywalk business district", localRef2: "Saket Courts commercial hub", localRef3: "South Delhi premium retail zone",
    businessProfile: "premium retailers, law firms, luxury clinics, and high-end food and beverage businesses",
    marketContext: "South Delhi's upscale commercial and legal hub with premium consumer spending power",
    competitionNote: "Saket's high-spending clientele expects a polished digital presence from every brand before making contact"
  },
  {
    city: "Indirapuram", citySlug: "indirapuram", state: "Uttar Pradesh",
    localRef1: "Aditya Mall business zone", localRef2: "Nyay Khand commercial sector", localRef3: "Shipra Riviera residential corridor",
    businessProfile: "housing society services, clinics, coaching institutes, and neighbourhood retailers",
    marketContext: "Ghaziabad's most populous and fastest-growing residential township with a young, tech-savvy population",
    competitionNote: "Indirapuram's residents research every service provider online before making a decision"
  },
  {
    city: "Lajpat Nagar", citySlug: "lajpat-nagar", state: "Delhi",
    localRef1: "Central Market shopping district", localRef2: "South Ex commercial corridor", localRef3: "Ring Road trade zone",
    businessProfile: "garment traders, wholesalers, restaurants, and local service businesses",
    marketContext: "one of Delhi's most iconic and highest-footfall commercial markets, now rapidly going digital",
    competitionNote: "Lajpat Nagar's mix of wholesale and retail trade is shifting to hybrid online-offline models — and early movers are winning"
  },
];

// ─── Services ─────────────────────────────────────────────────────────────────
export const locationServices: ServiceData[] = [
  {
    name: "SEO Agency", shortName: "SEO", slug: "seo-agency", titleKeyword: "SEO Agency",
    what: "search engine optimisation",
    benefit: "rank higher on Google and attract consistent organic traffic",
    outcome: "first-page Google rankings and compounding organic leads",
    approach: "technical SEO audits, on-page optimisation, local SEO, and white-hat link building",
    audience: "local businesses, e-commerce stores, and service providers"
  },
  {
    name: "Web Development", shortName: "Web Dev", slug: "web-developer", titleKeyword: "Web Developer",
    what: "website design and development",
    benefit: "get a fast, conversion-optimised website that generates leads around the clock",
    outcome: "a high-performance website that turns visitors into paying customers",
    approach: "custom website design, mobile-first development, SEO-ready architecture, and speed optimisation",
    audience: "businesses needing a new website, a redesign, or a full e-commerce store"
  },
  {
    name: "Digital Marketing", shortName: "Digital Marketing", slug: "digital-marketing", titleKeyword: "Digital Marketing Agency",
    what: "digital marketing",
    benefit: "grow brand awareness, leads, and revenue across every digital channel",
    outcome: "measurable growth in traffic, leads, and brand recognition",
    approach: "integrated campaigns across SEO, Google Ads, Meta Ads, social media, and email marketing",
    audience: "growth-stage businesses, D2C brands, and service companies"
  },
  {
    name: "Google Ads", shortName: "Google Ads", slug: "google-ads", titleKeyword: "Google Ads Agency",
    what: "Google Ads management",
    benefit: "generate immediate, qualified leads through targeted pay-per-click campaigns",
    outcome: "high-intent leads within days of campaign launch",
    approach: "keyword strategy, compelling ad copy, smart bidding, conversion tracking, and continuous optimisation",
    audience: "businesses that need instant visibility and leads without waiting months for SEO results"
  },
  {
    name: "Social Media Marketing", shortName: "Social Media", slug: "social-media-agency", titleKeyword: "Social Media Agency",
    what: "social media marketing",
    benefit: "build brand authority and drive sales through Instagram, Facebook, and LinkedIn",
    outcome: "an engaged social audience that converts into loyal, paying customers",
    approach: "content strategy, creative design, paid social campaigns, and community management",
    audience: "consumer brands, lifestyle businesses, and B2B companies building social proof"
  },
];

// ─── Build all 50 page configs ────────────────────────────────────────────────
const SITE_URL = "https://www.mayankdigitallabs.in";

export const locationPages: LocationPageConfig[] = locations.flatMap(loc =>
  locationServices.map(svc => {
    const slug = `${svc.slug}-${loc.citySlug}`;
    return {
      slug,
      metaTitle:   `${svc.titleKeyword} in ${loc.city} | Mayank Digital Labs`,
      metaDesc:    buildMetaDesc(loc, svc),
      h1:          `${svc.titleKeyword} in ${loc.city}`,
      heroSubtext: `Trusted by ${loc.businessProfile} across ${loc.localRef1} and ${loc.localRef2}. Results-driven ${svc.what} built for ${loc.city}'s competitive market.`,
      canonicalUrl: `${SITE_URL}/${slug}`,
      location:    loc,
      service:     svc,
    };
  })
);

function buildMetaDesc(loc: LocationData, svc: ServiceData): string {
  const map: Record<string, string> = {
    'seo-agency':          `Looking for a trusted SEO agency in ${loc.city}? Mayank Digital Labs helps ${loc.businessProfile} in ${loc.localRef1} rank on Google page 1. Free consultation.`,
    'web-developer':       `Need a web developer in ${loc.city}? Mayank Digital Labs builds fast, mobile-first websites for ${loc.businessProfile} near ${loc.localRef1}. Free consultation.`,
    'digital-marketing':   `Top digital marketing agency in ${loc.city}. We grow ${loc.businessProfile} near ${loc.localRef1} with SEO, Google Ads, and social media. Free strategy call.`,
    'google-ads':          `Expert Google Ads management in ${loc.city}. PPC campaigns for ${loc.businessProfile} in ${loc.localRef1}. Start getting leads this week. Free consultation.`,
    'social-media-agency': `Leading social media agency in ${loc.city}. We manage Instagram, Facebook & LinkedIn for ${loc.businessProfile} near ${loc.localRef1}. Free strategy call.`,
  };
  return map[svc.slug] ?? `Professional ${svc.name} in ${loc.city}. Serving ${loc.businessProfile} across ${loc.localRef1}. Book a free consultation with Mayank Digital Labs.`;
}

/** Quick lookup: find a page by slug */
export function getLocationPage(slug: string): LocationPageConfig | undefined {
  return locationPages.find(p => p.slug === slug);
}
