/**
 * Global Website Development Landing Pages — Data
 * 5 major countries × 9 major cities = 45 pages.
 * Used by: app/website-development/[country-city]/page.tsx
 */

export interface GlobalCity {
  country: string;
  countrySlug: string;
  countryCode: string; // ISO 3166-1 alpha-2
  city: string;
  citySlug: string;
  slug: string; // `${countrySlug}-${citySlug}` — used as the route param
  region: string; // state / province / emirate / nation-region
  metaDesc: string; // 150–158 chars, pre-generated for exact length compliance
  localRef1: string;
  localRef2: string;
  businessProfile: string;
  marketContext: string;
  timezoneNote: string;
}

export const globalCities: GlobalCity[] = [
  // ─── United States ──────────────────────────────────────────────────────
  {
    country: "United States", countrySlug: "usa", countryCode: "US",
    city: "New York", citySlug: "new-york", slug: "usa-new-york", region: "New York", metaDesc: "Website development company for New York businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "Manhattan's Financial District", localRef2: "Brooklyn's startup corridor",
    businessProfile: "finance firms, law practices, D2C brands, and professional service providers",
    marketContext: "the largest business and finance hub in North America",
    timezoneNote: "EST (UTC-5)",
  },
  {
    country: "United States", countrySlug: "usa", countryCode: "US",
    city: "Los Angeles", citySlug: "los-angeles", slug: "usa-los-angeles", region: "California", metaDesc: "Website development company for Los Angeles businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "Downtown LA's corporate towers", localRef2: "Silicon Beach's tech and media startups",
    businessProfile: "media production houses, e-commerce brands, and creative agencies",
    marketContext: "one of the world's largest entertainment and creative-economy markets",
    timezoneNote: "PST (UTC-8)",
  },
  {
    country: "United States", countrySlug: "usa", countryCode: "US",
    city: "Chicago", citySlug: "chicago", slug: "usa-chicago", region: "Illinois", metaDesc: "Website development company for Chicago businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "The Loop's financial district", localRef2: "River North's agency and tech scene",
    businessProfile: "logistics firms, manufacturers, and B2B service companies",
    marketContext: "a major Midwest hub for logistics, finance, and manufacturing",
    timezoneNote: "CST (UTC-6)",
  },
  {
    country: "United States", countrySlug: "usa", countryCode: "US",
    city: "Houston", citySlug: "houston", slug: "usa-houston", region: "Texas", metaDesc: "Website development company for Houston businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Energy Corridor", localRef2: "Downtown Houston's medical and business district",
    businessProfile: "energy companies, healthcare providers, and industrial suppliers",
    marketContext: "a leading energy, healthcare, and industrial business center",
    timezoneNote: "CST (UTC-6)",
  },
  {
    country: "United States", countrySlug: "usa", countryCode: "US",
    city: "Miami", citySlug: "miami", slug: "usa-miami", region: "Florida", metaDesc: "Website development company for Miami businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start at USD $300 per project.",
    localRef1: "Brickell's financial district", localRef2: "Wynwood's creative and retail scene",
    businessProfile: "real estate firms, hospitality brands, and import/export businesses",
    marketContext: "a fast-growing gateway for trade, real estate, and tourism in the Americas",
    timezoneNote: "EST (UTC-5)",
  },
  {
    country: "United States", countrySlug: "usa", countryCode: "US",
    city: "San Francisco", citySlug: "san-francisco", slug: "usa-san-francisco", region: "California", metaDesc: "Website development company for San Francisco businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Starting at just USD $300.",
    localRef1: "SOMA's startup and tech corridor", localRef2: "the Financial District",
    businessProfile: "SaaS startups, tech companies, and venture-backed businesses",
    marketContext: "the heart of the global technology and startup ecosystem",
    timezoneNote: "PST (UTC-8)",
  },
  {
    country: "United States", countrySlug: "usa", countryCode: "US",
    city: "Dallas", citySlug: "dallas", slug: "usa-dallas", region: "Texas", metaDesc: "Website development company for Dallas businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "Uptown Dallas's corporate offices", localRef2: "the Design District",
    businessProfile: "corporate headquarters, real estate firms, and retail chains",
    marketContext: "a major corporate and logistics hub for the southern United States",
    timezoneNote: "CST (UTC-6)",
  },
  {
    country: "United States", countrySlug: "usa", countryCode: "US",
    city: "Seattle", citySlug: "seattle", slug: "usa-seattle", region: "Washington", metaDesc: "Website development company for Seattle businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "South Lake Union's tech campuses", localRef2: "Downtown Seattle's business core",
    businessProfile: "tech companies, SaaS startups, and e-commerce brands",
    marketContext: "a leading Pacific Northwest hub for technology and e-commerce",
    timezoneNote: "PST (UTC-8)",
  },
  {
    country: "United States", countrySlug: "usa", countryCode: "US",
    city: "Boston", citySlug: "boston", slug: "usa-boston", region: "Massachusetts", metaDesc: "Website development company for Boston businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Seaport District's innovation hub", localRef2: "Back Bay's professional services firms",
    businessProfile: "biotech firms, education-linked businesses, and professional service providers",
    marketContext: "a major hub for biotech, education, and healthcare innovation",
    timezoneNote: "EST (UTC-5)",
  },

  // ─── United Kingdom ─────────────────────────────────────────────────────
  {
    country: "United Kingdom", countrySlug: "uk", countryCode: "GB",
    city: "London", citySlug: "london", slug: "uk-london", region: "England", metaDesc: "Website development company for London businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the City of London's financial district", localRef2: "Canary Wharf's corporate towers",
    businessProfile: "finance firms, law practices, and global professional services companies",
    marketContext: "one of the world's leading financial and business capitals",
    timezoneNote: "GMT (UTC+0)",
  },
  {
    country: "United Kingdom", countrySlug: "uk", countryCode: "GB",
    city: "Manchester", citySlug: "manchester", slug: "uk-manchester", region: "England", metaDesc: "Website development company for Manchester businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "Spinningfields' business district", localRef2: "MediaCityUK's digital and media hub",
    businessProfile: "digital agencies, media companies, and retail brands",
    marketContext: "a leading hub for media, digital, and professional services outside London",
    timezoneNote: "GMT (UTC+0)",
  },
  {
    country: "United Kingdom", countrySlug: "uk", countryCode: "GB",
    city: "Birmingham", citySlug: "birmingham", slug: "uk-birmingham", region: "England", metaDesc: "Website development company for Birmingham businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Colmore Business District", localRef2: "Brindleyplace's corporate offices",
    businessProfile: "manufacturers, law firms, and financial service providers",
    marketContext: "one of the UK's largest regional business and manufacturing centers",
    timezoneNote: "GMT (UTC+0)",
  },
  {
    country: "United Kingdom", countrySlug: "uk", countryCode: "GB",
    city: "Edinburgh", citySlug: "edinburgh", slug: "uk-edinburgh", region: "Scotland", metaDesc: "Website development company for Edinburgh businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "New Town's financial district", localRef2: "Edinburgh Park's corporate campus",
    businessProfile: "financial services firms, tourism businesses, and professional practices",
    marketContext: "Scotland's capital and a major European financial services center",
    timezoneNote: "GMT (UTC+0)",
  },
  {
    country: "United Kingdom", countrySlug: "uk", countryCode: "GB",
    city: "Glasgow", citySlug: "glasgow", slug: "uk-glasgow", region: "Scotland", metaDesc: "Website development company for Glasgow businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the International Financial Services District", localRef2: "Merchant City's retail and hospitality scene",
    businessProfile: "retail brands, hospitality businesses, and financial service firms",
    marketContext: "Scotland's largest city and a key commercial and retail hub",
    timezoneNote: "GMT (UTC+0)",
  },
  {
    country: "United Kingdom", countrySlug: "uk", countryCode: "GB",
    city: "Leeds", citySlug: "leeds", slug: "uk-leeds", region: "England", metaDesc: "Website development company for Leeds businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start at USD $300 per project.",
    localRef1: "Leeds city centre's financial quarter", localRef2: "the South Bank regeneration district",
    businessProfile: "legal firms, financial services companies, and retail businesses",
    marketContext: "a major financial and legal services hub in the north of England",
    timezoneNote: "GMT (UTC+0)",
  },
  {
    country: "United Kingdom", countrySlug: "uk", countryCode: "GB",
    city: "Bristol", citySlug: "bristol", slug: "uk-bristol", region: "England", metaDesc: "Website development company for Bristol businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "Temple Quarter's tech and creative hub", localRef2: "the Harbourside business district",
    businessProfile: "tech startups, creative agencies, and aerospace-linked businesses",
    marketContext: "a growing hub for technology, creative industries, and aerospace",
    timezoneNote: "GMT (UTC+0)",
  },
  {
    country: "United Kingdom", countrySlug: "uk", countryCode: "GB",
    city: "Liverpool", citySlug: "liverpool", slug: "uk-liverpool", region: "England", metaDesc: "Website development company for Liverpool businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Baltic Triangle's creative and digital scene", localRef2: "Liverpool city centre's business district",
    businessProfile: "digital startups, creative businesses, and tourism-linked companies",
    marketContext: "a rapidly regenerating hub for digital, creative, and tourism businesses",
    timezoneNote: "GMT (UTC+0)",
  },
  {
    country: "United Kingdom", countrySlug: "uk", countryCode: "GB",
    city: "Sheffield", citySlug: "sheffield", slug: "uk-sheffield", region: "England", metaDesc: "Website development company for Sheffield businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Sheffield Digital Campus", localRef2: "the city centre's retail quarter",
    businessProfile: "manufacturers, tech startups, and education-linked businesses",
    marketContext: "a growing hub for advanced manufacturing and digital technology",
    timezoneNote: "GMT (UTC+0)",
  },

  // ─── Canada ─────────────────────────────────────────────────────────────
  {
    country: "Canada", countrySlug: "canada", countryCode: "CA",
    city: "Toronto", citySlug: "toronto", slug: "canada-toronto", region: "Ontario", metaDesc: "Website development company for Toronto businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Financial District on Bay Street", localRef2: "the King West tech and startup corridor",
    businessProfile: "finance firms, tech startups, and professional service companies",
    marketContext: "Canada's largest financial and business capital",
    timezoneNote: "EST (UTC-5)",
  },
  {
    country: "Canada", countrySlug: "canada", countryCode: "CA",
    city: "Vancouver", citySlug: "vancouver", slug: "canada-vancouver", region: "British Columbia", metaDesc: "Website development company for Vancouver businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "Downtown Vancouver's business core", localRef2: "Yaletown's tech and creative scene",
    businessProfile: "tech companies, real estate firms, and import/export businesses",
    marketContext: "a major Pacific gateway for trade, tech, and real estate",
    timezoneNote: "PST (UTC-8)",
  },
  {
    country: "Canada", countrySlug: "canada", countryCode: "CA",
    city: "Montreal", citySlug: "montreal", slug: "canada-montreal", region: "Quebec", metaDesc: "Website development company for Montreal businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "Ville-Marie's business district", localRef2: "the Mile End creative and tech hub",
    businessProfile: "tech startups, creative agencies, and manufacturing businesses",
    marketContext: "a leading bilingual hub for technology, aerospace, and creative industries",
    timezoneNote: "EST (UTC-5)",
  },
  {
    country: "Canada", countrySlug: "canada", countryCode: "CA",
    city: "Calgary", citySlug: "calgary", slug: "canada-calgary", region: "Alberta", metaDesc: "Website development company for Calgary businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Beltline business district", localRef2: "Calgary's downtown energy sector offices",
    businessProfile: "energy companies, logistics firms, and professional service providers",
    marketContext: "Canada's leading energy sector hub and a growing tech center",
    timezoneNote: "MST (UTC-7)",
  },
  {
    country: "Canada", countrySlug: "canada", countryCode: "CA",
    city: "Ottawa", citySlug: "ottawa", slug: "canada-ottawa", region: "Ontario", metaDesc: "Website development company for Ottawa businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Kanata tech corridor", localRef2: "downtown Ottawa's government and business district",
    businessProfile: "tech companies, government contractors, and professional service firms",
    marketContext: "Canada's capital and a growing hub for tech and public-sector services",
    timezoneNote: "EST (UTC-5)",
  },
  {
    country: "Canada", countrySlug: "canada", countryCode: "CA",
    city: "Edmonton", citySlug: "edmonton", slug: "canada-edmonton", region: "Alberta", metaDesc: "Website development company for Edmonton businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "downtown Edmonton's business core", localRef2: "the Edmonton Research Park",
    businessProfile: "energy suppliers, manufacturers, and local service businesses",
    marketContext: "a key energy and manufacturing hub in western Canada",
    timezoneNote: "MST (UTC-7)",
  },
  {
    country: "Canada", countrySlug: "canada", countryCode: "CA",
    city: "Winnipeg", citySlug: "winnipeg", slug: "canada-winnipeg", region: "Manitoba", metaDesc: "Website development company for Winnipeg businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Exchange District's business hub", localRef2: "downtown Winnipeg's commercial core",
    businessProfile: "manufacturers, agri-business companies, and retail brands",
    marketContext: "a central Canadian hub for manufacturing and agri-business",
    timezoneNote: "CST (UTC-6)",
  },
  {
    country: "Canada", countrySlug: "canada", countryCode: "CA",
    city: "Mississauga", citySlug: "mississauga", slug: "canada-mississauga", region: "Ontario", metaDesc: "Website development company for Mississauga businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Square One corporate district", localRef2: "the Airport Corporate Centre",
    businessProfile: "logistics firms, corporate offices, and retail businesses",
    marketContext: "a major logistics and corporate hub in the Greater Toronto Area",
    timezoneNote: "EST (UTC-5)",
  },
  {
    country: "Canada", countrySlug: "canada", countryCode: "CA",
    city: "Quebec City", citySlug: "quebec-city", slug: "canada-quebec-city", region: "Quebec", metaDesc: "Website development company for Quebec City businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Old Quebec business district", localRef2: "Sainte-Foy's commercial corridor",
    businessProfile: "tourism businesses, insurance firms, and professional service providers",
    marketContext: "a historic hub for tourism, insurance, and public administration",
    timezoneNote: "EST (UTC-5)",
  },

  // ─── Australia ──────────────────────────────────────────────────────────
  {
    country: "Australia", countrySlug: "australia", countryCode: "AU",
    city: "Sydney", citySlug: "sydney", slug: "australia-sydney", region: "New South Wales", metaDesc: "Website development company for Sydney businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Sydney CBD financial district", localRef2: "North Sydney's corporate offices",
    businessProfile: "finance firms, tech startups, and professional service companies",
    marketContext: "Australia's largest financial and business capital",
    timezoneNote: "AEST (UTC+10)",
  },
  {
    country: "Australia", countrySlug: "australia", countryCode: "AU",
    city: "Melbourne", citySlug: "melbourne", slug: "australia-melbourne", region: "Victoria", metaDesc: "Website development company for Melbourne businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Melbourne CBD's business core", localRef2: "the Docklands corporate precinct",
    businessProfile: "creative agencies, retail brands, and professional service firms",
    marketContext: "a leading hub for finance, creative industries, and education",
    timezoneNote: "AEST (UTC+10)",
  },
  {
    country: "Australia", countrySlug: "australia", countryCode: "AU",
    city: "Brisbane", citySlug: "brisbane", slug: "australia-brisbane", region: "Queensland", metaDesc: "Website development company for Brisbane businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Brisbane CBD business district", localRef2: "Fortitude Valley's creative and retail scene",
    businessProfile: "construction firms, tourism businesses, and retail brands",
    marketContext: "a fast-growing hub for construction, tourism, and logistics",
    timezoneNote: "AEST (UTC+10)",
  },
  {
    country: "Australia", countrySlug: "australia", countryCode: "AU",
    city: "Perth", citySlug: "perth", slug: "australia-perth", region: "Western Australia", metaDesc: "Website development company for Perth businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start at USD $300 per project.",
    localRef1: "the Perth CBD's corporate towers", localRef2: "West Perth's mining and energy offices",
    businessProfile: "mining companies, energy firms, and professional service providers",
    marketContext: "Australia's leading hub for mining, energy, and resource services",
    timezoneNote: "AWST (UTC+8)",
  },
  {
    country: "Australia", countrySlug: "australia", countryCode: "AU",
    city: "Adelaide", citySlug: "adelaide", slug: "australia-adelaide", region: "South Australia", metaDesc: "Website development company for Adelaide businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Adelaide CBD business district", localRef2: "the Lot Fourteen innovation precinct",
    businessProfile: "manufacturers, defence-linked businesses, and professional service firms",
    marketContext: "a growing hub for defence, manufacturing, and tech innovation",
    timezoneNote: "ACST (UTC+9:30)",
  },
  {
    country: "Australia", countrySlug: "australia", countryCode: "AU",
    city: "Gold Coast", citySlug: "gold-coast", slug: "australia-gold-coast", region: "Queensland", metaDesc: "Website development company for Gold Coast businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "Surfers Paradise's tourism and retail strip", localRef2: "Southport's commercial district",
    businessProfile: "tourism operators, hospitality brands, and real estate firms",
    marketContext: "one of Australia's largest tourism and hospitality economies",
    timezoneNote: "AEST (UTC+10)",
  },
  {
    country: "Australia", countrySlug: "australia", countryCode: "AU",
    city: "Canberra", citySlug: "canberra", slug: "australia-canberra", region: "Australian Capital Territory", metaDesc: "Website development company for Canberra businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Civic business district", localRef2: "the Canberra government and policy precinct",
    businessProfile: "government contractors, professional service firms, and tech companies",
    marketContext: "Australia's capital and a hub for government and public-sector services",
    timezoneNote: "AEST (UTC+10)",
  },
  {
    country: "Australia", countrySlug: "australia", countryCode: "AU",
    city: "Newcastle", citySlug: "newcastle", slug: "australia-newcastle", region: "New South Wales", metaDesc: "Website development company for Newcastle businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Newcastle CBD business core", localRef2: "the Honeysuckle waterfront precinct",
    businessProfile: "manufacturers, logistics firms, and retail businesses",
    marketContext: "a key industrial and logistics hub on Australia's east coast",
    timezoneNote: "AEST (UTC+10)",
  },
  {
    country: "Australia", countrySlug: "australia", countryCode: "AU",
    city: "Hobart", citySlug: "hobart", slug: "australia-hobart", region: "Tasmania", metaDesc: "Website development company for Hobart businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Hobart CBD waterfront district", localRef2: "Salamanca's retail and hospitality precinct",
    businessProfile: "tourism businesses, hospitality brands, and local retailers",
    marketContext: "Tasmania's capital and a growing tourism and hospitality economy",
    timezoneNote: "AEST (UTC+10)",
  },

  // ─── United Arab Emirates ───────────────────────────────────────────────
  {
    country: "United Arab Emirates", countrySlug: "uae", countryCode: "AE",
    city: "Dubai", citySlug: "dubai", slug: "uae-dubai", region: "Dubai", metaDesc: "Website development company for Dubai businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start at USD $300 per project.",
    localRef1: "the DIFC financial district", localRef2: "the Business Bay corporate corridor",
    businessProfile: "trading companies, real estate firms, and e-commerce brands",
    marketContext: "the Middle East's leading hub for trade, finance, and tourism",
    timezoneNote: "GST (UTC+4)",
  },
  {
    country: "United Arab Emirates", countrySlug: "uae", countryCode: "AE",
    city: "Abu Dhabi", citySlug: "abu-dhabi", slug: "uae-abu-dhabi", region: "Abu Dhabi", metaDesc: "Website development company for Abu Dhabi businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "Al Maryah Island's financial district", localRef2: "the Khalifa Industrial Zone",
    businessProfile: "energy companies, government-linked entities, and professional service firms",
    marketContext: "the UAE's capital and a major hub for energy and government services",
    timezoneNote: "GST (UTC+4)",
  },
  {
    country: "United Arab Emirates", countrySlug: "uae", countryCode: "AE",
    city: "Sharjah", citySlug: "sharjah", slug: "uae-sharjah", region: "Sharjah", metaDesc: "Website development company for Sharjah businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Sharjah Industrial Area", localRef2: "Al Majaz business corridor",
    businessProfile: "manufacturers, trading companies, and educational institutions",
    marketContext: "a major industrial and manufacturing hub in the UAE",
    timezoneNote: "GST (UTC+4)",
  },
  {
    country: "United Arab Emirates", countrySlug: "uae", countryCode: "AE",
    city: "Ajman", citySlug: "ajman", slug: "uae-ajman", region: "Ajman", metaDesc: "Website development company for Ajman businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start at USD $300 per project.",
    localRef1: "the Ajman Free Zone", localRef2: "Ajman's downtown commercial district",
    businessProfile: "SMEs, trading companies, and manufacturing businesses",
    marketContext: "a growing free-zone hub for SMEs and light manufacturing",
    timezoneNote: "GST (UTC+4)",
  },
  {
    country: "United Arab Emirates", countrySlug: "uae", countryCode: "AE",
    city: "Ras Al Khaimah", citySlug: "ras-al-khaimah", slug: "uae-ras-al-khaimah", region: "Ras Al Khaimah", metaDesc: "Website development company for Ras Al Khaimah businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Starting at just USD $300.",
    localRef1: "the RAK Free Trade Zone", localRef2: "Al Hamra business district",
    businessProfile: "manufacturers, tourism operators, and trading companies",
    marketContext: "a fast-growing hub for manufacturing, trade, and tourism",
    timezoneNote: "GST (UTC+4)",
  },
  {
    country: "United Arab Emirates", countrySlug: "uae", countryCode: "AE",
    city: "Fujairah", citySlug: "fujairah", slug: "uae-fujairah", region: "Fujairah", metaDesc: "Website development company for Fujairah businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Fujairah Port and free zone", localRef2: "Fujairah City's commercial district",
    businessProfile: "shipping companies, trading firms, and tourism businesses",
    marketContext: "the UAE's main port on the Gulf of Oman and a growing logistics hub",
    timezoneNote: "GST (UTC+4)",
  },
  {
    country: "United Arab Emirates", countrySlug: "uae", countryCode: "AE",
    city: "Umm Al Quwain", citySlug: "umm-al-quwain", slug: "uae-umm-al-quwain", region: "Umm Al Quwain", metaDesc: "Website development company for Umm Al Quwain businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Starting at just USD $300.",
    localRef1: "the UAQ Free Trade Zone", localRef2: "Umm Al Quwain's downtown commercial strip",
    businessProfile: "SMEs, manufacturers, and trading companies",
    marketContext: "a quieter, cost-effective emirate for SMEs and light industry",
    timezoneNote: "GST (UTC+4)",
  },
  {
    country: "United Arab Emirates", countrySlug: "uae", countryCode: "AE",
    city: "Al Ain", citySlug: "al-ain", slug: "uae-al-ain", region: "Abu Dhabi", metaDesc: "Website development company for Al Ain businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "Al Ain's central business district", localRef2: "the Al Ain Industrial Area",
    businessProfile: "agribusinesses, educational institutions, and local retailers",
    marketContext: "a historic oasis city and a hub for agribusiness and education",
    timezoneNote: "GST (UTC+4)",
  },
  {
    country: "United Arab Emirates", countrySlug: "uae", countryCode: "AE",
    city: "Khor Fakkan", citySlug: "khor-fakkan", slug: "uae-khor-fakkan", region: "Sharjah", metaDesc: "Website development company for Khor Fakkan businesses: fast, SEO-ready sites built to turn visitors into qualified leads. Plans start from USD $300 today.",
    localRef1: "the Khor Fakkan Container Terminal", localRef2: "Khor Fakkan's coastal commercial strip",
    businessProfile: "shipping and logistics companies, and tourism operators",
    marketContext: "a key container port city on the UAE's east coast",
    timezoneNote: "GST (UTC+4)",
  },
];

export function getGlobalCity(slug: string): GlobalCity | undefined {
  return globalCities.find((c) => c.slug === slug);
}
