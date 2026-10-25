/**
 * Location Landing Pages - Data
 * 11 Delhi NCR locations × 5 services, minus slugs that already have a
 * dedicated page (see DEDICATED_PAGE_SLUGS)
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
    city: "Sector 18 Noida", citySlug: "sector-18-noida", state: "Uttar Pradesh",
    localRef1: "Great India Place and DLF Mall of India", localRef2: "Sector 18 market and nightlife strip", localRef3: "Botanical Garden metro corridor",
    businessProfile: "retail brands, restaurants, and entertainment businesses",
    marketContext: "Noida's busiest retail and entertainment district, anchored by two of Delhi NCR's largest malls",
    competitionNote: "Sector 18 businesses face NCR's toughest local competition and need sharp, hyperlocal SEO to stand out"
  },
  {
    city: "Sector 62 Noida", citySlug: "sector-62-noida", state: "Uttar Pradesh",
    localRef1: "Sector 62 IT park (HCL, Adobe, Ericsson)", localRef2: "Fortis Hospital corridor", localRef3: "Sector 62 metro station",
    businessProfile: "IT companies, SaaS startups, and corporate service providers",
    marketContext: "one of Noida's largest IT and corporate office hubs, home to major tech employers",
    competitionNote: "Sector 62's B2B and tech businesses compete for talent and clients in a dense corporate market"
  },
  {
    city: "Sector 63 Noida", citySlug: "sector-63-noida", state: "Uttar Pradesh",
    localRef1: "Sector 63 industrial and manufacturing belt", localRef2: "Sector 63 IT/BPO offices", localRef3: "Noida-Greater Noida expressway link road",
    businessProfile: "manufacturers, industrial suppliers, and IT/BPO companies",
    marketContext: "a mixed industrial and IT belt with genuine manufacturing and back-office operations",
    competitionNote: "Sector 63 manufacturers and IT firms reach far more B2B buyers once they build credible, specific online content"
  },
  {
    city: "Sector 132 Noida", citySlug: "sector-132-noida", state: "Uttar Pradesh",
    localRef1: "Noida Expressway startup and co-working hub", localRef2: "Sector 132 corporate towers", localRef3: "Noida Expressway retail corridor",
    businessProfile: "startups, co-working spaces, and D2C brands",
    marketContext: "a fast-growing startup and co-working corridor along the Noida Expressway",
    competitionNote: "Sector 132's startups compete in one of NCR's most saturated new-business corridors"
  },
  {
    city: "Sector 16 Noida", citySlug: "sector-16-noida", state: "Uttar Pradesh",
    localRef1: "Film City production houses and TV studios", localRef2: "Sector 16 media and broadcast hub", localRef3: "Sector 16A entertainment zone",
    businessProfile: "media production houses, TV/OTT studios, and creative agencies",
    marketContext: "home to Film City, Noida's television and film production hub with major broadcast studios",
    competitionNote: "Sector 16's media companies reach far more clients and talent once they build credible, specific online content"
  },
  {
    city: "Sector 137 Noida", citySlug: "sector-137-noida", state: "Uttar Pradesh",
    localRef1: "Amity University campus", localRef2: "Sector 137 residential township", localRef3: "Noida Expressway retail corridor",
    businessProfile: "coaching institutes, student services, and residential retail businesses",
    marketContext: "a residential and education hub anchored by Amity University's main campus",
    competitionNote: "Sector 137 businesses can dominate local student and resident search demand with focused content"
  },
  {
    city: "Sector 150 Noida", citySlug: "sector-150-noida", state: "Uttar Pradesh",
    localRef1: "Sector 150 golf course and sports city", localRef2: "Premium residential towers", localRef3: "Noida Expressway green corridor",
    businessProfile: "premium real estate brokers, wellness businesses, and lifestyle brands",
    marketContext: "Noida's most premium residential and sports-city corridor, home to a golf course and cricket stadium",
    competitionNote: "Sector 150's premium businesses reach far more high-value buyers once they build credible, specific online content"
  },
  {
    city: "Sector 76 Noida", citySlug: "sector-76-noida", state: "Uttar Pradesh",
    localRef1: "Sector 76 residential societies", localRef2: "Sector 76 local market", localRef3: "Noida-Greater Noida expressway access",
    businessProfile: "residential retail businesses, gyms, and local service providers",
    marketContext: "a dense residential sector with a growing local retail and services economy",
    competitionNote: "Sector 76 businesses can dominate local search results with focused, specific online content"
  },
  {
    city: "Sector 78 Noida", citySlug: "sector-78-noida", state: "Uttar Pradesh",
    localRef1: "Mahagun Moderne residential complex", localRef2: "Sector 78 local market", localRef3: "Noida Expressway access corridor",
    businessProfile: "residential retail businesses, salons, and local service providers",
    marketContext: "a large residential sector anchored by major housing societies",
    competitionNote: "Sector 78 businesses reach far more local residents once they build credible, specific online content"
  },
  {
    city: "Sector 50 Noida", citySlug: "sector-50-noida", state: "Uttar Pradesh",
    localRef1: "Sector 50 market", localRef2: "Sector 50 residential societies", localRef3: "Noida City Centre metro corridor",
    businessProfile: "local retailers, salons, and residential service businesses",
    marketContext: "an established residential sector with a busy local market",
    competitionNote: "Sector 50 businesses can dominate local search results with focused, specific online content"
  },
  {
    city: "Sector 44 Noida", citySlug: "sector-44-noida", state: "Uttar Pradesh",
    localRef1: "Sector 44 DLF residential belt", localRef2: "Noida Golf Course road", localRef3: "Sector 44 metro corridor",
    businessProfile: "premium real estate brokers, salons, and lifestyle businesses",
    marketContext: "one of Noida's more upscale residential sectors along the Golf Course Road",
    competitionNote: "Sector 44's premium businesses reach far more high-value buyers once they build credible, specific online content"
  },
  {
    city: "Sector 27 Noida", citySlug: "sector-27-noida", state: "Uttar Pradesh",
    localRef1: "Atta Market commercial hub", localRef2: "Sector 27 retail and food strip", localRef3: "Sector 27 residential belt",
    businessProfile: "retail shops, restaurants, and local service businesses",
    marketContext: "home to Atta Market, one of Noida's oldest and busiest local commercial markets",
    competitionNote: "Atta Market businesses face dense local competition and need sharp, hyperlocal SEO to stand out"
  },
  {
    city: "Sector 15 Noida", citySlug: "sector-15-noida", state: "Uttar Pradesh",
    localRef1: "Sector 15 old Noida market", localRef2: "Sector 15 residential belt", localRef3: "Sector 15A market corridor",
    businessProfile: "local retailers and long-established local businesses",
    marketContext: "one of Noida's oldest developed sectors with an established local market",
    competitionNote: "Sector 15 businesses can dominate local search results with focused, specific online content"
  },
  {
    city: "Sector 34 Noida", citySlug: "sector-34-noida", state: "Uttar Pradesh",
    localRef1: "Botanical Garden metro interchange", localRef2: "Sector 34 corporate offices", localRef3: "Sector 34 residential belt",
    businessProfile: "corporate offices, co-working spaces, and local service businesses",
    marketContext: "a well-connected corporate hub anchored by the Botanical Garden metro interchange",
    competitionNote: "Sector 34 businesses reach far more commuting professionals once they build credible, specific online content"
  },
  {
    city: "Sector 143 Noida", citySlug: "sector-143-noida", state: "Uttar Pradesh",
    localRef1: "Logix City Centre mall", localRef2: "Noida Expressway retail corridor", localRef3: "Sector 143 residential township",
    businessProfile: "retail brands, restaurants, and residential service businesses",
    marketContext: "a fast-developing Noida Expressway sector anchored by the Logix City Centre mall",
    competitionNote: "Sector 143 businesses reach far more local shoppers once they build credible, specific online content"
  },
  {
    city: "Sector 104 Noida", citySlug: "sector-104-noida", state: "Uttar Pradesh",
    localRef1: "Noida Expressway commercial towers", localRef2: "Sector 104 residential belt", localRef3: "Noida Expressway retail corridor",
    businessProfile: "corporate offices, D2C brands, and residential retail businesses",
    marketContext: "a growing commercial and residential corridor along the Noida Expressway",
    competitionNote: "Sector 104 businesses reach far more B2B and local buyers once they build credible, specific online content"
  },
  {
    city: "Sector 12 Noida", citySlug: "sector-12-noida", state: "Uttar Pradesh",
    localRef1: "Sector 12 industrial belt (Honda, Escorts)", localRef2: "Sector 12 market", localRef3: "Sector 12-22 industrial corridor",
    businessProfile: "manufacturers, industrial suppliers, and ancillary parts dealers",
    marketContext: "one of Noida's oldest industrial belts, home to major manufacturing plants",
    competitionNote: "Sector 12's manufacturers and suppliers reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Sector 1 Noida", citySlug: "sector-1-noida", state: "Uttar Pradesh",
    localRef1: "Sector 1 industrial area", localRef2: "Sector 1 manufacturing units", localRef3: "Noida-Delhi border corridor",
    businessProfile: "manufacturers, industrial suppliers, and wholesale traders",
    marketContext: "Noida's oldest industrial sector, right at the Delhi border, with a genuine manufacturing economy",
    competitionNote: "Sector 1's manufacturers and traders reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Noida Extension", citySlug: "noida-extension", state: "Uttar Pradesh",
    localRef1: "Gaur City and Amrapali residential townships", localRef2: "Noida Extension local market corridor", localRef3: "Greater Noida West connectivity belt",
    businessProfile: "residential retail businesses, real estate brokers, and local service providers",
    marketContext: "one of NCR's largest new residential townships, home to lakhs of new homebuyers",
    competitionNote: "Noida Extension businesses reach far more new residents once they build credible, specific online content"
  },
  {
    city: "Sector 71 Noida", citySlug: "sector-71-noida", state: "Uttar Pradesh",
    localRef1: "Sector 71 residential belt", localRef2: "Sector 71 local market", localRef3: "Noida-Greater Noida expressway corridor",
    businessProfile: "residential retail businesses and local service providers",
    marketContext: "a growing residential sector along the Noida-Greater Noida expressway",
    competitionNote: "Sector 71 businesses can dominate local search results with focused, specific online content"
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
    competitionNote: "Lajpat Nagar's mix of wholesale and retail trade is shifting to hybrid online-offline models - and early movers are winning"
  },
  {
    city: "Gurugram", citySlug: "gurugram", state: "Haryana",
    localRef1: "Cyber City corporate hub", localRef2: "Golf Course Road business corridor", localRef3: "Sohna Road commercial belt",
    businessProfile: "MNCs, funded startups, real estate developers, and premium D2C brands",
    marketContext: "NCR's corporate and startup capital, home to hundreds of Fortune 500 offices and high-growth tech companies",
    competitionNote: "Gurugram's corporate buyers compare several vendors online before shortlisting anyone, so ranking and ad visibility decide who gets the call"
  },
  {
    city: "Meerut", citySlug: "meerut", state: "Uttar Pradesh",
    localRef1: "Sadar Bazar sports goods market", localRef2: "Delhi Road commercial belt", localRef3: "Shastri Nagar trade zone",
    businessProfile: "sports goods manufacturers and exporters, scissors and cutlery makers, educational institutes, and retail traders",
    marketContext: "India's sports goods manufacturing capital, exporting cricket bats and sporting equipment worldwide, at NCR's northeastern edge",
    competitionNote: "Meerut's manufacturers and exporters increasingly compete for B2B buyers who now source online instead of only through trade fairs"
  },
  {
    city: "Muzaffarnagar", citySlug: "muzaffarnagar", state: "Uttar Pradesh",
    localRef1: "New Mandi trading zone", localRef2: "Bhagat Singh Road market", localRef3: "Meenakshi Chowk commercial belt",
    businessProfile: "sugar mill operators, paper industry units, agricultural traders, and retail businesses",
    marketContext: "a major sugar and agricultural trading hub on NCR's UP frontier, with a fast-growing consumer retail base",
    competitionNote: "Muzaffarnagar traders who build even a basic online presence stand out against a field of competitors still relying purely on local reputation"
  },
  {
    city: "Rohtak", citySlug: "rohtak", state: "Haryana",
    localRef1: "Model Town commercial hub", localRef2: "Delhi Road business corridor", localRef3: "Sonipat Road trade zone",
    businessProfile: "education institutes, sports academies, healthcare providers, and local retailers",
    marketContext: "a Haryana education and sports hub anchored by Maharshi Dayanand University, with a young, digitally active population",
    competitionNote: "Rohtak's students and families increasingly research every institute and clinic online before making a decision"
  },
  {
    city: "Panipat", citySlug: "panipat", state: "Haryana",
    localRef1: "Textile Hub industrial belt", localRef2: "G.T. Road commercial corridor", localRef3: "Model Town trade zone",
    businessProfile: "textile and handloom exporters, blanket manufacturers, traders, and retail businesses",
    marketContext: "India's \"City of Weavers\", a major textile and handloom export hub on the Grand Trunk Road",
    competitionNote: "Panipat's textile exporters who build a credible online presence reach buyers well beyond their existing trade-fair network"
  },
  {
    city: "Karnal", citySlug: "karnal", state: "Haryana",
    localRef1: "Kunjpura Road commercial belt", localRef2: "Railway Road market", localRef3: "Model Town trade zone",
    businessProfile: "basmati rice traders, agricultural research-adjacent businesses, healthcare providers, and retailers",
    marketContext: "the \"Rice Bowl of India\", a major basmati rice trading hub and home to the National Dairy Research Institute",
    competitionNote: "Karnal's rice traders and local businesses face a market where digital presence remains thin, leaving real room for an early mover"
  },
  {
    city: "Alwar", citySlug: "alwar", state: "Rajasthan",
    localRef1: "Bhiwadi industrial corridor", localRef2: "Company Bagh commercial zone", localRef3: "Manu Marg trade belt",
    businessProfile: "industrial manufacturers around Bhiwadi, retailers, healthcare providers, and tourism-adjacent businesses",
    marketContext: "NCR's Rajasthan gateway, anchored by the fast-growing Bhiwadi industrial belt and Sariska tourism nearby",
    competitionNote: "Alwar's industrial and retail businesses increasingly compete for buyers who research vendors online before making contact"
  },
  {
    city: "Bharatpur", citySlug: "bharatpur", state: "Rajasthan",
    localRef1: "Keoladeo National Park tourism belt", localRef2: "Anah Road commercial zone", localRef3: "Mathura Gate trade district",
    businessProfile: "tourism and hospitality businesses near Keoladeo, agricultural traders, retailers, and healthcare providers",
    marketContext: "a heritage and wildlife tourism destination anchored by Keoladeo National Park, alongside a genuine agricultural trading economy",
    competitionNote: "Bharatpur's tourism and trade businesses face minimal local digital competition relative to genuine visitor and buyer demand"
  },
  {
    city: "Sonipat", citySlug: "sonipat", state: "Haryana",
    localRef1: "Kundli industrial area", localRef2: "Model Town commercial belt", localRef3: "Delhi Road trade zone",
    businessProfile: "private university-adjacent businesses, foundry and manufacturing units, healthcare providers, and retailers",
    marketContext: "a fast-growing NCR education and industrial hub, home to several private universities and the Kundli industrial belt",
    competitionNote: "Sonipat's growing student and industrial population increasingly researches every service provider online before choosing"
  },
  {
    city: "Hapur", citySlug: "hapur", state: "Uttar Pradesh",
    localRef1: "Pilkhuwa textile belt", localRef2: "Railway Road market", localRef3: "Garhmukteshwar trade corridor",
    businessProfile: "scrap metal and recycling traders, foundry units, agricultural traders, and retailers",
    marketContext: "a genuine NCR trading and light-manufacturing hub, close to both Ghaziabad and Meerut",
    competitionNote: "Hapur's traders and manufacturers stand out sharply online in a market where most competitors have no searchable presence"
  },
  {
    city: "Bulandshahr", citySlug: "bulandshahr", state: "Uttar Pradesh",
    localRef1: "Khurja ceramics belt", localRef2: "GT Road commercial corridor", localRef3: "Civil Lines trade zone",
    businessProfile: "ceramics and pottery manufacturers around Khurja, agricultural traders, retailers, and healthcare providers",
    marketContext: "home to Khurja, India's genuine ceramics and pottery manufacturing hub, alongside a wider agricultural trading economy",
    competitionNote: "Bulandshahr's ceramics exporters and local traders reach far more buyers once they build a credible online presence"
  },
  {
    city: "Baghpat", citySlug: "baghpat", state: "Uttar Pradesh",
    localRef1: "Baraut market belt", localRef2: "Delhi Road commercial corridor", localRef3: "Chhaprauli trade zone",
    businessProfile: "sugarcane and agricultural traders, retailers, and healthcare providers",
    marketContext: "one of NCR's smallest UP districts, with an agricultural economy close to both Delhi and Meerut",
    competitionNote: "Baghpat's traders and retailers face almost no local digital competition, a real opportunity for an early mover"
  },
  {
    city: "Shamli", citySlug: "shamli", state: "Uttar Pradesh",
    localRef1: "Kandhla market belt", localRef2: "Karnal Road commercial corridor", localRef3: "Thana Bhawan trade zone",
    businessProfile: "sugar mill operators, agricultural traders, retailers, and healthcare providers",
    marketContext: "a compact agricultural and sugar-trading district at NCR's western UP edge",
    competitionNote: "Shamli's traders and local businesses stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Jhajjar", citySlug: "jhajjar", state: "Haryana",
    localRef1: "Bahadurgarh industrial area", localRef2: "Rohtak Road commercial belt", localRef3: "Model Town trade zone",
    businessProfile: "manufacturing units around Bahadurgarh, retailers, healthcare providers, and educational institutes",
    marketContext: "a fast-growing NCR industrial belt anchored by Bahadurgarh, sitting directly between Delhi and Rohtak",
    competitionNote: "Jhajjar's manufacturers and retailers increasingly compete for buyers and customers who now search online first"
  },
  {
    city: "Rewari", citySlug: "rewari", state: "Haryana",
    localRef1: "Dharuhera industrial belt", localRef2: "Model Town commercial zone", localRef3: "Circular Road trade district",
    businessProfile: "brass and metal utensil makers, industrial manufacturers around Dharuhera, retailers, and healthcare providers",
    marketContext: "a historic brassware manufacturing town now anchoring a genuine industrial growth corridor on NCR's southern edge",
    competitionNote: "Rewari's manufacturers and traders reach new buyer relationships once they build a credible, searchable online presence"
  },
  {
    city: "Palwal", citySlug: "palwal", state: "Haryana",
    localRef1: "KMP Expressway junction", localRef2: "Hodal Road commercial belt", localRef3: "Agra Chowk trade zone",
    businessProfile: "logistics and transport businesses near the KMP Expressway junction, agricultural traders, retailers, and healthcare providers",
    marketContext: "a genuine logistics and trade gateway where the KMP Expressway meets NCR's southern Haryana districts",
    competitionNote: "Palwal's logistics, trade and retail businesses face minimal local digital competition relative to real demand"
  },
  {
    city: "Nuh", citySlug: "nuh", state: "Haryana",
    localRef1: "Sohna Road corridor", localRef2: "Tauru commercial belt", localRef3: "Ferozepur Jhirka trade zone",
    businessProfile: "agricultural traders, local retailers, and healthcare providers serving a developing NCR district",
    marketContext: "a developing NCR district near the Sohna Road corridor, with a growing local trade and services economy",
    competitionNote: "Nuh's local businesses stand out sharply online in a market where digital marketing investment remains genuinely rare"
  },
  {
    city: "Bhiwani", citySlug: "bhiwani", state: "Haryana",
    localRef1: "Bhiwani Boxing Club belt", localRef2: "Hansi Road commercial corridor", localRef3: "Civil Lines trade zone",
    businessProfile: "cotton and textile traders, sports academies, retailers, and healthcare providers",
    marketContext: "known as \"Mini Cuba\" for its genuine national boxing training reputation, alongside a cotton and textile trading economy",
    competitionNote: "Bhiwani's traders and sports-adjacent businesses reach far more customers once they build a credible online presence"
  },
  {
    city: "Charkhi Dadri", citySlug: "charkhi-dadri", state: "Haryana",
    localRef1: "Dadri Grain Market belt", localRef2: "Bhiwani Road commercial corridor", localRef3: "Badhra trade zone",
    businessProfile: "grain and agricultural traders, retailers, and healthcare providers",
    marketContext: "a newer Haryana district built around Dadri's genuine grain trading economy",
    competitionNote: "Charkhi Dadri's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Mahendragarh", citySlug: "mahendragarh", state: "Haryana",
    localRef1: "Narnaul market belt", localRef2: "Kanina Road commercial corridor", localRef3: "Civil Lines trade zone",
    businessProfile: "agricultural traders, education-adjacent businesses near Central University of Haryana, retailers, and healthcare providers",
    marketContext: "a genuine agricultural trading district anchored by Narnaul, home to the Central University of Haryana",
    competitionNote: "Mahendragarh's traders and local businesses face minimal local digital competition relative to real underlying demand"
  },
  {
    city: "Lucknow", citySlug: "lucknow", state: "Uttar Pradesh",
    localRef1: "Hazratganj commercial district", localRef2: "Gomti Nagar business corridor", localRef3: "Aminabad trade market",
    businessProfile: "government-adjacent businesses, healthcare providers, education institutes, chikankari and handicraft exporters, and organised retail",
    marketContext: "Uttar Pradesh's capital and largest commercial, healthcare and education centre, serving the whole state",
    competitionNote: "Lucknow's businesses increasingly compete for a state-wide customer base that now researches every provider online before choosing"
  },
  {
    city: "Varanasi", citySlug: "varanasi", state: "Uttar Pradesh",
    localRef1: "Dashashwamedh Ghat pilgrimage belt", localRef2: "Godowlia commercial market", localRef3: "Sigra business corridor",
    businessProfile: "hotels and homestays serving pilgrim and heritage tourism, Banarasi silk sari weavers and exporters, retailers, and healthcare providers",
    marketContext: "one of India's most significant pilgrimage and heritage tourism destinations, and home to the globally recognised Banarasi silk weaving tradition",
    competitionNote: "Varanasi's tourism and silk export businesses reach far more pilgrims and national buyers once they build a credible, specific online presence"
  },
  {
    city: "Prayagraj", citySlug: "prayagraj", state: "Uttar Pradesh",
    localRef1: "Civil Lines commercial district", localRef2: "Sangam pilgrimage belt", localRef3: "Katra trade market",
    businessProfile: "hotels and travel operators serving Kumbh Mela and Sangam pilgrimage tourism, education institutes, legal and judicial-adjacent businesses, and retailers",
    marketContext: "home to the Sangam and the world's largest religious gathering, the Kumbh Mela, alongside Uttar Pradesh's High Court and a major education hub",
    competitionNote: "Prayagraj's tourism and education businesses face a market where most competitors haven't built a real online presence outside peak Kumbh years"
  },
  {
    city: "Gorakhpur", citySlug: "gorakhpur", state: "Uttar Pradesh",
    localRef1: "Golghar commercial district", localRef2: "Gorakhnath Temple pilgrimage belt", localRef3: "Civil Lines trade market",
    businessProfile: "hotels serving Gorakhnath Temple pilgrims, healthcare providers, education institutes, and retailers",
    marketContext: "eastern Uttar Pradesh's largest commercial and healthcare hub, anchored by the historic Gorakhnath Temple",
    competitionNote: "Gorakhpur's healthcare and hospitality businesses increasingly compete for patients and pilgrims from across eastern UP who research options online"
  },
  {
    city: "Mathura", citySlug: "mathura", state: "Uttar Pradesh",
    localRef1: "Krishna Janmabhoomi pilgrimage belt", localRef2: "Vrindavan temple corridor", localRef3: "Chowk Bazar trade market",
    businessProfile: "hotels and homestays serving Krishna Janmabhoomi and Vrindavan pilgrimage tourism, retailers, and healthcare providers",
    marketContext: "one of India's most significant Hindu pilgrimage destinations, anchored by Krishna Janmabhoomi and neighbouring Vrindavan",
    competitionNote: "Mathura's pilgrim hospitality businesses stand out sharply online when they publish specific, practical visit information devotees actually search for"
  },
  {
    city: "Ayodhya", citySlug: "ayodhya", state: "Uttar Pradesh",
    localRef1: "Ram Mandir pilgrimage belt", localRef2: "Saryu Ghat corridor", localRef3: "Ayodhya Bazar trade market",
    businessProfile: "hotels and homestays serving Ram Mandir pilgrimage tourism, retailers, and hospitality businesses",
    marketContext: "the site of the Ram Mandir, now one of India's fastest-growing pilgrimage tourism destinations following the temple's consecration",
    competitionNote: "Ayodhya's tourism demand has grown far faster than most local hotels' digital marketing, a genuine early-mover opportunity"
  },
  {
    city: "Firozabad", citySlug: "firozabad", state: "Uttar Pradesh",
    localRef1: "Glass Bangle manufacturing belt", localRef2: "Suhag Nagar industrial zone", localRef3: "Station Road trade market",
    businessProfile: "glass bangle and glassware manufacturers and exporters, retailers, and healthcare providers",
    marketContext: "India's \"Glass City\", the country's dominant glass bangle manufacturing and export hub",
    competitionNote: "Firozabad's glass manufacturers reach far more national and export buyers once they build a credible e-commerce and B2B presence"
  },
  {
    city: "Kannauj", citySlug: "kannauj", state: "Uttar Pradesh",
    localRef1: "Ittar (perfume) manufacturing belt", localRef2: "Makrand Nagar trade market", localRef3: "Tirwa Road commercial corridor",
    businessProfile: "traditional ittar (perfume) manufacturers and exporters, retailers, and agricultural traders",
    marketContext: "India's \"Perfume City\", home to a centuries-old ittar and traditional perfume manufacturing tradition",
    competitionNote: "Kannauj's ittar makers reach a genuinely large national buyer base once they build direct e-commerce presence beyond local trade"
  },
  {
    city: "Bhadohi", citySlug: "bhadohi", state: "Uttar Pradesh",
    localRef1: "Carpet weaving manufacturing belt", localRef2: "GT Road industrial corridor", localRef3: "Gyanpur trade market",
    businessProfile: "hand-knotted carpet manufacturers and exporters, retailers, and healthcare providers",
    marketContext: "India's carpet weaving capital, with a GI-tagged hand-knotted carpet tradition exported worldwide",
    competitionNote: "Bhadohi's carpet exporters reach new international and national buyers once they build a credible, certification-backed online presence"
  },
  {
    city: "Mirzapur", citySlug: "mirzapur", state: "Uttar Pradesh",
    localRef1: "Brassware and carpet manufacturing belt", localRef2: "Vindhyachal pilgrimage corridor", localRef3: "Station Road trade market",
    businessProfile: "brassware and carpet manufacturers, hotels serving Vindhyachal pilgrimage tourism, and retailers",
    marketContext: "a genuine brassware and carpet manufacturing hub, also home to the significant Vindhyachal temple pilgrimage site",
    competitionNote: "Mirzapur's manufacturers and pilgrim-hospitality businesses reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Jaunpur", citySlug: "jaunpur", state: "Uttar Pradesh",
    localRef1: "Shahi Bridge commercial belt", localRef2: "Olandganj trade market", localRef3: "Civil Lines corridor",
    businessProfile: "retailers, agricultural traders, education institutes, and healthcare providers",
    marketContext: "a historic eastern Uttar Pradesh trading town with a genuine agricultural and retail economy",
    competitionNote: "Jaunpur's traders and retailers stand out clearly online in a market where most competitors have no searchable presence"
  },
  {
    city: "Azamgarh", citySlug: "azamgarh", state: "Uttar Pradesh",
    localRef1: "Civil Lines commercial belt", localRef2: "Rani Ki Sarai trade market", localRef3: "Mubarakpur handloom corridor",
    businessProfile: "handloom and textile weavers around Mubarakpur, retailers, and healthcare providers",
    marketContext: "eastern Uttar Pradesh's genuine handloom weaving hub, alongside a substantial local retail economy",
    competitionNote: "Azamgarh's handloom weavers reach far more national buyers once they build direct e-commerce presence"
  },
  {
    city: "Basti", citySlug: "basti", state: "Uttar Pradesh",
    localRef1: "Civil Lines commercial belt", localRef2: "Station Road trade market", localRef3: "Gandhi Nagar corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "an eastern Uttar Pradesh agricultural trading district with a genuine local retail economy",
    competitionNote: "Basti's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Ballia", citySlug: "ballia", state: "Uttar Pradesh",
    localRef1: "Civil Lines commercial belt", localRef2: "Station Road trade market", localRef3: "Ganga Ghat corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "an eastern Uttar Pradesh agricultural trading district along the Ganga",
    competitionNote: "Ballia's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Deoria", citySlug: "deoria", state: "Uttar Pradesh",
    localRef1: "Civil Lines commercial belt", localRef2: "Station Road trade market", localRef3: "Salempur corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "an eastern Uttar Pradesh agricultural trading district near Gorakhpur",
    competitionNote: "Deoria's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Kushinagar", citySlug: "kushinagar", state: "Uttar Pradesh",
    localRef1: "Mahaparinirvana Temple pilgrimage belt", localRef2: "Kasia trade market", localRef3: "Padrauna commercial corridor",
    businessProfile: "hotels and homestays serving Buddhist pilgrimage tourism, retailers, and healthcare providers",
    marketContext: "one of Buddhism's most significant pilgrimage sites, marking the Buddha's Mahaparinirvana, drawing international Buddhist tourism",
    competitionNote: "Kushinagar's tourism businesses reach more international Buddhist pilgrims once they build credible, specific online content"
  },
  {
    city: "Sonbhadra", citySlug: "sonbhadra", state: "Uttar Pradesh",
    localRef1: "Renukoot industrial belt", localRef2: "Robertsganj trade market", localRef3: "Obra power corridor",
    businessProfile: "industrial ancillary vendors serving power and mining operations, retailers, and healthcare providers",
    marketContext: "Uttar Pradesh's genuine industrial and mining belt, anchored by power plants and mineral-based industries around Renukoot and Obra",
    competitionNote: "Sonbhadra's industrial ancillary vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Barabanki", citySlug: "barabanki", state: "Uttar Pradesh",
    localRef1: "Civil Lines commercial belt", localRef2: "Nawabganj trade market", localRef3: "Devi Patan corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers serving Lucknow-adjacent demand",
    marketContext: "a Lucknow-adjacent agricultural trading district with growing suburban development",
    competitionNote: "Barabanki's traders and retailers stand out clearly online in a market with limited local digital competition"
  },
  {
    city: "Rae Bareli", citySlug: "rae-bareli", state: "Uttar Pradesh",
    localRef1: "Civil Lines commercial belt", localRef2: "Dalmau Road trade market", localRef3: "Indira Nagar industrial corridor",
    businessProfile: "industrial ancillary vendors, retailers, and healthcare providers",
    marketContext: "a genuine industrial and administrative town with a growing manufacturing ancillary economy",
    competitionNote: "Rae Bareli's traders and industrial vendors stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Unnao", citySlug: "unnao", state: "Uttar Pradesh",
    localRef1: "Leather and textile industrial belt", localRef2: "Civil Lines commercial market", localRef3: "Kanpur Road corridor",
    businessProfile: "leather and textile manufacturers, retailers, and healthcare providers",
    marketContext: "a Kanpur-adjacent leather and textile manufacturing town with growing industrial activity",
    competitionNote: "Unnao's manufacturers and retailers reach new buyers once they build a credible online presence beyond existing local relationships"
  },
  {
    city: "Mau", citySlug: "mau", state: "Uttar Pradesh",
    localRef1: "Powerloom and handloom saree belt", localRef2: "Chauk trade market", localRef3: "Ghosi Road corridor",
    businessProfile: "handloom and powerloom saree manufacturers and exporters, retailers, and healthcare providers",
    marketContext: "an eastern Uttar Pradesh textile hub with a genuine silk and cotton saree weaving tradition",
    competitionNote: "Mau's saree manufacturers reach far more national buyers once they build a credible e-commerce presence"
  },
  {
    city: "Ghazipur", citySlug: "ghazipur", state: "Uttar Pradesh",
    localRef1: "Betel leaf (paan) cultivation belt", localRef2: "Kotwali trade market", localRef3: "Ganga Ghat corridor",
    businessProfile: "betel leaf growers and traders, agricultural traders, and retailers",
    marketContext: "an eastern Uttar Pradesh agricultural and trading district on the Ganga, known for betel leaf cultivation",
    competitionNote: "Ghazipur's agricultural traders and retailers stand out clearly online in a market with limited local digital competition"
  },
  {
    city: "Ambedkar Nagar", citySlug: "ambedkar-nagar", state: "Uttar Pradesh",
    localRef1: "Tanda handloom weaving belt", localRef2: "Akbarpur civil lines market", localRef3: "Jalalpur trade corridor",
    businessProfile: "handloom weavers around Tanda, agricultural traders, and retailers",
    marketContext: "a district with a genuine handloom weaving tradition centred on Tanda, alongside a local agricultural economy",
    competitionNote: "Ambedkar Nagar's handloom weavers reach far more national buyers once they build direct e-commerce presence"
  },
  {
    city: "Amethi", citySlug: "amethi", state: "Uttar Pradesh",
    localRef1: "Jagdishpur industrial area", localRef2: "Gauriganj civil lines belt", localRef3: "Musafirkhana trade market",
    businessProfile: "industrial ancillary vendors around Jagdishpur, agricultural traders, and retailers",
    marketContext: "a district anchored by the Jagdishpur industrial area alongside a local agricultural economy",
    competitionNote: "Amethi's industrial vendors and traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Sultanpur", citySlug: "sultanpur", state: "Uttar Pradesh",
    localRef1: "Civil Lines commercial belt", localRef2: "Chowk trade market", localRef3: "Kadipur corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "an Awadh-region agricultural trading district with a genuine local retail economy",
    competitionNote: "Sultanpur's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Pratapgarh", citySlug: "pratapgarh", state: "Uttar Pradesh",
    localRef1: "Amla (Indian gooseberry) processing belt", localRef2: "Civil Lines trade market", localRef3: "Kunda corridor",
    businessProfile: "amla and food processing units, agricultural traders, and retailers",
    marketContext: "a district known for its amla cultivation and processing industry, alongside general agricultural trade",
    competitionNote: "Pratapgarh's food processors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Fatehpur", citySlug: "fatehpur", state: "Uttar Pradesh",
    localRef1: "GT Road commercial corridor", localRef2: "Civil Lines trade market", localRef3: "Bindki industrial belt",
    businessProfile: "agricultural traders, small industrial units, and retailers",
    marketContext: "a Kanpur-Prayagraj corridor district with a genuine agricultural and small-industry economy",
    competitionNote: "Fatehpur's traders and industrial vendors stand out clearly online in a market with limited local digital competition"
  },
  {
    city: "Banda", citySlug: "banda", state: "Uttar Pradesh",
    localRef1: "Kalinjar Fort heritage tourism belt", localRef2: "Civil Lines trade market", localRef3: "Atarra corridor",
    businessProfile: "hotels serving Kalinjar Fort heritage tourism, agricultural traders, and retailers",
    marketContext: "a Bundelkhand district home to the historic Kalinjar Fort, alongside a local agricultural economy",
    competitionNote: "Banda's heritage-tourism hotels and traders reach more visitors once they build credible, specific online content"
  },
  {
    city: "Chitrakoot", citySlug: "chitrakoot", state: "Uttar Pradesh",
    localRef1: "Kamadgiri pilgrimage belt", localRef2: "Ramghat corridor", localRef3: "Karwi trade market",
    businessProfile: "hotels and ashrams serving Ramayana-linked pilgrimage tourism, and retailers",
    marketContext: "a site associated with Lord Rama's exile in the Ramayana, and a significant Bundelkhand pilgrimage destination",
    competitionNote: "Chitrakoot's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Lalitpur", citySlug: "lalitpur", state: "Uttar Pradesh",
    localRef1: "Deogarh temple heritage belt", localRef2: "Bundelkhand industrial corridor", localRef3: "Civil Lines trade market",
    businessProfile: "hotels serving Deogarh heritage tourism, industrial ancillary vendors, and retailers",
    marketContext: "a Bundelkhand district home to the Deogarh temple complex and growing industrial activity",
    competitionNote: "Lalitpur's hospitality and industrial businesses stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Hardoi", citySlug: "hardoi", state: "Uttar Pradesh",
    localRef1: "Sandila industrial belt", localRef2: "Civil Lines trade market", localRef3: "Shahabad corridor",
    businessProfile: "industrial ancillary vendors around Sandila, agricultural traders, and retailers",
    marketContext: "a district anchored by the Sandila industrial belt alongside a local agricultural economy",
    competitionNote: "Hardoi's industrial vendors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Sitapur", citySlug: "sitapur", state: "Uttar Pradesh",
    localRef1: "Naimisharanya pilgrimage belt", localRef2: "Civil Lines trade market", localRef3: "Mishrikh corridor",
    businessProfile: "hotels serving Naimisharanya pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "home to Naimisharanya, a significant Hindu pilgrimage site, alongside a local agricultural economy",
    competitionNote: "Sitapur's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Lakhimpur Kheri", citySlug: "lakhimpur-kheri", state: "Uttar Pradesh",
    localRef1: "Dudhwa National Park tourism belt", localRef2: "Sugar mill industrial corridor", localRef3: "Civil Lines trade market",
    businessProfile: "hotels and safari operators serving Dudhwa National Park wildlife tourism, sugar mill ancillary vendors, and agricultural traders",
    marketContext: "home to Dudhwa National Park, a significant wildlife tourism destination, alongside a large sugar-mill agricultural economy",
    competitionNote: "Lakhimpur Kheri's wildlife-tourism operators reach more travellers once they build credible, specific online content"
  },
  {
    city: "Shahjahanpur", citySlug: "shahjahanpur", state: "Uttar Pradesh",
    localRef1: "Roza industrial belt", localRef2: "Civil Lines trade market", localRef3: "Tilhar corridor",
    businessProfile: "agricultural traders, industrial ancillary vendors, and retailers",
    marketContext: "a Rohilkhand district anchored by the Roza industrial belt alongside a local agricultural economy",
    competitionNote: "Shahjahanpur's traders and industrial vendors stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Budaun", citySlug: "budaun", state: "Uttar Pradesh",
    localRef1: "Civil Lines commercial belt", localRef2: "Jama Masjid trade market", localRef3: "Bisauli corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Rohilkhand agricultural trading district with a genuine local retail economy",
    competitionNote: "Budaun's traders and retailers stand out clearly online in a market with limited local digital competition"
  },
  {
    city: "Bijnor", citySlug: "bijnor", state: "Uttar Pradesh",
    localRef1: "Sugar mill industrial belt", localRef2: "Civil Lines trade market", localRef3: "Najibabad corridor",
    businessProfile: "sugar mill ancillary vendors, agricultural traders, and retailers",
    marketContext: "a Rohilkhand district with a substantial sugar-mill and agricultural economy",
    competitionNote: "Bijnor's industrial vendors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Rampur", citySlug: "rampur", state: "Uttar Pradesh",
    localRef1: "Rampuri knife manufacturing belt", localRef2: "Raza Library heritage corridor", localRef3: "Civil Lines trade market",
    businessProfile: "Rampuri knife and cutlery manufacturers and exporters, retailers, and healthcare providers",
    marketContext: "known nationally for handcrafted Rampuri knives, and for Rohilkhand's Nawabi-era heritage",
    competitionNote: "Rampur's cutlery manufacturers reach far more national and export buyers once they build a credible online presence"
  },
  {
    city: "Etah", citySlug: "etah", state: "Uttar Pradesh",
    localRef1: "Brass bell (ghungroo) manufacturing belt", localRef2: "Civil Lines trade market", localRef3: "Kasganj Road corridor",
    businessProfile: "brass bell and ghungroo manufacturers, agricultural traders, and retailers",
    marketContext: "a district known for its brass bell and ghungroo manufacturing tradition, alongside agricultural trade",
    competitionNote: "Etah's brass manufacturers reach far more national buyers once they build direct e-commerce presence"
  },
  {
    city: "Hathras", citySlug: "hathras", state: "Uttar Pradesh",
    localRef1: "Civil Lines commercial belt", localRef2: "Sadar Bazar trade market", localRef3: "Sasni corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "an agricultural trading district near the Mathura-Aligarh corridor with a genuine local retail economy",
    competitionNote: "Hathras's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Mainpuri", citySlug: "mainpuri", state: "Uttar Pradesh",
    localRef1: "Civil Lines commercial belt", localRef2: "Sadar Bazar trade market", localRef3: "Karhal corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "an agricultural trading district with a genuine local retail economy",
    competitionNote: "Mainpuri's traders and retailers stand out clearly online in a market with limited local digital competition"
  },
  {
    city: "Khandwa", citySlug: "khandwa", state: "Madhya Pradesh",
    localRef1: "Cotton ginning and textile belt", localRef2: "Civil Lines commercial market", localRef3: "Omkareshwar pilgrimage corridor",
    businessProfile: "cotton ginning and textile units, hotels serving Omkareshwar pilgrimage tourism, and agricultural traders",
    marketContext: "a Nimar-region cotton and textile hub, also home to the significant Omkareshwar Jyotirlinga pilgrimage site",
    competitionNote: "Khandwa's textile units and pilgrim-hospitality businesses reach more buyers and travellers once they build a credible online presence"
  },
  {
    city: "Khargone", citySlug: "khargone", state: "Madhya Pradesh",
    localRef1: "Cotton and chilli agricultural belt", localRef2: "Civil Lines trade market", localRef3: "Maheshwar heritage corridor",
    businessProfile: "cotton and chilli agricultural traders, Maheshwari saree weavers, and hotels serving Maheshwar heritage tourism",
    marketContext: "a Nimar-region agricultural hub also home to the historic Maheshwar riverfront and its Maheshwari saree weaving tradition",
    competitionNote: "Khargone's weavers and traders reach far more national buyers once they build a credible online and e-commerce presence"
  },
  {
    city: "Dewas", citySlug: "dewas", state: "Madhya Pradesh",
    localRef1: "Dewas industrial area (pharma and auto ancillary)", localRef2: "Civil Lines commercial belt", localRef3: "Security Printing Press corridor",
    businessProfile: "pharmaceutical and auto ancillary manufacturers, industrial vendors, and retailers",
    marketContext: "an Indore-adjacent industrial town with a genuine pharmaceutical and auto-ancillary manufacturing base",
    competitionNote: "Dewas's industrial vendors reach new procurement relationships once they build a credibility-focused online presence"
  },
  {
    city: "Dhar", citySlug: "dhar", state: "Madhya Pradesh",
    localRef1: "Pithampur industrial belt (auto and pharma)", localRef2: "Civil Lines trade market", localRef3: "Mandu heritage tourism corridor",
    businessProfile: "auto and pharma ancillary manufacturers around Pithampur, hotels serving Mandu heritage tourism, and retailers",
    marketContext: "home to the Pithampur industrial belt, one of central India's major auto-ancillary and pharma manufacturing hubs, plus the historic city of Mandu",
    competitionNote: "Dhar's industrial vendors and heritage-tourism hotels reach new buyers and travellers once they build a credible online presence"
  },
  {
    city: "Chhindwara", citySlug: "chhindwara", state: "Madhya Pradesh",
    localRef1: "Coal mining and industrial belt", localRef2: "Civil Lines trade market", localRef3: "Pench National Park tourism corridor",
    businessProfile: "coal and industrial ancillary vendors, hotels serving Pench National Park wildlife tourism, and agricultural traders",
    marketContext: "a coal-mining and industrial district also bordering Pench National Park's wildlife tourism circuit",
    competitionNote: "Chhindwara's industrial vendors and wildlife-tourism hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Betul", citySlug: "betul", state: "Madhya Pradesh",
    localRef1: "Forest produce and agricultural belt", localRef2: "Civil Lines trade market", localRef3: "Multai corridor",
    businessProfile: "forest-produce traders, agricultural traders, and retailers",
    marketContext: "a Satpura-region district with a genuine forest-produce and agricultural trading economy",
    competitionNote: "Betul's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Narmadapuram", citySlug: "narmadapuram", state: "Madhya Pradesh",
    localRef1: "Narmada riverfront belt", localRef2: "Civil Lines trade market", localRef3: "Itarsi railway junction corridor",
    businessProfile: "agricultural traders, retailers serving the Itarsi railway junction economy, and healthcare providers",
    marketContext: "a district anchored by the Narmada riverfront and the major Itarsi railway junction",
    competitionNote: "Narmadapuram's traders and retailers reach new buyers once they build a credible online presence"
  },
  {
    city: "Vidisha", citySlug: "vidisha", state: "Madhya Pradesh",
    localRef1: "Sanchi Buddhist heritage belt", localRef2: "Civil Lines trade market", localRef3: "Ganjbasoda corridor",
    businessProfile: "hotels serving Sanchi Buddhist heritage tourism, agricultural traders, and retailers",
    marketContext: "home to Sanchi, a UNESCO World Heritage Buddhist stupa site, alongside a local agricultural economy",
    competitionNote: "Vidisha's heritage-tourism hotels reach more international and domestic visitors once they build credible, specific online content"
  },
  {
    city: "Damoh", citySlug: "damoh", state: "Madhya Pradesh",
    localRef1: "Civil Lines commercial belt", localRef2: "Sagar Road trade market", localRef3: "Hatta corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Bundelkhand-adjacent agricultural trading district with a genuine local retail economy",
    competitionNote: "Damoh's traders and retailers stand out clearly online in a market with limited local digital competition"
  },
  {
    city: "Satna", citySlug: "satna", state: "Madhya Pradesh",
    localRef1: "Cement manufacturing belt", localRef2: "Civil Lines trade market", localRef3: "Chitrakoot pilgrimage corridor",
    businessProfile: "cement and limestone industrial ancillary vendors, hotels serving Chitrakoot pilgrimage tourism, and retailers",
    marketContext: "a major cement manufacturing hub anchored by large limestone reserves, also bordering the Chitrakoot pilgrimage site",
    competitionNote: "Satna's industrial vendors and pilgrim-hospitality businesses reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Singrauli", citySlug: "singrauli", state: "Madhya Pradesh",
    localRef1: "Coal and power industrial belt", localRef2: "Civil Lines trade market", localRef3: "Waidhan corridor",
    businessProfile: "coal mining and thermal power industrial ancillary vendors, and retailers",
    marketContext: "one of India's major coal-mining and thermal power generation hubs",
    competitionNote: "Singrauli's industrial ancillary vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Shahdol", citySlug: "shahdol", state: "Madhya Pradesh",
    localRef1: "Coal mining belt", localRef2: "Civil Lines trade market", localRef3: "Amarkantak pilgrimage corridor",
    businessProfile: "coal industrial ancillary vendors, hotels serving Amarkantak pilgrimage tourism, and agricultural traders",
    marketContext: "a tribal-belt coal mining district bordering Amarkantak, the source of the Narmada river and a significant pilgrimage site",
    competitionNote: "Shahdol's industrial vendors and pilgrim-hospitality businesses reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Chhatarpur", citySlug: "chhatarpur", state: "Madhya Pradesh",
    localRef1: "Khajuraho temple heritage belt", localRef2: "Civil Lines trade market", localRef3: "Bijawar corridor",
    businessProfile: "hotels and tour operators serving Khajuraho's UNESCO World Heritage temple tourism, and retailers",
    marketContext: "home to Khajuraho, a UNESCO World Heritage temple complex and major international tourism destination",
    competitionNote: "Chhatarpur's tourism businesses reach far more international travellers once they build a credible, specific online presence"
  },
  {
    city: "Panna", citySlug: "panna", state: "Madhya Pradesh",
    localRef1: "Diamond mining belt", localRef2: "Civil Lines trade market", localRef3: "Panna National Park tourism corridor",
    businessProfile: "diamond trading businesses, hotels serving Panna National Park wildlife tourism, and retailers",
    marketContext: "India's only diamond-mining district, also home to Panna National Park's tiger reserve tourism",
    competitionNote: "Panna's diamond traders and wildlife-tourism hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Mandsaur", citySlug: "mandsaur", state: "Madhya Pradesh",
    localRef1: "Opium and mint cultivation belt", localRef2: "Civil Lines trade market", localRef3: "Pashupatinath temple corridor",
    businessProfile: "opium and mint (menthol) agricultural traders, retailers, and healthcare providers",
    marketContext: "one of India's licensed opium poppy and mint cultivation hubs",
    competitionNote: "Mandsaur's agricultural traders reach new buyers once they build a credible online presence beyond existing local relationships"
  },
  {
    city: "Neemuch", citySlug: "neemuch", state: "Madhya Pradesh",
    localRef1: "Opium and spice cultivation belt", localRef2: "Civil Lines trade market", localRef3: "Cantonment corridor",
    businessProfile: "opium and spice agricultural traders, retailers, and healthcare providers",
    marketContext: "a Malwa-region district with licensed opium cultivation and a significant spice trading economy",
    competitionNote: "Neemuch's agricultural traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Morena", citySlug: "morena", state: "Madhya Pradesh",
    localRef1: "Chambal agricultural belt", localRef2: "Civil Lines trade market", localRef3: "Mustard oil milling corridor",
    businessProfile: "mustard oil milling units, agricultural traders, and retailers",
    marketContext: "a Chambal-region agricultural district known for mustard cultivation and oil milling",
    competitionNote: "Morena's oil millers and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Sehore", citySlug: "sehore", state: "Madhya Pradesh",
    localRef1: "Soybean agricultural belt", localRef2: "Civil Lines trade market", localRef3: "Ashta corridor",
    businessProfile: "soybean traders and processors, agricultural traders, and retailers",
    marketContext: "a Bhopal-adjacent district known as a major soybean cultivation and processing hub",
    competitionNote: "Sehore's soybean traders reach new buyers once they build a credible online presence beyond existing local relationships"
  },
  {
    city: "Balaghat", citySlug: "balaghat", state: "Madhya Pradesh",
    localRef1: "Manganese mining belt", localRef2: "Civil Lines trade market", localRef3: "Kanha National Park tourism corridor",
    businessProfile: "manganese mining ancillary vendors, hotels serving Kanha National Park wildlife tourism, and agricultural traders",
    marketContext: "a manganese-mining district bordering Kanha National Park's globally recognised tiger tourism circuit",
    competitionNote: "Balaghat's industrial vendors and wildlife-tourism hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Katni", citySlug: "katni", state: "Madhya Pradesh",
    localRef1: "Cement and limestone manufacturing belt", localRef2: "Civil Lines trade market", localRef3: "Bahoriband corridor",
    businessProfile: "cement and limestone industrial ancillary vendors, retailers, and healthcare providers",
    marketContext: "a major cement manufacturing hub with substantial limestone reserves",
    competitionNote: "Katni's industrial vendors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Jaisalmer", citySlug: "jaisalmer", state: "Rajasthan",
    localRef1: "Sam Sand Dunes desert tourism belt", localRef2: "Jaisalmer Fort heritage corridor", localRef3: "Gadisar Lake trade market",
    businessProfile: "hotels and desert safari operators serving Thar Desert tourism, handicraft retailers, and hospitality businesses",
    marketContext: "home to the living Jaisalmer Fort and the Sam sand dunes, one of Rajasthan's most internationally recognised desert tourism destinations",
    competitionNote: "Jaisalmer's tourism businesses reach far more international travellers once they build credible, specific online content"
  },
  {
    city: "Chittorgarh", citySlug: "chittorgarh", state: "Rajasthan",
    localRef1: "Chittorgarh Fort heritage tourism belt", localRef2: "Civil Lines trade market", localRef3: "Nimbahera cement corridor",
    businessProfile: "hotels and tour operators serving Chittorgarh Fort heritage tourism, cement industrial ancillary vendors, and retailers",
    marketContext: "home to Chittorgarh Fort, one of India's largest forts and a UNESCO World Heritage Site",
    competitionNote: "Chittorgarh's heritage-tourism businesses reach more visitors once they build credible, specific online content"
  },
  {
    city: "Sawai Madhopur", citySlug: "sawai-madhopur", state: "Rajasthan",
    localRef1: "Ranthambore National Park tourism belt", localRef2: "Civil Lines trade market", localRef3: "Sherpur corridor",
    businessProfile: "hotels and safari operators serving Ranthambore National Park tiger tourism, and retailers",
    marketContext: "home to Ranthambore National Park, one of India's most famous tiger reserves and a major international wildlife tourism destination",
    competitionNote: "Sawai Madhopur's wildlife-tourism hotels reach more international travellers once they build credible, specific online content"
  },
  {
    city: "Barmer", citySlug: "barmer", state: "Rajasthan",
    localRef1: "Barmer oil and gas refinery belt", localRef2: "Civil Lines trade market", localRef3: "Handicraft and embroidery corridor",
    businessProfile: "oil and gas industrial ancillary vendors, handicraft and embroidery exporters, and retailers",
    marketContext: "home to a major oil and gas refinery project and a genuine handicraft and embroidery export tradition",
    competitionNote: "Barmer's industrial vendors and handicraft exporters reach new buyers once they build a credible online presence"
  },
  {
    city: "Nagaur", citySlug: "nagaur", state: "Rajasthan",
    localRef1: "Handicraft and leatherwork belt", localRef2: "Civil Lines trade market", localRef3: "Nagauri cattle trade corridor",
    businessProfile: "handicraft and leatherwork manufacturers, agricultural and cattle traders, and retailers",
    marketContext: "known for its traditional Nagauri cattle breed and a genuine handicraft manufacturing base",
    competitionNote: "Nagaur's manufacturers and traders reach far more national buyers once they build a credible online presence"
  },
  {
    city: "Bundi", citySlug: "bundi", state: "Rajasthan",
    localRef1: "Bundi Palace and stepwell heritage belt", localRef2: "Civil Lines trade market", localRef3: "Taragarh Fort corridor",
    businessProfile: "hotels serving Bundi's palace and stepwell heritage tourism, and retailers",
    marketContext: "known for the Bundi Palace and its distinctive stepwells (baoris), a growing heritage tourism destination",
    competitionNote: "Bundi's heritage-tourism hotels reach more travellers once they build credible, specific online content"
  },
  {
    city: "Dholpur", citySlug: "dholpur", state: "Rajasthan",
    localRef1: "Sandstone mining belt", localRef2: "Civil Lines trade market", localRef3: "Chambal riverfront corridor",
    businessProfile: "sandstone mining and export businesses, retailers, and healthcare providers",
    marketContext: "a major red sandstone mining and export hub on the Chambal riverfront",
    competitionNote: "Dholpur's mining and export businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Karauli", citySlug: "karauli", state: "Rajasthan",
    localRef1: "Kaila Devi Temple pilgrimage belt", localRef2: "Civil Lines trade market", localRef3: "Hindaun corridor",
    businessProfile: "hotels serving Kaila Devi Temple pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "home to the significant Kaila Devi Temple pilgrimage site",
    competitionNote: "Karauli's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Dausa", citySlug: "dausa", state: "Rajasthan",
    localRef1: "Mehandipur Balaji pilgrimage belt", localRef2: "Civil Lines commercial market", localRef3: "Jaipur Road trade corridor",
    businessProfile: "hotels serving Mehandipur Balaji pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "a Jaipur-adjacent district home to the widely visited Mehandipur Balaji temple",
    competitionNote: "Dausa's pilgrim-hospitality businesses and traders reach more visitors once they build credible online content"
  },
  {
    city: "Churu", citySlug: "churu", state: "Rajasthan",
    localRef1: "Shekhawati haveli heritage belt", localRef2: "Civil Lines trade market", localRef3: "Sujangarh corridor",
    businessProfile: "hotels serving Shekhawati haveli heritage tourism, agricultural traders, and retailers",
    marketContext: "part of the Shekhawati region, known for its ornately painted havelis and a growing heritage tourism circuit",
    competitionNote: "Churu's heritage-tourism hotels reach more travellers once they build credible, specific online content"
  },
  {
    city: "Jhunjhunu", citySlug: "jhunjhunu", state: "Rajasthan",
    localRef1: "Shekhawati haveli heritage belt", localRef2: "Civil Lines trade market", localRef3: "Mandawa corridor",
    businessProfile: "hotels serving Shekhawati haveli heritage tourism, retailers, and healthcare providers",
    marketContext: "the heart of the Shekhawati region's painted haveli heritage tourism circuit",
    competitionNote: "Jhunjhunu's heritage-tourism hotels reach more travellers once they build credible, specific online content"
  },
  {
    city: "Sirohi", citySlug: "sirohi", state: "Rajasthan",
    localRef1: "Mount Abu hill station tourism belt", localRef2: "Civil Lines trade market", localRef3: "Dilwara Temples heritage corridor",
    businessProfile: "hotels and resorts serving Mount Abu hill station tourism, and retailers",
    marketContext: "home to Mount Abu, Rajasthan's only hill station, and the marble Dilwara Jain temples",
    competitionNote: "Sirohi's hotels and resorts reach more travellers once they build credible, specific online content"
  },
  {
    city: "Banswara", citySlug: "banswara", state: "Rajasthan",
    localRef1: "Marble processing belt", localRef2: "Civil Lines trade market", localRef3: "Tribal handicraft corridor",
    businessProfile: "marble processing units, tribal handicraft manufacturers, and retailers",
    marketContext: "a Wagad-region tribal-belt district with a genuine marble processing and handicraft economy",
    competitionNote: "Banswara's manufacturers and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Dungarpur", citySlug: "dungarpur", state: "Rajasthan",
    localRef1: "Marble mining belt", localRef2: "Civil Lines trade market", localRef3: "Juna Mahal heritage corridor",
    businessProfile: "marble mining and processing units, tribal handicraft businesses, and retailers",
    marketContext: "a tribal-belt district with a genuine marble mining economy and the historic Juna Mahal palace",
    competitionNote: "Dungarpur's mining businesses and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Pratapgarh", citySlug: "pratapgarh-rajasthan", state: "Rajasthan",
    localRef1: "Thewa jewellery art belt", localRef2: "Civil Lines trade market", localRef3: "Chhoti Sadri corridor",
    businessProfile: "Thewa jewellery artisans and exporters, retailers, and healthcare providers",
    marketContext: "the birthplace of Thewa, a centuries-old gold-and-glass jewellery art form exported worldwide",
    competitionNote: "Pratapgarh's jewellery artisans reach far more national and export buyers once they build a credible online presence"
  },
  {
    city: "Rajsamand", citySlug: "rajsamand", state: "Rajasthan",
    localRef1: "Marble mining and processing belt", localRef2: "Civil Lines trade market", localRef3: "Nathdwara pilgrimage corridor",
    businessProfile: "marble mining and processing units, hotels serving Nathdwara pilgrimage tourism, and retailers",
    marketContext: "one of India's largest marble mining and processing hubs, also home to the significant Nathdwara Krishna temple",
    competitionNote: "Rajsamand's mining businesses and pilgrim-hospitality hotels reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Jalore", citySlug: "jalore", state: "Rajasthan",
    localRef1: "Granite mining and processing belt", localRef2: "Civil Lines trade market", localRef3: "Bhinmal corridor",
    businessProfile: "granite mining and processing units, retailers, and healthcare providers",
    marketContext: "one of India's major granite mining and processing hubs",
    competitionNote: "Jalore's mining businesses and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Sri Ganganagar", citySlug: "sri-ganganagar", state: "Rajasthan",
    localRef1: "Wheat and cotton agricultural belt", localRef2: "Civil Lines trade market", localRef3: "Suratgarh corridor",
    businessProfile: "wheat and cotton agricultural traders, retailers, and healthcare providers",
    marketContext: "a canal-irrigated district known as one of Rajasthan's most productive wheat and cotton agricultural belts",
    competitionNote: "Sri Ganganagar's agricultural traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Hanumangarh", citySlug: "hanumangarh", state: "Rajasthan",
    localRef1: "Cotton and wheat agricultural belt", localRef2: "Civil Lines trade market", localRef3: "Sangaria corridor",
    businessProfile: "cotton and wheat agricultural traders, retailers, and healthcare providers",
    marketContext: "a canal-irrigated agricultural district bordering Punjab and Haryana",
    competitionNote: "Hanumangarh's agricultural traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Tonk", citySlug: "tonk", state: "Rajasthan",
    localRef1: "Civil Lines commercial belt", localRef2: "Sadar Bazar trade market", localRef3: "Deoli corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Jaipur-adjacent agricultural trading district with a genuine local retail economy",
    competitionNote: "Tonk's traders and retailers stand out clearly online in a market with limited local digital competition"
  },
  {
    city: "Zunheboto", citySlug: "zunheboto", state: "Nagaland",
    localRef1: "Sumi tribal handicraft and weaving belt", localRef2: "Civil Lines commercial market", localRef3: "Aghunato corridor",
    businessProfile: "tribal handicraft and weaving businesses, agricultural traders, and retailers",
    marketContext: "home to the Sumi Naga community, with a genuine handicraft and weaving tradition alongside local agriculture",
    competitionNote: "Zunheboto's handicraft businesses and traders reach far more buyers once they build a credible online presence"
  },
  {
    city: "Phek", citySlug: "phek", state: "Nagaland",
    localRef1: "Shilloi Lake tourism belt", localRef2: "Civil Lines trade market", localRef3: "Pfutsero corridor",
    businessProfile: "hotels and homestays serving Shilloi Lake and hill tourism, agricultural traders, and retailers",
    marketContext: "known for Shilloi Lake and terraced hill agriculture, with growing local tourism interest",
    competitionNote: "Phek's tourism businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Kiphire", citySlug: "kiphire", state: "Nagaland",
    localRef1: "Mount Saramati trekking belt", localRef2: "Civil Lines trade market", localRef3: "Pungro corridor",
    businessProfile: "homestays and trekking operators serving Mount Saramati tourism, tribal handicraft businesses, and retailers",
    marketContext: "home to Mount Saramati, Nagaland's highest peak, and a growing trekking tourism interest",
    competitionNote: "Kiphire's trekking operators and homestays reach more travellers once they build credible, specific online content"
  },
  {
    city: "Longleng", citySlug: "longleng", state: "Nagaland",
    localRef1: "Phom tribal handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Yachem corridor",
    businessProfile: "tribal handicraft businesses, agricultural traders, and retailers",
    marketContext: "home to the Phom Naga community, with a genuine handicraft and agricultural trading economy",
    competitionNote: "Longleng's handicraft businesses and traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Peren", citySlug: "peren", state: "Nagaland",
    localRef1: "Naga chilli (Raja Mircha) cultivation belt", localRef2: "Ntangki National Park tourism corridor", localRef3: "Jalukie trade market",
    businessProfile: "Naga chilli growers and traders, hotels serving Ntangki National Park wildlife tourism, and retailers",
    marketContext: "known for Naga chilli (Raja Mircha) cultivation and bordering Ntangki National Park's wildlife tourism circuit",
    competitionNote: "Peren's growers and wildlife-tourism hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Mon", citySlug: "mon", state: "Nagaland",
    localRef1: "Longwa border trade belt", localRef2: "Konyak tribal craft corridor", localRef3: "Civil Lines trade market",
    businessProfile: "border trade businesses around Longwa, Konyak tribal handicraft artisans, and retailers",
    marketContext: "home to the Konyak Naga community and Longwa, a distinctive India-Myanmar border village drawing growing tourism interest",
    competitionNote: "Mon's craft artisans and border-trade businesses reach far more buyers once they build a credible online presence"
  },
  {
    city: "Noklak", citySlug: "noklak", state: "Nagaland",
    localRef1: "India-Myanmar border trade belt", localRef2: "Civil Lines trade market", localRef3: "Pongching corridor",
    businessProfile: "border trade businesses, agricultural traders, and retailers",
    marketContext: "Nagaland's newest border district, with a growing India-Myanmar cross-border trade economy",
    competitionNote: "Noklak's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Chumukedima", citySlug: "chumukedima", state: "Nagaland",
    localRef1: "Dimapur-adjacent industrial belt", localRef2: "Civil Lines commercial market", localRef3: "Chumukedima Road corridor",
    businessProfile: "industrial ancillary vendors, retailers, and healthcare providers",
    marketContext: "a fast-growing district carved from Dimapur, benefiting from its proximity to Nagaland's main commercial and transport hub",
    competitionNote: "Chumukedima's industrial vendors and retailers reach new buyers once they build a credible online presence"
  },
  {
    city: "Niuland", citySlug: "niuland", state: "Nagaland",
    localRef1: "Agricultural belt near Dimapur", localRef2: "Civil Lines trade market", localRef3: "Niuland Road corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Dimapur-adjacent agricultural district with growing local commerce",
    competitionNote: "Niuland's traders and retailers stand out clearly online in a market with limited local digital competition"
  },
  {
    city: "Shamator", citySlug: "shamator", state: "Nagaland",
    localRef1: "Civil Lines commercial belt", localRef2: "Chen trade market", localRef3: "Tuensang Road corridor",
    businessProfile: "agricultural traders, tribal handicraft businesses, and retailers",
    marketContext: "a district carved from Tuensang, with a genuine agricultural and handicraft trading economy",
    competitionNote: "Shamator's traders and handicraft businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Tseminyu", citySlug: "tseminyu", state: "Nagaland",
    localRef1: "Rengma tribal handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Kohima Road corridor",
    businessProfile: "tribal handicraft businesses, agricultural traders, and retailers",
    marketContext: "home to the Rengma Naga community, a district carved from Kohima with a local agricultural economy",
    competitionNote: "Tseminyu's handicraft businesses and traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Nalanda", citySlug: "nalanda", state: "Bihar",
    localRef1: "Nalanda University ruins heritage belt", localRef2: "Bihar Sharif trade market", localRef3: "Rajgir pilgrimage corridor",
    businessProfile: "hotels serving Nalanda University ruins and Rajgir heritage tourism, retailers, and healthcare providers",
    marketContext: "home to the UNESCO World Heritage Nalanda University ruins and the Rajgir pilgrimage circuit, one of Bihar's most significant heritage tourism destinations",
    competitionNote: "Nalanda's heritage-tourism hotels reach far more travellers once they build credible, specific online content"
  },
  {
    city: "Munger", citySlug: "munger", state: "Bihar",
    localRef1: "Bihar School of Yoga wellness tourism belt", localRef2: "Civil Lines trade market", localRef3: "Munger Fort heritage corridor",
    businessProfile: "hotels and ashrams serving yoga and wellness tourism, retailers, and healthcare providers",
    marketContext: "home to the internationally known Bihar School of Yoga and the historic Munger Fort on the Ganga",
    competitionNote: "Munger's wellness-tourism hotels and ashrams reach more international visitors once they build credible online content"
  },
  {
    city: "Rohtas", citySlug: "rohtas", state: "Bihar",
    localRef1: "Sher Shah Suri Tomb heritage belt", localRef2: "Civil Lines trade market", localRef3: "Rohtasgarh Fort corridor",
    businessProfile: "hotels serving Sher Shah Suri Tomb heritage tourism, agricultural traders, and retailers",
    marketContext: "home to the Sher Shah Suri Tomb, a significant Mughal-era heritage site, and the historic Rohtasgarh Fort",
    competitionNote: "Rohtas's heritage-tourism hotels and traders reach more visitors once they build credible, specific online content"
  },
  {
    city: "Saran", citySlug: "saran", state: "Bihar",
    localRef1: "Sonepur Cattle Fair trade belt", localRef2: "Civil Lines commercial market", localRef3: "Ganga riverfront corridor",
    businessProfile: "agricultural traders, retailers serving the Sonepur Mela economy, and healthcare providers",
    marketContext: "home to the Sonepur Cattle Fair, one of Asia's largest cattle fairs, alongside a genuine agricultural trading economy",
    competitionNote: "Saran's traders and retailers reach new buyers once they build a credible online presence beyond the annual mela"
  },
  {
    city: "Vaishali", citySlug: "vaishali", state: "Bihar",
    localRef1: "Ashoka Pillar pilgrimage belt", localRef2: "Civil Lines trade market", localRef3: "Vaishali archaeological corridor",
    businessProfile: "hotels serving Buddhist and Jain pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "an ancient republic and significant Buddhist and Jain pilgrimage site, home to a preserved Ashokan pillar",
    competitionNote: "Vaishali's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "East Champaran", citySlug: "east-champaran", state: "Bihar",
    localRef1: "Champaran Satyagraha heritage belt", localRef2: "Sugar mill industrial corridor", localRef3: "Civil Lines trade market",
    businessProfile: "sugar mill ancillary vendors, agricultural traders, hotels serving Champaran Satyagraha historical tourism, and retailers",
    marketContext: "the site of Gandhi's first Satyagraha movement in India, alongside a substantial sugar mill and agricultural economy",
    competitionNote: "East Champaran's industrial vendors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "West Champaran", citySlug: "west-champaran", state: "Bihar",
    localRef1: "Valmiki Tiger Reserve tourism belt", localRef2: "Sugar mill industrial corridor", localRef3: "Civil Lines trade market",
    businessProfile: "hotels serving Valmiki Tiger Reserve wildlife tourism, sugar mill ancillary vendors, and agricultural traders",
    marketContext: "home to the Valmiki Tiger Reserve, Bihar's only tiger reserve, alongside a substantial sugar mill economy",
    competitionNote: "West Champaran's wildlife-tourism hotels and industrial vendors reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Madhubani", citySlug: "madhubani", state: "Bihar",
    localRef1: "Madhubani painting art belt", localRef2: "Civil Lines trade market", localRef3: "Jitwarpur artisan corridor",
    businessProfile: "Madhubani painting artisans and exporters, agricultural traders, and retailers",
    marketContext: "the birthplace of Madhubani (Mithila) painting, a globally recognised folk art tradition",
    competitionNote: "Madhubani's painting artisans reach far more national and export buyers once they build a credible online presence"
  },
  {
    city: "Samastipur", citySlug: "samastipur", state: "Bihar",
    localRef1: "Railway junction commercial belt", localRef2: "Civil Lines trade market", localRef3: "Dalsinghsarai corridor",
    businessProfile: "agricultural traders, retailers serving the railway junction economy, and healthcare providers",
    marketContext: "a major railway junction town with a genuine agricultural trading economy",
    competitionNote: "Samastipur's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Katihar", citySlug: "katihar", state: "Bihar",
    localRef1: "Railway junction commercial belt", localRef2: "Civil Lines trade market", localRef3: "Jute and agricultural corridor",
    businessProfile: "jute and agricultural traders, retailers serving the railway junction economy, and healthcare providers",
    marketContext: "a major railway junction and jute trading hub in northeastern Bihar",
    competitionNote: "Katihar's traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Kishanganj", citySlug: "kishanganj", state: "Bihar",
    localRef1: "Tea cultivation belt", localRef2: "Civil Lines trade market", localRef3: "Thakurganj corridor",
    businessProfile: "tea growers and traders, agricultural traders, and retailers",
    marketContext: "Bihar's tea cultivation hub, bordering West Bengal's tea-growing region",
    competitionNote: "Kishanganj's tea growers and traders reach far more national buyers once they build a credible online presence"
  },
  {
    city: "Saharsa", citySlug: "saharsa", state: "Bihar",
    localRef1: "Kosi region agricultural belt", localRef2: "Civil Lines trade market", localRef3: "Railway junction corridor",
    businessProfile: "agricultural traders, retailers serving the railway junction economy, and healthcare providers",
    marketContext: "a Kosi-region agricultural trading hub and railway junction",
    competitionNote: "Saharsa's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Supaul", citySlug: "supaul", state: "Bihar",
    localRef1: "Kosi Barrage belt", localRef2: "Civil Lines trade market", localRef3: "Kosi region agricultural corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "home to the Kosi Barrage, anchoring a substantial regional agricultural economy",
    competitionNote: "Supaul's traders and retailers reach new buyers once they build a credible online presence"
  },
  {
    city: "Madhepura", citySlug: "madhepura", state: "Bihar",
    localRef1: "Railway locomotive factory belt", localRef2: "Civil Lines trade market", localRef3: "Kosi region agricultural corridor",
    businessProfile: "agricultural traders, industrial ancillary vendors serving the railway locomotive factory, and retailers",
    marketContext: "home to a major railway electric locomotive factory alongside a genuine agricultural trading economy",
    competitionNote: "Madhepura's industrial vendors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Khagaria", citySlug: "khagaria", state: "Bihar",
    localRef1: "Kosi-Ganga confluence agricultural belt", localRef2: "Civil Lines trade market", localRef3: "Railway junction corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Kosi-Ganga confluence agricultural trading district",
    competitionNote: "Khagaria's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Buxar", citySlug: "buxar", state: "Bihar",
    localRef1: "Buxar Fort heritage belt", localRef2: "Civil Lines trade market", localRef3: "Ganga Ghat corridor",
    businessProfile: "hotels serving Buxar's heritage and pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "a site of ancient Vedic and historical significance on the Ganga, including the Buxar Fort and pilgrimage ghats",
    competitionNote: "Buxar's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Jamui", citySlug: "jamui", state: "Bihar",
    localRef1: "Mining and forest produce belt", localRef2: "Civil Lines trade market", localRef3: "Jain heritage corridor",
    businessProfile: "mining and forest-produce traders, retailers, and hotels serving local Jain heritage tourism",
    marketContext: "a mineral-rich district with a genuine mining, forest-produce, and Jain heritage tourism economy",
    competitionNote: "Jamui's traders and hospitality businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Banka", citySlug: "banka", state: "Bihar",
    localRef1: "Mandar Hill pilgrimage belt", localRef2: "Civil Lines trade market", localRef3: "Sadar Bazar corridor",
    businessProfile: "hotels serving Mandar Hill pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "home to Mandar Hill, a significant Hindu and Jain pilgrimage site, alongside a local agricultural economy",
    competitionNote: "Banka's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Siwan", citySlug: "siwan", state: "Bihar",
    localRef1: "Civil Lines commercial belt", localRef2: "Sadar Bazar trade market", localRef3: "Maharajganj corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Saran-region agricultural trading district with a large diaspora-linked local economy",
    competitionNote: "Siwan's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Sitamarhi", citySlug: "sitamarhi", state: "Bihar",
    localRef1: "Janaki Temple pilgrimage belt", localRef2: "Civil Lines trade market", localRef3: "Punaura Dham corridor",
    businessProfile: "hotels serving Janaki Temple and Punaura Dham pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "believed to be the birthplace of Sita, home to the Janaki Temple and Punaura Dham, a significant pilgrimage destination",
    competitionNote: "Sitamarhi's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Tinsukia", citySlug: "tinsukia", state: "Assam",
    localRef1: "Digboi oil industry belt", localRef2: "Civil Lines trade market", localRef3: "Dibru-Saikhowa National Park tourism corridor",
    businessProfile: "oil industry ancillary vendors, hotels serving Dibru-Saikhowa wildlife tourism, tea traders, and retailers",
    marketContext: "home to Digboi, Asia's oldest oil refinery town, and Dibru-Saikhowa National Park's wildlife tourism",
    competitionNote: "Tinsukia's industrial vendors and wildlife-tourism hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Nagaon", citySlug: "nagaon", state: "Assam",
    localRef1: "Kaziranga National Park tourism belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels and safari operators serving Kaziranga National Park tourism, agricultural traders, and retailers",
    marketContext: "home to part of Kaziranga National Park, a UNESCO World Heritage rhino sanctuary, alongside a substantial agricultural economy",
    competitionNote: "Nagaon's wildlife-tourism hotels and traders reach more visitors once they build credible, specific online content"
  },
  {
    city: "Golaghat", citySlug: "golaghat", state: "Assam",
    localRef1: "Kaziranga National Park tourism belt", localRef2: "Civil Lines trade market", localRef3: "Tea garden corridor",
    businessProfile: "hotels and safari operators serving Kaziranga National Park tourism, tea garden ancillary vendors, and retailers",
    marketContext: "the main gateway to Kaziranga National Park, a UNESCO World Heritage one-horned rhinoceros sanctuary, and a genuine tea-growing district",
    competitionNote: "Golaghat's wildlife-tourism hotels reach far more international travellers once they build credible, specific online content"
  },
  {
    city: "Sivasagar", citySlug: "sivasagar", state: "Assam",
    localRef1: "Ahom kingdom heritage belt", localRef2: "Civil Lines trade market", localRef3: "Rang Ghar heritage corridor",
    businessProfile: "hotels serving Ahom heritage tourism, tea garden ancillary vendors, and retailers",
    marketContext: "the historic capital of the Ahom kingdom, home to landmark monuments like the Rang Ghar and Talatal Ghar",
    competitionNote: "Sivasagar's heritage-tourism hotels reach more visitors once they build credible, specific online content"
  },
  {
    city: "Karimganj", citySlug: "karimganj", state: "Assam",
    localRef1: "Barak Valley tea belt", localRef2: "Civil Lines trade market", localRef3: "India-Bangladesh border trade corridor",
    businessProfile: "tea garden ancillary vendors, border trade businesses, agricultural traders, and retailers",
    marketContext: "a Barak Valley tea-growing district bordering Bangladesh, with a genuine cross-border trade economy",
    competitionNote: "Karimganj's tea and border-trade businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Kokrajhar", citySlug: "kokrajhar", state: "Assam",
    localRef1: "Tea garden belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "tea garden ancillary vendors, agricultural traders, and retailers",
    marketContext: "a genuine tea-growing and agricultural trading district in western Assam",
    competitionNote: "Kokrajhar's traders and vendors stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Dhubri", citySlug: "dhubri", state: "Assam",
    localRef1: "Brahmaputra riverine trade belt", localRef2: "Civil Lines trade market", localRef3: "Jute trading corridor",
    businessProfile: "riverine trade businesses, jute traders, agricultural traders, and retailers",
    marketContext: "a historic Brahmaputra riverine trading town bordering Bangladesh and West Bengal, with a genuine jute trading economy",
    competitionNote: "Dhubri's traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Barpeta", citySlug: "barpeta", state: "Assam",
    localRef1: "Barpeta Satra pilgrimage belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Barpeta Satra pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "home to Barpeta Satra, one of Assam's most significant Vaishnavite monastic institutions",
    competitionNote: "Barpeta's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Nalbari", citySlug: "nalbari", state: "Assam",
    localRef1: "Handloom and handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "handloom and handicraft businesses, agricultural traders, and retailers",
    marketContext: "a genuine handloom weaving and agricultural trading district in lower Assam",
    competitionNote: "Nalbari's handloom businesses and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Goalpara", citySlug: "goalpara", state: "Assam",
    localRef1: "Brahmaputra riverine trade belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "riverine trade businesses, agricultural traders, and retailers",
    marketContext: "a historic Brahmaputra trading town with a genuine agricultural economy",
    competitionNote: "Goalpara's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Bongaigaon", citySlug: "bongaigaon", state: "Assam",
    localRef1: "Bongaigaon Refinery industrial belt", localRef2: "Civil Lines trade market", localRef3: "Petrochemical ancillary corridor",
    businessProfile: "petrochemical and refinery industrial ancillary vendors, retailers, and healthcare providers",
    marketContext: "home to the Bongaigaon Refinery and Petrochemicals complex, a major industrial hub in western Assam",
    competitionNote: "Bongaigaon's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Lakhimpur", citySlug: "lakhimpur", state: "Assam",
    localRef1: "Tea garden belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "tea garden ancillary vendors, agricultural traders, and retailers",
    marketContext: "a genuine tea-growing and agricultural district in upper Assam's Brahmaputra plains",
    competitionNote: "Lakhimpur's tea vendors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Dhemaji", citySlug: "dhemaji", state: "Assam",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Brahmaputra plains corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Brahmaputra-plains agricultural trading district in upper Assam",
    competitionNote: "Dhemaji's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Morigaon", citySlug: "morigaon", state: "Assam",
    localRef1: "Pobitora Wildlife Sanctuary tourism belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Pobitora Wildlife Sanctuary rhino tourism, agricultural traders, and retailers",
    marketContext: "home to Pobitora Wildlife Sanctuary, known for having the highest density of one-horned rhinoceros in the world",
    competitionNote: "Morigaon's wildlife-tourism hotels reach more travellers once they build credible, specific online content"
  },
  {
    city: "Majuli", citySlug: "majuli", state: "Assam",
    localRef1: "Vaishnavite Satra culture belt", localRef2: "Civil Lines trade market", localRef3: "River island tourism corridor",
    businessProfile: "hotels and homestays serving Majuli's river island and Satra culture tourism, handicraft businesses, and retailers",
    marketContext: "the world's largest river island and a centre of Assam's Vaishnavite Satra monastic culture, a growing tourism destination",
    competitionNote: "Majuli's tourism businesses reach far more travellers once they build credible, specific online content"
  },
  {
    city: "Hailakandi", citySlug: "hailakandi", state: "Assam",
    localRef1: "Barak Valley tea belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "tea garden ancillary vendors, agricultural traders, and retailers",
    marketContext: "a Barak Valley tea-growing district with a genuine agricultural trading economy",
    competitionNote: "Hailakandi's tea vendors and traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Biswanath", citySlug: "biswanath", state: "Assam",
    localRef1: "Tea garden belt", localRef2: "Civil Lines trade market", localRef3: "Kaziranga-adjacent tourism corridor",
    businessProfile: "tea garden ancillary vendors, hotels serving Kaziranga-adjacent wildlife tourism, and agricultural traders",
    marketContext: "a tea-growing district on the north bank of the Brahmaputra, near Kaziranga National Park's northern range",
    competitionNote: "Biswanath's tea vendors and wildlife-tourism hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Charaideo", citySlug: "charaideo", state: "Assam",
    localRef1: "Ahom Maidams heritage belt", localRef2: "Civil Lines trade market", localRef3: "Tea garden corridor",
    businessProfile: "hotels serving Charaideo Maidams heritage tourism, tea garden ancillary vendors, and retailers",
    marketContext: "home to the Charaideo Maidams, the Ahom royal burial mounds recently inscribed as a UNESCO World Heritage Site",
    competitionNote: "Charaideo's heritage-tourism hotels reach far more travellers once they build credible, specific online content"
  },
  {
    city: "Udalguri", citySlug: "udalguri", state: "Assam",
    localRef1: "Tea garden belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "tea garden ancillary vendors, agricultural traders, and retailers",
    marketContext: "a genuine tea-growing and agricultural trading district in the Bodoland region of Assam",
    competitionNote: "Udalguri's tea vendors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Baksa", citySlug: "baksa", state: "Assam",
    localRef1: "Manas National Park tourism belt", localRef2: "Civil Lines trade market", localRef3: "Tea garden corridor",
    businessProfile: "hotels serving Manas National Park wildlife tourism, tea garden ancillary vendors, and agricultural traders",
    marketContext: "home to Manas National Park, a UNESCO World Heritage tiger reserve and biosphere in the Bodoland region",
    competitionNote: "Baksa's wildlife-tourism hotels reach far more international travellers once they build credible, specific online content"
  },
  {
    city: "Rajnandgaon", citySlug: "rajnandgaon", state: "Chhattisgarh",
    localRef1: "Rice milling industrial belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "rice milling and processing units, agricultural traders, and retailers",
    marketContext: "a major rice milling and agricultural trading hub in Chhattisgarh's rice bowl region",
    competitionNote: "Rajnandgaon's rice millers and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Jagdalpur", citySlug: "jagdalpur", state: "Chhattisgarh",
    localRef1: "Bastar tribal handicraft belt", localRef2: "Chitrakote Falls tourism corridor", localRef3: "Civil Lines trade market",
    businessProfile: "hotels serving Chitrakote Falls tourism, Bastar tribal handicraft artisans and exporters, and retailers",
    marketContext: "the cultural capital of the Bastar region, home to Chitrakote Falls, India's widest waterfall, and a rich tribal handicraft tradition",
    competitionNote: "Jagdalpur's tourism businesses and artisans reach far more visitors and buyers once they build credible online content"
  },
  {
    city: "Ambikapur", citySlug: "ambikapur", state: "Chhattisgarh",
    localRef1: "Tea and forest produce belt", localRef2: "Civil Lines trade market", localRef3: "Mainpat hill tourism corridor",
    businessProfile: "tea and forest-produce traders, hotels serving Mainpat hill tourism, and retailers",
    marketContext: "a Surguja-region hub with a genuine tea cultivation tradition and the Mainpat hill tourism circuit, known as Chhattisgarh's \"mini Tibet\"",
    competitionNote: "Ambikapur's traders and tourism businesses reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Dhamtari", citySlug: "dhamtari", state: "Chhattisgarh",
    localRef1: "Mahanadi canal irrigation belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a major agricultural hub anchored by the Mahanadi canal irrigation system, one of Asia's oldest",
    competitionNote: "Dhamtari's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Mahasamund", citySlug: "mahasamund", state: "Chhattisgarh",
    localRef1: "Rice agricultural belt", localRef2: "Civil Lines trade market", localRef3: "Industrial ancillary corridor",
    businessProfile: "rice traders, agricultural traders, industrial ancillary vendors, and retailers",
    marketContext: "a genuine rice-growing agricultural trading district bordering Odisha",
    competitionNote: "Mahasamund's traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Janjgir-Champa", citySlug: "janjgir-champa", state: "Chhattisgarh",
    localRef1: "Thermal power plant industrial belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "thermal power plant industrial ancillary vendors, agricultural traders, and retailers",
    marketContext: "home to a cluster of major thermal power plants, one of India's densest power generation belts",
    competitionNote: "Janjgir-Champa's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Kabirdham", citySlug: "kabirdham", state: "Chhattisgarh",
    localRef1: "Bhoramdeo Temple heritage belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Bhoramdeo Temple heritage tourism, agricultural traders, and retailers",
    marketContext: "home to the Bhoramdeo Temple, often called the \"Khajuraho of Chhattisgarh\" for its intricate carvings",
    competitionNote: "Kabirdham's heritage-tourism hotels reach more visitors once they build credible, specific online content"
  },
  {
    city: "Korea", citySlug: "korea", state: "Chhattisgarh",
    localRef1: "Coal mining industrial belt", localRef2: "Civil Lines trade market", localRef3: "Guru Ghasidas National Park tourism corridor",
    businessProfile: "coal mining industrial ancillary vendors, hotels serving Guru Ghasidas National Park tourism, and retailers",
    marketContext: "a genuine coal-mining district bordering Guru Ghasidas National Park's forest tourism circuit",
    competitionNote: "Korea's industrial vendors and tourism businesses reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Balrampur", citySlug: "balrampur-chhattisgarh", state: "Chhattisgarh",
    localRef1: "Forest produce and tribal handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Tatapani hot spring tourism corridor",
    businessProfile: "forest-produce and tribal handicraft businesses, hotels serving Tatapani hot spring tourism, and agricultural traders",
    marketContext: "a forested district home to the Tatapani hot springs, a genuine regional tourism draw",
    competitionNote: "Balrampur's handicraft businesses and hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Raigarh", citySlug: "raigarh", state: "Chhattisgarh",
    localRef1: "Steel and power industrial belt", localRef2: "Civil Lines trade market", localRef3: "Coal mining corridor",
    businessProfile: "steel and power plant industrial ancillary vendors, coal mining ancillary vendors, and retailers",
    marketContext: "a major steel, power, and coal-mining industrial hub in eastern Chhattisgarh",
    competitionNote: "Raigarh's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Jashpur", citySlug: "jashpur", state: "Chhattisgarh",
    localRef1: "Tea garden and hill tourism belt", localRef2: "Civil Lines trade market", localRef3: "Forest produce corridor",
    businessProfile: "tea garden ancillary vendors, hotels serving hill tourism, and forest-produce traders",
    marketContext: "a hilly, forested district with a genuine tea cultivation tradition and growing eco-tourism interest",
    competitionNote: "Jashpur's tea vendors and tourism businesses reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Mungeli", citySlug: "mungeli", state: "Chhattisgarh",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Kabirdham Road corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a genuine agricultural trading district in central Chhattisgarh",
    competitionNote: "Mungeli's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Dantewada", citySlug: "dantewada", state: "Chhattisgarh",
    localRef1: "Iron ore mining industrial belt", localRef2: "Civil Lines trade market", localRef3: "Bailadila hills corridor",
    businessProfile: "iron ore mining industrial ancillary vendors, retailers, and healthcare providers",
    marketContext: "home to the Bailadila hills, one of India's largest iron ore mining regions, anchored by NMDC operations",
    competitionNote: "Dantewada's industrial ancillary vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Gariaband", citySlug: "gariaband", state: "Chhattisgarh",
    localRef1: "Forest produce and tribal handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Udanti Wildlife Sanctuary tourism corridor",
    businessProfile: "forest-produce and tribal handicraft businesses, hotels serving Udanti Wildlife Sanctuary tourism, and agricultural traders",
    marketContext: "a forested district home to Udanti Wildlife Sanctuary and a genuine tribal handicraft economy",
    competitionNote: "Gariaband's handicraft businesses and hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Balod", citySlug: "balod", state: "Chhattisgarh",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Rice milling corridor",
    businessProfile: "rice milling units, agricultural traders, and retailers",
    marketContext: "a genuine rice-growing and milling agricultural district",
    competitionNote: "Balod's rice millers and traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Bemetara", citySlug: "bemetara", state: "Chhattisgarh",
    localRef1: "Rice milling industrial belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "rice milling and processing units, agricultural traders, and retailers",
    marketContext: "a major rice milling hub in Chhattisgarh's agricultural belt",
    competitionNote: "Bemetara's rice millers and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Baloda Bazar", citySlug: "baloda-bazar", state: "Chhattisgarh",
    localRef1: "Cement manufacturing belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "cement industrial ancillary vendors, agricultural traders, and retailers",
    marketContext: "home to a cluster of major cement manufacturing plants alongside a substantial agricultural economy",
    competitionNote: "Baloda Bazar's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Kanker", citySlug: "kanker", state: "Chhattisgarh",
    localRef1: "Forest produce and tribal handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Kanker Palace heritage corridor",
    businessProfile: "forest-produce and tribal handicraft businesses, hotels serving Kanker Palace heritage tourism, and agricultural traders",
    marketContext: "a forested gateway district to the Bastar region, home to the historic Kanker Palace",
    competitionNote: "Kanker's handicraft businesses and hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Kondagaon", citySlug: "kondagaon", state: "Chhattisgarh",
    localRef1: "Bastar handicraft and Dhokra art belt", localRef2: "Civil Lines trade market", localRef3: "Wrought iron craft corridor",
    businessProfile: "Bastar handicraft and Dhokra metal-craft artisans and exporters, and retailers",
    marketContext: "a genuine centre of Bastar's globally recognised Dhokra metal-craft and wrought iron art tradition",
    competitionNote: "Kondagaon's craft artisans reach far more national and export buyers once they build a credible online presence"
  },
  {
    city: "Surajpur", citySlug: "surajpur", state: "Chhattisgarh",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Forest produce corridor",
    businessProfile: "agricultural traders, forest-produce traders, and retailers",
    marketContext: "a genuine agricultural and forest-produce trading district in northern Chhattisgarh",
    competitionNote: "Surajpur's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Araria", citySlug: "araria", state: "Bihar",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Forbesganj corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Kosi-region agricultural trading district in northeastern Bihar bordering Nepal",
    competitionNote: "Araria's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Arwal", citySlug: "arwal", state: "Bihar",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Sone riverfront corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a genuine agricultural trading district on the Sone river",
    competitionNote: "Arwal's traders and retailers reach new buyers once they build a credible online presence"
  },
  {
    city: "Gopalganj", citySlug: "gopalganj", state: "Bihar",
    localRef1: "Thawe Temple pilgrimage belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Thawe Temple pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "home to the historic Thawe Durga Temple, a significant regional pilgrimage site",
    competitionNote: "Gopalganj's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Jehanabad", citySlug: "jehanabad", state: "Bihar",
    localRef1: "Barabar Caves heritage belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Barabar Caves heritage tourism, agricultural traders, and retailers",
    marketContext: "home to the Barabar Caves, among the oldest surviving rock-cut caves in India",
    competitionNote: "Jehanabad's heritage-tourism hotels reach more visitors once they build credible, specific online content"
  },
  {
    city: "Kaimur", citySlug: "kaimur", state: "Bihar",
    localRef1: "Mundeshwari Temple heritage belt", localRef2: "Civil Lines trade market", localRef3: "Kaimur Wildlife Sanctuary corridor",
    businessProfile: "hotels serving Mundeshwari Temple and Kaimur Wildlife Sanctuary tourism, agricultural traders, and retailers",
    marketContext: "home to the Mundeshwari Temple, among India's oldest functioning temples, and the Kaimur Wildlife Sanctuary",
    competitionNote: "Kaimur's pilgrim and wildlife-tourism hotels reach more travellers once they build credible, specific online content"
  },
  {
    city: "Lakhisarai", citySlug: "lakhisarai", state: "Bihar",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Ganga riverfront corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Ganga-riverfront agricultural trading district in central Bihar",
    competitionNote: "Lakhisarai's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Nawada", citySlug: "nawada", state: "Bihar",
    localRef1: "Kakolat Falls tourism belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Kakolat Falls tourism, agricultural traders, and retailers",
    marketContext: "home to Kakolat Falls, a genuine regional tourism draw, alongside a local agricultural economy",
    competitionNote: "Nawada's tourism businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Sheikhpura", citySlug: "sheikhpura", state: "Bihar",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Industrial ancillary corridor",
    businessProfile: "agricultural traders, industrial ancillary vendors, and retailers",
    marketContext: "a small but genuine agricultural and light-industrial trading district in central Bihar",
    competitionNote: "Sheikhpura's traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Sheohar", citySlug: "sheohar", state: "Bihar",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Bagmati riverfront corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "Bihar's smallest district, a Bagmati-riverfront agricultural trading area",
    competitionNote: "Sheohar's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Chatra", citySlug: "chatra", state: "Jharkhand",
    localRef1: "Forest produce and tribal handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Coal mining corridor",
    businessProfile: "forest-produce traders, coal mining ancillary vendors, and agricultural traders",
    marketContext: "a forested, coal-belt district in Jharkhand's Chotanagpur plateau region",
    competitionNote: "Chatra's traders and vendors stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Dumka", citySlug: "dumka", state: "Jharkhand",
    localRef1: "Santhal Pargana tribal handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Massanjore Dam tourism corridor",
    businessProfile: "tribal handicraft businesses, hotels serving Massanjore Dam tourism, and agricultural traders",
    marketContext: "the divisional headquarters of the Santhal Pargana region, home to Massanjore Dam's regional tourism",
    competitionNote: "Dumka's handicraft businesses and hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Garhwa", citySlug: "garhwa", state: "Jharkhand",
    localRef1: "Forest produce and agricultural belt", localRef2: "Civil Lines trade market", localRef3: "Palamu Tiger Reserve corridor",
    businessProfile: "forest-produce traders, hotels serving Palamu Tiger Reserve tourism, and agricultural traders",
    marketContext: "bordering the Palamu Tiger Reserve, one of India's earliest designated tiger reserves",
    competitionNote: "Garhwa's traders and wildlife-tourism hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Godda", citySlug: "godda", state: "Jharkhand",
    localRef1: "Coal and power industrial belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "coal and thermal power industrial ancillary vendors, agricultural traders, and retailers",
    marketContext: "home to a major thermal power plant project, alongside a genuine agricultural economy",
    competitionNote: "Godda's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Jamtara", citySlug: "jamtara", state: "Jharkhand",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Santhal Pargana corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Santhal Pargana-region agricultural trading district",
    competitionNote: "Jamtara's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Khunti", citySlug: "khunti", state: "Jharkhand",
    localRef1: "Tribal handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Birsa Munda heritage corridor",
    businessProfile: "tribal handicraft businesses, hotels serving Birsa Munda heritage tourism, and agricultural traders",
    marketContext: "the birthplace of tribal freedom fighter Birsa Munda, with a genuine tribal handicraft economy",
    competitionNote: "Khunti's handicraft businesses reach far more national buyers once they build a credible online presence"
  },
  {
    city: "Koderma", citySlug: "koderma", state: "Jharkhand",
    localRef1: "Mica mining industrial belt", localRef2: "Civil Lines trade market", localRef3: "Tilaiya Dam tourism corridor",
    businessProfile: "mica mining industrial ancillary vendors, hotels serving Tilaiya Dam tourism, and retailers",
    marketContext: "historically India's largest mica mining hub, alongside the Tilaiya Dam's regional tourism",
    competitionNote: "Koderma's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Latehar", citySlug: "latehar", state: "Jharkhand",
    localRef1: "Betla National Park tourism belt", localRef2: "Civil Lines trade market", localRef3: "Forest produce corridor",
    businessProfile: "hotels serving Betla National Park wildlife tourism, forest-produce traders, and agricultural traders",
    marketContext: "home to Betla National Park, part of the Palamu Tiger Reserve, a genuine wildlife tourism destination",
    competitionNote: "Latehar's wildlife-tourism hotels reach more travellers once they build credible, specific online content"
  },
  {
    city: "Pakur", citySlug: "pakur", state: "Jharkhand",
    localRef1: "Stone mining industrial belt", localRef2: "Civil Lines trade market", localRef3: "Santhal Pargana corridor",
    businessProfile: "stone mining industrial ancillary vendors, agricultural traders, and retailers",
    marketContext: "a Santhal Pargana-region district with a genuine stone mining and quarrying economy",
    competitionNote: "Pakur's industrial vendors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Palamu", citySlug: "palamu", state: "Jharkhand",
    localRef1: "Palamu Tiger Reserve tourism belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Palamu Tiger Reserve wildlife tourism, agricultural traders, and retailers",
    marketContext: "home to the historic Palamu Fort and part of the Palamu Tiger Reserve",
    competitionNote: "Palamu's wildlife-tourism hotels reach more travellers once they build credible, specific online content"
  },
  {
    city: "Ramgarh", citySlug: "ramgarh", state: "Jharkhand",
    localRef1: "Coal mining industrial belt", localRef2: "Civil Lines trade market", localRef3: "Patratu Valley tourism corridor",
    businessProfile: "coal mining industrial ancillary vendors, hotels serving Patratu Valley tourism, and retailers",
    marketContext: "a coal-mining district home to the scenic Patratu Valley, a growing regional tourism draw",
    competitionNote: "Ramgarh's industrial vendors and tourism hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Sahebganj", citySlug: "sahebganj", state: "Jharkhand",
    localRef1: "Ganga riverfront trade belt", localRef2: "Civil Lines trade market", localRef3: "Rajmahal Hills heritage corridor",
    businessProfile: "riverine trade businesses, hotels serving Rajmahal Hills heritage tourism, and agricultural traders",
    marketContext: "home to the historic Rajmahal Hills, once a Mughal-era provincial capital, on the Ganga",
    competitionNote: "Sahebganj's traders and heritage-tourism hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Seraikela-Kharsawan", citySlug: "seraikela-kharsawan", state: "Jharkhand",
    localRef1: "Chhau dance heritage belt", localRef2: "Civil Lines trade market", localRef3: "Industrial ancillary corridor",
    businessProfile: "industrial ancillary vendors serving the Jamshedpur steel belt, Chhau dance and craft businesses, and retailers",
    marketContext: "the birthplace of Seraikela Chhau, a globally recognised masked dance form, and a Jamshedpur-adjacent industrial ancillary hub",
    competitionNote: "Seraikela-Kharsawan's industrial vendors and craft businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Simdega", citySlug: "simdega", state: "Jharkhand",
    localRef1: "Forest produce and tribal handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "forest-produce and tribal handicraft businesses, agricultural traders, and retailers",
    marketContext: "a forested, tribal-majority district with a genuine handicraft and agricultural economy",
    competitionNote: "Simdega's handicraft businesses and traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "West Singhbhum", citySlug: "west-singhbhum", state: "Jharkhand",
    localRef1: "Iron ore mining industrial belt", localRef2: "Civil Lines trade market", localRef3: "Saranda forest tourism corridor",
    businessProfile: "iron ore mining industrial ancillary vendors, hotels serving Saranda forest tourism, and retailers",
    marketContext: "home to major iron ore mining operations and the Saranda forest, one of Asia's largest sal forests",
    competitionNote: "West Singhbhum's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Agar Malwa", citySlug: "agar-malwa", state: "Madhya Pradesh",
    localRef1: "Opium cultivation belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "opium and agricultural traders, retailers, and healthcare providers",
    marketContext: "a Malwa-region district with licensed opium cultivation and general agricultural trade",
    competitionNote: "Agar Malwa's traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Alirajpur", citySlug: "alirajpur", state: "Madhya Pradesh",
    localRef1: "Tribal handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "tribal handicraft businesses, agricultural traders, and retailers",
    marketContext: "a tribal-majority district in western MP with a genuine handicraft and agricultural economy",
    competitionNote: "Alirajpur's handicraft businesses and traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Anuppur", citySlug: "anuppur", state: "Madhya Pradesh",
    localRef1: "Coal mining industrial belt", localRef2: "Civil Lines trade market", localRef3: "Amarkantak pilgrimage corridor",
    businessProfile: "coal mining industrial ancillary vendors, hotels serving Amarkantak pilgrimage tourism, and retailers",
    marketContext: "home to Amarkantak, the source of the Narmada river and a significant pilgrimage site, alongside a coal-mining economy",
    competitionNote: "Anuppur's industrial vendors and pilgrim-hospitality businesses reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Ashoknagar", citySlug: "ashoknagar", state: "Madhya Pradesh",
    localRef1: "Chanderi handloom belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "Chanderi handloom weavers and exporters, agricultural traders, and retailers",
    marketContext: "home to Chanderi, a globally recognised handloom saree weaving town",
    competitionNote: "Ashoknagar's handloom weavers reach far more national buyers once they build a credible online and e-commerce presence"
  },
  {
    city: "Barwani", citySlug: "barwani", state: "Madhya Pradesh",
    localRef1: "Cotton agricultural belt", localRef2: "Civil Lines trade market", localRef3: "Narmada riverfront corridor",
    businessProfile: "cotton agricultural traders, retailers, and healthcare providers",
    marketContext: "a Narmada-riverfront cotton-growing agricultural district in western MP",
    competitionNote: "Barwani's traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Bhind", citySlug: "bhind", state: "Madhya Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Chambal region corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Chambal-region agricultural trading district in northern MP",
    competitionNote: "Bhind's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Burhanpur", citySlug: "burhanpur", state: "Madhya Pradesh",
    localRef1: "Textile manufacturing belt", localRef2: "Civil Lines trade market", localRef3: "Banana cultivation corridor",
    businessProfile: "textile manufacturers, banana growers and traders, and retailers",
    marketContext: "a historic textile manufacturing town also known for large-scale banana cultivation",
    competitionNote: "Burhanpur's manufacturers and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Datia", citySlug: "datia", state: "Madhya Pradesh",
    localRef1: "Pitambara Peeth pilgrimage belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Pitambara Peeth pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "home to Pitambara Peeth, a significant regional pilgrimage temple",
    competitionNote: "Datia's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Dindori", citySlug: "dindori", state: "Madhya Pradesh",
    localRef1: "Forest produce and tribal handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Narmada source corridor",
    businessProfile: "forest-produce and tribal handicraft businesses, agricultural traders, and retailers",
    marketContext: "a forested, tribal-majority district near the Narmada river's source region",
    competitionNote: "Dindori's handicraft businesses and traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Harda", citySlug: "harda", state: "Madhya Pradesh",
    localRef1: "Soybean processing belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "soybean traders and processors, agricultural traders, and retailers",
    marketContext: "a genuine soybean cultivation and processing hub in central MP",
    competitionNote: "Harda's soybean traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Jhabua", citySlug: "jhabua", state: "Madhya Pradesh",
    localRef1: "Tribal handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Bhagoria festival tourism corridor",
    businessProfile: "tribal handicraft businesses, hotels serving Bhagoria festival tourism, and agricultural traders",
    marketContext: "a tribal-majority district known for the annual Bhagoria festival, a significant regional cultural tourism draw",
    competitionNote: "Jhabua's handicraft businesses and hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Mandla", citySlug: "mandla", state: "Madhya Pradesh",
    localRef1: "Kanha National Park tourism belt", localRef2: "Civil Lines trade market", localRef3: "Forest produce corridor",
    businessProfile: "hotels serving Kanha National Park wildlife tourism, forest-produce traders, and agricultural traders",
    marketContext: "home to Kanha National Park, one of India's most celebrated tiger reserves",
    competitionNote: "Mandla's wildlife-tourism hotels reach far more international travellers once they build credible, specific online content"
  },
  {
    city: "Narsinghpur", citySlug: "narsinghpur", state: "Madhya Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Narmada riverfront corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a genuine wheat and agricultural trading district on the Narmada",
    competitionNote: "Narsinghpur's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Niwari", citySlug: "niwari", state: "Madhya Pradesh",
    localRef1: "Orchha heritage belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Orchha heritage tourism, agricultural traders, and retailers",
    marketContext: "home to Orchha, a heritage town famous for its Bundela-era palaces and temples",
    competitionNote: "Niwari's heritage-tourism hotels reach more visitors once they build credible, specific online content"
  },
  {
    city: "Raisen", citySlug: "raisen", state: "Madhya Pradesh",
    localRef1: "Bhimbetka rock shelters heritage belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Bhimbetka heritage tourism, agricultural traders, and retailers",
    marketContext: "home to the Bhimbetka rock shelters, a UNESCO World Heritage prehistoric cave art site",
    competitionNote: "Raisen's heritage-tourism hotels reach more visitors once they build credible, specific online content"
  },
  {
    city: "Rajgarh", citySlug: "rajgarh", state: "Madhya Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Industrial ancillary corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a genuine agricultural trading district in northern Malwa",
    competitionNote: "Rajgarh's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Seoni", citySlug: "seoni", state: "Madhya Pradesh",
    localRef1: "Pench National Park tourism belt", localRef2: "Civil Lines trade market", localRef3: "Forest produce corridor",
    businessProfile: "hotels serving Pench National Park wildlife tourism, forest-produce traders, and agricultural traders",
    marketContext: "home to Pench National Park, the setting that inspired Rudyard Kipling's Jungle Book",
    competitionNote: "Seoni's wildlife-tourism hotels reach far more international travellers once they build credible, specific online content"
  },
  {
    city: "Shajapur", citySlug: "shajapur", state: "Madhya Pradesh",
    localRef1: "Soybean processing belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "soybean traders and processors, agricultural traders, and retailers",
    marketContext: "a Malwa-region soybean cultivation and trading district",
    competitionNote: "Shajapur's soybean traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Sheopur", citySlug: "sheopur", state: "Madhya Pradesh",
    localRef1: "Kuno National Park tourism belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Kuno National Park wildlife tourism, agricultural traders, and retailers",
    marketContext: "home to Kuno National Park, India's cheetah reintroduction site",
    competitionNote: "Sheopur's wildlife-tourism hotels reach far more travellers once they build credible, specific online content"
  },
  {
    city: "Sidhi", citySlug: "sidhi", state: "Madhya Pradesh",
    localRef1: "Coal and power industrial belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "coal and power plant industrial ancillary vendors, agricultural traders, and retailers",
    marketContext: "a coal-belt district bordering the Singrauli power and mining region",
    competitionNote: "Sidhi's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Tikamgarh", citySlug: "tikamgarh", state: "Madhya Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Orchha-adjacent heritage corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Bundelkhand agricultural trading district adjacent to the Orchha heritage circuit",
    competitionNote: "Tikamgarh's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Umaria", citySlug: "umaria", state: "Madhya Pradesh",
    localRef1: "Bandhavgarh National Park tourism belt", localRef2: "Civil Lines trade market", localRef3: "Coal mining corridor",
    businessProfile: "hotels serving Bandhavgarh National Park wildlife tourism, coal mining ancillary vendors, and retailers",
    marketContext: "home to Bandhavgarh National Park, known for having one of the highest tiger densities in the world",
    competitionNote: "Umaria's wildlife-tourism hotels reach far more international travellers once they build credible, specific online content"
  },
  {
    city: "Mauganj", citySlug: "mauganj", state: "Madhya Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Rewa-adjacent corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Rewa-adjacent agricultural trading district in the Vindhya region",
    competitionNote: "Mauganj's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Maihar", citySlug: "maihar", state: "Madhya Pradesh",
    localRef1: "Maihar Devi Temple pilgrimage belt", localRef2: "Civil Lines trade market", localRef3: "Cement industrial corridor",
    businessProfile: "hotels serving Maihar Devi Temple pilgrimage tourism, cement industrial ancillary vendors, and retailers",
    marketContext: "home to the Maihar Devi Temple, a significant regional pilgrimage site, alongside cement industrial activity",
    competitionNote: "Maihar's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Pandhurna", citySlug: "pandhurna", state: "Madhya Pradesh",
    localRef1: "Orange cultivation belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "orange growers and traders, agricultural traders, and retailers",
    marketContext: "a genuine orange (santra) cultivation belt bordering Maharashtra's citrus region",
    competitionNote: "Pandhurna's orange growers and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Ariyalur", citySlug: "ariyalur", state: "Tamil Nadu",
    localRef1: "Cement manufacturing belt", localRef2: "Gangaikonda Cholapuram heritage corridor", localRef3: "Ariyalur town market",
    businessProfile: "cement industrial ancillary vendors, limestone traders, hotels serving Chola heritage tourism, and retailers",
    marketContext: "one of Tamil Nadu's largest cement manufacturing hubs, anchored by vast limestone reserves, and home to the UNESCO-listed Gangaikonda Cholapuram temple",
    competitionNote: "Ariyalur's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Chengalpattu", citySlug: "chengalpattu", state: "Tamil Nadu",
    localRef1: "Mahindra World City industrial zone", localRef2: "Mahabalipuram heritage coast", localRef3: "GST Road commercial corridor",
    businessProfile: "automotive and electronics manufacturers, IT and SEZ companies, hotels serving Mahabalipuram tourism, and real estate developers",
    marketContext: "Chennai's fast-growing southern industrial and residential corridor, home to Mahindra World City and the UNESCO-listed Mahabalipuram monuments",
    competitionNote: "Chengalpattu's businesses compete directly with Chennai firms for the same buyers, so search visibility decides who wins the enquiry"
  },
  {
    city: "Cuddalore", citySlug: "cuddalore", state: "Tamil Nadu",
    localRef1: "SIPCOT chemical industrial estate", localRef2: "Silver Beach coastal belt", localRef3: "Chidambaram Nataraja Temple corridor",
    businessProfile: "chemical and pharmaceutical manufacturers, port-linked traders, hotels serving Chidambaram temple pilgrims, and retailers",
    marketContext: "a coastal industrial district with a major SIPCOT chemical estate and the Chidambaram Nataraja Temple, one of Tamil Nadu's most important pilgrimage sites",
    competitionNote: "Cuddalore's industrial vendors and pilgrim-hospitality businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Dharmapuri", citySlug: "dharmapuri", state: "Tamil Nadu",
    localRef1: "Hogenakkal Falls tourism belt", localRef2: "Dharmapuri town market", localRef3: "Mango and granite trading corridor",
    businessProfile: "hotels and coracle operators serving Hogenakkal Falls tourism, granite quarry traders, mango growers, and retailers",
    marketContext: "home to Hogenakkal Falls on the Kaveri, one of South India's most visited waterfalls, alongside a granite and mango economy",
    competitionNote: "Dharmapuri's tourism operators reach far more weekend travellers from Bengaluru and Chennai once they build credible online content"
  },
  {
    city: "Dindigul", citySlug: "dindigul", state: "Tamil Nadu",
    localRef1: "Lock and leather manufacturing belt", localRef2: "Kodaikanal hill station corridor", localRef3: "Palani Murugan Temple pilgrimage belt",
    businessProfile: "lock and leather manufacturers, hotels and resorts serving Kodaikanal tourism, hotels serving Palani pilgrims, and retailers",
    marketContext: "famous for Dindigul locks and biryani, and home to both the Kodaikanal hill station and the Palani Murugan Temple",
    competitionNote: "Dindigul's resorts, pilgrim hotels and manufacturers reach far more buyers and travellers once they build credible online content"
  },
  {
    city: "Kallakurichi", citySlug: "kallakurichi", state: "Tamil Nadu",
    localRef1: "Sugarcane and agricultural belt", localRef2: "Kallakurichi town market", localRef3: "Kalvarayan Hills eco-tourism corridor",
    businessProfile: "sugar mill ancillary vendors, agricultural traders, homestays serving Kalvarayan Hills tourism, and retailers",
    marketContext: "a sugarcane-growing agricultural district bordering the Kalvarayan Hills eco-tourism region",
    competitionNote: "Kallakurichi's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Kancheepuram", citySlug: "kancheepuram", state: "Tamil Nadu",
    localRef1: "Kanchipuram silk weaving belt", localRef2: "Temple town pilgrimage corridor", localRef3: "Sriperumbudur automotive industrial zone",
    businessProfile: "Kanchipuram silk saree weavers and retailers, automotive and electronics manufacturers, hotels serving temple tourism, and exporters",
    marketContext: "the \"city of a thousand temples\" and home of GI-tagged Kanchipuram silk sarees, alongside the Sriperumbudur automotive manufacturing cluster",
    competitionNote: "Kancheepuram's silk weavers and retailers reach far more national and NRI buyers once they build a credible e-commerce presence"
  },
  {
    city: "Kanyakumari", citySlug: "kanyakumari", state: "Tamil Nadu",
    localRef1: "Vivekananda Rock Memorial tourism belt", localRef2: "Nagercoil commercial market", localRef3: "Rubber and coconut plantation corridor",
    businessProfile: "hotels and tour operators serving Kanyakumari tourism, rubber and coconut traders, and retailers",
    marketContext: "India's southernmost tip, a major tourism destination for sunrise-sunset views and the Vivekananda Rock Memorial, with Nagercoil as its commercial hub",
    competitionNote: "Kanyakumari's hotels and tour operators reach far more travellers once they build credible, specific online content"
  },
  {
    city: "Karur", citySlug: "karur", state: "Tamil Nadu",
    localRef1: "Home textile export belt", localRef2: "Bus body building industrial zone", localRef3: "Karur town market",
    businessProfile: "home textile manufacturers and exporters, bus body builders, financial services firms, and retailers",
    marketContext: "one of India's largest home textile export hubs and a major bus body building centre",
    competitionNote: "Karur's textile exporters reach far more international buyers once they build a credible, export-focused online presence"
  },
  {
    city: "Mayiladuthurai", citySlug: "mayiladuthurai", state: "Tamil Nadu",
    localRef1: "Cauvery delta agricultural belt", localRef2: "Mayiladuthurai town market", localRef3: "Tranquebar heritage coast",
    businessProfile: "agricultural traders, hotels serving temple and Tranquebar heritage tourism, and retailers",
    marketContext: "a Cauvery delta rice-growing district with a dense temple circuit and the Danish-era Tranquebar heritage coast",
    competitionNote: "Mayiladuthurai's traders and heritage-tourism hotels reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Nagapattinam", citySlug: "nagapattinam", state: "Tamil Nadu",
    localRef1: "Velankanni Basilica pilgrimage belt", localRef2: "Fishing harbour trade zone", localRef3: "Cauvery delta agricultural corridor",
    businessProfile: "hotels serving Velankanni pilgrimage tourism, seafood traders and exporters, agricultural traders, and retailers",
    marketContext: "home to the Basilica of Our Lady of Good Health at Velankanni, one of India's most visited Christian pilgrimage sites, and a major fishing economy",
    competitionNote: "Nagapattinam's pilgrim hotels and seafood exporters reach far more buyers and travellers once they build credible online content"
  },
  {
    city: "Namakkal", citySlug: "namakkal", state: "Tamil Nadu",
    localRef1: "Poultry and egg production belt", localRef2: "Lorry body building industrial zone", localRef3: "Namakkal town market",
    businessProfile: "poultry farms and egg exporters, lorry body builders, transport operators, and education institutes",
    marketContext: "India's egg capital, producing a large share of the country's eggs, and a major lorry body building and transport hub",
    competitionNote: "Namakkal's poultry exporters and transport businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Nilgiris", citySlug: "nilgiris", state: "Tamil Nadu",
    localRef1: "Ooty hill station tourism belt", localRef2: "Coonoor tea estate corridor", localRef3: "Nilgiri Mountain Railway belt",
    businessProfile: "hotels, resorts and homestays serving Ooty and Coonoor tourism, tea estates and traders, and homemade chocolate makers",
    marketContext: "home to Ooty and Coonoor, two of South India's most popular hill stations, and the famous Nilgiri tea estates",
    competitionNote: "Nilgiris resorts and homestays reach far more direct bookings once they rank for specific searches instead of relying only on booking platforms"
  },
  {
    city: "Perambalur", citySlug: "perambalur", state: "Tamil Nadu",
    localRef1: "Agricultural trading belt", localRef2: "Perambalur town market", localRef3: "Fossil park heritage corridor",
    businessProfile: "agricultural traders, small shoe and leather manufacturers, and retailers",
    marketContext: "a central Tamil Nadu agricultural district with a growing footwear manufacturing presence",
    competitionNote: "Perambalur's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Pudukkottai", citySlug: "pudukkottai", state: "Tamil Nadu",
    localRef1: "Sittanavasal cave heritage belt", localRef2: "Pudukkottai town market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Sittanavasal and Chettinad heritage tourism, agricultural traders, and retailers",
    marketContext: "a former princely state with the Sittanavasal cave paintings and gateway access to the Chettinad heritage region",
    competitionNote: "Pudukkottai's heritage-tourism businesses reach more visitors once they build credible, specific online content"
  },
  {
    city: "Ramanathapuram", citySlug: "ramanathapuram", state: "Tamil Nadu",
    localRef1: "Rameswaram Ramanathaswamy Temple pilgrimage belt", localRef2: "Pamban Bridge corridor", localRef3: "Dhanushkodi coastal belt",
    businessProfile: "hotels and lodges serving Rameswaram pilgrimage tourism, seafood traders, and retailers",
    marketContext: "home to Rameswaram, one of Hinduism's Char Dham pilgrimage sites, with heavy year-round pilgrim footfall",
    competitionNote: "Ramanathapuram's pilgrim hotels reach far more devotees once they publish specific, practical visit information online"
  },
  {
    city: "Ranipet", citySlug: "ranipet", state: "Tamil Nadu",
    localRef1: "SIPCOT leather and chemical industrial estate", localRef2: "BHEL industrial zone", localRef3: "Arcot town market",
    businessProfile: "leather tanneries and exporters, chemical manufacturers, BHEL ancillary vendors, and retailers",
    marketContext: "a major leather tanning and chemical manufacturing hub with a large BHEL industrial presence",
    competitionNote: "Ranipet's leather exporters and industrial vendors reach new buyers once they build a credible, export-focused online presence"
  },
  {
    city: "Sivaganga", citySlug: "sivaganga", state: "Tamil Nadu",
    localRef1: "Karaikudi Chettinad heritage belt", localRef2: "Athangudi tile making corridor", localRef3: "Sivaganga town market",
    businessProfile: "hotels and heritage homestays serving Chettinad tourism, Athangudi tile makers, antique dealers, and retailers",
    marketContext: "the heart of the Chettinad region, famous for its grand mansions, Athangudi handmade tiles and Chettinad cuisine",
    competitionNote: "Sivaganga's heritage homestays and tile makers reach far more national buyers and travellers once they build credible online content"
  },
  {
    city: "Tenkasi", citySlug: "tenkasi", state: "Tamil Nadu",
    localRef1: "Courtallam waterfalls tourism belt", localRef2: "Tenkasi town market", localRef3: "Western Ghats plantation corridor",
    businessProfile: "hotels and resorts serving Courtallam waterfall tourism, spice and plantation traders, and retailers",
    marketContext: "home to Courtallam, the \"Spa of South India\", whose waterfalls draw heavy seasonal tourism",
    competitionNote: "Tenkasi's resorts reach far more seasonal travellers once they build credible, specific online content"
  },
  {
    city: "Theni", citySlug: "theni", state: "Tamil Nadu",
    localRef1: "Cardamom and spice trading belt", localRef2: "Bodinayakanur spice market", localRef3: "Cumbum grape valley corridor",
    businessProfile: "cardamom and spice traders, grape growers, hotels serving Western Ghats tourism, and retailers",
    marketContext: "a Western Ghats district that is a major cardamom trading hub, with the Cumbum valley known for grape cultivation",
    competitionNote: "Theni's spice traders reach far more national and export buyers once they build a credible online presence"
  },
  {
    city: "Thoothukudi", citySlug: "thoothukudi", state: "Tamil Nadu",
    localRef1: "V.O. Chidambaranar Port trade zone", localRef2: "Salt pan and pearl fishing coast", localRef3: "Tiruchendur Murugan Temple pilgrimage belt",
    businessProfile: "port logistics and shipping firms, salt manufacturers, seafood exporters, and hotels serving Tiruchendur pilgrims",
    marketContext: "a major port city and one of India's largest salt-producing centres, also home to the Tiruchendur Murugan Temple",
    competitionNote: "Thoothukudi's logistics firms and exporters reach new international buyers once they build credibility-focused online presence"
  },
  {
    city: "Tirupathur", citySlug: "tirupathur", state: "Tamil Nadu",
    localRef1: "Vaniyambadi and Ambur leather belt", localRef2: "Yelagiri hill station corridor", localRef3: "Tirupathur town market",
    businessProfile: "leather footwear manufacturers and exporters, resorts serving Yelagiri tourism, Ambur biryani restaurants, and retailers",
    marketContext: "home to the Ambur-Vaniyambadi leather export cluster and the Yelagiri hill station",
    competitionNote: "Tirupathur's leather exporters and Yelagiri resorts reach far more buyers and travellers once they build credible online content"
  },
  {
    city: "Tiruvallur", citySlug: "tiruvallur", state: "Tamil Nadu",
    localRef1: "Ennore port and power industrial belt", localRef2: "Gummidipoondi SIPCOT industrial estate", localRef3: "Avadi residential corridor",
    businessProfile: "manufacturing and logistics firms, power sector ancillary vendors, real estate developers, and retailers",
    marketContext: "Chennai's northern and western industrial belt, including the Ennore port and Gummidipoondi industrial estates",
    competitionNote: "Tiruvallur's manufacturers compete with Chennai vendors for the same buyers, so a credible online presence decides who gets shortlisted"
  },
  {
    city: "Tiruvannamalai", citySlug: "tiruvannamalai", state: "Tamil Nadu",
    localRef1: "Arunachaleswarar Temple pilgrimage belt", localRef2: "Ramana Maharshi ashram corridor", localRef3: "Girivalam path commercial belt",
    businessProfile: "hotels, guesthouses and ashrams serving pilgrimage and spiritual tourism, yoga retreats, and retailers",
    marketContext: "home to the Arunachaleswarar Temple and the Ramana Maharshi ashram, drawing huge Karthigai Deepam crowds and international spiritual seekers",
    competitionNote: "Tiruvannamalai's guesthouses and retreats reach far more international visitors once they build credible, specific online content"
  },
  {
    city: "Tiruvarur", citySlug: "tiruvarur", state: "Tamil Nadu",
    localRef1: "Cauvery delta rice belt", localRef2: "Thyagaraja Temple heritage corridor", localRef3: "Tiruvarur town market",
    businessProfile: "rice traders and millers, agricultural traders, hotels serving temple tourism, and retailers",
    marketContext: "the heart of the Cauvery delta rice bowl and home to the historic Thyagaraja Temple",
    competitionNote: "Tiruvarur's rice millers and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Viluppuram", citySlug: "viluppuram", state: "Tamil Nadu",
    localRef1: "Auroville international township corridor", localRef2: "Gingee Fort heritage belt", localRef3: "Viluppuram railway junction market",
    businessProfile: "hospitality and wellness businesses around Auroville, hotels serving Gingee Fort tourism, agricultural traders, and retailers",
    marketContext: "home to Auroville's international community and the historic Gingee Fort, next to Puducherry's tourism circuit",
    competitionNote: "Viluppuram's hospitality and wellness businesses reach far more international travellers once they build credible online content"
  },
  {
    city: "Virudhunagar", citySlug: "virudhunagar", state: "Tamil Nadu",
    localRef1: "Sivakasi fireworks and printing belt", localRef2: "Rajapalayam textile corridor", localRef3: "Srivilliputhur temple town",
    businessProfile: "fireworks and matchbox manufacturers, printing and packaging firms, textile mills, and retailers",
    marketContext: "home to Sivakasi, which produces most of India's fireworks and matches and runs one of the country's largest printing clusters",
    competitionNote: "Virudhunagar's manufacturers and printers reach far more national B2B buyers once they build a credible online presence"
  },
  {
    city: "Rangareddy", citySlug: "rangareddy", state: "Telangana",
    localRef1: "Gachibowli and Financial District IT corridor", localRef2: "Shamshabad airport zone", localRef3: "Kokapet and Narsingi real estate belt",
    businessProfile: "IT and SaaS companies, startups, real estate developers, hospitals, and premium retail and hospitality brands",
    marketContext: "the heart of Hyderabad's western IT corridor, covering the Financial District, Gachibowli and the airport region, one of India's fastest-growing tech and real estate markets",
    competitionNote: "Rangareddy's businesses compete in one of India's most crowded tech markets, where buyers shortlist vendors almost entirely from search and ads"
  },
  {
    city: "Medchal-Malkajgiri", citySlug: "medchal-malkajgiri", state: "Telangana",
    localRef1: "Kompally and Medchal industrial corridor", localRef2: "Uppal and ECIL commercial belt", localRef3: "Malkajgiri residential market",
    businessProfile: "manufacturers and pharma units, real estate developers, schools and coaching institutes, clinics, and retailers",
    marketContext: "Hyderabad's northern and eastern metro district, home to industrial corridors, ECIL, Uppal and fast-growing residential suburbs",
    competitionNote: "Medchal-Malkajgiri's businesses compete for the same Hyderabad buyers as city-centre firms, so local search visibility decides who gets the call"
  },
  {
    city: "Sangareddy", citySlug: "sangareddy", state: "Telangana",
    localRef1: "Patancheru and Pashamylaram pharma industrial belt", localRef2: "IIT Hyderabad and Kandi education corridor", localRef3: "Sangareddy town market",
    businessProfile: "bulk drug and pharmaceutical manufacturers, industrial ancillary vendors, education institutes, and retailers",
    marketContext: "Hyderabad's western pharmaceutical manufacturing belt around Patancheru, and home to IIT Hyderabad",
    competitionNote: "Sangareddy's pharma vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Hanumakonda", citySlug: "hanumakonda", state: "Telangana",
    localRef1: "Thousand Pillar Temple heritage belt", localRef2: "Kazipet railway junction corridor", localRef3: "NIT Warangal education zone",
    businessProfile: "education institutes and coaching centres, hospitals, IT services firms, hotels serving Kakatiya heritage tourism, and retailers",
    marketContext: "the core of the Warangal-Hanumakonda urban area, home to the Kakatiya-era Thousand Pillar Temple and NIT Warangal",
    competitionNote: "Hanumakonda's institutes, clinics and retailers reach far more students and families once they build a credible online presence"
  },
  {
    city: "Khammam", citySlug: "khammam", state: "Telangana",
    localRef1: "Granite quarrying and processing belt", localRef2: "Khammam Fort heritage corridor", localRef3: "Wyra Road commercial market",
    businessProfile: "granite quarry and export businesses, agricultural and chilli traders, hospitals, and retailers",
    marketContext: "one of South India's major granite quarrying and export hubs, alongside a large chilli and agricultural trade",
    competitionNote: "Khammam's granite exporters reach far more national and international buyers once they build a credible online presence"
  },
  {
    city: "Nalgonda", citySlug: "nalgonda", state: "Telangana",
    localRef1: "Nagarjuna Sagar dam tourism belt", localRef2: "Miryalaguda rice milling corridor", localRef3: "Nalgonda town market",
    businessProfile: "rice millers and agricultural traders, hotels serving Nagarjuna Sagar tourism, and retailers",
    marketContext: "a major rice milling district and home to Nagarjuna Sagar, one of the world's largest masonry dams and a Buddhist heritage site",
    competitionNote: "Nalgonda's rice millers and tourism businesses reach new buyers and travellers once they build a credible online presence"
  },
  {
    city: "Suryapet", citySlug: "suryapet", state: "Telangana",
    localRef1: "Hyderabad-Vijayawada highway commercial belt", localRef2: "Rice and agricultural trading market", localRef3: "Suryapet town centre",
    businessProfile: "agricultural traders, highway-linked hotels and logistics firms, hospitals, and retailers",
    marketContext: "a fast-growing trading town on the Hyderabad-Vijayawada national highway",
    competitionNote: "Suryapet's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Yadadri Bhuvanagiri", citySlug: "yadadri-bhuvanagiri", state: "Telangana",
    localRef1: "Yadagirigutta temple pilgrimage belt", localRef2: "Pochampally ikat handloom corridor", localRef3: "Bhongir Fort heritage belt",
    businessProfile: "hotels serving Yadagirigutta pilgrimage tourism, Pochampally ikat weavers and retailers, and agricultural traders",
    marketContext: "home to the rebuilt Yadagirigutta Lakshmi Narasimha temple and the GI-tagged Pochampally ikat weaving village",
    competitionNote: "Yadadri Bhuvanagiri's ikat weavers reach far more national buyers once they build a credible e-commerce presence"
  },
  {
    city: "Siddipet", citySlug: "siddipet", state: "Telangana",
    localRef1: "Gollabhama saree weaving belt", localRef2: "Kaleshwaram project irrigation corridor", localRef3: "Siddipet town market",
    businessProfile: "handloom saree weavers, agricultural traders, hospitals, and retailers",
    marketContext: "known for the GI-tagged Siddipet Gollabhama sarees and a fast-developing agricultural economy",
    competitionNote: "Siddipet's handloom weavers reach far more buyers once they build a credible online presence"
  },
  {
    city: "Medak", citySlug: "medak", state: "Telangana",
    localRef1: "Medak Cathedral heritage belt", localRef2: "Medak Fort corridor", localRef3: "Agricultural trading market",
    businessProfile: "hotels serving Medak Cathedral and fort tourism, agricultural traders, and retailers",
    marketContext: "home to the Medak Cathedral, one of the largest churches in Asia, and the historic Medak Fort",
    competitionNote: "Medak's heritage-tourism businesses reach more visitors once they build credible, specific online content"
  },
  {
    city: "Kamareddy", citySlug: "kamareddy", state: "Telangana",
    localRef1: "Agricultural trading belt", localRef2: "Kamareddy town market", localRef3: "Hyderabad-Nagpur highway corridor",
    businessProfile: "agricultural traders, highway-linked businesses, hospitals, and retailers",
    marketContext: "an agricultural trading district on the Hyderabad-Nagpur highway",
    competitionNote: "Kamareddy's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Vikarabad", citySlug: "vikarabad", state: "Telangana",
    localRef1: "Ananthagiri Hills eco-tourism belt", localRef2: "Tandur limestone and stone corridor", localRef3: "Vikarabad town market",
    businessProfile: "resorts serving Ananthagiri Hills weekend tourism, Tandur stone and cement businesses, and agricultural traders",
    marketContext: "home to the Ananthagiri Hills, a popular Hyderabad weekend getaway, and the Tandur stone and cement belt",
    competitionNote: "Vikarabad's resorts reach far more Hyderabad weekend travellers once they build credible, specific online content"
  },
  {
    city: "Mahabubnagar", citySlug: "mahabubnagar", state: "Telangana",
    localRef1: "Jadcherla industrial corridor", localRef2: "Pillalamarri heritage belt", localRef3: "Mahabubnagar town market",
    businessProfile: "industrial and pharma units, agricultural traders, education institutes, and retailers",
    marketContext: "a growing industrial district south of Hyderabad, home to the centuries-old Pillalamarri banyan tree",
    competitionNote: "Mahabubnagar's industrial vendors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Nagarkurnool", citySlug: "nagarkurnool", state: "Telangana",
    localRef1: "Srisailam and Nallamala forest corridor", localRef2: "Amrabad Tiger Reserve tourism belt", localRef3: "Nagarkurnool town market",
    businessProfile: "hotels serving Srisailam pilgrims and Amrabad Tiger Reserve tourism, agricultural traders, and retailers",
    marketContext: "home to the Amrabad Tiger Reserve in the Nallamala forest, on the route to the Srisailam pilgrimage",
    competitionNote: "Nagarkurnool's tourism businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Wanaparthy", citySlug: "wanaparthy", state: "Telangana",
    localRef1: "Agricultural trading belt", localRef2: "Wanaparthy Palace heritage corridor", localRef3: "Wanaparthy town market",
    businessProfile: "agricultural traders, education institutes, and retailers",
    marketContext: "an agricultural district in southern Telangana, known for the historic Wanaparthy Palace",
    competitionNote: "Wanaparthy's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Jogulamba Gadwal", citySlug: "jogulamba-gadwal", state: "Telangana",
    localRef1: "Gadwal handloom saree belt", localRef2: "Alampur Jogulamba Temple pilgrimage corridor", localRef3: "Gadwal town market",
    businessProfile: "Gadwal saree weavers and retailers, hotels serving Alampur temple pilgrims, and agricultural traders",
    marketContext: "home to the GI-tagged Gadwal handloom sarees and the Alampur Jogulamba Temple, one of the Shakti Peethas",
    competitionNote: "Jogulamba Gadwal's saree weavers reach far more national buyers once they build a credible e-commerce presence"
  },
  {
    city: "Narayanpet", citySlug: "narayanpet", state: "Telangana",
    localRef1: "Narayanpet handloom saree belt", localRef2: "Narayanpet town market", localRef3: "Agricultural trading corridor",
    businessProfile: "Narayanpet saree weavers and retailers, agricultural traders, and retailers",
    marketContext: "the home of the GI-tagged Narayanpet handloom sarees",
    competitionNote: "Narayanpet's saree weavers reach far more national buyers once they build a credible e-commerce presence"
  },
  {
    city: "Adilabad", citySlug: "adilabad", state: "Telangana",
    localRef1: "Cotton ginning and trading belt", localRef2: "Kuntala and Pochera waterfalls tourism corridor", localRef3: "Adilabad town market",
    businessProfile: "cotton ginning and trading businesses, hotels serving waterfall tourism, and retailers",
    marketContext: "one of Telangana's major cotton markets, home to Kuntala, the state's highest waterfall",
    competitionNote: "Adilabad's cotton traders and tourism businesses reach new buyers and travellers once they build a credible online presence"
  },
  {
    city: "Nirmal", citySlug: "nirmal", state: "Telangana",
    localRef1: "Nirmal toys and paintings craft belt", localRef2: "Basar Saraswati Temple pilgrimage corridor", localRef3: "Nirmal town market",
    businessProfile: "Nirmal toy and painting artisans, hotels serving Basar temple pilgrims, and agricultural traders",
    marketContext: "home to the GI-tagged Nirmal wooden toys and paintings, and near the Basar Saraswati Temple",
    competitionNote: "Nirmal's craft artisans reach far more national and export buyers once they build a credible online presence"
  },
  {
    city: "Mancherial", citySlug: "mancherial", state: "Telangana",
    localRef1: "Singareni coal mining belt", localRef2: "Thermal power industrial corridor", localRef3: "Mancherial town market",
    businessProfile: "coal mining and power plant ancillary vendors, cement industry suppliers, and retailers",
    marketContext: "a major coal mining district in the Singareni belt, with thermal power and cement industries",
    competitionNote: "Mancherial's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Kumuram Bheem Asifabad", citySlug: "kumuram-bheem-asifabad", state: "Telangana",
    localRef1: "Sirpur paper mill industrial belt", localRef2: "Forest produce and tribal craft corridor", localRef3: "Asifabad town market",
    businessProfile: "paper and industrial ancillary vendors, forest-produce and tribal craft businesses, and retailers",
    marketContext: "a forested tribal district home to the Sirpur Kagaznagar paper mill",
    competitionNote: "Kumuram Bheem Asifabad's traders and vendors stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Peddapalli", citySlug: "peddapalli", state: "Telangana",
    localRef1: "Ramagundam NTPC power belt", localRef2: "Fertiliser and coal industrial corridor", localRef3: "Peddapalli town market",
    businessProfile: "power plant and fertiliser plant ancillary vendors, coal mining suppliers, and retailers",
    marketContext: "home to the Ramagundam NTPC super thermal power station and a fertiliser plant, a major Telangana industrial hub",
    competitionNote: "Peddapalli's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Jagtial", citySlug: "jagtial", state: "Telangana",
    localRef1: "Kondagattu Anjaneya Temple pilgrimage belt", localRef2: "Mango and agricultural trading corridor", localRef3: "Jagtial town market",
    businessProfile: "hotels serving Kondagattu temple pilgrims, mango and agricultural traders, and retailers",
    marketContext: "home to the Kondagattu Anjaneya Swamy Temple and a significant mango-growing belt",
    competitionNote: "Jagtial's traders and pilgrim-hospitality businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Rajanna Sircilla", citySlug: "rajanna-sircilla", state: "Telangana",
    localRef1: "Sircilla powerloom textile belt", localRef2: "Vemulawada Raja Rajeshwara Temple pilgrimage corridor", localRef3: "Sircilla town market",
    businessProfile: "powerloom textile units, hotels serving Vemulawada temple pilgrims, and retailers",
    marketContext: "Telangana's powerloom textile hub, and home to the Vemulawada Raja Rajeshwara Temple",
    competitionNote: "Rajanna Sircilla's textile units reach far more wholesale buyers once they build a credible online presence"
  },
  {
    city: "Jangaon", citySlug: "jangaon", state: "Telangana",
    localRef1: "Agricultural trading belt", localRef2: "Jangaon town market", localRef3: "Hyderabad-Warangal highway corridor",
    businessProfile: "agricultural traders, highway-linked businesses, and retailers",
    marketContext: "an agricultural trading district on the Hyderabad-Warangal highway",
    competitionNote: "Jangaon's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Mahabubabad", citySlug: "mahabubabad", state: "Telangana",
    localRef1: "Agricultural and cotton trading belt", localRef2: "Mahabubabad town market", localRef3: "Forest and tribal craft corridor",
    businessProfile: "cotton and agricultural traders, tribal craft businesses, and retailers",
    marketContext: "a cotton and agricultural trading district in eastern Telangana",
    competitionNote: "Mahabubabad's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Mulugu", citySlug: "mulugu", state: "Telangana",
    localRef1: "Ramappa Temple UNESCO heritage belt", localRef2: "Medaram Sammakka Saralamma Jatara corridor", localRef3: "Laknavaram Lake tourism belt",
    businessProfile: "hotels and homestays serving Ramappa Temple, Medaram Jatara and Laknavaram Lake tourism, and retailers",
    marketContext: "home to the UNESCO-listed Ramappa Temple and the Medaram Jatara, one of Asia's largest tribal festivals",
    competitionNote: "Mulugu's tourism businesses reach far more travellers once they build credible, specific online content"
  },
  {
    city: "Jayashankar Bhupalpally", citySlug: "jayashankar-bhupalpally", state: "Telangana",
    localRef1: "Kaleshwaram temple and project corridor", localRef2: "Singareni coal mining belt", localRef3: "Bhupalpally town market",
    businessProfile: "hotels serving Kaleshwaram temple pilgrims, coal mining ancillary vendors, and retailers",
    marketContext: "home to the Kaleshwaram Mukteswara temple and a Singareni coal mining belt",
    competitionNote: "Jayashankar Bhupalpally's pilgrim-hospitality businesses and vendors reach new buyers once they build a credible online presence"
  },
  {
    city: "Bhadradri Kothagudem", citySlug: "bhadradri-kothagudem", state: "Telangana",
    localRef1: "Bhadrachalam Sita Ramachandraswamy Temple pilgrimage belt", localRef2: "Kothagudem coal and power industrial corridor", localRef3: "Paloncha paper mill belt",
    businessProfile: "hotels serving Bhadrachalam temple pilgrims, coal, power and paper industry ancillary vendors, and retailers",
    marketContext: "home to the Bhadrachalam temple, one of Telangana's most visited pilgrimage sites, and a major coal, power and paper industrial belt",
    competitionNote: "Bhadradri Kothagudem's pilgrim hotels and industrial vendors reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Puri", citySlug: "puri", state: "Odisha",
    localRef1: "Jagannath Temple pilgrimage belt", localRef2: "Puri beach and Swargadwar coast", localRef3: "Konark Sun Temple heritage corridor",
    businessProfile: "hotels, lodges and tour operators serving Jagannath Temple and beach tourism, Pipili appliqué artisans, and restaurants",
    marketContext: "home to the Jagannath Temple, one of Hinduism's Char Dham sites, the annual Rath Yatra, and the UNESCO-listed Konark Sun Temple",
    competitionNote: "Puri's hotels and tour operators reach far more direct bookings once they rank for specific searches instead of relying only on booking platforms"
  },
  {
    city: "Balasore", citySlug: "balasore", state: "Odisha",
    localRef1: "Chandipur beach tourism belt", localRef2: "Balasore industrial estate", localRef3: "Remuna Khirachora Gopinath Temple corridor",
    businessProfile: "hotels serving Chandipur beach tourism, industrial ancillary vendors, seafood traders, and retailers",
    marketContext: "home to Chandipur's disappearing-sea beach and a growing industrial estate in northern coastal Odisha",
    competitionNote: "Balasore's hotels and industrial vendors reach new buyers and travellers once they build a credible online presence"
  },
  {
    city: "Angul", citySlug: "angul", state: "Odisha",
    localRef1: "Talcher coalfield and power belt", localRef2: "NALCO aluminium smelter corridor", localRef3: "Angul town market",
    businessProfile: "coal, power and aluminium plant ancillary vendors, industrial contractors, and retailers",
    marketContext: "one of India's densest heavy-industry belts, with the Talcher coalfields, NALCO's aluminium smelter and major power plants",
    competitionNote: "Angul's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Jharsuguda", citySlug: "jharsuguda", state: "Odisha",
    localRef1: "Aluminium smelter industrial belt", localRef2: "Ib Valley coalfield corridor", localRef3: "Veer Surendra Sai airport zone",
    businessProfile: "aluminium, power and coal ancillary vendors, logistics firms, and retailers",
    marketContext: "a major aluminium and power industrial hub in western Odisha, with its own airport",
    competitionNote: "Jharsuguda's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Jajpur", citySlug: "jajpur", state: "Odisha",
    localRef1: "Kalinganagar steel industrial hub", localRef2: "Sukinda chromite mining belt", localRef3: "Jajpur temple town corridor",
    businessProfile: "steel plant ancillary vendors, mining contractors, logistics firms, and retailers",
    marketContext: "home to the Kalinganagar steel hub and India's largest chromite deposits at Sukinda",
    competitionNote: "Jajpur's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Jagatsinghpur", citySlug: "jagatsinghpur", state: "Odisha",
    localRef1: "Paradip Port trade zone", localRef2: "Paradip refinery and fertiliser belt", localRef3: "Jagatsinghpur town market",
    businessProfile: "port logistics and shipping firms, refinery and fertiliser plant ancillary vendors, and retailers",
    marketContext: "home to Paradip, one of India's largest major ports, along with a large oil refinery and fertiliser plants",
    competitionNote: "Jagatsinghpur's logistics firms and industrial vendors reach new buyers once they build credibility-focused online presence"
  },
  {
    city: "Keonjhar", citySlug: "keonjhar", state: "Odisha",
    localRef1: "Joda-Barbil iron ore mining belt", localRef2: "Sanaghagara waterfall tourism corridor", localRef3: "Keonjhar town market",
    businessProfile: "iron ore mining and steel ancillary vendors, transport operators, and retailers",
    marketContext: "one of India's largest iron ore mining districts, centred on the Joda-Barbil belt",
    competitionNote: "Keonjhar's mining vendors and transport operators reach new procurement relationships once they build credible online presence"
  },
  {
    city: "Mayurbhanj", citySlug: "mayurbhanj", state: "Odisha",
    localRef1: "Similipal National Park tourism belt", localRef2: "Baripada town market", localRef3: "Dokra and sabai grass craft corridor",
    businessProfile: "resorts and eco-camps serving Similipal tourism, tribal craft artisans, and retailers",
    marketContext: "home to the Similipal Tiger Reserve and biosphere, with a strong Dokra metal and sabai grass craft tradition",
    competitionNote: "Mayurbhanj's eco-camps and craft artisans reach far more travellers and buyers once they build credible online content"
  },
  {
    city: "Bhadrak", citySlug: "bhadrak", state: "Odisha",
    localRef1: "Dhamra Port trade zone", localRef2: "Bhadrak town market", localRef3: "Agricultural trading corridor",
    businessProfile: "port logistics firms, agricultural and rice traders, and retailers",
    marketContext: "a coastal district with the Dhamra deep-water port and a strong rice-growing economy",
    competitionNote: "Bhadrak's traders and logistics firms reach new buyers once they build a credible online presence"
  },
  {
    city: "Kendrapara", citySlug: "kendrapara", state: "Odisha",
    localRef1: "Bhitarkanika mangrove national park belt", localRef2: "Kendrapara town market", localRef3: "Coastal fishing corridor",
    businessProfile: "eco-resorts and boat operators serving Bhitarkanika tourism, seafood traders, and retailers",
    marketContext: "home to Bhitarkanika, India's second-largest mangrove forest and a major saltwater crocodile habitat",
    competitionNote: "Kendrapara's eco-tourism operators reach far more travellers once they build credible, specific online content"
  },
  {
    city: "Dhenkanal", citySlug: "dhenkanal", state: "Odisha",
    localRef1: "Joranda and Kapilash pilgrimage belt", localRef2: "Dhenkanal town market", localRef3: "Dokra craft corridor",
    businessProfile: "hotels serving Kapilash and Joranda pilgrims, Dokra metal craft artisans, industrial ancillary vendors, and retailers",
    marketContext: "known for the Kapilash temple, the Joranda Mahima Dharma centre and a Dokra metal craft tradition",
    competitionNote: "Dhenkanal's craft artisans and hospitality businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Nayagarh", citySlug: "nayagarh", state: "Odisha",
    localRef1: "Satkosia gorge tourism belt", localRef2: "Nayagarh town market", localRef3: "Agricultural trading corridor",
    businessProfile: "eco-camps serving Satkosia tourism, agricultural traders, and retailers",
    marketContext: "a Bhubaneswar-adjacent agricultural district bordering the Satkosia gorge eco-tourism region",
    competitionNote: "Nayagarh's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Bargarh", citySlug: "bargarh", state: "Odisha",
    localRef1: "Sambalpuri handloom weaving belt", localRef2: "Bargarh rice milling corridor", localRef3: "Dhanu Jatra festival town",
    businessProfile: "Sambalpuri handloom weavers and retailers, rice millers, and agricultural traders",
    marketContext: "Odisha's rice bowl and a centre of GI-tagged Sambalpuri ikat weaving, famous for the Dhanu Jatra open-air theatre festival",
    competitionNote: "Bargarh's Sambalpuri weavers reach far more national buyers once they build a credible e-commerce presence"
  },
  {
    city: "Subarnapur", citySlug: "subarnapur", state: "Odisha",
    localRef1: "Sonepur temple town heritage belt", localRef2: "Handloom weaving corridor", localRef3: "Mahanadi riverfront market",
    businessProfile: "handloom weavers, hotels serving temple tourism, and agricultural traders",
    marketContext: "the temple town of Sonepur on the Mahanadi, known as the \"Second Varanasi\" and for its handloom sarees",
    competitionNote: "Subarnapur's handloom weavers reach far more buyers once they build a credible online presence"
  },
  {
    city: "Balangir", citySlug: "balangir", state: "Odisha",
    localRef1: "Agricultural trading belt", localRef2: "Balangir town market", localRef3: "Ranipur-Jharial heritage corridor",
    businessProfile: "agricultural traders, handloom weavers, and retailers",
    marketContext: "a western Odisha trading district with a handloom tradition and the Ranipur-Jharial temple complex",
    competitionNote: "Balangir's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Deogarh", citySlug: "deogarh-odisha", state: "Odisha",
    localRef1: "Pradhanpat waterfall tourism belt", localRef2: "Deogarh town market", localRef3: "Tasar silk corridor",
    businessProfile: "tasar silk producers, agricultural traders, and retailers",
    marketContext: "a small western Odisha district known for tasar silk and the Pradhanpat waterfall",
    competitionNote: "Deogarh's traders and silk producers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Boudh", citySlug: "boudh", state: "Odisha",
    localRef1: "Mahanadi riverfront belt", localRef2: "Boudh town market", localRef3: "Buddhist heritage corridor",
    businessProfile: "agricultural traders, and retailers",
    marketContext: "a Mahanadi riverfront agricultural district with Buddhist heritage sites",
    competitionNote: "Boudh's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Kalahandi", citySlug: "kalahandi", state: "Odisha",
    localRef1: "Bhawanipatna town market", localRef2: "Rice and agricultural trading belt", localRef3: "Phurlijharan waterfall corridor",
    businessProfile: "rice millers and agricultural traders, and retailers",
    marketContext: "a western Odisha district that has become a major rice producer, with Bhawanipatna as its commercial centre",
    competitionNote: "Kalahandi's rice millers and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Nuapada", citySlug: "nuapada", state: "Odisha",
    localRef1: "Agricultural trading belt", localRef2: "Nuapada town market", localRef3: "Chhattisgarh border trade corridor",
    businessProfile: "agricultural traders and retailers",
    marketContext: "a western Odisha agricultural district on the Chhattisgarh border",
    competitionNote: "Nuapada's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Kandhamal", citySlug: "kandhamal", state: "Odisha",
    localRef1: "Daringbadi hill station tourism belt", localRef2: "Turmeric cultivation corridor", localRef3: "Phulbani town market",
    businessProfile: "homestays serving Daringbadi tourism, organic turmeric producers and traders, and retailers",
    marketContext: "home to Daringbadi, the \"Kashmir of Odisha\", and the GI-tagged Kandhamal Haladi (turmeric)",
    competitionNote: "Kandhamal's turmeric producers and homestays reach far more buyers and travellers once they build credible online content"
  },
  {
    city: "Gajapati", citySlug: "gajapati", state: "Odisha",
    localRef1: "Mahendragiri hills tourism belt", localRef2: "Paralakhemundi town market", localRef3: "Cashew and agricultural corridor",
    businessProfile: "cashew and agricultural traders, and retailers",
    marketContext: "a hilly southern Odisha district with a cashew and agricultural economy, bordering Andhra Pradesh",
    competitionNote: "Gajapati's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Rayagada", citySlug: "rayagada", state: "Odisha",
    localRef1: "Paper mill and aluminium refinery belt", localRef2: "Rayagada town market", localRef3: "Tribal craft corridor",
    businessProfile: "paper and aluminium industry ancillary vendors, tribal craft businesses, and retailers",
    marketContext: "a southern Odisha district with a major paper mill and aluminium refinery",
    competitionNote: "Rayagada's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Koraput", citySlug: "koraput", state: "Odisha",
    localRef1: "HAL and NALCO industrial belt", localRef2: "Araku-adjacent coffee corridor", localRef3: "Jeypore town market",
    businessProfile: "HAL and NALCO ancillary vendors, coffee growers, tribal craft businesses, and retailers",
    marketContext: "a southern Odisha district with HAL's engine division, NALCO's bauxite operations and a growing coffee industry",
    competitionNote: "Koraput's industrial vendors and coffee growers reach new buyers once they build a credible online presence"
  },
  {
    city: "Nabarangpur", citySlug: "nabarangpur", state: "Odisha",
    localRef1: "Maize cultivation belt", localRef2: "Nabarangpur town market", localRef3: "Agricultural trading corridor",
    businessProfile: "maize and agricultural traders, and retailers",
    marketContext: "one of Odisha's largest maize-producing districts",
    competitionNote: "Nabarangpur's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Malkangiri", citySlug: "malkangiri", state: "Odisha",
    localRef1: "Balimela reservoir belt", localRef2: "Malkangiri town market", localRef3: "Agricultural trading corridor",
    businessProfile: "agricultural traders, fisheries, and retailers",
    marketContext: "a southern Odisha agricultural district around the Balimela reservoir",
    competitionNote: "Malkangiri's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Aurangabad", citySlug: "aurangabad-bihar", state: "Bihar",
    localRef1: "Deo Surya Mandir pilgrimage belt", localRef2: "Nabinagar power plant corridor", localRef3: "Aurangabad town market",
    businessProfile: "hotels serving Deo Sun Temple and Chhath pilgrims, power plant ancillary vendors, agricultural traders, and retailers",
    marketContext: "home to the ancient Deo Surya Mandir, a major Chhath Puja pilgrimage site, and the NTPC Nabinagar power projects",
    competitionNote: "Aurangabad's pilgrim-hospitality businesses and industrial vendors reach new buyers once they build a credible online presence"
  },
  {
    city: "Thane", citySlug: "thane", state: "Maharashtra",
    localRef1: "Ghodbunder Road business corridor", localRef2: "Wagle Estate industrial and IT zone", localRef3: "Kalyan-Dombivli commercial belt",
    businessProfile: "IT and service companies, real estate developers, manufacturers, hospitals, schools, and retail chains",
    marketContext: "Mumbai's largest neighbouring metro district, covering Thane city, Kalyan-Dombivli and Bhiwandi's logistics hub",
    competitionNote: "Thane's businesses compete with Mumbai firms for the same buyers, so local search visibility decides who gets the enquiry"
  },
  {
    city: "Raigad", citySlug: "raigad", state: "Maharashtra",
    localRef1: "Panvel and Taloja industrial belt", localRef2: "Alibaug beach tourism coast", localRef3: "JNPT port logistics corridor",
    businessProfile: "chemical and industrial manufacturers, port logistics firms, beach resorts and villas, and real estate developers",
    marketContext: "a fast-growing district with the Panvel-Taloja industrial belt, JNPT port logistics, the new Navi Mumbai airport region and Alibaug's weekend tourism",
    competitionNote: "Raigad's resorts and industrial firms reach far more Mumbai buyers and travellers once they rank for specific searches"
  },
  {
    city: "Palghar", citySlug: "palghar", state: "Maharashtra",
    localRef1: "Tarapur MIDC industrial belt", localRef2: "Vasai-Virar residential corridor", localRef3: "Dahanu chikoo orchard coast",
    businessProfile: "chemical and pharma manufacturers, real estate developers, chikoo growers, and retailers",
    marketContext: "home to the Tarapur industrial area, the fast-growing Vasai-Virar suburbs and Dahanu's chikoo orchards",
    competitionNote: "Palghar's manufacturers and developers reach new buyers once they build a credible online presence"
  },
  {
    city: "Ahmednagar", citySlug: "ahmednagar", state: "Maharashtra",
    localRef1: "Shirdi Sai Baba pilgrimage belt", localRef2: "Shani Shingnapur temple corridor", localRef3: "Sugar cooperative belt",
    businessProfile: "hotels and travel operators serving Shirdi pilgrims, sugar cooperative ancillary vendors, dairy businesses, and retailers",
    marketContext: "officially renamed Ahilyanagar, and home to Shirdi, one of India's most visited pilgrimage towns, plus a large sugar cooperative economy",
    competitionNote: "Ahmednagar's Shirdi hotels reach far more direct bookings once they rank for specific searches instead of relying only on booking platforms"
  },
  {
    city: "Satara", citySlug: "satara", state: "Maharashtra",
    localRef1: "Mahabaleshwar and Panchgani hill station belt", localRef2: "Kaas Plateau tourism corridor", localRef3: "Satara MIDC industrial area",
    businessProfile: "resorts, hotels and homestays serving Mahabaleshwar-Panchgani tourism, strawberry growers, and industrial vendors",
    marketContext: "home to Mahabaleshwar and Panchgani, two of Maharashtra's most popular hill stations, and the UNESCO-listed Kaas Plateau",
    competitionNote: "Satara's resorts and homestays reach far more direct bookings from Pune and Mumbai once they build credible online content"
  },
  {
    city: "Sangli", citySlug: "sangli", state: "Maharashtra",
    localRef1: "Turmeric trading market", localRef2: "Sugar and grape belt", localRef3: "Miraj musical instrument corridor",
    businessProfile: "turmeric traders, sugar cooperatives, grape and raisin producers, and sitar makers",
    marketContext: "one of Asia's largest turmeric trading markets, with major sugar, grape and raisin production and Miraj's sitar-making tradition",
    competitionNote: "Sangli's traders and producers reach far more national and export buyers once they build a credible online presence"
  },
  {
    city: "Ratnagiri", citySlug: "ratnagiri", state: "Maharashtra",
    localRef1: "Alphonso mango orchard belt", localRef2: "Ganpatipule beach tourism coast", localRef3: "Ratnagiri fishing harbour",
    businessProfile: "Alphonso mango growers and exporters, beach resorts and homestays, seafood traders, and retailers",
    marketContext: "home of the GI-tagged Ratnagiri Alphonso mango, and a Konkan coast beach tourism destination",
    competitionNote: "Ratnagiri's mango growers reach far more direct buyers once they sell online instead of only through middlemen"
  },
  {
    city: "Sindhudurg", citySlug: "sindhudurg", state: "Maharashtra",
    localRef1: "Tarkarli beach and scuba tourism belt", localRef2: "Malvan coastal market", localRef3: "Sindhudurg Fort heritage corridor",
    businessProfile: "beach resorts, homestays and scuba operators, cashew and kokum producers, and seafood restaurants",
    marketContext: "home to Tarkarli and Malvan, Maharashtra's top scuba diving and beach tourism destination, and the sea fort of Sindhudurg",
    competitionNote: "Sindhudurg's homestays and scuba operators reach far more travellers once they build credible, specific online content"
  },
  {
    city: "Nanded", citySlug: "nanded", state: "Maharashtra",
    localRef1: "Hazur Sahib Gurudwara pilgrimage belt", localRef2: "Nanded city market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Hazur Sahib pilgrims, education institutes, hospitals, and agricultural traders",
    marketContext: "home to Takht Sachkhand Sri Hazur Sahib, one of Sikhism's five Takhts, drawing pilgrims from across India and abroad",
    competitionNote: "Nanded's pilgrim hotels reach far more devotees once they publish specific, practical visit information online"
  },
  {
    city: "Latur", citySlug: "latur", state: "Maharashtra",
    localRef1: "Education and coaching hub", localRef2: "Latur dal and soybean market", localRef3: "Latur MIDC area",
    businessProfile: "coaching institutes and schools, pulse and soybean traders, dal mills, and hospitals",
    marketContext: "known across Maharashtra for its \"Latur pattern\" education and coaching institutes, and a major pulses and soybean market",
    competitionNote: "Latur's coaching institutes compete for students state-wide, so a strong online presence decides enrolments"
  },
  {
    city: "Osmanabad", citySlug: "osmanabad", state: "Maharashtra",
    localRef1: "Tuljapur Bhavani Temple pilgrimage belt", localRef2: "Osmanabad town market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Tuljapur pilgrims, agricultural traders, and retailers",
    marketContext: "officially renamed Dharashiv, and home to the Tulja Bhavani Temple at Tuljapur, a major Shakti Peetha",
    competitionNote: "Osmanabad's pilgrim-hospitality businesses reach more devotees once they build credible, specific online content"
  },
  {
    city: "Beed", citySlug: "beed", state: "Maharashtra",
    localRef1: "Parli Vaidyanath Jyotirlinga pilgrimage belt", localRef2: "Parli thermal power corridor", localRef3: "Beed town market",
    businessProfile: "hotels serving Parli Vaijnath pilgrims, power plant ancillary vendors, cotton and sugar traders, and retailers",
    marketContext: "home to the Parli Vaijnath Jyotirlinga and the Parli thermal power station, alongside a cotton and sugarcane economy",
    competitionNote: "Beed's traders and pilgrim-hospitality businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Jalna", citySlug: "jalna", state: "Maharashtra",
    localRef1: "Seed industry hub", localRef2: "Steel rolling mill corridor", localRef3: "Jalna market yard",
    businessProfile: "hybrid seed companies, steel re-rolling mills, agricultural traders, and retailers",
    marketContext: "known as India's \"seed capital\" for its hybrid seed companies, and a major steel re-rolling centre",
    competitionNote: "Jalna's seed and steel businesses reach far more B2B buyers once they build credibility-focused online presence"
  },
  {
    city: "Parbhani", citySlug: "parbhani", state: "Maharashtra",
    localRef1: "Cotton and agricultural trading belt", localRef2: "Agricultural university corridor", localRef3: "Parbhani town market",
    businessProfile: "cotton and agricultural traders, education institutes, and retailers",
    marketContext: "a Marathwada cotton-trading district home to the state's agricultural university",
    competitionNote: "Parbhani's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Hingoli", citySlug: "hingoli", state: "Maharashtra",
    localRef1: "Aundha Nagnath Jyotirlinga pilgrimage belt", localRef2: "Hingoli town market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Aundha Nagnath pilgrims, turmeric and agricultural traders, and retailers",
    marketContext: "home to the Aundha Nagnath Jyotirlinga and a growing turmeric market",
    competitionNote: "Hingoli's traders and pilgrim-hospitality businesses stand out clearly online given how little local digital competition exists"
  },
  {
    city: "Buldhana", citySlug: "buldhana", state: "Maharashtra",
    localRef1: "Lonar crater lake tourism belt", localRef2: "Shegaon Gajanan Maharaj pilgrimage corridor", localRef3: "Buldhana town market",
    businessProfile: "hotels serving Shegaon pilgrims and Lonar crater tourism, cotton and soybean traders, and retailers",
    marketContext: "home to the Lonar meteor crater lake and Shegaon, one of Vidarbha's most visited pilgrimage towns",
    competitionNote: "Buldhana's pilgrim and tourism businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Washim", citySlug: "washim", state: "Maharashtra",
    localRef1: "Soybean and cotton trading belt", localRef2: "Washim town market", localRef3: "Karanja Jain pilgrimage corridor",
    businessProfile: "soybean and cotton traders, and retailers",
    marketContext: "a Vidarbha agricultural district with soybean and cotton trading",
    competitionNote: "Washim's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Yavatmal", citySlug: "yavatmal", state: "Maharashtra",
    localRef1: "Cotton ginning and trading belt", localRef2: "Wani coal mining corridor", localRef3: "Yavatmal town market",
    businessProfile: "cotton ginners and traders, coal mining ancillary vendors, and retailers",
    marketContext: "one of Maharashtra's biggest cotton-producing districts, with coal mining around Wani",
    competitionNote: "Yavatmal's cotton traders and industrial vendors reach new buyers once they build a credible online presence"
  },
  {
    city: "Wardha", citySlug: "wardha", state: "Maharashtra",
    localRef1: "Sevagram Gandhi Ashram heritage belt", localRef2: "Cotton and textile corridor", localRef3: "Wardha town market",
    businessProfile: "cotton and textile businesses, hotels serving Sevagram visitors, education institutes, and retailers",
    marketContext: "home to Gandhi's Sevagram Ashram and a cotton and textile economy close to Nagpur",
    competitionNote: "Wardha's textile businesses and institutes reach new buyers and students once they build a credible online presence"
  },
  {
    city: "Chandrapur", citySlug: "chandrapur", state: "Maharashtra",
    localRef1: "Tadoba-Andhari Tiger Reserve tourism belt", localRef2: "Chandrapur thermal power and coal corridor", localRef3: "Cement plant belt",
    businessProfile: "resorts and safari operators serving Tadoba tourism, coal, power and cement ancillary vendors, and retailers",
    marketContext: "home to the Tadoba-Andhari Tiger Reserve, Maharashtra's most famous tiger safari destination, and a major coal, power and cement belt",
    competitionNote: "Chandrapur's Tadoba resorts reach far more direct bookings once they rank for specific safari searches"
  },
  {
    city: "Gadchiroli", citySlug: "gadchiroli", state: "Maharashtra",
    localRef1: "Forest produce and bamboo belt", localRef2: "Gadchiroli town market", localRef3: "Surjagad iron ore corridor",
    businessProfile: "forest-produce and bamboo businesses, mining ancillary vendors, and retailers",
    marketContext: "Maharashtra's most forested district, with a forest-produce economy and developing iron ore mining",
    competitionNote: "Gadchiroli's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Gondia", citySlug: "gondia", state: "Maharashtra",
    localRef1: "Rice milling belt", localRef2: "Nagzira-Navegaon wildlife corridor", localRef3: "Gondia railway junction market",
    businessProfile: "rice millers and traders, resorts serving Nagzira-Navegaon wildlife tourism, and retailers",
    marketContext: "known as Maharashtra's rice city, with a large rice milling industry and the Nagzira-Navegaon tiger reserve",
    competitionNote: "Gondia's rice millers and wildlife resorts reach new buyers and travellers once they build a credible online presence"
  },
  {
    city: "Bhandara", citySlug: "bhandara", state: "Maharashtra",
    localRef1: "Rice and agricultural belt", localRef2: "Ordnance factory industrial corridor", localRef3: "Bhandara town market",
    businessProfile: "rice millers and traders, industrial ancillary vendors, and retailers",
    marketContext: "a rice-growing district near Nagpur, known as the district of lakes",
    competitionNote: "Bhandara's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Nandurbar", citySlug: "nandurbar", state: "Maharashtra",
    localRef1: "Toranmal hill station belt", localRef2: "Chilli trading market", localRef3: "Nandurbar town market",
    businessProfile: "chilli traders, tribal craft businesses, homestays serving Toranmal tourism, and retailers",
    marketContext: "a tribal-majority district with a large red chilli market and the Toranmal hill station",
    competitionNote: "Nandurbar's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Kutch", citySlug: "kutch", state: "Gujarat",
    localRef1: "Mundra and Kandla port logistics belt", localRef2: "Rann Utsav tourism corridor", localRef3: "Bhuj handicraft market",
    businessProfile: "port logistics and shipping firms, salt and industrial manufacturers, resorts serving Rann Utsav tourism, and handicraft artisans",
    marketContext: "India's largest district, home to the Mundra and Kandla (Deendayal) ports, the Rann of Kutch tourism festival and a rich embroidery and craft tradition",
    competitionNote: "Kutch's logistics firms, resorts and artisans reach far more national and international buyers once they build a credible online presence"
  },
  {
    city: "Mehsana", citySlug: "mehsana", state: "Gujarat",
    localRef1: "Dudhsagar Dairy belt", localRef2: "Becharaji automotive industrial corridor", localRef3: "Modhera Sun Temple heritage belt",
    businessProfile: "dairy cooperatives, automotive and industrial suppliers, hotels serving Modhera tourism, and retailers",
    marketContext: "home to Dudhsagar Dairy, the Becharaji automotive cluster around Maruti Suzuki's plant and the Modhera Sun Temple",
    competitionNote: "Mehsana's industrial suppliers reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Banaskantha", citySlug: "banaskantha", state: "Gujarat",
    localRef1: "Banas Dairy belt", localRef2: "Ambaji temple pilgrimage corridor", localRef3: "Palanpur diamond and trading market",
    businessProfile: "dairy cooperatives, hotels serving Ambaji pilgrims, diamond traders, potato and agricultural traders, and retailers",
    marketContext: "home to Banas Dairy, one of Asia's largest dairy cooperatives, and the Ambaji Shakti Peetha pilgrimage site",
    competitionNote: "Banaskantha's traders and pilgrim-hospitality businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Patan", citySlug: "patan", state: "Gujarat",
    localRef1: "Rani ki Vav heritage belt", localRef2: "Patola silk weaving corridor", localRef3: "Patan town market",
    businessProfile: "hotels serving Rani ki Vav tourism, Patola silk weavers, and agricultural traders",
    marketContext: "home to the UNESCO-listed Rani ki Vav stepwell and the famous double-ikat Patan Patola silk",
    competitionNote: "Patan's Patola weavers reach far more premium national and NRI buyers once they build a credible online presence"
  },
  {
    city: "Sabarkantha", citySlug: "sabarkantha", state: "Gujarat",
    localRef1: "Himmatnagar ceramic and industrial belt", localRef2: "Polo Forest tourism corridor", localRef3: "Idar town market",
    businessProfile: "ceramic tile and industrial manufacturers, resorts serving Polo Forest tourism, and agricultural traders",
    marketContext: "a north Gujarat district with a growing ceramic and industrial base around Himmatnagar and the Polo Forest getaway",
    competitionNote: "Sabarkantha's manufacturers reach new buyers once they build a credible online presence"
  },
  {
    city: "Aravalli", citySlug: "aravalli", state: "Gujarat",
    localRef1: "Shamlaji temple pilgrimage belt", localRef2: "Modasa town market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Shamlaji pilgrims, agricultural traders, and retailers",
    marketContext: "a north-east Gujarat district home to the Shamlaji Vishnu temple",
    competitionNote: "Aravalli's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Kheda", citySlug: "kheda", state: "Gujarat",
    localRef1: "Nadiad commercial market", localRef2: "Dakor Ranchhodraiji temple pilgrimage corridor", localRef3: "Tobacco and dairy belt",
    businessProfile: "hotels serving Dakor pilgrims, dairy and tobacco businesses, education institutes, and retailers",
    marketContext: "home to Nadiad and the Dakor temple, in Gujarat's dairy and tobacco-growing Charotar region",
    competitionNote: "Kheda's businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Panchmahal", citySlug: "panchmahal", state: "Gujarat",
    localRef1: "Champaner-Pavagadh heritage belt", localRef2: "Halol automotive industrial corridor", localRef3: "Godhra town market",
    businessProfile: "automotive and industrial suppliers around Halol, hotels serving Pavagadh pilgrims and Champaner tourism, and retailers",
    marketContext: "home to the UNESCO-listed Champaner-Pavagadh park and the Halol automotive and industrial belt",
    competitionNote: "Panchmahal's industrial suppliers reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Mahisagar", citySlug: "mahisagar", state: "Gujarat",
    localRef1: "Lunawada town market", localRef2: "Agricultural trading belt", localRef3: "Mahi river corridor",
    businessProfile: "agricultural traders, and retailers",
    marketContext: "an east Gujarat agricultural district along the Mahi river",
    competitionNote: "Mahisagar's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Dahod", citySlug: "dahod", state: "Gujarat",
    localRef1: "Railway locomotive factory corridor", localRef2: "Dahod town market", localRef3: "Agricultural trading belt",
    businessProfile: "railway and industrial ancillary vendors, agricultural traders, and retailers",
    marketContext: "an east Gujarat district on the Madhya Pradesh border, home to a railway electric locomotive factory",
    competitionNote: "Dahod's industrial vendors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Chhota Udaipur", citySlug: "chhota-udaipur", state: "Gujarat",
    localRef1: "Tribal craft and Pithora art belt", localRef2: "Chhota Udaipur town market", localRef3: "Dolomite mining corridor",
    businessProfile: "tribal craft artisans, dolomite mining businesses, and retailers",
    marketContext: "a tribal-majority district known for Rathwa Pithora painting and dolomite mining",
    competitionNote: "Chhota Udaipur's artisans reach far more national buyers once they build a credible online presence"
  },
  {
    city: "Narmada", citySlug: "narmada", state: "Gujarat",
    localRef1: "Statue of Unity tourism belt", localRef2: "Kevadia Ekta Nagar hospitality corridor", localRef3: "Rajpipla town market",
    businessProfile: "hotels, resorts and tour operators serving Statue of Unity tourism, and retailers",
    marketContext: "home to the Statue of Unity, the world's tallest statue, and the Sardar Sarovar Dam, one of India's most visited tourism sites",
    competitionNote: "Narmada's hotels and tour operators reach far more direct bookings once they rank for specific Statue of Unity searches"
  },
  {
    city: "Navsari", citySlug: "navsari", state: "Gujarat",
    localRef1: "Diamond cutting and polishing belt", localRef2: "Dandi Salt March heritage coast", localRef3: "Chikoo and mango orchard corridor",
    businessProfile: "diamond cutting units, chikoo and mango growers, hotels serving Dandi heritage tourism, and retailers",
    marketContext: "a south Gujarat district with diamond polishing units, chikoo orchards and Dandi, the end point of Gandhi's Salt March",
    competitionNote: "Navsari's businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Valsad", citySlug: "valsad", state: "Gujarat",
    localRef1: "Vapi and Umbergaon chemical industrial belt", localRef2: "Valsad Alphonso mango belt", localRef3: "Tithal beach tourism coast",
    businessProfile: "chemical, pharma and paper manufacturers, mango growers and exporters, and beach resorts",
    marketContext: "home to the Vapi industrial estate, one of Asia's largest chemical clusters, and the Valsad Alphonso mango belt",
    competitionNote: "Valsad's manufacturers reach far more national and export buyers once they build credibility-focused online presence"
  },
  {
    city: "Tapi", citySlug: "tapi", state: "Gujarat",
    localRef1: "Ukai Dam tourism belt", localRef2: "Vyara town market", localRef3: "Agricultural trading corridor",
    businessProfile: "agricultural traders, homestays serving Ukai Dam tourism, and retailers",
    marketContext: "a south Gujarat tribal-majority district around the Ukai Dam",
    competitionNote: "Tapi's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Dang", citySlug: "dang", state: "Gujarat",
    localRef1: "Saputara hill station tourism belt", localRef2: "Ahwa town market", localRef3: "Forest produce and bamboo corridor",
    businessProfile: "hotels and resorts serving Saputara tourism, forest-produce and bamboo businesses, and retailers",
    marketContext: "home to Saputara, Gujarat's only hill station, in the forested Western Ghats",
    competitionNote: "Dang's resorts reach far more weekend travellers from Surat and Mumbai once they build credible online content"
  },
  {
    city: "Surendranagar", citySlug: "surendranagar", state: "Gujarat",
    localRef1: "Wadhwan and Surendranagar textile and ceramic belt", localRef2: "Little Rann wild ass sanctuary corridor", localRef3: "Salt pan belt",
    businessProfile: "cotton, textile and ceramic manufacturers, salt producers, and resorts serving wild ass sanctuary tourism",
    marketContext: "a Saurashtra district with cotton, textile and ceramic industries and the Little Rann of Kutch wild ass sanctuary",
    competitionNote: "Surendranagar's manufacturers reach new buyers once they build a credible online presence"
  },
  {
    city: "Botad", citySlug: "botad", state: "Gujarat",
    localRef1: "Sarangpur Hanuman temple pilgrimage belt", localRef2: "Diamond polishing corridor", localRef3: "Botad cotton market",
    businessProfile: "hotels serving Sarangpur pilgrims, diamond polishing units, cotton traders, and retailers",
    marketContext: "home to the Sarangpur Kashtbhanjan Hanuman temple and a large cotton and diamond polishing economy",
    competitionNote: "Botad's traders and pilgrim-hospitality businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Amreli", citySlug: "amreli", state: "Gujarat",
    localRef1: "Pipavav port logistics belt", localRef2: "Diamond polishing corridor", localRef3: "Amreli cotton market",
    businessProfile: "port logistics firms, diamond polishing units, cotton and groundnut traders, and retailers",
    marketContext: "a Saurashtra district with the Pipavav port, diamond polishing and cotton trading, bordering the Gir forest",
    competitionNote: "Amreli's traders and logistics firms reach new buyers once they build a credible online presence"
  },
  {
    city: "Gir Somnath", citySlug: "gir-somnath", state: "Gujarat",
    localRef1: "Somnath Jyotirlinga temple pilgrimage belt", localRef2: "Sasan Gir lion safari corridor", localRef3: "Veraval fishing harbour",
    businessProfile: "hotels and resorts serving Somnath pilgrims and Gir lion safaris, seafood exporters, and retailers",
    marketContext: "home to the Somnath Jyotirlinga temple, the Sasan Gir lion safari and Veraval, one of India's largest fishing harbours",
    competitionNote: "Gir Somnath's hotels and resorts reach far more direct bookings once they rank for specific Somnath and Gir safari searches"
  },
  {
    city: "Porbandar", citySlug: "porbandar", state: "Gujarat",
    localRef1: "Kirti Mandir Gandhi birthplace heritage belt", localRef2: "Porbandar port and fishing belt", localRef3: "Cement and soda ash corridor",
    businessProfile: "hotels serving Gandhi heritage tourism, seafood traders, cement and chemical industry vendors, and retailers",
    marketContext: "the birthplace of Mahatma Gandhi, with a port, fishing economy and cement and soda ash industries",
    competitionNote: "Porbandar's hotels and traders reach new buyers and travellers once they build a credible online presence"
  },
  {
    city: "Devbhoomi Dwarka", citySlug: "devbhoomi-dwarka", state: "Gujarat",
    localRef1: "Dwarkadhish Temple pilgrimage belt", localRef2: "Bet Dwarka and Shivrajpur beach corridor", localRef3: "Okha port and salt belt",
    businessProfile: "hotels and tour operators serving Dwarkadhish pilgrims and Shivrajpur beach tourism, salt and chemical businesses, and retailers",
    marketContext: "home to the Dwarkadhish Temple, one of Hinduism's Char Dham sites, the Blue Flag Shivrajpur beach and the Okha port",
    competitionNote: "Devbhoomi Dwarka's hotels reach far more devotees once they publish specific, practical visit information online"
  },
  {
    city: "Amroha", citySlug: "amroha", state: "Uttar Pradesh",
    localRef1: "Brass utensil manufacturing belt", localRef2: "Civil Lines trade market", localRef3: "Tabla and musical instrument craft corridor",
    businessProfile: "brass utensil manufacturers and exporters, tabla and musical instrument craftsmen, and agricultural traders",
    marketContext: "known for brass utensil manufacturing and a traditional tabla-making craft",
    competitionNote: "Amroha's manufacturers and craftsmen reach far more national buyers once they build a credible online presence"
  },
  {
    city: "Auraiya", citySlug: "auraiya", state: "Uttar Pradesh",
    localRef1: "Auraiya gas power plant belt", localRef2: "Civil Lines trade market", localRef3: "Yamuna riverfront corridor",
    businessProfile: "power plant ancillary vendors, agricultural traders, and retailers",
    marketContext: "home to the Auraiya gas-based power plant on the Yamuna",
    competitionNote: "Auraiya's industrial vendors reach new procurement relationships once they build credibility-focused online presence"
  },
  {
    city: "Bahraich", citySlug: "bahraich", state: "Uttar Pradesh",
    localRef1: "Katarniaghat Wildlife Sanctuary tourism belt", localRef2: "Civil Lines trade market", localRef3: "Nepal border trade corridor",
    businessProfile: "hotels serving Katarniaghat wildlife tourism, agricultural traders, and border trade businesses",
    marketContext: "home to Katarniaghat Wildlife Sanctuary and a Nepal border trading economy",
    competitionNote: "Bahraich's wildlife-tourism hotels and traders reach more visitors and buyers once they build credible online content"
  },
  {
    city: "Balrampur", citySlug: "balrampur-up", state: "Uttar Pradesh",
    localRef1: "Sugar mill industrial belt", localRef2: "Civil Lines trade market", localRef3: "Nepal border trade corridor",
    businessProfile: "sugar mill ancillary vendors, agricultural traders, and retailers",
    marketContext: "a sugar-mill agricultural district bordering Nepal",
    competitionNote: "Balrampur's traders and vendors stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Chandauli", citySlug: "chandauli", state: "Uttar Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Civil Lines trade market", localRef3: "Varanasi-adjacent corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Varanasi-adjacent agricultural trading district",
    competitionNote: "Chandauli's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Etawah", citySlug: "etawah", state: "Uttar Pradesh",
    localRef1: "Etawah Safari Park tourism belt", localRef2: "Civil Lines trade market", localRef3: "Chambal ravine corridor",
    businessProfile: "hotels serving Etawah Safari Park tourism, agricultural traders, and retailers",
    marketContext: "home to the Etawah Safari Park, one of India's largest lion and tiger safari parks",
    competitionNote: "Etawah's tourism businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Farrukhabad", citySlug: "farrukhabad", state: "Uttar Pradesh",
    localRef1: "Hand block printing craft belt", localRef2: "Civil Lines trade market", localRef3: "Potato trading corridor",
    businessProfile: "hand block printing (Farrukhabadi print) artisans and exporters, potato traders, and retailers",
    marketContext: "known for traditional hand block textile printing and a major potato trading economy",
    competitionNote: "Farrukhabad's artisans and traders reach far more national buyers once they build a credible online presence"
  },
  {
    city: "Gonda", citySlug: "gonda", state: "Uttar Pradesh",
    localRef1: "Sugar mill industrial belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "sugar mill ancillary vendors, agricultural traders, and retailers",
    marketContext: "an Awadh-region sugar-mill agricultural district",
    competitionNote: "Gonda's traders and vendors stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Hamirpur", citySlug: "hamirpur-up", state: "Uttar Pradesh",
    localRef1: "Yamuna-Betwa confluence belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "agricultural traders, retailers, and healthcare providers",
    marketContext: "a Bundelkhand district at the confluence of the Yamuna and Betwa rivers",
    competitionNote: "Hamirpur's traders and retailers stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Jalaun", citySlug: "jalaun", state: "Uttar Pradesh",
    localRef1: "Kalpi handmade paper craft belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "handmade paper manufacturers, agricultural traders, and retailers",
    marketContext: "home to Kalpi's traditional handmade paper manufacturing craft",
    competitionNote: "Jalaun's manufacturers and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Kanpur Dehat", citySlug: "kanpur-dehat", state: "Uttar Pradesh",
    localRef1: "Kanpur-adjacent industrial belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "industrial ancillary vendors serving the Kanpur belt, agricultural traders, and retailers",
    marketContext: "a Kanpur-adjacent agricultural and light-industrial district",
    competitionNote: "Kanpur Dehat's industrial vendors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Kasganj", citySlug: "kasganj", state: "Uttar Pradesh",
    localRef1: "Soron pilgrimage belt", localRef2: "Civil Lines trade market", localRef3: "Sugar mill corridor",
    businessProfile: "hotels serving Soron pilgrimage tourism, sugar mill ancillary vendors, and agricultural traders",
    marketContext: "home to Soron, a significant Hindu pilgrimage town on the Ganga",
    competitionNote: "Kasganj's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Kaushambi", citySlug: "kaushambi", state: "Uttar Pradesh",
    localRef1: "Kaushambi archaeological heritage belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Kaushambi heritage tourism, agricultural traders, and retailers",
    marketContext: "an ancient city and significant Buddhist archaeological site mentioned in early Indian history",
    competitionNote: "Kaushambi's heritage-tourism businesses reach more visitors once they build credible, specific online content"
  },
  {
    city: "Maharajganj", citySlug: "maharajganj", state: "Uttar Pradesh",
    localRef1: "Sugar mill industrial belt", localRef2: "Civil Lines trade market", localRef3: "Nepal border trade corridor",
    businessProfile: "sugar mill ancillary vendors, border trade businesses, and agricultural traders",
    marketContext: "a Nepal border district with a sugar-mill agricultural economy",
    competitionNote: "Maharajganj's traders and vendors reach new buyers once they build a credible online presence"
  },
  {
    city: "Mahoba", citySlug: "mahoba", state: "Uttar Pradesh",
    localRef1: "Granite mining belt", localRef2: "Civil Lines trade market", localRef3: "Chandela heritage lakes corridor",
    businessProfile: "granite mining and processing businesses, hotels serving Chandela heritage tourism, and agricultural traders",
    marketContext: "a Bundelkhand district known for granite mining and the historic Chandela-era lakes and temples",
    competitionNote: "Mahoba's mining businesses and heritage-tourism hotels reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Pilibhit", citySlug: "pilibhit", state: "Uttar Pradesh",
    localRef1: "Pilibhit Tiger Reserve tourism belt", localRef2: "Bansuri (flute) making craft corridor", localRef3: "Sugar mill industrial belt",
    businessProfile: "hotels serving Pilibhit Tiger Reserve tourism, bansuri (bamboo flute) artisans and exporters, and sugar mill ancillary vendors",
    marketContext: "home to the Pilibhit Tiger Reserve and India's largest bansuri (bamboo flute) manufacturing hub",
    competitionNote: "Pilibhit's tourism businesses and flute makers reach far more buyers and travellers once they build credible online content"
  },
  {
    city: "Sambhal", citySlug: "sambhal", state: "Uttar Pradesh",
    localRef1: "Bone and horn handicraft belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "bone and horn handicraft artisans and exporters, agricultural traders, and retailers",
    marketContext: "known for a traditional bone and horn handicraft export industry",
    competitionNote: "Sambhal's handicraft artisans reach far more national and export buyers once they build a credible online presence"
  },
  {
    city: "Sant Kabir Nagar", citySlug: "sant-kabir-nagar", state: "Uttar Pradesh",
    localRef1: "Maghar Kabir shrine pilgrimage belt", localRef2: "Civil Lines trade market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Maghar pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "home to Maghar, where Sant Kabir attained samadhi, a significant pilgrimage site for Kabir followers",
    competitionNote: "Sant Kabir Nagar's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Shravasti", citySlug: "shravasti", state: "Uttar Pradesh",
    localRef1: "Sahet-Mahet Buddhist heritage belt", localRef2: "Civil Lines trade market", localRef3: "Nepal border corridor",
    businessProfile: "hotels serving Buddhist pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "home to Sahet-Mahet, one of Buddhism's most significant pilgrimage sites where Buddha spent many rainy seasons",
    competitionNote: "Shravasti's pilgrim-hospitality businesses reach far more international Buddhist travellers once they build credible online content"
  },
  {
    city: "Siddharthnagar", citySlug: "siddharthnagar", state: "Uttar Pradesh",
    localRef1: "Kapilvastu Buddhist heritage belt", localRef2: "Civil Lines trade market", localRef3: "Sugar mill industrial belt",
    businessProfile: "hotels serving Kapilvastu Buddhist heritage tourism, sugar mill ancillary vendors, and agricultural traders",
    marketContext: "home to the ruins of ancient Kapilvastu, believed to be Gautam Buddha's childhood home",
    competitionNote: "Siddharthnagar's heritage-tourism hotels reach far more international Buddhist travellers once they build credible online content"
  },
  {
    city: "Central Delhi", citySlug: "central-delhi", state: "Delhi",
    localRef1: "Connaught Place business hub", localRef2: "Chandni Chowk wholesale market", localRef3: "Karol Bagh commercial belt",
    businessProfile: "corporate offices, wholesale traders, hospitality businesses, and retail chains",
    marketContext: "Delhi's historic commercial core, from Connaught Place's corporate offices to Chandni Chowk's century-old wholesale markets",
    competitionNote: "Central Delhi's traders and offices compete in one of India's densest commercial zones, where online visibility decides who gets noticed"
  },
  {
    city: "New Delhi", citySlug: "new-delhi", state: "Delhi",
    localRef1: "Lutyens' Delhi government and diplomatic zone", localRef2: "Khan Market premium retail belt", localRef3: "Connaught Place-adjacent corporate corridor",
    businessProfile: "law firms, consultancies, embassy-adjacent service providers, and premium retail and hospitality brands",
    marketContext: "India's political and diplomatic capital, home to Khan Market, one of the world's most expensive retail streets",
    competitionNote: "New Delhi's premium businesses reach India's most influential buyers once they build a credible, polished online presence"
  },
  {
    city: "North Delhi", citySlug: "north-delhi", state: "Delhi",
    localRef1: "Delhi University North Campus belt", localRef2: "Kamla Nagar student market", localRef3: "Civil Lines heritage corridor",
    businessProfile: "coaching institutes, student housing and PG services, cafes and retail, and education-linked businesses",
    marketContext: "home to Delhi University's North Campus, one of India's largest student markets",
    competitionNote: "North Delhi's coaching institutes and student-facing businesses compete for a new intake every year, so search visibility during admission season matters most"
  },
  {
    city: "North East Delhi", citySlug: "north-east-delhi", state: "Delhi",
    localRef1: "Seelampur electronics and scrap market", localRef2: "Yamuna Vihar residential belt", localRef3: "Gokulpuri trading corridor",
    businessProfile: "electronics traders, garment and textile wholesalers, and neighbourhood retailers",
    marketContext: "one of Delhi's most densely populated districts, with major wholesale markets in electronics and garments",
    competitionNote: "North East Delhi's traders reach far more buyers once they build a credible online presence beyond word-of-mouth"
  },
  {
    city: "North West Delhi", citySlug: "north-west-delhi", state: "Delhi",
    localRef1: "Narela industrial area", localRef2: "Pitampura and Shalimar Bagh commercial belt", localRef3: "Rohini institutional corridor",
    businessProfile: "manufacturers and industrial suppliers, real estate developers, and retail chains",
    marketContext: "Delhi's largest district by area, spanning the Narela industrial estate and the Pitampura-Shalimar Bagh commercial belt",
    competitionNote: "North West Delhi's manufacturers and developers reach new buyers once they build a credible online presence"
  },
  {
    city: "Shahdara", citySlug: "shahdara", state: "Delhi",
    localRef1: "Gandhi Nagar garment wholesale market", localRef2: "Shahdara industrial belt", localRef3: "Vivek Vihar residential corridor",
    businessProfile: "garment wholesalers and manufacturers, industrial suppliers, and neighbourhood retailers",
    marketContext: "home to Gandhi Nagar, one of Asia's largest garment wholesale markets",
    competitionNote: "Shahdara's garment wholesalers reach far more B2B buyers once they build a credible online and e-commerce presence"
  },
  {
    city: "South Delhi", citySlug: "south-delhi", state: "Delhi",
    localRef1: "Hauz Khas Village and Greater Kailash retail belt", localRef2: "Vasant Kunj mall corridor", localRef3: "Nehru Place IT market",
    businessProfile: "boutique retail and hospitality brands, IT and electronics traders, and premium service businesses",
    marketContext: "Delhi's most affluent commercial district, spanning Hauz Khas Village, Greater Kailash and Nehru Place's IT market",
    competitionNote: "South Delhi's boutique businesses compete for the city's highest-spending customers, so a polished online presence decides who gets chosen"
  },
  {
    city: "South East Delhi", citySlug: "south-east-delhi", state: "Delhi",
    localRef1: "Okhla industrial area", localRef2: "Jamia Nagar commercial belt", localRef3: "Sarita Vihar residential corridor",
    businessProfile: "manufacturers and export units, education institutes, and neighbourhood retailers",
    marketContext: "home to the Okhla Industrial Area, one of Delhi's largest manufacturing and export hubs",
    competitionNote: "South East Delhi's manufacturers reach far more B2B and export buyers once they build a credible online presence"
  },
  {
    city: "South West Delhi", citySlug: "south-west-delhi", state: "Delhi",
    localRef1: "IGI Airport cargo and hospitality belt", localRef2: "Najafgarh agricultural and trading corridor", localRef3: "Vasant Vihar diplomatic enclave",
    businessProfile: "airport-linked logistics and hospitality businesses, agricultural traders, and premium retail",
    marketContext: "home to Indira Gandhi International Airport, one of India's busiest, alongside the Vasant Vihar diplomatic enclave",
    competitionNote: "South West Delhi's airport-linked businesses reach far more travellers and corporate buyers once they build a credible online presence"
  },
  {
    city: "West Delhi", citySlug: "west-delhi", state: "Delhi",
    localRef1: "Rajouri Garden retail and entertainment belt", localRef2: "Tilak Nagar wholesale market", localRef3: "Janakpuri commercial corridor",
    businessProfile: "retail chains, wholesale traders, and neighbourhood service businesses",
    marketContext: "one of Delhi's busiest retail and entertainment districts, anchored by Rajouri Garden and Janakpuri",
    competitionNote: "West Delhi's retailers compete in one of the city's highest-footfall commercial belts, where online visibility decides who gets chosen"
  },
  {
    city: "East Delhi", citySlug: "east-delhi", state: "Delhi",
    localRef1: "Laxmi Nagar coaching and retail belt", localRef2: "Mayur Vihar residential corridor", localRef3: "Preet Vihar commercial market",
    businessProfile: "coaching institutes, retail chains, and neighbourhood service businesses",
    marketContext: "home to Laxmi Nagar, one of Delhi's largest coaching and student markets",
    competitionNote: "East Delhi's coaching institutes and retailers reach far more buyers once they build a credible online presence"
  },
  {
    city: "East Kameng", citySlug: "east-kameng", state: "Arunachal Pradesh",
    localRef1: "Pakke Tiger Reserve tourism belt", localRef2: "Seppa town market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Pakke Tiger Reserve wildlife tourism, agricultural traders, and retailers",
    marketContext: "home to the Pakke Tiger Reserve, a biodiversity hotspot in the Eastern Himalayas",
    competitionNote: "East Kameng's wildlife-tourism hotels reach more travellers once they build credible, specific online content"
  },
  {
    city: "Pakke-Kessang", citySlug: "pakke-kessang", state: "Arunachal Pradesh",
    localRef1: "Pakke Tiger Reserve tourism belt", localRef2: "Kessang town market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Pakke Tiger Reserve tourism, agricultural traders, and retailers",
    marketContext: "a newly formed district sharing the Pakke Tiger Reserve's wildlife tourism circuit",
    competitionNote: "Pakke-Kessang's tourism businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Papum Pare", citySlug: "papum-pare", state: "Arunachal Pradesh",
    localRef1: "Naharlagun commercial belt", localRef2: "Doimukh education corridor", localRef3: "Itanagar-adjacent trade market",
    businessProfile: "retailers and traders serving the Itanagar metro area, education institutes, and hospitality businesses",
    marketContext: "the district surrounding the state capital Itanagar, anchored by Naharlagun town",
    competitionNote: "Papum Pare's traders reach new buyers once they build a credible online presence beyond the capital's core market"
  },
  {
    city: "Kurung Kumey", citySlug: "kurung-kumey", state: "Arunachal Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Koloriang town market", localRef3: "Forest produce corridor",
    businessProfile: "agricultural and forest-produce traders, and retailers",
    marketContext: "a remote central Arunachal district with a genuine agricultural and forest-produce economy",
    competitionNote: "Kurung Kumey's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Kra Daadi", citySlug: "kra-daadi", state: "Arunachal Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Jamin town market", localRef3: "Forest produce corridor",
    businessProfile: "agricultural traders, forest-produce traders, and retailers",
    marketContext: "a newly formed district with a local agricultural and forest-produce economy",
    competitionNote: "Kra Daadi's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Upper Subansiri", citySlug: "upper-subansiri", state: "Arunachal Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Daporijo town market", localRef3: "Tagin handicraft corridor",
    businessProfile: "Tagin tribal handicraft artisans, agricultural traders, and retailers",
    marketContext: "home to the Tagin tribal community and a genuine handicraft tradition",
    competitionNote: "Upper Subansiri's handicraft artisans reach far more national buyers once they build a credible online presence"
  },
  {
    city: "Kamle", citySlug: "kamle", state: "Arunachal Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Raga town market", localRef3: "Forest produce corridor",
    businessProfile: "agricultural traders, forest-produce traders, and retailers",
    marketContext: "a newly formed district carved from Lower Subansiri, with a local agricultural economy",
    competitionNote: "Kamle's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "West Siang", citySlug: "west-siang", state: "Arunachal Pradesh",
    localRef1: "Aalo commercial belt", localRef2: "Kane Wildlife Sanctuary tourism corridor", localRef3: "Adi tribal handicraft market",
    businessProfile: "hotels serving Kane Wildlife Sanctuary tourism, Adi tribal handicraft artisans, and agricultural traders",
    marketContext: "home to Aalo town and a strong Adi tribal handicraft tradition",
    competitionNote: "West Siang's handicraft artisans and hotels reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Siang", citySlug: "siang", state: "Arunachal Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Boleng town market", localRef3: "Adi tribal handicraft corridor",
    businessProfile: "agricultural traders, tribal handicraft businesses, and retailers",
    marketContext: "a Siang riverfront district with an Adi tribal handicraft economy",
    competitionNote: "Siang's traders and handicraft businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Upper Siang", citySlug: "upper-siang", state: "Arunachal Pradesh",
    localRef1: "Siang riverfront tourism belt", localRef2: "Yingkiong town market", localRef3: "Adi tribal handicraft corridor",
    businessProfile: "hotels serving Siang river tourism, tribal handicraft businesses, and agricultural traders",
    marketContext: "home to scenic stretches of the Siang river, a growing adventure tourism destination",
    competitionNote: "Upper Siang's tourism businesses reach far more travellers once they build credible, specific online content"
  },
  {
    city: "Lower Siang", citySlug: "lower-siang", state: "Arunachal Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Likabali town market", localRef3: "Forest produce corridor",
    businessProfile: "agricultural traders, forest-produce traders, and retailers",
    marketContext: "a newly formed district with a local agricultural economy",
    competitionNote: "Lower Siang's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Lepa Rada", citySlug: "lepa-rada", state: "Arunachal Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Basar town market", localRef3: "Adi tribal handicraft corridor",
    businessProfile: "agricultural traders, tribal handicraft businesses, and retailers",
    marketContext: "a newly formed district known for its Adi tribal handicraft tradition",
    competitionNote: "Lepa Rada's handicraft businesses and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Dibang Valley", citySlug: "dibang-valley", state: "Arunachal Pradesh",
    localRef1: "Mishmi tribal handicraft belt", localRef2: "Anini town market", localRef3: "Dibang Wildlife Sanctuary tourism corridor",
    businessProfile: "hotels serving Dibang Wildlife Sanctuary tourism, Mishmi tribal handicraft artisans, and retailers",
    marketContext: "one of India's least populated districts, home to the Dibang Wildlife Sanctuary and the Mishmi tribal community",
    competitionNote: "Dibang Valley's tourism businesses and artisans reach more travellers and buyers once they build credible online content"
  },
  {
    city: "Lower Dibang Valley", citySlug: "lower-dibang-valley", state: "Arunachal Pradesh",
    localRef1: "Mehao Wildlife Sanctuary tourism belt", localRef2: "Roing town market", localRef3: "Mishmi tribal handicraft corridor",
    businessProfile: "hotels serving Mehao Wildlife Sanctuary tourism, Mishmi tribal handicraft artisans, and agricultural traders",
    marketContext: "home to the Mehao Wildlife Sanctuary and a Mishmi tribal handicraft economy",
    competitionNote: "Lower Dibang Valley's tourism businesses and artisans reach more buyers and travellers once they build credible online content"
  },
  {
    city: "Anjaw", citySlug: "anjaw", state: "Arunachal Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Hawai town market", localRef3: "Kibithu tourism corridor",
    businessProfile: "agricultural traders, homestays serving remote tourism, and retailers",
    marketContext: "one of India's easternmost and most remote districts, with a small tourism and agricultural economy",
    competitionNote: "Anjaw's traders and homestays stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Lohit", citySlug: "lohit", state: "Arunachal Pradesh",
    localRef1: "Parshuram Kund pilgrimage belt", localRef2: "Tezu town market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Parshuram Kund pilgrimage tourism, agricultural traders, and retailers",
    marketContext: "home to Parshuram Kund, a significant Hindu pilgrimage site drawing large crowds during Makar Sankranti",
    competitionNote: "Lohit's pilgrim-hospitality businesses reach more travellers once they build credible, specific online content"
  },
  {
    city: "Namsai", citySlug: "namsai", state: "Arunachal Pradesh",
    localRef1: "Golden Pagoda heritage belt", localRef2: "Namsai town market", localRef3: "Agricultural trading corridor",
    businessProfile: "hotels serving Golden Pagoda tourism, agricultural traders, and retailers",
    marketContext: "home to the Golden Pagoda, a significant Tai Khamti Buddhist monastery and tourism site",
    competitionNote: "Namsai's heritage-tourism hotels reach more visitors once they build credible, specific online content"
  },
  {
    city: "Changlang", citySlug: "changlang", state: "Arunachal Pradesh",
    localRef1: "Namdapha National Park tourism belt", localRef2: "Changlang town market", localRef3: "Tea garden corridor",
    businessProfile: "hotels serving Namdapha National Park wildlife tourism, tea garden ancillary vendors, and agricultural traders",
    marketContext: "home to Namdapha National Park, one of India's largest protected areas and a biodiversity hotspot",
    competitionNote: "Changlang's wildlife-tourism hotels reach far more travellers once they build credible, specific online content"
  },
  {
    city: "Tirap", citySlug: "tirap", state: "Arunachal Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Khonsa town market", localRef3: "Tea garden corridor",
    businessProfile: "agricultural traders, tea garden ancillary vendors, and retailers",
    marketContext: "a southeastern Arunachal district with a genuine agricultural and tea-growing economy",
    competitionNote: "Tirap's traders and vendors stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Longding", citySlug: "longding", state: "Arunachal Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Longding town market", localRef3: "Wancho tribal handicraft corridor",
    businessProfile: "agricultural traders, Wancho tribal handicraft businesses, and retailers",
    marketContext: "home to the Wancho tribal community and a genuine handicraft tradition",
    competitionNote: "Longding's handicraft businesses and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Shi Yomi", citySlug: "shi-yomi", state: "Arunachal Pradesh",
    localRef1: "Agricultural trading belt", localRef2: "Tato town market", localRef3: "Forest produce corridor",
    businessProfile: "agricultural traders, forest-produce traders, and retailers",
    marketContext: "a newly formed district with a local agricultural and forest-produce economy",
    competitionNote: "Shi Yomi's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Bagalkot", citySlug: "bagalkot", state: "Karnataka",
    localRef1: "Badami-Pattadakal-Aihole heritage belt", localRef2: "Bagalkot town market", localRef3: "Almatti Dam tourism corridor",
    businessProfile: "hotels serving Badami-Pattadakal-Aihole Chalukya heritage tourism, agricultural traders, and retailers",
    marketContext: "home to the UNESCO World Heritage Pattadakal temple complex alongside the Badami cave temples and Aihole, the cradle of Indian temple architecture",
    competitionNote: "Bagalkot's heritage-tourism hotels reach far more national and international travellers once they build credible, specific online content"
  },
  {
    city: "Bengaluru Rural", citySlug: "bengaluru-rural", state: "Karnataka",
    localRef1: "Nelamangala industrial belt", localRef2: "Devanahalli airport corridor", localRef3: "Doddaballapura textile hub",
    businessProfile: "manufacturers and industrial suppliers, real estate developers, and agricultural traders",
    marketContext: "the rural district ringing Bangalore, anchored by Kempegowda International Airport at Devanahalli and growing industrial estates",
    competitionNote: "Bengaluru Rural's manufacturers and developers compete for the same Bangalore buyers, so local search visibility decides who gets the enquiry"
  },
  {
    city: "Bidar", citySlug: "bidar", state: "Karnataka",
    localRef1: "Bidriware metal craft belt", localRef2: "Bidar Fort heritage corridor", localRef3: "Agricultural trading market",
    businessProfile: "Bidriware metal craft artisans and exporters, hotels serving Bidar Fort heritage tourism, and agricultural traders",
    marketContext: "home to the GI-tagged Bidriware metal inlay craft and the historic Bidar Fort",
    competitionNote: "Bidar's craft artisans reach far more national and export buyers once they build a credible online presence"
  },
  {
    city: "Chamarajanagar", citySlug: "chamarajanagar", state: "Karnataka",
    localRef1: "BR Hills wildlife tourism belt", localRef2: "Chamarajanagar town market", localRef3: "Agricultural trading corridor",
    businessProfile: "resorts serving BR Hills wildlife tourism, agricultural traders, and retailers",
    marketContext: "home to the Biligiriranga Hills Tiger Reserve, a significant wildlife and eco-tourism destination bordering Tamil Nadu",
    competitionNote: "Chamarajanagar's wildlife-tourism resorts reach more travellers once they build credible, specific online content"
  },
  {
    city: "Chikkaballapur", citySlug: "chikkaballapur", state: "Karnataka",
    localRef1: "Nandi Hills tourism belt", localRef2: "Chikkaballapur town market", localRef3: "Grape and mango orchard corridor",
    businessProfile: "resorts serving Nandi Hills weekend tourism, grape and mango growers, and agricultural traders",
    marketContext: "home to Nandi Hills, one of Bengaluru's most popular weekend getaways, and a major grape and mango growing belt",
    competitionNote: "Chikkaballapur's resorts and growers reach far more Bengaluru buyers and travellers once they build credible online content"
  },
  {
    city: "Chikkamagaluru", citySlug: "chikkamagaluru", state: "Karnataka",
    localRef1: "Coffee plantation belt", localRef2: "Mullayanagiri hill tourism corridor", localRef3: "Chikmagalur town market",
    businessProfile: "coffee estates and exporters, resorts serving hill station tourism, and retailers",
    marketContext: "the birthplace of coffee cultivation in India, home to Mullayanagiri, Karnataka's highest peak",
    competitionNote: "Chikkamagaluru's coffee estates and resorts reach far more national and export buyers once they build a credible online presence"
  },
  {
    city: "Chitradurga", citySlug: "chitradurga", state: "Karnataka",
    localRef1: "Chitradurga Fort heritage belt", localRef2: "Wind energy industrial corridor", localRef3: "Agricultural trading market",
    businessProfile: "hotels serving Chitradurga Fort heritage tourism, wind energy ancillary vendors, and agricultural traders",
    marketContext: "home to the historic Chitradurga Fort, a well-preserved hill fort, and a major wind energy generation belt",
    competitionNote: "Chitradurga's heritage-tourism hotels and industrial vendors reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Gadag", citySlug: "gadag", state: "Karnataka",
    localRef1: "Lakkundi stepwell heritage belt", localRef2: "Gadag cotton trading market", localRef3: "Betageri commercial corridor",
    businessProfile: "hotels serving Lakkundi heritage tourism, cotton traders, and agricultural traders",
    marketContext: "home to Lakkundi, known for its intricately carved stepwells and Chalukya-era temples",
    competitionNote: "Gadag's traders and heritage-tourism hotels reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Hassan", citySlug: "hassan", state: "Karnataka",
    localRef1: "Belur-Halebidu Hoysala temple belt", localRef2: "Shravanabelagola Jain pilgrimage corridor", localRef3: "Coffee plantation market",
    businessProfile: "hotels serving Hoysala temple and Shravanabelagola pilgrimage tourism, coffee estates, and agricultural traders",
    marketContext: "home to the Hoysala temples of Belur and Halebidu and the Jain pilgrimage site of Shravanabelagola, with the Gomateshwara statue",
    competitionNote: "Hassan's heritage and pilgrim-hospitality businesses reach far more travellers once they build credible, specific online content"
  },
  {
    city: "Haveri", citySlug: "haveri", state: "Karnataka",
    localRef1: "Cotton and chilli trading belt", localRef2: "Ranebennur Wildlife Sanctuary corridor", localRef3: "Haveri town market",
    businessProfile: "cotton and chilli traders, hotels serving Ranebennur wildlife tourism, and agricultural traders",
    marketContext: "a genuine cotton and chilli trading hub bordering the Ranebennur Blackbuck Sanctuary",
    competitionNote: "Haveri's traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Kalaburagi", citySlug: "kalaburagi", state: "Karnataka",
    localRef1: "Tur dal (pulses) trading belt", localRef2: "Khwaja Bande Nawaz Dargah pilgrimage corridor", localRef3: "Gulbarga Fort heritage market",
    businessProfile: "pulses and tur dal traders, hotels serving Bande Nawaz Dargah pilgrimage tourism, and agricultural traders",
    marketContext: "one of India's largest tur dal (pigeon pea) trading hubs, home to the historic Gulbarga Fort and Khwaja Bande Nawaz Dargah",
    competitionNote: "Kalaburagi's traders and pilgrim-hospitality businesses reach new buyers once they build a credible online presence"
  },
  {
    city: "Kodagu", citySlug: "kodagu", state: "Karnataka",
    localRef1: "Coorg coffee and homestay tourism belt", localRef2: "Madikeri hill town market", localRef3: "Western Ghats plantation corridor",
    businessProfile: "coffee and spice plantation owners, homestays and resorts serving Coorg tourism, and retailers",
    marketContext: "Karnataka's premier hill tourism destination, known as the \"Scotland of India\" for its coffee plantations and misty hills",
    competitionNote: "Kodagu's homestays and resorts reach far more direct bookings once they rank for specific searches instead of relying only on booking platforms"
  },
  {
    city: "Kolar", citySlug: "kolar", state: "Karnataka",
    localRef1: "Kolar Gold Fields heritage belt", localRef2: "Antaragange hills tourism corridor", localRef3: "Dairy and agricultural market",
    businessProfile: "dairy cooperatives, agricultural traders, and hotels serving Antaragange tourism",
    marketContext: "home to the historic Kolar Gold Fields, once among the world's deepest gold mines, and a major dairy production belt",
    competitionNote: "Kolar's dairy cooperatives and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Koppal", citySlug: "koppal", state: "Karnataka",
    localRef1: "Anegundi heritage belt (Hampi-adjacent)", localRef2: "Iron ore mining corridor", localRef3: "Koppal town market",
    businessProfile: "hotels serving Anegundi and Hampi-adjacent heritage tourism, iron ore mining ancillary vendors, and agricultural traders",
    marketContext: "bordering the UNESCO World Heritage Hampi site via Anegundi, alongside a genuine iron ore mining economy",
    competitionNote: "Koppal's heritage-tourism hotels and industrial vendors reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Mandya", citySlug: "mandya", state: "Karnataka",
    localRef1: "Sugarcane and jaggery trading belt", localRef2: "Krishna Raja Sagara Dam tourism corridor", localRef3: "Mandya town market",
    businessProfile: "sugar mill and jaggery traders, hotels serving KRS Dam and Brindavan Gardens tourism, and agricultural traders",
    marketContext: "known as Karnataka's \"sugar city\" for its sugarcane belt, and home to the Krishna Raja Sagara Dam and Brindavan Gardens",
    competitionNote: "Mandya's traders and tourism businesses reach new buyers and travellers once they build a credible online presence"
  },
  {
    city: "Raichur", citySlug: "raichur", state: "Karnataka",
    localRef1: "Raichur thermal power industrial belt", localRef2: "Raichur Fort heritage corridor", localRef3: "Cotton trading market",
    businessProfile: "thermal power plant ancillary vendors, cotton traders, and hotels serving heritage tourism",
    marketContext: "home to a major thermal power station and the historic Raichur Fort",
    competitionNote: "Raichur's industrial vendors and traders reach new buyers once they build a credible online presence"
  },
  {
    city: "Ramanagara", citySlug: "ramanagara", state: "Karnataka",
    localRef1: "Silk cocoon trading market", localRef2: "Ramanagara rock climbing tourism belt", localRef3: "Bangalore-adjacent industrial corridor",
    businessProfile: "silk cocoon traders, adventure tourism operators serving rock climbing tourism, and retailers",
    marketContext: "home to Asia's largest silk cocoon market and the rocky hills made famous as a filming location, now a rock-climbing and rappelling destination",
    competitionNote: "Ramanagara's traders and tourism operators reach new buyers and travellers once they build a credible online presence"
  },
  {
    city: "Uttara Kannada", citySlug: "uttara-kannada", state: "Karnataka",
    localRef1: "Gokarna beach tourism belt", localRef2: "Jog Falls tourism corridor", localRef3: "Karwar port and fishing belt",
    businessProfile: "hotels and homestays serving Gokarna beach tourism, spice traders, and seafood traders and port logistics",
    marketContext: "a Konkan coast district home to Gokarna's beaches and part of the Jog Falls circuit, India's second-highest waterfall",
    competitionNote: "Uttara Kannada's homestays and traders reach far more direct bookings and buyers once they build credible online content"
  },
  {
    city: "Vijayapura", citySlug: "vijayapura", state: "Karnataka",
    localRef1: "Gol Gumbaz heritage belt", localRef2: "Vijayapura Adil Shahi monument corridor", localRef3: "Grape and cotton trading market",
    businessProfile: "hotels serving Gol Gumbaz and Adil Shahi heritage tourism, grape and cotton traders, and agricultural traders",
    marketContext: "home to the Gol Gumbaz, one of the world's largest domes, and a rich Adil Shahi dynasty heritage",
    competitionNote: "Vijayapura's heritage-tourism hotels and traders reach new buyers and travellers once they build credible online presence"
  },
  {
    city: "Yadgir", citySlug: "yadgir", state: "Karnataka",
    localRef1: "Pulses and agricultural trading belt", localRef2: "Yadgir town market", localRef3: "Krishna riverfront corridor",
    businessProfile: "pulses and agricultural traders, and retailers",
    marketContext: "a genuine agricultural trading district on the Krishna river",
    competitionNote: "Yadgir's traders stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Vijayanagara", citySlug: "vijayanagara", state: "Karnataka",
    localRef1: "Hampi UNESCO World Heritage tourism belt", localRef2: "Hosapete (Hospet) commercial market", localRef3: "Tungabhadra Dam corridor",
    businessProfile: "hotels and tour operators serving Hampi heritage tourism, agricultural traders, and retailers",
    marketContext: "home to Hampi, a UNESCO World Heritage Site and the ruins of the Vijayanagara Empire, one of India's most significant archaeological tourism destinations",
    competitionNote: "Vijayanagara's tourism businesses reach far more national and international travellers once they build credible, specific online content"
  },
  {
    city: "Beawar", citySlug: "beawar", state: "Rajasthan",
    localRef1: "Beawar cloth and namkeen trading market", localRef2: "Ajmer-Beawar industrial corridor", localRef3: "Kesar Ganj grain mandi",
    businessProfile: "textile and namkeen traders, cotton mills, and grain mandi merchants",
    marketContext: "one of Rajasthan's oldest planted commercial towns, historically a major cotton and grain trading centre carved into its own district in 2023",
    competitionNote: "Beawar's traders can dominate local search results with almost no organised digital competition in the district yet"
  },
  {
    city: "Didwana-Kuchaman", citySlug: "didwana-kuchaman", state: "Rajasthan",
    localRef1: "Didwana salt lake industry", localRef2: "Kuchaman Fort tourism", localRef3: "Degana railway junction trade",
    businessProfile: "salt industry traders, marble and stone dealers, and small manufacturers",
    marketContext: "built around the historic Didwana salt lake industry and Kuchaman's hilltop fort, a Shekhawati-Marwar border trading belt",
    competitionNote: "Didwana-Kuchaman businesses that build a real online presence stand out sharply in a market almost no one is targeting digitally"
  },
  {
    city: "Deeg", citySlug: "deeg", state: "Rajasthan",
    localRef1: "Deeg Palace and water gardens", localRef2: "Deeg agricultural mandi", localRef3: "Bharatpur-Deeg tourism corridor",
    businessProfile: "hotels serving Deeg Palace heritage tourism, and agricultural traders",
    marketContext: "home to the 18th-century Deeg Palace and its famed water gardens, a lesser-known but genuine heritage tourism stop near Bharatpur",
    competitionNote: "Deeg's hotels and traders reach far more travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Khairthal-Tijara", citySlug: "khairthal-tijara", state: "Rajasthan",
    localRef1: "Tijara Jain heritage sites", localRef2: "Khairthal industrial belt", localRef3: "Alwar-Bhiwadi industrial corridor",
    businessProfile: "small manufacturers, industrial suppliers, and retailers serving the Bhiwadi-NCR industrial belt",
    marketContext: "carved out of Alwar district, sitting on the edge of the Bhiwadi-NCR industrial corridor with genuine manufacturing activity",
    competitionNote: "Khairthal-Tijara's manufacturers and suppliers can capture NCR-adjacent search demand with focused local content"
  },
  {
    city: "Kotputli-Behror", citySlug: "kotputli-behror", state: "Rajasthan",
    localRef1: "Behror NH-48 industrial belt", localRef2: "Kotputli stone and marble trade", localRef3: "Neemrana-Behror industrial corridor",
    businessProfile: "stone and marble traders, industrial suppliers, and logistics businesses on the Delhi-Jaipur highway",
    marketContext: "positioned directly on the Delhi-Jaipur NH-48 corridor near the Neemrana industrial belt, with real manufacturing and logistics demand",
    competitionNote: "Kotputli-Behror's highway-corridor businesses can capture strong local search demand with almost no organised competition yet"
  },
  {
    city: "Balotra", citySlug: "balotra", state: "Rajasthan",
    localRef1: "Balotra textile printing and dyeing hub", localRef2: "Pachpadra salt works", localRef3: "Luni river textile belt",
    businessProfile: "textile printing and dyeing units, and salt industry traders",
    marketContext: "one of Rajasthan's largest textile printing and dyeing hubs, built along the Luni river, carved out of Barmer district in 2023",
    competitionNote: "Balotra's textile units reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Phalodi", citySlug: "phalodi", state: "Rajasthan",
    localRef1: "Phalodi salt industry", localRef2: "Khichan village demoiselle crane tourism", localRef3: "Thar desert trading belt",
    businessProfile: "salt industry traders and hotels serving Khichan crane-watching tourism",
    marketContext: "a Thar desert salt-trading town near Khichan village, famous among birdwatchers for its winter demoiselle crane migration",
    competitionNote: "Phalodi's traders and hotels stand out clearly online given how little local digital competition currently exists"
  },
  {
    city: "Baran", citySlug: "baran", state: "Rajasthan",
    localRef1: "Shahbad Fort and Ramgarh Crater tourism", localRef2: "Baran agricultural mandi", localRef3: "Hadoti coriander trading belt",
    businessProfile: "agricultural traders in the Hadoti coriander and soybean belt, and retailers",
    marketContext: "part of the Hadoti region's coriander and soybean trading belt, home to Shahbad Fort and the Ramgarh meteorite crater",
    competitionNote: "Baran's agricultural traders can dominate local search results with almost no organised digital competition in the district yet"
  },
  {
    city: "Jhalawar", citySlug: "jhalawar", state: "Rajasthan",
    localRef1: "Jhalawar Fort and Garh Palace", localRef2: "Jhalawar orange and coriander trade", localRef3: "Gagron Fort UNESCO tourism",
    businessProfile: "hotels serving Gagron Fort heritage tourism, and agricultural traders in the orange and coriander trade",
    marketContext: "home to the UNESCO World Heritage Gagron Fort and Rajasthan's main orange-growing belt in the Hadoti region",
    competitionNote: "Jhalawar's hotels and traders reach far more travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Salumbar", citySlug: "salumbar", state: "Rajasthan",
    localRef1: "Salumbar Fort heritage site", localRef2: "Sajjangarh wildlife sanctuary belt", localRef3: "Udaipur-Salumbar trading corridor",
    businessProfile: "small traders and retailers serving the Udaipur-Salumbar rural trading corridor",
    marketContext: "carved out of Udaipur district in 2023, a rural trading corridor in the Mewar hills near Udaipur city",
    competitionNote: "Salumbar's traders can capture local search demand with almost no organised digital competition yet"
  },
  {
    city: "Srikakulam", citySlug: "srikakulam", state: "Andhra Pradesh",
    localRef1: "Srikakulam textile and jute trading belt", localRef2: "Arasavalli Sun Temple tourism", localRef3: "Kalingapatnam port corridor",
    businessProfile: "jute and textile traders, agricultural exporters, and hotels serving Arasavalli temple tourism",
    marketContext: "a coastal Andhra district known for the ancient Arasavalli Sun Temple and a genuine jute and cashew trading economy near the Odisha border",
    competitionNote: "Srikakulam's traders and hotels can dominate local search results with almost no organised digital competition in the district yet"
  },
  {
    city: "Parvathipuram Manyam", citySlug: "parvathipuram-manyam", state: "Andhra Pradesh",
    localRef1: "Parvathipuram handloom weaving belt", localRef2: "Manyam tribal agarwood and forest produce trade", localRef3: "Seethampeta tribal handicraft market",
    businessProfile: "handloom weavers, forest-produce traders, and small manufacturers",
    marketContext: "a tribal-belt district in the Eastern Ghats known for handloom weaving and forest produce, carved out of Vizianagaram district in 2022",
    competitionNote: "Parvathipuram Manyam's weavers and traders reach far more buyers nationally once they build credible, specific online content"
  },
  {
    city: "Vizianagaram", citySlug: "vizianagaram", state: "Andhra Pradesh",
    localRef1: "Vizianagaram Fort heritage site", localRef2: "Pydithalli Ammavari temple tourism", localRef3: "Vizianagaram jute and rice mills belt",
    businessProfile: "rice and jute mill owners, agricultural traders, and hotels serving Vizianagaram Fort and temple tourism",
    marketContext: "home to the historic Vizianagaram Fort and a genuine rice-milling and jute trading economy in coastal north Andhra",
    competitionNote: "Vizianagaram's mill owners and traders can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Anakapalli", citySlug: "anakapalli", state: "Andhra Pradesh",
    localRef1: "Anakapalli jaggery (bellam) trading market", localRef2: "Thotlakonda Buddhist heritage site", localRef3: "Yeleru sugarcane belt",
    businessProfile: "jaggery traders, sugarcane processors, and agricultural exporters",
    marketContext: "India's largest jaggery (bellam) trading market, carved out of Visakhapatnam district in 2022, with a genuine sugarcane processing economy",
    competitionNote: "Anakapalli's jaggery traders reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Alluri Sitharama Raju", citySlug: "alluri-sitharama-raju", state: "Andhra Pradesh",
    localRef1: "Araku Valley coffee plantations", localRef2: "Borra Caves tourism corridor", localRef3: "Lambasingi hill-station tourism",
    businessProfile: "hotels and tour operators serving Araku Valley coffee tourism, and coffee growers",
    marketContext: "a hill-district in the Eastern Ghats built around Araku Valley's coffee plantations, the Borra Caves, and Lambasingi, known as 'Andhra's Kashmir' for its winter frost",
    competitionNote: "Alluri Sitharama Raju's hotels and coffee growers reach far more national travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Kakinada", citySlug: "kakinada", state: "Andhra Pradesh",
    localRef1: "Kakinada port and petrochemical belt", localRef2: "Kakinada seafood export trade", localRef3: "Hope Island coastal tourism",
    businessProfile: "seafood exporters, petrochemical and fertiliser plant suppliers, and port-logistics businesses",
    marketContext: "a major east coast port city with a genuine petrochemical, fertiliser, and seafood export economy",
    competitionNote: "Kakinada's exporters and logistics businesses can capture strong B2B search demand with focused local content"
  },
  {
    city: "Konaseema", citySlug: "konaseema", state: "Andhra Pradesh",
    localRef1: "Konaseema coconut and Godavari backwater tourism", localRef2: "Draksharamam temple heritage site", localRef3: "Antarvedi Sangamam pilgrimage tourism",
    businessProfile: "hotels and tour operators serving Godavari backwater and temple tourism, and coconut traders",
    marketContext: "known as the 'coconut land' for its dense coconut plantations along the Godavari backwaters, home to the Draksharamam temple, one of the Pancharama Kshetras",
    competitionNote: "Konaseema's hotels and coconut traders reach far more travellers and buyers once they build credible, specific online content"
  },
  {
    city: "West Godavari", citySlug: "west-godavari", state: "Andhra Pradesh",
    localRef1: "Eluru-Bhimavaram rice and aquaculture belt", localRef2: "Kovvur-Nidadavolu textile trade", localRef3: "Polavaram irrigation project corridor",
    businessProfile: "aquaculture and rice millers, agricultural traders, and small manufacturers",
    marketContext: "one of Andhra's most fertile Godavari delta districts, with a genuine rice-milling and aquaculture export economy",
    competitionNote: "West Godavari's millers and exporters can dominate local search results with almost no organised digital competition in the district yet"
  },
  {
    city: "Eluru", citySlug: "eluru", state: "Andhra Pradesh",
    localRef1: "Eluru carpet weaving and rice mills", localRef2: "Kolleru Lake bird sanctuary tourism", localRef3: "Denduluru aquaculture belt",
    businessProfile: "carpet weavers, rice millers, and aquaculture traders",
    marketContext: "historically known for hand-knotted carpet weaving and a genuine rice-milling economy on the edge of Kolleru Lake, India's largest freshwater lake",
    competitionNote: "Eluru's weavers and millers reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Krishna", citySlug: "krishna", state: "Andhra Pradesh",
    localRef1: "Machilipatnam Kalamkari craft belt", localRef2: "Krishna delta rice and aquaculture trade", localRef3: "Machilipatnam port heritage",
    businessProfile: "Kalamkari craft exporters, rice millers, and aquaculture traders",
    marketContext: "home to Machilipatnam's centuries-old Kalamkari hand-painted textile craft and a genuine Krishna delta rice-and-aquaculture economy",
    competitionNote: "Krishna's craft exporters and millers can capture strong B2B search demand with focused local content"
  },
  {
    city: "Palnadu", citySlug: "palnadu", state: "Andhra Pradesh",
    localRef1: "Macherla cement and limestone belt", localRef2: "Nagarjunasagar Dam tourism corridor", localRef3: "Karampudi cotton trading market",
    businessProfile: "cement and limestone plant suppliers, cotton traders, and hotels serving Nagarjunasagar Dam tourism",
    marketContext: "home to a genuine cement and limestone manufacturing belt around Macherla, and the Nagarjunasagar Dam, one of the world's largest masonry dams",
    competitionNote: "Palnadu's suppliers and traders reach far more B2B buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Bapatla", citySlug: "bapatla", state: "Andhra Pradesh",
    localRef1: "Bapatla aquaculture and prawn export belt", localRef2: "Chirala handloom weaving market", localRef3: "Suryalanka Beach tourism",
    businessProfile: "prawn and aquaculture exporters, handloom weavers, and coastal retailers",
    marketContext: "a coastal Andhra district with a genuine prawn aquaculture export economy and Chirala's traditional handloom weaving cluster",
    competitionNote: "Bapatla's exporters and weavers can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Prakasam", citySlug: "prakasam", state: "Andhra Pradesh",
    localRef1: "Ongole cattle breed and cotton trading market", localRef2: "Chirala-adjacent aquaculture belt", localRef3: "Darsi tobacco trading hub",
    businessProfile: "cotton and tobacco traders, aquaculture businesses, and agricultural exporters",
    marketContext: "home to Ongole, famous nationally for the Ongole cattle breed, with a genuine cotton and tobacco trading economy",
    competitionNote: "Prakasam's traders reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Nandyal", citySlug: "nandyal", state: "Andhra Pradesh",
    localRef1: "Nandyal cotton and cement trading belt", localRef2: "Ahobilam temple pilgrimage tourism", localRef3: "Srisailam-adjacent tourism corridor",
    businessProfile: "cotton and cement traders, and hotels serving Ahobilam and Srisailam pilgrimage tourism",
    marketContext: "a Rayalaseema district with a genuine cotton and cement manufacturing economy, adjoining the Ahobilam Narasimha temple complex",
    competitionNote: "Nandyal's traders and hotels can capture strong local search demand with almost no organised digital competition yet"
  },
  {
    city: "Anantapur", citySlug: "anantapur", state: "Andhra Pradesh",
    localRef1: "Anantapur groundnut trading belt", localRef2: "Lepakshi temple heritage tourism", localRef3: "Hindupur textile and electronics manufacturing",
    businessProfile: "groundnut traders, textile and electronics manufacturers, and hotels serving Lepakshi temple tourism",
    marketContext: "one of India's largest groundnut-growing districts, home to the 16th-century Lepakshi temple and a growing Hindupur electronics manufacturing belt",
    competitionNote: "Anantapur's traders and manufacturers reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Sri Sathya Sai", citySlug: "sri-sathya-sai", state: "Andhra Pradesh",
    localRef1: "Puttaparthi ashram tourism belt", localRef2: "Sri Sathya Sai hospital medical tourism corridor", localRef3: "Penukonda Fort heritage site",
    businessProfile: "hotels and tour operators serving Puttaparthi ashram and medical tourism, and local retailers",
    marketContext: "carved out of Anantapur district in 2022, built around Puttaparthi, a genuine international pilgrimage and medical tourism destination",
    competitionNote: "Sri Sathya Sai's hotels and tour operators reach far more national and international travellers once they build credible, specific online content"
  },
  {
    city: "YSR Kadapa", citySlug: "ysr-kadapa", state: "Andhra Pradesh",
    localRef1: "Kadapa cement and limestone manufacturing belt", localRef2: "Gandikota Grand Canyon tourism", localRef3: "Pushpagiri temple heritage site",
    businessProfile: "cement and limestone plant suppliers, and hotels serving Gandikota canyon tourism",
    marketContext: "a genuine cement manufacturing belt in Rayalaseema, home to Gandikota, often called the 'Grand Canyon of India'",
    competitionNote: "YSR Kadapa's suppliers and hotels reach far more B2B buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Annamayya", citySlug: "annamayya", state: "Andhra Pradesh",
    localRef1: "Rayachoti tamarind and groundnut trading market", localRef2: "Horsley Hills tourism corridor", localRef3: "Talupula mango orchard belt",
    businessProfile: "tamarind and groundnut traders, and hotels serving Horsley Hills hill-station tourism",
    marketContext: "carved out of YSR Kadapa district in 2022, home to Horsley Hills, Andhra Pradesh's only hill station, and a genuine tamarind trading economy",
    competitionNote: "Annamayya's traders and hotels can dominate local search results with almost no organised digital competition in the district yet"
  },
  {
    city: "Chittoor", citySlug: "chittoor", state: "Andhra Pradesh",
    localRef1: "Chittoor mango pulp and export belt", localRef2: "Horsley Hills-adjacent tourism corridor", localRef3: "Kanipakam Vinayaka temple pilgrimage",
    businessProfile: "mango pulp exporters, agricultural traders, and hotels serving Kanipakam temple pilgrimage tourism",
    marketContext: "one of India's largest mango pulp export hubs, adjoining Tirupati, with a genuine agri-processing and export economy",
    competitionNote: "Chittoor's exporters and traders reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Alipurduar", citySlug: "alipurduar", state: "West Bengal",
    localRef1: "Jaldapara National Park tourism belt", localRef2: "Alipurduar tea garden estates", localRef3: "Buxa Tiger Reserve corridor",
    businessProfile: "hotels and tour operators serving Jaldapara and Buxa wildlife tourism, and tea estate suppliers",
    marketContext: "a Dooars district built around tea gardens, Jaldapara National Park's rhino habitat, and the Buxa Tiger Reserve",
    competitionNote: "Alipurduar's hotels and tour operators reach far more national travellers once they build credible, specific online content"
  },
  {
    city: "Bankura", citySlug: "bankura", state: "West Bengal",
    localRef1: "Bishnupur terracotta temple heritage", localRef2: "Bankura horse (Dokra art) craft trade", localRef3: "Susunia Hill tourism corridor",
    businessProfile: "terracotta and Dokra metal craft exporters, and hotels serving Bishnupur heritage tourism",
    marketContext: "home to Bishnupur's UNESCO-tentative terracotta temples and the iconic Bankura horse Dokra craft, a genuine handicraft export economy",
    competitionNote: "Bankura's craft exporters and hotels reach far more national and international buyers once they build credible, specific online content"
  },
  {
    city: "Birbhum", citySlug: "birbhum", state: "West Bengal",
    localRef1: "Shantiniketan Visva-Bharati tourism belt", localRef2: "Kenduli Baul mela and folk-craft trade", localRef3: "Tarapith temple pilgrimage",
    businessProfile: "hotels serving Shantiniketan and Tarapith tourism, and Baul folk-craft and textile traders",
    marketContext: "home to Rabindranath Tagore's Shantiniketan, the Baul folk music tradition, and Tarapith, one of Bengal's most visited Shakti Peeth temples",
    competitionNote: "Birbhum's hotels and craft traders reach far more national travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Cooch Behar", citySlug: "cooch-behar", state: "West Bengal",
    localRef1: "Cooch Behar Palace heritage tourism", localRef2: "Cooch Behar jute and agricultural trade", localRef3: "Madan Mohan temple pilgrimage",
    businessProfile: "jute and agricultural traders, and hotels serving Cooch Behar Palace heritage tourism",
    marketContext: "the former princely state capital, home to the Italianate Cooch Behar Palace and a genuine jute-trading agricultural economy in North Bengal",
    competitionNote: "Cooch Behar's traders and hotels can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Dakshin Dinajpur", citySlug: "dakshin-dinajpur", state: "West Bengal",
    localRef1: "Balurghat rice and jute trading market", localRef2: "Banagarh archaeological heritage site", localRef3: "Kumarganj litchi orchard belt",
    businessProfile: "rice and jute traders, and litchi orchard growers and exporters",
    marketContext: "a genuine rice, jute, and litchi trading district on the North Bengal-Bangladesh border, headquartered at Balurghat",
    competitionNote: "Dakshin Dinajpur's traders reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Hooghly", citySlug: "hooghly", state: "West Bengal",
    localRef1: "Chandannagar French heritage tourism", localRef2: "Bandel Church and Hooghly Imambara heritage", localRef3: "Hooghly jute and engineering manufacturing belt",
    businessProfile: "jute mill owners, engineering manufacturers, and hotels serving Chandannagar heritage tourism",
    marketContext: "home to Chandannagar's French colonial heritage and a genuine jute-milling and engineering manufacturing economy along the Hooghly river",
    competitionNote: "Hooghly's manufacturers and hotels reach far more B2B buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Jalpaiguri", citySlug: "jalpaiguri", state: "West Bengal",
    localRef1: "Jalpaiguri tea garden estates", localRef2: "Gorumara National Park tourism belt", localRef3: "Teesta river timber trade",
    businessProfile: "tea estate suppliers, timber traders, and hotels serving Gorumara wildlife tourism",
    marketContext: "a Dooars tea-garden district with genuine tea export and timber trading activity, gateway to Gorumara National Park",
    competitionNote: "Jalpaiguri's tea suppliers and hotels can dominate local search results with almost no organised digital competition in the district yet"
  },
  {
    city: "Jhargram", citySlug: "jhargram", state: "West Bengal",
    localRef1: "Jhargram Raj Palace heritage tourism", localRef2: "Jhargram tribal handicraft and Sal forest produce trade", localRef3: "Kanak Durga temple pilgrimage",
    businessProfile: "tribal handicraft and forest-produce traders, and hotels serving Jhargram Raj Palace heritage tourism",
    marketContext: "a tribal-belt forest district in the Chota Nagpur plateau fringe, home to the Jhargram Raj Palace, carved out of Paschim Medinipur in 2017",
    competitionNote: "Jhargram's craft traders and hotels reach far more national buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Kalimpong", citySlug: "kalimpong", state: "West Bengal",
    localRef1: "Kalimpong flower nursery and orchid export trade", localRef2: "Deolo Hill tourism corridor", localRef3: "Kalimpong cheese and handicraft market",
    businessProfile: "flower nursery and orchid exporters, and hotels serving Kalimpong hill-station tourism",
    marketContext: "a Himalayan hill-station district famous for its flower nurseries and orchid exports, carved out of Darjeeling district in 2017",
    competitionNote: "Kalimpong's exporters and hotels reach far more national and international buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Malda", citySlug: "malda", state: "West Bengal",
    localRef1: "Malda mango (Fazli, Himsagar) export trade", localRef2: "Gaur and Pandua archaeological heritage sites", localRef3: "Malda silk weaving belt",
    businessProfile: "mango exporters, silk weavers, and hotels serving Gaur-Pandua heritage tourism",
    marketContext: "famous nationally for Fazli and Himsagar mangoes, home to the medieval Gaur and Pandua archaeological ruins, and a genuine silk-weaving economy",
    competitionNote: "Malda's exporters and weavers reach far more national buyers once they build credible, specific online content"
  },
  {
    city: "Murshidabad", citySlug: "murshidabad", state: "West Bengal",
    localRef1: "Murshidabad silk weaving and Hazarduari Palace heritage", localRef2: "Murshidabad mango and bidi trade", localRef3: "Katra Masjid heritage tourism",
    businessProfile: "silk weavers, mango and bidi traders, and hotels serving Hazarduari Palace heritage tourism",
    marketContext: "the former Nawabi capital of Bengal, home to the Hazarduari Palace and a genuine silk-weaving and mango-trading economy",
    competitionNote: "Murshidabad's weavers and traders reach far more national buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Nadia", citySlug: "nadia", state: "West Bengal",
    localRef1: "Krishnanagar clay doll and terracotta craft", localRef2: "Mayapur ISKCON temple pilgrimage tourism", localRef3: "Shantipur handloom weaving belt",
    businessProfile: "clay-doll craft exporters, handloom weavers, and hotels serving Mayapur ISKCON pilgrimage tourism",
    marketContext: "home to Krishnanagar's famous clay-doll craft, Shantipur's handloom weaving tradition, and Mayapur, a major international ISKCON pilgrimage destination",
    competitionNote: "Nadia's craft exporters and hotels reach far more national and international buyers and travellers once they build credible, specific online content"
  },
  {
    city: "North 24 Parganas", citySlug: "north-24-parganas", state: "West Bengal",
    localRef1: "Barasat-Barrackpore industrial and retail belt", localRef2: "Ichhapur ordnance factory corridor", localRef3: "Taki riverfront tourism",
    businessProfile: "small manufacturers, industrial suppliers, and retailers in the Barasat-Barrackpore industrial belt",
    marketContext: "one of India's most densely populated districts, with a genuine manufacturing and industrial-supply economy on Kolkata's northern fringe",
    competitionNote: "North 24 Parganas' manufacturers and retailers can capture strong local search demand with focused, specific online content"
  },
  {
    city: "Purba Bardhaman", citySlug: "purba-bardhaman", state: "West Bengal",
    localRef1: "Bardhaman rice mill and grain trading belt", localRef2: "Kalna terracotta temple heritage", localRef3: "Nabadwip riverside pilgrimage tourism",
    businessProfile: "rice millers, grain traders, and hotels serving Kalna and Nabadwip heritage tourism",
    marketContext: "known as Bengal's rice bowl, with a genuine rice-milling and grain-trading economy and the terracotta temples of Kalna",
    competitionNote: "Purba Bardhaman's millers and traders reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Purba Medinipur", citySlug: "purba-medinipur", state: "West Bengal",
    localRef1: "Digha beach tourism belt", localRef2: "Purba Medinipur betel leaf (paan) trading market", localRef3: "Tamluk archaeological heritage site",
    businessProfile: "hotels and resorts serving Digha beach tourism, and betel-leaf traders",
    marketContext: "home to Digha, one of eastern India's most visited beach destinations, and a genuine betel-leaf trading economy",
    competitionNote: "Purba Medinipur's hotels and traders reach far more national travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Purulia", citySlug: "purulia", state: "West Bengal",
    localRef1: "Ayodhya Hills tourism belt", localRef2: "Purulia Chhau mask craft trade", localRef3: "Baranti and Garh Panchakot heritage tourism",
    businessProfile: "Chhau mask and handicraft exporters, and hotels serving Ayodhya Hills tourism",
    marketContext: "a Chota Nagpur plateau district famous for the UNESCO-recognised Purulia Chhau dance and mask craft, and the Ayodhya Hills tourist belt",
    competitionNote: "Purulia's craft exporters and hotels reach far more national and international buyers and travellers once they build credible, specific online content"
  },
  {
    city: "South 24 Parganas", citySlug: "south-24-parganas", state: "West Bengal",
    localRef1: "Sundarbans mangrove and tiger reserve tourism", localRef2: "Diamond Harbour riverine trade", localRef3: "Sagar Island Gangasagar Mela pilgrimage",
    businessProfile: "hotels and tour operators serving Sundarbans wildlife tourism, and Diamond Harbour riverine traders",
    marketContext: "home to the Sundarbans, a UNESCO World Heritage mangrove forest and Bengal tiger reserve, and the Gangasagar Mela pilgrimage on Sagar Island",
    competitionNote: "South 24 Parganas' hotels and tour operators reach far more national and international travellers once they build credible, specific online content"
  },
  {
    city: "Uttar Dinajpur", citySlug: "uttar-dinajpur", state: "West Bengal",
    localRef1: "Raiganj rice and jute trading market", localRef2: "Kulik Bird Sanctuary tourism", localRef3: "Raiganj-Islampur agricultural belt",
    businessProfile: "rice and jute traders, and agricultural exporters",
    marketContext: "a North Bengal agricultural trading district headquartered at Raiganj, home to Kulik Bird Sanctuary, one of Asia's largest heronries",
    competitionNote: "Uttar Dinajpur's traders can dominate local search results with almost no organised digital competition in the district yet"
  },
  {
    city: "Barnala", citySlug: "barnala", state: "Punjab",
    localRef1: "Barnala cotton and grain mandi", localRef2: "Bhaini Sahib Namdhari heritage site", localRef3: "Barnala rice mill belt",
    businessProfile: "cotton and grain traders, rice millers, and agricultural equipment dealers",
    marketContext: "a Malwa-region agricultural trading district known for its cotton and grain mandi, carved out of Sangrur district in 2006",
    competitionNote: "Barnala's traders and millers can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Faridkot", citySlug: "faridkot", state: "Punjab",
    localRef1: "Faridkot Fort and Raj Mahal heritage site", localRef2: "Faridkot grain and cotton mandi", localRef3: "Kotkapura agricultural trading market",
    businessProfile: "grain and cotton traders, agricultural equipment dealers, and hotels serving Faridkot Fort heritage tourism",
    marketContext: "home to the Faridkot Fort and Raj Mahal palace, with a genuine grain and cotton trading economy in the Malwa belt",
    competitionNote: "Faridkot's traders reach far more B2B buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Fatehgarh Sahib", citySlug: "fatehgarh-sahib", state: "Punjab",
    localRef1: "Fatehgarh Sahib Gurdwara pilgrimage tourism", localRef2: "Sirhind textile and agricultural trading belt", localRef3: "Aam Khas Bagh heritage site",
    businessProfile: "hotels and tour operators serving Fatehgarh Sahib Gurdwara pilgrimage, and agricultural traders",
    marketContext: "home to the historic Fatehgarh Sahib Gurdwara, one of Sikhism's most revered pilgrimage sites, and Sirhind's Mughal-era heritage",
    competitionNote: "Fatehgarh Sahib's hotels and traders reach far more national travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Fazilka", citySlug: "fazilka", state: "Punjab",
    localRef1: "Fazilka cotton ginning and trading belt", localRef2: "Abohar agricultural mandi", localRef3: "Fazilka grain warehousing corridor",
    businessProfile: "cotton ginning mill owners, grain traders, and agricultural equipment dealers",
    marketContext: "a genuine cotton-ginning and grain-trading district in Punjab's southwestern Malwa belt, headquartered near the Sutlej river",
    competitionNote: "Fazilka's mill owners and traders can dominate local search results with almost no organised digital competition in the district yet"
  },
  {
    city: "Ferozepur", citySlug: "ferozepur", state: "Punjab",
    localRef1: "Ferozepur cotton and grain mandi", localRef2: "Hussainiwala National Martyrs Memorial tourism", localRef3: "Ferozepur agricultural equipment trading market",
    businessProfile: "cotton and grain traders, agricultural equipment dealers, and hotels serving Hussainiwala memorial tourism",
    marketContext: "a genuine agricultural trading district on the Sutlej river, with a strong cotton and grain mandi economy",
    competitionNote: "Ferozepur's traders reach far more B2B buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Gurdaspur", citySlug: "gurdaspur", state: "Punjab",
    localRef1: "Gurdaspur sports goods manufacturing belt", localRef2: "Dera Baba Nanak pilgrimage tourism", localRef3: "Gurdaspur paper mill and agricultural trading",
    businessProfile: "sports goods manufacturers, paper mill suppliers, and agricultural traders",
    marketContext: "a genuine sports goods manufacturing hub feeding the nearby Jalandhar cluster, alongside Dera Baba Nanak's Sikh pilgrimage tourism",
    competitionNote: "Gurdaspur's manufacturers and traders reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Hoshiarpur", citySlug: "hoshiarpur", state: "Punjab",
    localRef1: "Hoshiarpur wood-carving and furniture manufacturing belt", localRef2: "Takhni-Rehmapur wildlife sanctuary tourism", localRef3: "Hoshiarpur mango orchard trade",
    businessProfile: "furniture and wood-carving manufacturers, and mango orchard traders and exporters",
    marketContext: "known nationally for hand-carved wooden furniture and a genuine mango orchard economy in the Shivalik foothills",
    competitionNote: "Hoshiarpur's manufacturers and traders reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Kapurthala", citySlug: "kapurthala", state: "Punjab",
    localRef1: "Kapurthala Jagatjit Palace heritage tourism", localRef2: "Kapurthala rail coach manufacturing belt", localRef3: "Moorish Mosque heritage site",
    businessProfile: "rail-coach manufacturing suppliers, and hotels serving Jagatjit Palace heritage tourism",
    marketContext: "home to the Indian Railways' Rail Coach Factory and the French-inspired Jagatjit Palace, a genuine manufacturing and heritage-tourism mix",
    competitionNote: "Kapurthala's suppliers and hotels reach far more B2B buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Malerkotla", citySlug: "malerkotla", state: "Punjab",
    localRef1: "Malerkotla scissors and hand-tool manufacturing belt", localRef2: "Haider Sheikh Dargah pilgrimage tourism", localRef3: "Malerkotla embroidery and textile trade",
    businessProfile: "hand-tool and scissors manufacturers, and textile and embroidery traders",
    marketContext: "Punjab's newest and only Muslim-majority district, carved out in 2021, known for its scissors and hand-tool manufacturing and the Haider Sheikh Dargah",
    competitionNote: "Malerkotla's manufacturers and traders can dominate local search results with almost no organised digital competition in the district yet"
  },
  {
    city: "Mansa", citySlug: "mansa", state: "Punjab",
    localRef1: "Mansa cotton and grain mandi", localRef2: "Mansa agricultural equipment trading market", localRef3: "Shri Sakhi Sarwar heritage site",
    businessProfile: "cotton and grain traders, and agricultural equipment dealers",
    marketContext: "a genuine cotton-growing and grain-trading district in Punjab's Malwa cotton belt",
    competitionNote: "Mansa's traders can dominate local search results with almost no organised digital competition in the district yet"
  },
  {
    city: "Moga", citySlug: "moga", state: "Punjab",
    localRef1: "Moga dairy and milk-processing belt", localRef2: "Baghapurana grain mandi", localRef3: "Moga agricultural equipment manufacturing",
    businessProfile: "dairy and milk-processing plant suppliers, and grain traders",
    marketContext: "home to some of Punjab's largest dairy and milk-processing plants, alongside a genuine grain-trading agricultural economy",
    competitionNote: "Moga's suppliers and traders reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Rupnagar", citySlug: "rupnagar", state: "Punjab",
    localRef1: "Ropar Wetland bird sanctuary tourism", localRef2: "Anandpur Sahib pilgrimage tourism corridor", localRef3: "Rupnagar cement and industrial belt",
    businessProfile: "hotels and tour operators serving Anandpur Sahib pilgrimage tourism, and cement and industrial suppliers",
    marketContext: "home to the Ropar Wetland and adjoining Anandpur Sahib, one of Sikhism's five Takhts and a major pilgrimage destination",
    competitionNote: "Rupnagar's hotels and suppliers reach far more national travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Sangrur", citySlug: "sangrur", state: "Punjab",
    localRef1: "Sangrur cotton and grain trading mandi", localRef2: "Sunam agricultural equipment manufacturing belt", localRef3: "Dirba rice mill corridor",
    businessProfile: "cotton and grain traders, agricultural equipment manufacturers, and rice millers",
    marketContext: "a genuine agricultural trading and equipment-manufacturing district at the heart of Punjab's Malwa cotton and paddy belt",
    competitionNote: "Sangrur's traders and manufacturers reach far more B2B buyers nationally once they build credible, specific online content"
  },
  {
    city: "Shaheed Bhagat Singh Nagar", citySlug: "shaheed-bhagat-singh-nagar", state: "Punjab",
    localRef1: "Nawanshahr sugar mill and agricultural belt", localRef2: "Khatkar Kalan Bhagat Singh memorial tourism", localRef3: "Banga textile trading market",
    businessProfile: "sugar mill suppliers, agricultural traders, and hotels serving Khatkar Kalan heritage tourism",
    marketContext: "headquartered at Nawanshahr, home to Khatkar Kalan, freedom fighter Bhagat Singh's ancestral village and a heritage tourism site",
    competitionNote: "Shaheed Bhagat Singh Nagar's suppliers and traders reach far more B2B buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Sri Muktsar Sahib", citySlug: "sri-muktsar-sahib", state: "Punjab",
    localRef1: "Sri Muktsar Sahib Gurdwara pilgrimage tourism", localRef2: "Muktsar cotton and grain mandi", localRef3: "Malout agricultural trading market",
    businessProfile: "hotels and tour operators serving Sri Muktsar Sahib Gurdwara pilgrimage tourism, and cotton and grain traders",
    marketContext: "home to the historic Sri Muktsar Sahib Gurdwara, commemorating the 'Forty Immortals' of Sikh history, with a genuine cotton-trading economy",
    competitionNote: "Sri Muktsar Sahib's hotels and traders reach far more national travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Tarn Taran", citySlug: "tarn-taran", state: "Punjab",
    localRef1: "Tarn Taran Sahib Gurdwara pilgrimage tourism", localRef2: "Tarn Taran cotton and grain mandi", localRef3: "Khadoor Sahib heritage tourism",
    businessProfile: "hotels and tour operators serving Tarn Taran Sahib Gurdwara pilgrimage, and cotton and grain traders",
    marketContext: "home to the Tarn Taran Sahib Gurdwara, the site of Sikhism's largest sarovar, and a genuine agricultural trading economy",
    competitionNote: "Tarn Taran's hotels and traders reach far more national travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Samba", citySlug: "samba", state: "Jammu and Kashmir",
    localRef1: "Samba industrial estate", localRef2: "Purmandal temple heritage tourism", localRef3: "Samba agricultural trading belt",
    businessProfile: "small manufacturers, industrial suppliers, and agricultural traders",
    marketContext: "an industrial belt on the Jammu-Pathankot highway with a genuine manufacturing and agricultural economy",
    competitionNote: "Samba's manufacturers and traders reach far more B2B buyers once they build credible, specific online content"
  },
  {
    city: "Kathua", citySlug: "kathua", state: "Jammu and Kashmir",
    localRef1: "Kathua industrial estate", localRef2: "Basholi Pahari painting heritage", localRef3: "Kathua rice and wheat trading belt",
    businessProfile: "small manufacturers, industrial suppliers, and agricultural traders",
    marketContext: "home to Basholi's centuries-old Pahari miniature painting tradition and a genuine industrial estate",
    competitionNote: "Kathua's manufacturers and traders can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Udhampur", citySlug: "udhampur", state: "Jammu and Kashmir",
    localRef1: "Udhampur horticulture and walnut trading belt", localRef2: "Sudh Mahadev tourism corridor", localRef3: "Udhampur market",
    businessProfile: "horticulture and walnut traders, and hotels serving Sudh Mahadev tourism",
    marketContext: "a horticulture and walnut-trading district in the Shivalik foothills",
    competitionNote: "Udhampur's traders and hotels reach far more B2B buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Kishtwar", citySlug: "kishtwar", state: "Jammu and Kashmir",
    localRef1: "Kishtwar saffron cultivation belt", localRef2: "Kishtwar sapphire mining heritage", localRef3: "Chowgan tourism ground",
    businessProfile: "saffron growers and traders, and hotels serving Kishtwar's tourism",
    marketContext: "known nationally for Kishtwar saffron and its historic sapphire mines",
    competitionNote: "Kishtwar's growers and traders reach far more national buyers once they build credible, specific online content"
  },
  {
    city: "Doda", citySlug: "doda", state: "Jammu and Kashmir",
    localRef1: "Doda apple and walnut orchard belt", localRef2: "Bhaderwah hill-station tourism", localRef3: "Doda market",
    businessProfile: "apple and walnut orchard growers, and hotels serving Bhaderwah tourism",
    marketContext: "home to Bhaderwah, often called 'mini Kashmir,' with a genuine apple and walnut orchard economy",
    competitionNote: "Doda's growers and hotels reach far more national buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Ramban", citySlug: "ramban", state: "Jammu and Kashmir",
    localRef1: "Ramban horticulture belt", localRef2: "Baglihar Dam tourism corridor", localRef3: "Ramban market",
    businessProfile: "horticulture traders and small retailers",
    marketContext: "a horticulture and trading town along the Jammu-Srinagar national highway",
    competitionNote: "Ramban's traders can dominate local search results with almost no organised digital competition in the district yet"
  },
  {
    city: "Reasi", citySlug: "reasi", state: "Jammu and Kashmir",
    localRef1: "Vaishno Devi pilgrimage tourism", localRef2: "Reasi limestone and cement belt", localRef3: "Reasi market",
    businessProfile: "hotels and tour operators serving Vaishno Devi pilgrimage tourism, and cement and limestone suppliers",
    marketContext: "home to the Vaishno Devi shrine, one of India's most visited pilgrimage destinations, and a genuine limestone-cement manufacturing belt",
    competitionNote: "Reasi's hotels and suppliers reach far more national travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Rajouri", citySlug: "rajouri", state: "Jammu and Kashmir",
    localRef1: "Rajouri horticulture and walnut belt", localRef2: "Rajouri market", localRef3: "Dhanidhar wildlife sanctuary tourism",
    businessProfile: "horticulture and walnut traders, and small retailers",
    marketContext: "a horticulture-trading district in the Pir Panjal foothills",
    competitionNote: "Rajouri's traders can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Poonch", citySlug: "poonch", state: "Jammu and Kashmir",
    localRef1: "Poonch Fort heritage tourism", localRef2: "Poonch horticulture belt", localRef3: "Poonch market",
    businessProfile: "horticulture traders and hotels serving Poonch Fort heritage tourism",
    marketContext: "home to the historic Poonch Fort and a genuine horticulture-trading economy in the Pir Panjal foothills",
    competitionNote: "Poonch's traders and hotels reach far more national buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Bandipora", citySlug: "bandipora", state: "Jammu and Kashmir",
    localRef1: "Wular Lake tourism belt", localRef2: "Bandipora walnut and horticulture trade", localRef3: "Gurez Valley tourism corridor",
    businessProfile: "hotels and tour operators serving Wular Lake and Gurez Valley tourism, and walnut traders",
    marketContext: "home to Wular Lake, one of Asia's largest freshwater lakes, and the scenic Gurez Valley",
    competitionNote: "Bandipora's hotels and traders reach far more national travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Kupwara", citySlug: "kupwara", state: "Jammu and Kashmir",
    localRef1: "Kupwara walnut and horticulture belt", localRef2: "Lolab Valley tourism", localRef3: "Kupwara market",
    businessProfile: "walnut and horticulture traders, and hotels serving Lolab Valley tourism",
    marketContext: "a horticulture-trading district known for the scenic Lolab Valley",
    competitionNote: "Kupwara's traders and hotels can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Baramulla", citySlug: "baramulla", state: "Jammu and Kashmir",
    localRef1: "Gulmarg ski resort tourism", localRef2: "Baramulla horticulture belt", localRef3: "Baramulla market",
    businessProfile: "hotels and tour operators serving Gulmarg tourism, and apple orchard traders",
    marketContext: "home to Gulmarg, one of India's premier ski resorts and a year-round hill-station destination",
    competitionNote: "Baramulla's hotels and traders reach far more national and international travellers once they build credible, specific online content"
  },
  {
    city: "Ganderbal", citySlug: "ganderbal", state: "Jammu and Kashmir",
    localRef1: "Sonamarg tourism belt", localRef2: "Ganderbal horticulture trade", localRef3: "Manasbal Lake tourism",
    businessProfile: "hotels and tour operators serving Sonamarg tourism, and horticulture traders",
    marketContext: "gateway to Sonamarg, a major Himalayan tourism destination, and home to Manasbal Lake",
    competitionNote: "Ganderbal's hotels and traders reach far more national travellers once they build credible, specific online content"
  },
  {
    city: "Budgam", citySlug: "budgam", state: "Jammu and Kashmir",
    localRef1: "Budgam saffron cultivation belt", localRef2: "Yusmarg tourism corridor", localRef3: "Budgam market",
    businessProfile: "saffron growers and traders, and hotels serving Yusmarg tourism",
    marketContext: "part of Kashmir's saffron-growing belt, and home to the meadow destination of Yusmarg",
    competitionNote: "Budgam's growers and hotels reach far more national buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Pulwama", citySlug: "pulwama", state: "Jammu and Kashmir",
    localRef1: "Pulwama saffron cultivation belt", localRef2: "Pulwama apple orchard trade", localRef3: "Pulwama market",
    businessProfile: "saffron growers and apple orchard traders",
    marketContext: "the heart of Kashmir's saffron-growing belt, alongside a genuine apple orchard economy",
    competitionNote: "Pulwama's growers and traders reach far more national buyers once they build credible, specific online content"
  },
  {
    city: "Shopian", citySlug: "shopian", state: "Jammu and Kashmir",
    localRef1: "Shopian apple orchard belt", localRef2: "Shopian market", localRef3: "Aharbal waterfall tourism",
    businessProfile: "apple orchard growers and traders, and hotels serving Aharbal tourism",
    marketContext: "known as the 'apple bowl of Kashmir' for its dense apple orchards, alongside the Aharbal waterfall",
    competitionNote: "Shopian's growers and traders reach far more national buyers once they build credible, specific online content"
  },
  {
    city: "Kulgam", citySlug: "kulgam", state: "Jammu and Kashmir",
    localRef1: "Kulgam apple and walnut orchard belt", localRef2: "Aharbal-adjacent tourism corridor", localRef3: "Kulgam market",
    businessProfile: "apple and walnut orchard growers and traders",
    marketContext: "a genuine apple and walnut orchard economy in south Kashmir",
    competitionNote: "Kulgam's growers and traders can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Anantnag", citySlug: "anantnag", state: "Jammu and Kashmir",
    localRef1: "Pahalgam tourism belt", localRef2: "Anantnag saffron and apple orchard trade", localRef3: "Verinag spring tourism",
    businessProfile: "hotels and tour operators serving Pahalgam tourism, and saffron and apple orchard traders",
    marketContext: "home to Pahalgam, one of Kashmir's most visited tourist destinations, alongside a genuine saffron and apple orchard economy",
    competitionNote: "Anantnag's hotels and traders reach far more national and international travellers once they build credible, specific online content"
  },

  // ── Dadra and Nagar Haveli and Daman and Diu ──
  {
    city: "Diu", citySlug: "diu", state: "Dadra and Nagar Haveli and Daman and Diu",
    localRef1: "Diu Fort and beach tourism belt", localRef2: "Diu fisheries and seafood export trade", localRef3: "Nagoa beach hospitality strip",
    businessProfile: "beach resorts, seafood traders, and tour operators",
    marketContext: "a compact island tourism economy built on beach resorts, Portuguese-era heritage sites, and a genuine fishing and seafood trade",
    competitionNote: "Diu's resorts and traders can dominate local search with almost no organised digital competition currently"
  },

  // ── Sikkim ──
  {
    city: "Soreng", citySlug: "soreng-sikkim", state: "Sikkim",
    localRef1: "Soreng cardamom and orange orchard belt", localRef2: "Soreng-Rangit valley tourism trail", localRef3: "Soreng market town",
    businessProfile: "cardamom and orange growers, and homestay operators",
    marketContext: "one of Sikkim's newer districts, built around cardamom cultivation, orange orchards, and an emerging rural tourism trail",
    competitionNote: "Soreng's growers and homestays reach far more buyers and travellers once they build credible, specific online content"
  },
  {
    city: "Pakyong", citySlug: "pakyong", state: "Sikkim",
    localRef1: "Pakyong Airport corridor", localRef2: "Pakyong cardamom and tea belt", localRef3: "Aritar-Dalapchand tourism circuit",
    businessProfile: "hotels, transport operators, and cardamom growers",
    marketContext: "home to Sikkim's only airport, driving new tourism and logistics business alongside a traditional cardamom economy",
    competitionNote: "Pakyong's hospitality and transport businesses can capture growing air-travel demand with focused local SEO"
  },

  // ── Andaman and Nicobar Islands ──
  {
    city: "North and Middle Andaman", citySlug: "north-middle-andaman", state: "Andaman and Nicobar Islands",
    localRef1: "Diglipur and Mayabunder tourism belt", localRef2: "Andaman fisheries and coconut trade", localRef3: "Ross and Smith Islands tourism corridor",
    businessProfile: "resorts, dive operators, and fisheries and coconut traders",
    marketContext: "a growing island tourism economy anchored by beach resorts, diving operators, and coconut and fisheries trade",
    competitionNote: "operators here reach far more travellers once they build credible, specific online content instead of relying on walk-in tourism alone"
  },
  {
    city: "Nicobar", citySlug: "nicobar", state: "Andaman and Nicobar Islands",
    localRef1: "Car Nicobar tourism and fisheries belt", localRef2: "Nicobar coconut plantation economy", localRef3: "Campbell Bay trade corridor",
    businessProfile: "fisheries traders, coconut plantation businesses, and small hospitality operators",
    marketContext: "a remote island economy built on fisheries, coconut plantations, and a small but growing tourism trade",
    competitionNote: "Nicobar's traders and hospitality operators can dominate local search results with almost no organised digital competition currently"
  },

  // ── Ladakh ──
  {
    city: "Sham", citySlug: "sham-ladakh", state: "Ladakh",
    localRef1: "Likir-Alchi monastery tourism belt", localRef2: "Sham valley apricot orchard trade", localRef3: "Sham trekking and homestay circuit",
    businessProfile: "homestay operators, trekking agencies, and apricot growers",
    marketContext: "one of Ladakh's most visited monastery and trekking circuits, built on homestay tourism and a traditional apricot economy",
    competitionNote: "Sham's homestays and trekking agencies reach far more national and international travellers once they build credible, specific online content"
  },
  {
    city: "Drass", citySlug: "drass", state: "Ladakh",
    localRef1: "Drass war memorial tourism corridor", localRef2: "Drass valley homestay circuit", localRef3: "Kargil-Srinagar highway trade point",
    businessProfile: "homestays, guest houses, and highway-side trade businesses",
    marketContext: "a high-altitude tourism corridor known for its war memorial and scenic valley, with a small but steady homestay and hospitality trade",
    competitionNote: "Drass's homestays and guest houses can capture seasonal tourist demand with focused local SEO and almost no organised digital competition currently"
  },

  // ── Puducherry ──
  {
    city: "Karaikal", citySlug: "karaikal", state: "Puducherry",
    localRef1: "Karaikal port and industrial belt", localRef2: "Karaikal beach and temple tourism", localRef3: "Karaikal agri-trade corridor",
    businessProfile: "manufacturers, port-linked traders, and hospitality businesses",
    marketContext: "a coastal enclave with a working port, a small industrial base, and steady temple and beach tourism",
    competitionNote: "Karaikal's manufacturers and traders reach far more B2B and consumer buyers once they build credible, specific online content"
  },
  {
    city: "Mahe", citySlug: "mahe", state: "Puducherry",
    localRef1: "Mahe riverside commercial strip", localRef2: "Mahe-Kerala border trade corridor", localRef3: "Mahe beach and heritage tourism",
    businessProfile: "retail traders, hospitality businesses, and small manufacturers",
    marketContext: "a small coastal enclave bordering Kerala, with a retail and trading economy shaped by cross-border commerce",
    competitionNote: "Mahe's traders and hospitality businesses can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Yanam", citySlug: "yanam", state: "Puducherry",
    localRef1: "Yanam riverside industrial belt", localRef2: "Godavari delta agri-trade corridor", localRef3: "Yanam tourism and heritage strip",
    businessProfile: "manufacturers, agri-traders, and hospitality businesses",
    marketContext: "a small coastal enclave inside Andhra Pradesh's Godavari delta, with a growing industrial and agri-trading base",
    competitionNote: "Yanam's manufacturers and traders reach far more buyers once they build credible, specific online content"
  },

  // ── Tripura ──
  {
    city: "Dhalai", citySlug: "dhalai", state: "Tripura",
    localRef1: "Ambassa rubber and bamboo trade belt", localRef2: "Dhalai agri-processing corridor", localRef3: "Longtharai valley tourism trail",
    businessProfile: "rubber and bamboo traders, and agri-processing businesses",
    marketContext: "a rubber, bamboo, and agriculture-driven district with a growing processing and trading economy",
    competitionNote: "Dhalai's traders and processors can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Khowai", citySlug: "khowai", state: "Tripura",
    localRef1: "Khowai rubber plantation belt", localRef2: "Chebri agri-trade corridor", localRef3: "Khowai market town",
    businessProfile: "rubber plantation businesses, agri-traders, and small manufacturers",
    marketContext: "a rubber and agriculture-driven economy with a growing local trading and small manufacturing base",
    competitionNote: "Khowai's businesses reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Sepahijala", citySlug: "sepahijala", state: "Tripura",
    localRef1: "Sepahijala Wildlife Sanctuary tourism belt", localRef2: "Bishalgarh agri-trade corridor", localRef3: "Melaghar market town",
    businessProfile: "tour operators, agri-traders, and small retail businesses",
    marketContext: "home to one of Northeast India's best-known wildlife sanctuaries, alongside a steady agricultural trading economy",
    competitionNote: "Sepahijala's tour operators and traders reach far more visitors and buyers once they build credible, specific online content"
  },

  // ── Kerala ──
  {
    city: "Kottayam", citySlug: "kottayam", state: "Kerala",
    localRef1: "Kottayam rubber and spice trade belt", localRef2: "Kumarakom backwater tourism corridor", localRef3: "Kottayam publishing and education hub",
    businessProfile: "rubber and spice traders, backwater resorts, and publishing and education businesses",
    marketContext: "Kerala's rubber trading hub and home to Kumarakom's backwater tourism, alongside a strong publishing and education sector",
    competitionNote: "Kottayam's businesses compete in one of Kerala's most established commercial districts and need sharp, specific SEO to stand out"
  },
  {
    city: "Idukki", citySlug: "idukki", state: "Kerala",
    localRef1: "Munnar tea plantation tourism belt", localRef2: "Idukki spice and cardamom trade", localRef3: "Thekkady wildlife tourism corridor",
    businessProfile: "resorts, tour operators, and spice and cardamom traders",
    marketContext: "home to Munnar and Thekkady, two of Kerala's biggest hill-station tourism draws, alongside a genuine spice and cardamom economy",
    competitionNote: "Idukki's resorts and traders reach far more national and international travellers once they build credible, specific online content"
  },
  {
    city: "Pathanamthitta", citySlug: "pathanamthitta", state: "Kerala",
    localRef1: "Sabarimala pilgrimage tourism belt", localRef2: "Pathanamthitta rubber trade corridor", localRef3: "Aranmula heritage tourism trail",
    businessProfile: "hotels and pilgrim-service businesses, and rubber traders",
    marketContext: "home to Sabarimala, one of India's most-visited pilgrimage sites, alongside a steady rubber trading economy",
    competitionNote: "Pathanamthitta's hotels and service businesses reach far more pilgrims and travellers once they build credible, specific online content"
  },
  {
    city: "Wayanad", citySlug: "wayanad", state: "Kerala",
    localRef1: "Wayanad hill-station tourism belt", localRef2: "Wayanad coffee and spice plantation trade", localRef3: "Kalpetta homestay and resort corridor",
    businessProfile: "resorts, homestay operators, and coffee and spice plantation traders",
    marketContext: "one of Kerala's most visited hill-station tourism destinations, built on a genuine coffee and spice plantation economy",
    competitionNote: "Wayanad's resorts and traders reach far more national and international travellers once they build credible, specific online content"
  },

  // ── Mizoram ──
  {
    city: "Saiha", citySlug: "saiha", state: "Mizoram",
    localRef1: "Saiha bamboo and handloom trade belt", localRef2: "Phawngpui National Park tourism corridor", localRef3: "Saiha market town",
    businessProfile: "bamboo and handloom traders, and small tourism businesses",
    marketContext: "a bamboo, handloom, and emerging eco-tourism economy anchored by Mizoram's highest peak, Phawngpui",
    competitionNote: "Saiha's traders and tourism businesses can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Lawngtlai", citySlug: "lawngtlai", state: "Mizoram",
    localRef1: "Lawngtlai bamboo and ginger trade belt", localRef2: "Chawngte agri-trade corridor", localRef3: "Lawngtlai market town",
    businessProfile: "bamboo and ginger traders, and small retail businesses",
    marketContext: "a bamboo and ginger cultivation economy with a growing local trading base",
    competitionNote: "Lawngtlai's traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Mamit", citySlug: "mamit", state: "Mizoram",
    localRef1: "Mamit bamboo and oil palm belt", localRef2: "Reiek tourism corridor", localRef3: "Mamit market town",
    businessProfile: "bamboo and oil palm growers, and small retail businesses",
    marketContext: "a bamboo, oil palm, and agriculture-driven district bordering Tripura, with a growing local trading economy",
    competitionNote: "Mamit's growers and traders can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Khawzawl", citySlug: "khawzawl", state: "Mizoram",
    localRef1: "Khawzawl agri-trade belt", localRef2: "Khawzawl handloom and bamboo craft corridor", localRef3: "Khawzawl market town",
    businessProfile: "agri-traders, handloom businesses, and small retail businesses",
    marketContext: "one of Mizoram's newer districts, with a growing agriculture and handloom-based local economy",
    competitionNote: "Khawzawl's businesses reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Hnahthial", citySlug: "hnahthial", state: "Mizoram",
    localRef1: "Hnahthial agri-trade belt", localRef2: "Hnahthial bamboo corridor", localRef3: "Hnahthial market town",
    businessProfile: "agri-traders and small retail businesses",
    marketContext: "one of Mizoram's newer districts, built on agriculture and a small but growing local trading economy",
    competitionNote: "Hnahthial's traders can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Saitual", citySlug: "saitual", state: "Mizoram",
    localRef1: "Saitual agri-trade belt", localRef2: "Saitual handloom corridor", localRef3: "Saitual market town",
    businessProfile: "agri-traders and handloom businesses",
    marketContext: "one of Mizoram's newer districts, with a growing agriculture and handloom-based local economy",
    competitionNote: "Saitual's businesses reach far more regional buyers once they build credible, specific online content"
  },

  // ── Meghalaya ──
  {
    city: "West Khasi Hills", citySlug: "west-khasi-hills", state: "Meghalaya",
    localRef1: "Nongstoin coal and limestone trade belt", localRef2: "West Khasi Hills agri-trade corridor", localRef3: "Nongstoin market town",
    businessProfile: "coal and limestone traders, and agri-traders",
    marketContext: "a mining and agriculture-driven district with a growing local trading economy",
    competitionNote: "West Khasi Hills' traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "South West Khasi Hills", citySlug: "south-west-khasi-hills", state: "Meghalaya",
    localRef1: "Mawkyrwat agri-trade belt", localRef2: "South West Khasi Hills betel nut trade corridor", localRef3: "Mawkyrwat market town",
    businessProfile: "betel nut and agri-traders, and small retail businesses",
    marketContext: "one of Meghalaya's newer districts, built on betel nut cultivation and a small local trading economy",
    competitionNote: "South West Khasi Hills' traders can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Eastern West Khasi Hills", citySlug: "eastern-west-khasi-hills", state: "Meghalaya",
    localRef1: "Mairang agri-trade belt", localRef2: "Eastern West Khasi Hills betel leaf corridor", localRef3: "Mairang market town",
    businessProfile: "betel leaf traders and small retail businesses",
    marketContext: "one of Meghalaya's newest districts, with a growing betel leaf and agri-trading economy",
    competitionNote: "Eastern West Khasi Hills' traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "East Jaintia Hills", citySlug: "east-jaintia-hills", state: "Meghalaya",
    localRef1: "Khliehriat coal and limestone trade belt", localRef2: "East Jaintia Hills cement industry corridor", localRef3: "Khliehriat market town",
    businessProfile: "coal, limestone, and cement industry traders",
    marketContext: "a mining and cement-industry district with a strong B2B trading economy",
    competitionNote: "East Jaintia Hills' traders reach far more B2B buyers once they build credible, specific online content"
  },
  {
    city: "North Garo Hills", citySlug: "north-garo-hills", state: "Meghalaya",
    localRef1: "Resubelpara agri-trade belt", localRef2: "North Garo Hills areca nut corridor", localRef3: "Resubelpara market town",
    businessProfile: "areca nut and agri-traders, and small retail businesses",
    marketContext: "an agriculture-driven district built on areca nut cultivation and a small local trading economy",
    competitionNote: "North Garo Hills' traders can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "South Garo Hills", citySlug: "south-garo-hills", state: "Meghalaya",
    localRef1: "Baghmara agri-trade belt", localRef2: "Nokrek Biosphere tourism corridor", localRef3: "Baghmara market town",
    businessProfile: "agri-traders and small eco-tourism businesses",
    marketContext: "home to the Nokrek Biosphere Reserve, with an agriculture-driven local economy and emerging eco-tourism trade",
    competitionNote: "South Garo Hills' traders and tourism businesses reach far more buyers once they build credible, specific online content"
  },
  {
    city: "South West Garo Hills", citySlug: "south-west-garo-hills", state: "Meghalaya",
    localRef1: "Ampati agri-trade belt", localRef2: "South West Garo Hills areca nut corridor", localRef3: "Ampati market town",
    businessProfile: "areca nut and agri-traders, and small retail businesses",
    marketContext: "one of Meghalaya's newer districts, built on areca nut and agriculture trade",
    competitionNote: "South West Garo Hills' traders reach far more regional buyers once they build credible, specific online content"
  },

  // ── Uttarakhand ──
  {
    city: "Uttarkashi", citySlug: "uttarkashi", state: "Uttarakhand",
    localRef1: "Gangotri-Yamunotri pilgrimage tourism belt", localRef2: "Uttarkashi trekking and adventure corridor", localRef3: "Uttarkashi apple orchard trade",
    businessProfile: "hotels, tour operators, and apple orchard traders",
    marketContext: "home to the Gangotri and Yamunotri pilgrimage circuits, one of Uttarakhand's biggest religious tourism draws, alongside apple orcharding",
    competitionNote: "Uttarkashi's hotels and tour operators reach far more pilgrims and trekkers once they build credible, specific online content"
  },
  {
    city: "Chamoli", citySlug: "chamoli", state: "Uttarakhand",
    localRef1: "Badrinath pilgrimage tourism belt", localRef2: "Valley of Flowers trekking corridor", localRef3: "Auli ski tourism circuit",
    businessProfile: "hotels, tour operators, and adventure tourism businesses",
    marketContext: "home to Badrinath, the Valley of Flowers, and Auli, three of Uttarakhand's biggest tourism draws",
    competitionNote: "Chamoli's hotels and tour operators reach far more national and international travellers once they build credible, specific online content"
  },
  {
    city: "Pauri Garhwal", citySlug: "pauri-garhwal", state: "Uttarakhand",
    localRef1: "Lansdowne hill-station tourism belt", localRef2: "Pauri Garhwal agri-trade corridor", localRef3: "Pauri market town",
    businessProfile: "hotels, homestay operators, and agri-traders",
    marketContext: "home to Lansdowne, a well-known cantonment hill-station, alongside a steady hill-agriculture economy",
    competitionNote: "Pauri Garhwal's hotels and traders reach far more travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Rudraprayag", citySlug: "rudraprayag", state: "Uttarakhand",
    localRef1: "Kedarnath pilgrimage tourism belt", localRef2: "Rudraprayag trekking corridor", localRef3: "Rudraprayag market town",
    businessProfile: "hotels and pilgrim-service businesses",
    marketContext: "home to Kedarnath, one of India's most-visited pilgrimage sites, driving a hotel and pilgrim-services economy",
    competitionNote: "Rudraprayag's hotels and service businesses reach far more pilgrims once they build credible, specific online content"
  },
  {
    city: "Tehri Garhwal", citySlug: "tehri-garhwal", state: "Uttarakhand",
    localRef1: "Tehri Lake tourism and adventure belt", localRef2: "New Tehri commercial corridor", localRef3: "Tehri Garhwal agri-trade zone",
    businessProfile: "resorts, adventure tourism operators, and agri-traders",
    marketContext: "home to Tehri Lake, a major adventure and water-sports tourism draw, alongside a hill-agriculture economy",
    competitionNote: "Tehri Garhwal's resorts and operators reach far more travellers once they build credible, specific online content"
  },
  {
    city: "Pithoragarh", citySlug: "pithoragarh", state: "Uttarakhand",
    localRef1: "Pithoragarh Himalayan tourism belt", localRef2: "Pithoragarh border-trade corridor", localRef3: "Pithoragarh market town",
    businessProfile: "hotels, tour operators, and traders",
    marketContext: "a Himalayan border district with growing trekking tourism and a steady local trading economy",
    competitionNote: "Pithoragarh's hotels and traders reach far more travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Champawat", citySlug: "champawat", state: "Uttarakhand",
    localRef1: "Champawat hill tourism belt", localRef2: "Champawat agri-trade corridor", localRef3: "Champawat market town",
    businessProfile: "hotels, homestay operators, and agri-traders",
    marketContext: "a Himalayan tourism district with a growing homestay economy and steady hill-agriculture trade",
    competitionNote: "Champawat's hotels and traders can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Bageshwar", citySlug: "bageshwar", state: "Uttarakhand",
    localRef1: "Bageshwar temple tourism belt", localRef2: "Kausani hill-station corridor", localRef3: "Bageshwar market town",
    businessProfile: "hotels, homestay operators, and small retail businesses",
    marketContext: "home to well-known temple tourism and the Kausani hill-station corridor nearby, with a growing homestay economy",
    competitionNote: "Bageshwar's hotels and homestays reach far more travellers once they build credible, specific online content"
  },

  // ── Haryana ──
  {
    city: "Ambala", citySlug: "ambala", state: "Haryana",
    localRef1: "Ambala Cantonment commercial belt", localRef2: "Ambala scientific instruments manufacturing hub", localRef3: "Ambala City retail corridor",
    businessProfile: "manufacturers, scientific instrument makers, and retail businesses",
    marketContext: "one of Haryana's oldest industrial cities, known nationally for scientific and surgical instrument manufacturing",
    competitionNote: "Ambala's manufacturers reach far more B2B buyers across India once they build credible, specific online content"
  },
  {
    city: "Panchkula", citySlug: "panchkula", state: "Haryana",
    localRef1: "Panchkula-Chandigarh tri-city corridor", localRef2: "Panchkula IT and corporate office belt", localRef3: "Panchkula retail and real estate strip",
    businessProfile: "IT firms, corporate offices, and real estate businesses",
    marketContext: "part of the Chandigarh tri-city region, with a fast-growing IT, corporate, and real estate economy",
    competitionNote: "Panchkula's businesses compete in one of North India's more affluent tri-city markets and need sharp, specific SEO to stand out"
  },
  {
    city: "Yamunanagar", citySlug: "yamunanagar", state: "Haryana",
    localRef1: "Yamunanagar plywood and paper industry belt", localRef2: "Jagadhri hardware manufacturing corridor", localRef3: "Yamunanagar sugar mill trade zone",
    businessProfile: "plywood, paper, and hardware manufacturers",
    marketContext: "one of North India's biggest plywood and paper manufacturing hubs, with a genuine industrial B2B economy",
    competitionNote: "Yamunanagar's manufacturers reach far more B2B buyers across India once they build credible, specific online content"
  },
  {
    city: "Kurukshetra", citySlug: "kurukshetra", state: "Haryana",
    localRef1: "Kurukshetra pilgrimage tourism belt", localRef2: "Kurukshetra University education hub", localRef3: "Kurukshetra rice trading corridor",
    businessProfile: "hotels and pilgrim-service businesses, education institutes, and rice traders",
    marketContext: "one of India's most significant religious tourism destinations, alongside a strong education sector and rice trading economy",
    competitionNote: "Kurukshetra's hotels and institutes reach far more pilgrims, students, and buyers once they build credible, specific online content"
  },
  {
    city: "Sirsa", citySlug: "sirsa", state: "Haryana",
    localRef1: "Sirsa cotton and mandi trade belt", localRef2: "Sirsa cattle and dairy trade corridor", localRef3: "Sirsa retail strip",
    businessProfile: "cotton traders, dairy businesses, and retail businesses",
    marketContext: "a major cotton and agricultural mandi town near the Punjab and Rajasthan borders",
    competitionNote: "Sirsa's traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Fatehabad", citySlug: "fatehabad", state: "Haryana",
    localRef1: "Fatehabad cotton and grain mandi belt", localRef2: "Fatehabad agri-processing corridor", localRef3: "Fatehabad retail strip",
    businessProfile: "cotton and grain traders, and agri-processing businesses",
    marketContext: "a strong agricultural mandi economy built on cotton, wheat, and mustard trading",
    competitionNote: "Fatehabad's traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Jind", citySlug: "jind", state: "Haryana",
    localRef1: "Jind grain mandi belt", localRef2: "Jind dairy and cattle trade corridor", localRef3: "Jind retail strip",
    businessProfile: "grain traders, dairy businesses, and retail businesses",
    marketContext: "a strong agricultural mandi economy at the centre of Haryana, built on grain and dairy trading",
    competitionNote: "Jind's traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Kaithal", citySlug: "kaithal", state: "Haryana",
    localRef1: "Kaithal rice and grain mandi belt", localRef2: "Kaithal agri-processing corridor", localRef3: "Kaithal retail strip",
    businessProfile: "rice and grain traders, and agri-processing businesses",
    marketContext: "one of Haryana's major rice and grain mandi towns, with a strong agri-trading economy",
    competitionNote: "Kaithal's traders reach far more regional buyers once they build credible, specific online content"
  },

  // ── Himachal Pradesh ──
  {
    city: "Shimla", citySlug: "shimla", state: "Himachal Pradesh",
    localRef1: "Shimla Mall Road tourism belt", localRef2: "Shimla apple orchard trade corridor", localRef3: "Shimla government and corporate office hub",
    businessProfile: "hotels, tour operators, and apple orchard traders",
    marketContext: "Himachal Pradesh's capital and its biggest hill-station tourism destination, alongside a major apple trading economy",
    competitionNote: "Shimla's hotels and traders compete in one of North India's busiest hill-station markets and need sharp, specific SEO to stand out"
  },
  {
    city: "Kangra", citySlug: "kangra", state: "Himachal Pradesh",
    localRef1: "Dharamshala-McLeodganj tourism belt", localRef2: "Kangra tea plantation trade corridor", localRef3: "Palampur tea auction hub",
    businessProfile: "hotels, tour operators, and tea plantation traders",
    marketContext: "home to Dharamshala and McLeodganj, major tourism draws, alongside Palampur's well-known tea trading economy",
    competitionNote: "Kangra's hotels and traders reach far more national and international travellers once they build credible, specific online content"
  },
  {
    city: "Solan", citySlug: "solan", state: "Himachal Pradesh",
    localRef1: "Solan pharmaceutical manufacturing belt", localRef2: "Solan tomato and vegetable trade corridor", localRef3: "Baddi-Barotiwala industrial zone",
    businessProfile: "pharmaceutical manufacturers, industrial suppliers, and vegetable traders",
    marketContext: "home to Baddi-Barotiwala, one of North India's largest pharmaceutical manufacturing hubs, alongside a vegetable trading economy",
    competitionNote: "Solan's manufacturers reach far more B2B buyers across India once they build credible, specific online content"
  },
  {
    city: "Mandi", citySlug: "mandi-hp", state: "Himachal Pradesh",
    localRef1: "Mandi-Prashar Lake tourism belt", localRef2: "Mandi hydropower project corridor", localRef3: "Mandi agri-trade zone",
    businessProfile: "hotels, tour operators, and agri-traders",
    marketContext: "a growing tourism destination around Prashar Lake, alongside major hydropower projects and a hill-agriculture economy",
    competitionNote: "Mandi's hotels and traders reach far more travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Una", citySlug: "una", state: "Himachal Pradesh",
    localRef1: "Una industrial estate belt", localRef2: "Una pharmaceutical and engineering manufacturing corridor", localRef3: "Una retail strip",
    businessProfile: "pharmaceutical, engineering, and light manufacturers",
    marketContext: "a growing industrial estate economy near the Punjab border, with a genuine manufacturing B2B base",
    competitionNote: "Una's manufacturers reach far more B2B buyers once they build credible, specific online content"
  },
  {
    city: "Bilaspur", citySlug: "bilaspur-hp", state: "Himachal Pradesh",
    localRef1: "Bilaspur Gobind Sagar Lake tourism belt", localRef2: "Bilaspur AIIMS healthcare corridor", localRef3: "Bilaspur agri-trade zone",
    businessProfile: "hotels, healthcare-linked businesses, and agri-traders",
    marketContext: "home to Gobind Sagar Lake tourism and a new AIIMS campus driving healthcare-linked local business",
    competitionNote: "Bilaspur's hotels and businesses reach far more visitors and patients once they build credible, specific online content"
  },
  {
    city: "Hamirpur", citySlug: "hamirpur-hp", state: "Himachal Pradesh",
    localRef1: "Hamirpur education institute belt", localRef2: "Hamirpur agri-trade corridor", localRef3: "Hamirpur retail strip",
    businessProfile: "education institutes, agri-traders, and retail businesses",
    marketContext: "a district known for a strong concentration of schools and colleges, alongside a hill-agriculture trading economy",
    competitionNote: "Hamirpur's institutes and traders reach far more students and buyers once they build credible, specific online content"
  },
  {
    city: "Chamba", citySlug: "chamba", state: "Himachal Pradesh",
    localRef1: "Chamba-Khajjiar tourism belt", localRef2: "Chamba handicraft trade corridor", localRef3: "Dalhousie hill-station tourism circuit",
    businessProfile: "hotels, tour operators, and handicraft traders",
    marketContext: "home to Khajjiar and Dalhousie, well-known hill-station tourism destinations, alongside a traditional handicraft trade",
    competitionNote: "Chamba's hotels and traders reach far more national and international travellers once they build credible, specific online content"
  },
  {
    city: "Sirmaur", citySlug: "sirmaur", state: "Himachal Pradesh",
    localRef1: "Nahan-Renuka Lake tourism belt", localRef2: "Sirmaur pharmaceutical and industrial corridor", localRef3: "Paonta Sahib industrial zone",
    businessProfile: "hotels, tour operators, and pharmaceutical and industrial manufacturers",
    marketContext: "home to Renuka Lake tourism and Paonta Sahib's growing pharmaceutical and industrial manufacturing base",
    competitionNote: "Sirmaur's hotels and manufacturers reach far more visitors and B2B buyers once they build credible, specific online content"
  },
  {
    city: "Kinnaur", citySlug: "kinnaur", state: "Himachal Pradesh",
    localRef1: "Kalpa-Sangla valley tourism belt", localRef2: "Kinnaur apple and dry fruit trade corridor", localRef3: "Kinnaur trekking circuit",
    businessProfile: "hotels, homestay operators, and apple and dry fruit traders",
    marketContext: "a high-Himalayan tourism district known for the Kalpa and Sangla valleys, alongside a premium apple and dry fruit trading economy",
    competitionNote: "Kinnaur's homestays and traders reach far more travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Lahaul and Spiti", citySlug: "lahaul-spiti", state: "Himachal Pradesh",
    localRef1: "Spiti valley trekking tourism belt", localRef2: "Lahaul green pea and potato trade corridor", localRef3: "Kaza homestay circuit",
    businessProfile: "homestay operators, trekking agencies, and green pea and potato traders",
    marketContext: "one of the Himalayas' most sought-after remote tourism destinations, alongside a niche green pea and potato trading economy",
    competitionNote: "Lahaul and Spiti's homestays and agencies reach far more national and international travellers once they build credible, specific online content"
  },

  // ── Chhattisgarh ──
  {
    city: "Bijapur", citySlug: "bijapur-chhattisgarh", state: "Chhattisgarh",
    localRef1: "Bijapur tendu leaf and forest produce trade", localRef2: "Bijapur agri-trade corridor", localRef3: "Bijapur market town",
    businessProfile: "forest produce traders and agri-traders",
    marketContext: "a forest-produce and agriculture-driven local economy",
    competitionNote: "Bijapur's traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Narayanpur", citySlug: "narayanpur", state: "Chhattisgarh",
    localRef1: "Narayanpur tendu leaf and forest produce trade", localRef2: "Narayanpur handicraft corridor", localRef3: "Narayanpur market town",
    businessProfile: "forest produce traders and handicraft businesses",
    marketContext: "a forest-produce and traditional handicraft-driven local economy",
    competitionNote: "Narayanpur's traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Sukma", citySlug: "sukma", state: "Chhattisgarh",
    localRef1: "Sukma tendu leaf and forest produce trade", localRef2: "Sukma agri-trade corridor", localRef3: "Sukma market town",
    businessProfile: "forest produce traders and agri-traders",
    marketContext: "a forest-produce and agriculture-driven local economy",
    competitionNote: "Sukma's traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Gaurela-Pendra-Marwahi", citySlug: "gaurela-pendra-marwahi", state: "Chhattisgarh",
    localRef1: "Pendra Road agri-trade belt", localRef2: "Marwahi forest produce corridor", localRef3: "Gaurela market town",
    businessProfile: "agri-traders and forest produce traders",
    marketContext: "one of Chhattisgarh's newer districts, built on agriculture and forest-produce trade",
    competitionNote: "Gaurela-Pendra-Marwahi's traders can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Manendragarh-Chirmiri-Bharatpur", citySlug: "manendragarh-chirmiri-bharatpur", state: "Chhattisgarh",
    localRef1: "Chirmiri coal trade belt", localRef2: "Manendragarh industrial corridor", localRef3: "Bharatpur agri-trade zone",
    businessProfile: "coal traders, industrial suppliers, and agri-traders",
    marketContext: "a coal-mining and industrial district with a strong B2B trading economy",
    competitionNote: "this district's traders reach far more B2B buyers once they build credible, specific online content"
  },
  {
    city: "Mohla-Manpur-Ambagarh Chowki", citySlug: "mohla-manpur-ambagarh-chowki", state: "Chhattisgarh",
    localRef1: "Mohla agri-trade belt", localRef2: "Manpur forest produce corridor", localRef3: "Ambagarh Chowki market town",
    businessProfile: "agri-traders and forest produce traders",
    marketContext: "one of Chhattisgarh's newest districts, built on agriculture and forest-produce trade",
    competitionNote: "traders here can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Sarangarh-Bilaigarh", citySlug: "sarangarh-bilaigarh", state: "Chhattisgarh",
    localRef1: "Sarangarh handloom and textile belt", localRef2: "Bilaigarh agri-trade corridor", localRef3: "Sarangarh market town",
    businessProfile: "handloom traders and agri-traders",
    marketContext: "one of Chhattisgarh's newer districts, known for handloom weaving alongside an agricultural trading economy",
    competitionNote: "traders here reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Khairagarh-Chhuikhadan-Gandai", citySlug: "khairagarh-chhuikhadan-gandai", state: "Chhattisgarh",
    localRef1: "Khairagarh music and arts education belt", localRef2: "Chhuikhadan agri-trade corridor", localRef3: "Gandai market town",
    businessProfile: "education institutes and agri-traders",
    marketContext: "home to a well-known music and fine arts university, alongside an agricultural trading economy",
    competitionNote: "institutes and traders here reach far more students and buyers once they build credible, specific online content"
  },
  {
    city: "Shakti", citySlug: "shakti", state: "Chhattisgarh",
    localRef1: "Shakti grain mandi belt", localRef2: "Shakti agri-trade corridor", localRef3: "Shakti market town",
    businessProfile: "grain traders and agri-traders",
    marketContext: "one of Chhattisgarh's newest districts, built around a grain mandi and agricultural trading economy",
    competitionNote: "traders here can dominate local search results with almost no organised digital competition currently"
  },

  // ── Assam ──
  {
    city: "Kamrup", citySlug: "kamrup-rural", state: "Assam",
    localRef1: "Rangia agri-trade belt", localRef2: "Kamrup rural industrial corridor", localRef3: "Boko market town",
    businessProfile: "agri-traders and small manufacturers",
    marketContext: "a rural agriculture and small-industry economy on the outskirts of Guwahati",
    competitionNote: "traders and manufacturers here reach far more buyers once they build credible, specific online content"
  },
  {
    city: "Darrang", citySlug: "darrang", state: "Assam",
    localRef1: "Mangaldai agri-trade belt", localRef2: "Darrang jute and rice trade corridor", localRef3: "Mangaldai market town",
    businessProfile: "jute and rice traders, and agri-traders",
    marketContext: "a jute and rice trading economy in central Assam",
    competitionNote: "Darrang's traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Chirang", citySlug: "chirang", state: "Assam",
    localRef1: "Kajalgaon agri-trade belt", localRef2: "Chirang tea garden corridor", localRef3: "Chirang market town",
    businessProfile: "tea garden businesses and agri-traders",
    marketContext: "a tea-garden and agriculture-driven district in the Bodoland region",
    competitionNote: "traders here reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Dima Hasao", citySlug: "dima-hasao", state: "Assam",
    localRef1: "Haflong hill-station tourism belt", localRef2: "Dima Hasao orange orchard trade corridor", localRef3: "Haflong market town",
    businessProfile: "hotels, tour operators, and orange orchard traders",
    marketContext: "Assam's only hill district, built on tourism around Haflong and a genuine orange-growing economy",
    competitionNote: "Dima Hasao's hotels and traders reach far more travellers and buyers once they build credible, specific online content"
  },
  {
    city: "Hojai", citySlug: "hojai", state: "Assam",
    localRef1: "Hojai trade and commerce belt", localRef2: "Hojai agri-processing corridor", localRef3: "Hojai retail strip",
    businessProfile: "traders, agri-processors, and retail businesses",
    marketContext: "a growing trading and commerce hub in central Assam",
    competitionNote: "Hojai's traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Karbi Anglong", citySlug: "karbi-anglong", state: "Assam",
    localRef1: "Diphu agri-trade belt", localRef2: "Karbi Anglong ginger and orange trade corridor", localRef3: "Diphu market town",
    businessProfile: "ginger and orange traders, and agri-traders",
    marketContext: "Assam's largest district by area, with a ginger, orange, and agriculture-driven trading economy",
    competitionNote: "Karbi Anglong's traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "West Karbi Anglong", citySlug: "west-karbi-anglong", state: "Assam",
    localRef1: "Hamren agri-trade belt", localRef2: "West Karbi Anglong forest produce corridor", localRef3: "Hamren market town",
    businessProfile: "forest produce traders and agri-traders",
    marketContext: "a forest-produce and agriculture-driven district carved out of Karbi Anglong",
    competitionNote: "traders here can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "South Salmara-Mankachar", citySlug: "south-salmara-mankachar", state: "Assam",
    localRef1: "Mankachar riverine trade belt", localRef2: "South Salmara agri-trade corridor", localRef3: "Hatsingimari market town",
    businessProfile: "agri-traders and riverine trade businesses",
    marketContext: "a riverine border district with an agriculture-driven local trading economy",
    competitionNote: "traders here reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Bajali", citySlug: "bajali", state: "Assam",
    localRef1: "Pathsala agri-trade belt", localRef2: "Bajali handloom corridor", localRef3: "Pathsala market town",
    businessProfile: "handloom traders and agri-traders",
    marketContext: "one of Assam's newest districts, known for handloom weaving alongside an agricultural trading economy",
    competitionNote: "traders here can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Tamulpur", citySlug: "tamulpur", state: "Assam",
    localRef1: "Tamulpur agri-trade belt", localRef2: "Tamulpur tea garden corridor", localRef3: "Tamulpur market town",
    businessProfile: "tea garden businesses and agri-traders",
    marketContext: "one of Assam's newest districts, built on tea gardens and agricultural trade in the Bodoland region",
    competitionNote: "traders here reach far more regional buyers once they build credible, specific online content"
  },

  // ── Manipur ──
  {
    city: "Imphal East", citySlug: "imphal-east", state: "Manipur",
    localRef1: "Imphal East commercial and market belt", localRef2: "Porompat industrial corridor", localRef3: "Imphal East retail strip",
    businessProfile: "retail traders, small manufacturers, and service businesses",
    marketContext: "part of Manipur's core commercial and retail economy around the state capital",
    competitionNote: "Imphal East's businesses compete in one of Manipur's busiest commercial markets and need sharp, specific SEO to stand out"
  },
  {
    city: "Thoubal", citySlug: "thoubal-district", state: "Manipur",
    localRef1: "Thoubal agri-trade belt", localRef2: "Thoubal handloom corridor", localRef3: "Thoubal market town",
    businessProfile: "handloom traders and agri-traders",
    marketContext: "a handloom and agriculture-driven trading economy east of Imphal",
    competitionNote: "traders here reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Kakching", citySlug: "kakching-district", state: "Manipur",
    localRef1: "Kakching rice and agri-trade belt", localRef2: "Kakching handloom corridor", localRef3: "Kakching market town",
    businessProfile: "rice traders, handloom businesses, and agri-traders",
    marketContext: "known as Manipur's rice bowl, with a strong agricultural and handloom trading economy",
    competitionNote: "Kakching's traders reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Jiribam", citySlug: "jiribam", state: "Manipur",
    localRef1: "Jiribam riverine trade belt", localRef2: "Jiribam agri-trade corridor", localRef3: "Jiribam market town",
    businessProfile: "agri-traders and small retail businesses",
    marketContext: "a border trading town with an agriculture-driven local economy",
    competitionNote: "traders here can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Tengnoupal", citySlug: "tengnoupal", state: "Manipur",
    localRef1: "Moreh border trade belt", localRef2: "Tengnoupal agri-trade corridor", localRef3: "Tengnoupal market town",
    businessProfile: "border traders and agri-traders",
    marketContext: "home to Moreh, a key India-Myanmar border trade town, alongside an agricultural trading economy",
    competitionNote: "traders here reach far more regional and cross-border buyers once they build credible, specific online content"
  },
  {
    city: "Chandel", citySlug: "chandel", state: "Manipur",
    localRef1: "Chandel agri-trade belt", localRef2: "Chandel forest produce corridor", localRef3: "Chandel market town",
    businessProfile: "agri-traders and forest produce traders",
    marketContext: "a forest-produce and agriculture-driven local economy",
    competitionNote: "traders here reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Churachandpur", citySlug: "churachandpur", state: "Manipur",
    localRef1: "Churachandpur agri-trade belt", localRef2: "Churachandpur handicraft corridor", localRef3: "Churachandpur market town",
    businessProfile: "agri-traders and handicraft businesses",
    marketContext: "an agriculture and handicraft-driven local trading economy in southern Manipur",
    competitionNote: "traders here can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Kangpokpi", citySlug: "kangpokpi", state: "Manipur",
    localRef1: "Kangpokpi agri-trade belt", localRef2: "Kangpokpi orchard corridor", localRef3: "Kangpokpi market town",
    businessProfile: "orchard growers and agri-traders",
    marketContext: "an orchard and agriculture-driven local trading economy north of Imphal",
    competitionNote: "traders here reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Senapati", citySlug: "senapati", state: "Manipur",
    localRef1: "Senapati agri-trade belt", localRef2: "Senapati orchard corridor", localRef3: "Senapati market town",
    businessProfile: "orchard growers and agri-traders",
    marketContext: "an orchard and agriculture-driven local trading economy in northern Manipur",
    competitionNote: "traders here can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Tamenglong", citySlug: "tamenglong", state: "Manipur",
    localRef1: "Tamenglong agri-trade belt", localRef2: "Tamenglong orange orchard corridor", localRef3: "Tamenglong market town",
    businessProfile: "orange orchard growers and agri-traders",
    marketContext: "an orange-growing and agriculture-driven local trading economy",
    competitionNote: "traders here reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Noney", citySlug: "noney", state: "Manipur",
    localRef1: "Noney agri-trade belt", localRef2: "Noney infrastructure corridor", localRef3: "Noney market town",
    businessProfile: "agri-traders and small retail businesses",
    marketContext: "one of Manipur's newer districts, with a growing agriculture-driven local economy",
    competitionNote: "traders here can dominate local search results with almost no organised digital competition currently"
  },
  {
    city: "Pherzawl", citySlug: "pherzawl", state: "Manipur",
    localRef1: "Pherzawl agri-trade belt", localRef2: "Pherzawl bamboo corridor", localRef3: "Pherzawl market town",
    businessProfile: "bamboo traders and agri-traders",
    marketContext: "one of Manipur's newer districts, built on bamboo and agriculture trade",
    competitionNote: "traders here reach far more regional buyers once they build credible, specific online content"
  },
  {
    city: "Kamjong", citySlug: "kamjong", state: "Manipur",
    localRef1: "Kamjong agri-trade belt", localRef2: "Kamjong forest produce corridor", localRef3: "Kamjong market town",
    businessProfile: "forest produce traders and agri-traders",
    marketContext: "one of Manipur's newer districts, with a forest-produce and agriculture-driven local economy",
    competitionNote: "traders here can dominate local search results with almost no organised digital competition currently"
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
    what: "website design and development on Shopify, WordPress, or custom React/Next.js code",
    benefit: "get a fast, conversion-optimised website built on the right platform, ranking on Google and showing up in AI answers on ChatGPT, Perplexity, and Google AI Overviews",
    outcome: "a high-performance website that turns visitors into paying customers and stays visible across traditional search and AI search alike",
    approach: "custom website design, Shopify and WordPress builds, custom coding in React and Next.js, mobile-first development, and full-spectrum SEO covering technical SEO, on-page SEO, AEO (answer engine optimisation), GEO (generative engine optimisation), and LLM visibility so your site gets cited by AI assistants",
    audience: "businesses needing a new website, a Shopify or WordPress store, a custom React/Next.js build, a redesign, or a full e-commerce store"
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
  {
    name: "Meta Ads Agency", shortName: "Meta Ads", slug: "meta-ads-agency", titleKeyword: "Meta Ads Agency",
    what: "Meta Ads management across Facebook and Instagram",
    benefit: "reach highly targeted audiences and drive sales through Facebook and Instagram ad campaigns",
    outcome: "cost-efficient leads and sales from precisely targeted Meta Ads campaigns",
    approach: "audience research, creative ad design, Meta Pixel and Conversions API setup, A/B testing, and continuous optimisation",
    audience: "D2C brands, e-commerce stores, and local businesses wanting to scale on Facebook and Instagram"
  },
  {
    name: "Marketing Automation", shortName: "Automation", slug: "automation-agency", titleKeyword: "Automation Agency",
    what: "AI-powered marketing and business automation",
    benefit: "save hours every week with automated lead follow-up, CRM workflows, and WhatsApp and email sequences",
    outcome: "an automated system that captures, nurtures, and converts leads without manual work",
    approach: "n8n and Zapier workflow automation, AI chatbot and CRM integration, WhatsApp automation, and Zoho/Salesforce setup",
    audience: "businesses drowning in manual follow-ups and repetitive admin work"
  },
  {
    name: "Graphic Design", shortName: "Graphic Design", slug: "graphic-design-agency", titleKeyword: "Graphic Design Agency",
    what: "graphic design and visual branding, including AI-assisted image graphics",
    benefit: "get scroll-stopping social creatives, logos, and brand visuals that make your business look credible",
    outcome: "a consistent, professional visual identity across every platform",
    approach: "logo and brand identity design, social media creatives, packaging design, and AI-assisted image graphics",
    audience: "brands that need consistent, professional visuals for ads, social media, and packaging"
  },
  {
    name: "AI Reels & Video Editing", shortName: "AI Reels", slug: "ai-reels-video-editing", titleKeyword: "AI Reels & Video Editing",
    what: "AI reels, short-form video editing, and content production",
    benefit: "publish scroll-stopping Instagram and YouTube Shorts reels that build brand reach fast",
    outcome: "a steady pipeline of high-retention reels and short videos without an in-house video team",
    approach: "AI-assisted reel generation, short-form video editing, motion graphics, captions, and trend-based content strategy",
    audience: "brands and creators who need consistent short-form video content but lack an in-house editing team"
  },
];

// citySlugs in the Noida micro-market (used only to tag these pages "Delhi NCR"
// in app/[location-service]/page.tsx - every location gets all 9 services above).
export const NOIDA_AREA_CITY_SLUGS = new Set([
  "noida", "greater-noida", "noida-extension",
  "sector-18-noida", "sector-62-noida", "sector-63-noida", "sector-132-noida",
  "sector-16-noida", "sector-137-noida", "sector-150-noida", "sector-76-noida",
  "sector-78-noida", "sector-50-noida", "sector-44-noida", "sector-27-noida",
  "sector-15-noida", "sector-34-noida", "sector-143-noida", "sector-104-noida",
  "sector-12-noida", "sector-1-noida", "sector-71-noida",
]);

// ─── Build all page configs ───────────────────────────────────────────────────
const SITE_URL = "https://www.mayankdigitallabs.in";

// Slugs covered by a dedicated page, so the template must not generate them
// (avoids two pages competing for the same keyword). The two non-matching
// slugs are 301-redirected in next.config.ts.
const DEDICATED_PAGE_SLUGS = new Set([
  "seo-agency-gurugram",        // app/seo-agency-gurugram
  "digital-marketing-gurugram", // → /digital-marketing-agency-gurugram
  "google-ads-gurugram",        // → /google-ads-agency-gurugram
]);

// A handful of city names exist in more than one state (Pratapgarh in
// Rajasthan/UP, Balrampur in Chhattisgarh/UP, Hamirpur in UP/Himachal
// Pradesh). Without disambiguation, both pages got an identical metaTitle
// and H1 ("SEO Agency in Pratapgarh" x2), which Google treats as duplicate
// title tags across two different URLs. Append the state to the display
// name for just these cities so every title/H1 stays unique.
const CITY_NAME_COUNTS = new Map<string, number>();
for (const loc of locations) {
  CITY_NAME_COUNTS.set(loc.city, (CITY_NAME_COUNTS.get(loc.city) ?? 0) + 1);
}
function disambiguatedCityName(loc: LocationData): string {
  return (CITY_NAME_COUNTS.get(loc.city) ?? 0) > 1 ? `${loc.city}, ${loc.state}` : loc.city;
}

function buildPage(loc: LocationData, svc: ServiceData): LocationPageConfig | null {
  const slug = `${svc.slug}-${loc.citySlug}`;
  if (DEDICATED_PAGE_SLUGS.has(slug)) return null;
  const displayCity = disambiguatedCityName(loc);
  return {
    slug,
    metaTitle:   `${svc.titleKeyword} in ${displayCity}`,
    metaDesc:    buildMetaDesc(loc, svc, displayCity),
    h1:          `${svc.titleKeyword} in ${displayCity}`,
    heroSubtext: `Trusted by ${loc.businessProfile} across ${loc.localRef1} and ${loc.localRef2}. Results-driven ${svc.what} built for ${loc.city}'s competitive market.`,
    canonicalUrl: `${SITE_URL}/${slug}`,
    location:    loc,
    service:     svc,
  };
}

export const locationPages: LocationPageConfig[] = locations.flatMap(loc =>
  locationServices.flatMap(svc => buildPage(loc, svc) ?? [])
);

// Builds a 150-158 char description for every city, whatever the city name length.
// Each service has a lead sentence plus optional extras; the first combination that
// lands inside 150-158 chars wins. Rule: CLAUDE.md META DESCRIPTION RULES.
function buildMetaDesc(loc: LocationData, svc: ServiceData, displayCity: string): string {
  const c = displayCity;
  const lead: Record<string, string> = {
    'seo-agency':             `SEO agency in ${c} for local SEO, technical SEO, AEO and GEO that gets your business ranked on Google and cited in AI answers.`,
    'web-developer':          `Website development company in ${c} building Shopify, WordPress and custom Next.js sites with SEO, AEO and GEO built in.`,
    'digital-marketing':      `Digital marketing agency in ${c} for SEO, Google Ads, Meta Ads and social media that turns local searches into real leads.`,
    'google-ads':             `Google Ads agency in ${c} running PPC campaigns that bring qualified leads, with expert setup, bid management and clear reports.`,
    'social-media-agency':    `Social media agency in ${c} for Instagram, Facebook and LinkedIn marketing that grows your brand, engagement and leads.`,
    'meta-ads-agency':        `Meta Ads agency in ${c} running Facebook and Instagram campaigns with precise targeting, tested creatives and real ROAS.`,
    'automation-agency':      `Marketing automation agency in ${c} for n8n, AI chatbots, CRM and WhatsApp automation that saves your team hours each week.`,
    'graphic-design-agency':  `Graphic design agency in ${c} for logos, social creatives and AI-assisted graphics that keep your brand consistent everywhere.`,
    'ai-reels-video-editing': `AI reels and video editing in ${c}: scroll-stopping Instagram Reels and YouTube Shorts, edited fast for steady reach.`,
  };
  const base = lead[svc.slug] ?? `${svc.name} in ${c} for ${loc.businessProfile} across ${loc.localRef1}.`;
  const extras = [
    " Book a free strategy call today.", " Get a free consultation today.", " Book a free call today.",
    " Free consultation.", " Get a free quote.", " Free strategy call.", " Free call.", " Call us today.",
    " Free consultation today.", " Talk to us today.", " Book today.", " Get started.", " Free audit.", " Free quote.",
  ];
  const fits = (s: string) => s.length >= 150 && s.length <= 158;
  if (fits(base)) return base;
  if (base.length >= 144 && base.length < 150) return base.replace(/\.$/, ". Free.");
  for (const e of extras) if (fits(base + e)) return base + e;
  for (const a of extras) for (const b of extras) if (a !== b && fits(base + a + b)) return base + a + b;
  // Long city names: drop the trailing clause after the last comma-free break
  const short = base.replace(/ (that|with|for) [^.]*\.$/, ".");
  for (const e of ["", ...extras]) if (fits(short + e)) return short + e;
  return base.length > 158 ? base.slice(0, 155).replace(/\s+\S*$/, "") + "." : base;
}

/** Quick lookup: find a page by slug */
export function getLocationPage(slug: string): LocationPageConfig | undefined {
  return locationPages.find(p => p.slug === slug);
}
