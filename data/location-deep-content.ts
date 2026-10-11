/**
 * Location Landing Pages - Hand-written content per city × service
 *
 * Pages listed here replace the shared template body (Quick answer, Solution
 * paragraphs and the first FAQs) with copy written for that exact city and
 * service, so they don't read as a city-name swap of each other.
 *
 * Rules: real, checkable local facts only. No invented client names, stats,
 * ratings or prices. No em dashes.
 *
 * Used by: app/[location-service]/page.tsx
 */

export interface DeepContent {
  quickAnswer: string;
  heading:     string;
  paragraphs:  string[];
  faqs:        Array<{ q: string; a: string }>;
}

export const deepContent: Record<string, DeepContent> = {
  // ─── Gurugram (office: Sector 39) ───────────────────────────────────────────
  "web-developer-gurugram": {
    quickAnswer: "Mayank Digital Labs builds Shopify, WordPress and custom Next.js websites for Gurugram businesses from our office in Sector 39. Most Gurugram projects are B2B service sites for companies around Cyber City and Udyog Vihar, real estate project sites on Golf Course Extension Road, and D2C stores, each built with technical SEO from day one.",
    heading: "Websites Built for How Gurugram Buys",
    paragraphs: [
      "A website in Gurugram usually has to do one of three very different jobs. For a B2B or IT services firm around Cyber City and Udyog Vihar, the site is read by a procurement team that is comparing four or five vendors, so it needs case studies, clear service pages and fast answers to compliance and pricing questions. For a real estate project on Golf Course Extension Road or Dwarka Expressway, the site is a lead machine that lives or dies on RERA details, floor plans, location maps and a form that works on a phone. For a D2C brand, it is a Shopify store where checkout speed and payment options decide the conversion rate.",
      "We pick the stack around that job, not the other way round. Shopify for stores that need inventory, COD and Indian payment gateways without custom code. WordPress when your marketing team wants to publish pages and blogs themselves. Custom React and Next.js when the site has to load in under two seconds on mobile data or plug into a CRM, a property inventory or a booking system.",
      "Because we are based in Sector 39, Gurugram clients can sit with us for the discovery workshop and the design review instead of doing everything over email. Every build ships with schema markup, clean URL structure, Core Web Vitals checks and Google Search Console set up, so the site is ready for SEO and AI search engines on the day it goes live.",
    ],
    faqs: [
      { q: "Can I meet your web team in person in Gurugram?", a: "Yes. Our office is at Sector 39 near Kanhai More, Gurugram. Most Gurugram clients come in for the first discovery workshop and the design review, and the rest of the project runs on WhatsApp, calls and shared staging links." },
      { q: "Do you build RERA-compliant real estate websites in Gurugram?", a: "Yes. For Haryana projects we add the HRERA registration number, project details and disclaimers the way the regulator expects, along with floor plans, location maps and lead forms that push enquiries straight into your CRM or WhatsApp." },
      { q: "Which platform is best for a Gurugram B2B company website?", a: "For most B2B and IT services firms we recommend WordPress or Next.js. WordPress suits teams that publish content often. Next.js suits companies that need top page speed, custom integrations or a site that has to scale across several service lines and locations." },
    ],
  },

  "social-media-agency-gurugram": {
    quickAnswer: "Mayank Digital Labs manages Instagram, LinkedIn and Facebook for Gurugram businesses from Sector 39. Gurugram social media work splits two ways: LinkedIn-led thought leadership for B2B firms and startups in Cyber City and Udyog Vihar, and Instagram-led content for restaurants, salons, gyms and D2C brands around Sector 29, Galleria and Golf Course Road.",
    heading: "Social Media for Gurugram's Two Very Different Audiences",
    paragraphs: [
      "Gurugram has two social media markets living in the same city. One is the corporate crowd in Cyber City, Udyog Vihar and the offices along Golf Course Road, who are on LinkedIn during the working day and decide which agency, SaaS tool or consultant to shortlist based on what founders and teams post there. The other is the consumer crowd that discovers restaurants in Sector 29 and Cyber Hub, salons and gyms near Galleria Market, and weekend plans on Instagram reels.",
      "For B2B clients we build a LinkedIn plan around the founder and the company page together: point-of-view posts, short case breakdowns, hiring and culture content, and carousels that explain the product without sounding like an ad. For consumer brands we plan Instagram around reels, collaborations with local creators, offers that are timed to Gurugram's weekend and festive footfall, and a profile grid that makes someone want to visit.",
      "Every month you get a content calendar for approval before anything goes live, and a report that tracks enquiries, profile visits and DMs, not just likes. Shoots can happen at your office or outlet since we are in the same city.",
    ],
    faqs: [
      { q: "Should a Gurugram B2B company focus on LinkedIn or Instagram?", a: "For most B2B companies in Gurugram, LinkedIn brings the enquiries and Instagram supports hiring and brand. We usually run LinkedIn as the main channel with two to three posts a week, and a lighter Instagram presence for culture and employer branding." },
      { q: "Can you shoot content at our Gurugram outlet or office?", a: "Yes. Because we are based in Sector 39, we can plan shoot days at your office, restaurant, clinic or store anywhere in Gurugram and turn one shoot into a month of reels, stories and posts." },
      { q: "Do you work with local Gurugram influencers?", a: "We can plan and manage collaborations with Gurugram food, lifestyle and fitness creators when it fits the brand. We shortlist creators on real engagement and audience location, not follower count alone." },
    ],
  },

  "meta-ads-agency-gurugram": {
    quickAnswer: "Mayank Digital Labs runs Facebook and Instagram ad campaigns for Gurugram businesses, with most budgets going to real estate lead generation on Golf Course Extension and Dwarka Expressway, D2C brands selling across India, and local businesses such as clinics, salons and restaurants. Campaigns are set up with Meta Pixel and Conversions API from day one.",
    heading: "Meta Ads Built Around Gurugram's Biggest Ad Spenders",
    paragraphs: [
      "In Gurugram, Meta Ads are dominated by one category: real estate. New launches on Golf Course Extension Road, Dwarka Expressway and Sohna Road compete for the same buyers, which pushes up cost per lead and floods Instant Forms with fake numbers. For property clients we focus on lead quality: higher-intent forms, WhatsApp click-to-chat ads, call verification and CRM sync, so the sales team spends its time on buyers who can actually visit the site office.",
      "D2C brands headquartered in Gurugram usually sell nationally, so their campaigns are built around catalogue ads, creative testing and Advantage+ shopping campaigns, with Gurugram only being where the team sits. Local businesses such as clinics, salons, gyms and restaurants need the opposite: a tight radius around the outlet, offers that fit local footfall, and ads that drive calls, directions or WhatsApp messages.",
      "In every case we set up Meta Pixel and the Conversions API properly, so Meta optimises for real leads and purchases instead of cheap clicks. You see spend, leads, cost per lead and return on ad spend every month in plain language.",
    ],
    faqs: [
      { q: "How do you reduce fake leads from Meta Ads for Gurugram real estate projects?", a: "We use higher-intent Instant Forms with qualifying questions, WhatsApp click-to-chat ads, OTP or call verification where possible, and CRM sync so junk leads are flagged quickly and the campaign is trained on genuine site-visit leads." },
      { q: "Can you target only specific Gurugram sectors with Meta Ads?", a: "Yes. Meta allows pin-drop targeting with a radius, so for local businesses we can target a few kilometres around your outlet or specific sectors instead of the whole city." },
      { q: "Do you run Meta Ads for D2C brands based in Gurugram but selling across India?", a: "Yes. For national D2C brands we build catalogue and Advantage+ shopping campaigns with structured creative testing, and track purchases through Pixel and the Conversions API." },
    ],
  },

  "automation-agency-gurugram": {
    quickAnswer: "Mayank Digital Labs builds n8n, WhatsApp, CRM and AI chatbot automations for Gurugram businesses. The most common Gurugram projects are lead routing for real estate and B2B sales teams, WhatsApp follow-up sequences, Zoho or HubSpot CRM setup, and AI chatbots that qualify enquiries before a salesperson calls back.",
    heading: "Automation for Gurugram Sales and Operations Teams",
    paragraphs: [
      "A lot of Gurugram businesses already get leads. The problem is what happens next: enquiries from the website, Meta forms, 99acres or MagicBricks, IndiaMART and WhatsApp land in different inboxes, and nobody calls back within the first ten minutes. For real estate channel partners and developers, B2B service firms and training institutes, that delay is where most deals are lost.",
      "We map your current lead flow first, then automate the boring parts. A typical Gurugram setup pulls leads from every source into one CRM such as Zoho, HubSpot or a Google Sheet, assigns them to the right salesperson by project or location, sends an instant WhatsApp reply with a brochure or price sheet, and creates a follow-up task if nobody responds. We build most of this in n8n so you own the workflows and are not locked into per-task pricing.",
      "Where it helps, we add an AI chatbot on the website or WhatsApp that answers common questions, collects budget and timeline, and books a call or site visit. Judgment calls stay with your team. The automation just makes sure no lead goes cold.",
    ],
    faqs: [
      { q: "Can you pull leads from 99acres, MagicBricks and Meta into one CRM for a Gurugram real estate team?", a: "Yes. We connect the lead sources you use, including property portals, Meta lead forms, Google Ads and website forms, into one CRM or sheet, with automatic assignment and WhatsApp follow-up." },
      { q: "Why do you use n8n instead of Zapier?", a: "n8n can be self-hosted, has no per-task pricing and handles complex workflows well, so running costs stay low as lead volume grows. We still use Zapier or Make when a client already depends on them." },
      { q: "Can the AI chatbot speak Hindi as well as English?", a: "Yes. We can set up chatbots that understand and reply in English, Hindi and Hinglish, which matters for many Gurugram consumer and real estate enquiries." },
    ],
  },

  "graphic-design-agency-gurugram": {
    quickAnswer: "Mayank Digital Labs designs logos, brand identities, social media creatives, pitch decks and real estate marketing collateral for Gurugram businesses from Sector 39. Gurugram work leans towards startup brand identities and investor decks, corporate presentations, and brochures and hoardings for property launches.",
    heading: "Design Work Gurugram Businesses Actually Need",
    paragraphs: [
      "Design requests in Gurugram look different from most cities. Startups in Udyog Vihar and around Golf Course Road need a brand identity and an investor-ready pitch deck before a funding round. Corporate teams in Cyber City need presentation templates and sales collateral that match a global brand guide. Real estate developers and channel partners need launch kits: brochures, site hoardings, price sheets, WhatsApp creatives and social posts, often within a few days of a launch date.",
      "We cover all of these with one design system for your brand, so the logo, colours and typography stay the same whether something is printed on a hoarding on Dwarka Expressway or posted on LinkedIn. AI-assisted image tools help us produce high volumes of social creatives quickly, and a designer still checks every asset for brand fit and readability.",
      "Since we are in Gurugram, we can review print proofs with you in person and work with your existing printers and site teams for hoardings and standees.",
    ],
    faqs: [
      { q: "Do you design pitch decks for Gurugram startups?", a: "Yes. We design investor and sales decks, working from your content or helping structure the story, and deliver editable PowerPoint, Keynote or Google Slides files." },
      { q: "Can you deliver a full real estate launch kit for a Gurugram project?", a: "Yes. A typical kit includes the brochure, price sheet, hoarding and standee artwork, WhatsApp creatives and social media posts, all following one visual identity for the project." },
      { q: "Do you use AI for graphic design?", a: "We use AI-assisted tools to speed up image generation and variations, especially for social media. Final layouts, typography and brand checks are done by a designer." },
    ],
  },

  "ai-reels-video-editing-gurugram": {
    quickAnswer: "Mayank Digital Labs edits Instagram Reels and YouTube Shorts for Gurugram businesses, combining shoots at your location with AI-assisted editing, captions and motion graphics. Common Gurugram projects include property walkthrough reels, founder-led LinkedIn videos, and food, fitness and salon reels for local outlets.",
    heading: "Short-Form Video for Gurugram Brands",
    paragraphs: [
      "Short-form video in Gurugram tends to fall into three buckets. Real estate reels: walkthroughs of sample flats, drone-style location shots and quick explainers on connectivity to Cyber City or the airport. Founder and team videos for startups and B2B firms, cut for LinkedIn and YouTube Shorts. And outlet content for restaurants, cafes, gyms and salons that depend on Instagram discovery around Sector 29, Cyber Hub and Golf Course Road.",
      "We plan the month's reels first, shoot several of them in one session at your location, and then edit with AI-assisted tools for faster cuts, auto captions, background clean-up and B-roll. Every reel gets a strong hook in the first two seconds, on-brand captions for silent viewing, and audio chosen for reach.",
      "Most edits are delivered within 24 to 48 hours of receiving footage, so trend-based reels go out while the trend is still live.",
    ],
    faqs: [
      { q: "Do you shoot reels on-site in Gurugram or only edit?", a: "Both. We can shoot at your office, outlet or project site in Gurugram, or edit footage your team records on a phone using a shot list we share." },
      { q: "Can you make property walkthrough reels for Gurugram projects?", a: "Yes. We plan walkthrough, amenity and location reels for sample flats and project sites, with captions that cover key details buyers look for." },
      { q: "How many reels can you deliver per month?", a: "It depends on the plan, but most clients take between 8 and 20 reels a month. We batch shoots so several reels come out of a single session." },
    ],
  },

  // ─── Delhi ──────────────────────────────────────────────────────────────────
  "seo-agency-delhi": {
    quickAnswer: "Mayank Digital Labs provides SEO for Delhi businesses, with separate approaches for local SEO in specific markets such as Karol Bagh, Lajpat Nagar, Chandni Chowk and Nehru Place, and national SEO for Delhi-based B2B, healthcare and D2C companies. Work covers technical SEO, Google Business Profile, content and link building.",
    heading: "SEO for a City of Markets",
    paragraphs: [
      "Delhi is not one SEO market, it is dozens of them. A wholesaler in Chandni Chowk or Sadar Bazar competes with traders across India for bulk queries. An electronics or computer dealer in Nehru Place competes for 'near me' searches in South Delhi. A clinic in Rajouri Garden or a coaching institute in Mukherjee Nagar competes only within a few kilometres. Treating all of these with the same 'SEO for Delhi' plan is why many Delhi businesses pay for SEO and see nothing.",
      "For local businesses we start with the Google Business Profile: correct category, the exact market name in the address, photos, Q&A, review requests and posts, and location pages on the website that mention the landmarks and metro stations customers actually use. For businesses that sell across India from Delhi, such as B2B manufacturers, healthcare brands and D2C companies, we focus on technical SEO, product and category pages, and content that ranks nationally.",
      "Delhi also has a lot of Hindi and Hinglish search behaviour. Where it makes sense, we target Hinglish queries and add Hindi content so you show up for how people really type.",
    ],
    faqs: [
      { q: "How long does SEO take for a local Delhi business?", a: "Google Business Profile and local pack improvements often show within one to three months. Competitive website rankings in Delhi usually take four to six months of steady work, depending on your category and current site." },
      { q: "Do you do SEO for Delhi wholesalers who sell across India?", a: "Yes. For wholesalers and B2B suppliers in markets like Chandni Chowk, Sadar Bazar or Naraina, we focus on product and category pages, B2B directories and national keywords rather than only local searches." },
      { q: "Should a Delhi business target Hindi keywords?", a: "For many consumer categories, yes. A lot of Delhi searches are typed in Hinglish or Hindi, so we check search demand and add those terms where they bring real enquiries." },
    ],
  },

  "web-developer-delhi": {
    quickAnswer: "Mayank Digital Labs builds websites for Delhi businesses on Shopify, WordPress and custom Next.js, including e-commerce stores for traders and D2C brands, catalogue sites for wholesalers in markets like Chandni Chowk and Karol Bagh, and lead-generation sites for clinics, coaching institutes and service firms.",
    heading: "Websites for Delhi Traders, Brands and Service Businesses",
    paragraphs: [
      "Many Delhi businesses still run on WhatsApp, IndiaMART listings and word of mouth, and their first real website has to do something practical. For a wholesaler or trader in Chandni Chowk, Karol Bagh or Gandhi Nagar, that usually means a product catalogue with enquiry buttons and WhatsApp ordering, not a full checkout. For a D2C brand, it means a Shopify store with COD, Indian payment gateways and shipping integrations. For a clinic, coaching institute or CA firm, it means service pages, reviews and a booking or enquiry form that is easy to use on a phone.",
      "We choose the platform around how you sell. WordPress and WooCommerce work well when your team wants to update products and blogs themselves. Shopify suits brands that need a reliable store without technical upkeep. Custom Next.js makes sense when speed, a large catalogue or integrations with billing and inventory software matter.",
      "Every Delhi site is built mobile-first, with Hindi or bilingual content where your customers need it, local schema and Google Business Profile links, and technical SEO set up before launch.",
    ],
    faqs: [
      { q: "Can you build a catalogue website with WhatsApp ordering for a Delhi wholesaler?", a: "Yes. We build catalogue sites where buyers can browse products, see MOQs and send an enquiry or order straight to WhatsApp, without needing a full online payment checkout." },
      { q: "Can my Delhi website be in both Hindi and English?", a: "Yes. We can build bilingual sites with proper language tags so both versions can rank in search." },
      { q: "How long does a website take for a Delhi business?", a: "Most business websites take three to four weeks. Larger e-commerce or catalogue sites with hundreds of products usually take five to eight weeks, depending on how ready the product data is." },
    ],
  },

  "google-ads-delhi": {
    quickAnswer: "Mayank Digital Labs manages Google Ads for Delhi businesses, with search campaigns targeted to specific Delhi areas, call and WhatsApp extensions, and conversion tracking. Delhi is one of India's most expensive Google Ads markets for healthcare, education, legal and home services, so most of the work is about cutting wasted clicks.",
    heading: "Google Ads in One of India's Costliest Ad Markets",
    paragraphs: [
      "Clicks in Delhi are expensive for the categories that advertise most: hospitals and clinics, IVF and dental, coaching and test prep, lawyers, packers and movers, and home services. Many campaigns lose money because they target 'Delhi' as a whole, so a clinic in Dwarka pays for clicks from Shahdara patients who will never travel across the city.",
      "We set location targeting by radius or by the specific districts you actually serve, schedule ads around your working hours, and use call extensions and WhatsApp links because many Delhi customers prefer to call before they book. Negative keyword lists remove job seekers, free-service searches and irrelevant locations from week one.",
      "Conversion tracking is set up for calls, forms and WhatsApp clicks, so you can see which keywords bring real enquiries. For e-commerce and D2C brands based in Delhi, we run Shopping and Performance Max campaigns with feed optimisation alongside search.",
    ],
    faqs: [
      { q: "Can I run Google Ads only for my area of Delhi?", a: "Yes. We can target a radius around your location or specific districts and pin codes, so budget is spent only on people who can realistically become customers." },
      { q: "What budget do I need for Google Ads in Delhi?", a: "It depends heavily on the category. Healthcare, legal and education keywords in Delhi cost much more per click than most retail categories. We review your keywords and give a realistic budget range on the free strategy call." },
      { q: "Can Google Ads track WhatsApp enquiries?", a: "Yes. We track WhatsApp button clicks and calls as conversions, so you can see which keywords generate real enquiries even when customers never fill in a form." },
    ],
  },

  "social-media-agency-delhi": {
    quickAnswer: "Mayank Digital Labs manages social media for Delhi businesses, including Instagram for fashion, food and retail brands in markets such as Lajpat Nagar, Hauz Khas and Connaught Place, and LinkedIn for Delhi-based B2B companies and professionals. Plans include a monthly content calendar, shoots, community management and reporting.",
    heading: "Social Media for Delhi's Fashion, Food and Retail Scene",
    paragraphs: [
      "Delhi is one of India's strongest Instagram markets for fashion, food and retail. Boutiques and wedding wear stores in Lajpat Nagar, Chandni Chowk and Shahpur Jat, cafes in Hauz Khas and Connaught Place, and jewellers in Karol Bagh all compete for the same scroll. What works here is content that shows the product clearly, uses the market's own identity, and is timed around Delhi's wedding season, Diwali and sale periods.",
      "For B2B companies, consultants and professionals in Delhi, LinkedIn matters more. We build founder and company page content that explains what you do, shares real work and builds trust with decision-makers.",
      "Every plan starts with a monthly calendar you approve, includes shoot days or shot lists for your team, and ends with a report on reach, profile visits, DMs and enquiries, so you can see whether social media is actually bringing business.",
    ],
    faqs: [
      { q: "When should Delhi fashion and wedding wear brands increase social media activity?", a: "Most Delhi wedding and festive wear brands see the biggest demand from October to February. We plan content and ad budgets to build up before that season, not during it." },
      { q: "Do you handle DMs and comments for Delhi businesses?", a: "Yes. Community management, including replying to comments and routing DM enquiries to your team, can be part of the monthly plan." },
      { q: "Do you work with Delhi influencers?", a: "Yes, when it fits. We shortlist Delhi food, fashion and lifestyle creators based on real engagement and a Delhi NCR audience, and manage the collaboration end to end." },
    ],
  },

  "meta-ads-agency-delhi": {
    quickAnswer: "Mayank Digital Labs runs Facebook and Instagram ads for Delhi businesses, including lead generation for clinics, coaching institutes and services, catalogue and sales campaigns for Delhi fashion and D2C brands, and click-to-WhatsApp ads for local stores. Every campaign is tracked with Meta Pixel and Conversions API.",
    heading: "Meta Ads for Delhi Brands and Local Businesses",
    paragraphs: [
      "Delhi is home to a large number of fashion, jewellery, home decor and D2C brands that sell on Instagram first and on their website second. For these brands, Meta Ads work best as catalogue and sales campaigns with steady creative testing, especially in the build-up to the wedding season and Diwali when costs rise and competition is highest.",
      "Clinics, coaching institutes, salons and home service businesses in Delhi need something different: lead campaigns targeted to the parts of the city they actually serve, with qualifying questions on the form and click-to-WhatsApp ads, because many Delhi customers prefer to chat before they book.",
      "We set up Meta Pixel and the Conversions API properly so Meta learns from real leads and purchases. Each month you see spend, leads, cost per lead and return on ad spend, and what we are changing next.",
    ],
    faqs: [
      { q: "Do click-to-WhatsApp ads work for Delhi businesses?", a: "Very often, yes. Many Delhi customers prefer to message before buying or booking, so click-to-WhatsApp ads usually bring warmer conversations than a cold form, especially for retail and services." },
      { q: "How should Delhi fashion brands plan Meta Ads around the wedding season?", a: "We start testing creatives and building audiences a few weeks before demand peaks, then scale the winners during the season when costs are highest, rather than testing when every brand is bidding." },
      { q: "Can you target specific Delhi areas with Meta Ads?", a: "Yes. We can target a radius around your store or specific areas of Delhi, which matters for local services that customers will not cross the city for." },
    ],
  },

  "automation-agency-delhi": {
    quickAnswer: "Mayank Digital Labs builds WhatsApp, CRM and AI chatbot automations for Delhi businesses, such as order and enquiry handling for traders, appointment reminders for clinics, admission follow-ups for coaching institutes, and lead routing for service companies. Most workflows are built in n8n and connect to tools you already use.",
    heading: "Automation for Delhi Traders, Clinics and Institutes",
    paragraphs: [
      "In Delhi, a lot of business still runs on WhatsApp. Traders in Chandni Chowk and Sadar Bazar take orders on chat, clinics confirm appointments by phone, and coaching institutes in areas like Mukherjee Nagar and Laxmi Nagar follow up admission enquiries manually. That works until volume grows, and then messages get missed.",
      "We automate the repetitive parts: instant WhatsApp replies with price lists or brochures, order and enquiry capture into a Google Sheet or CRM, appointment confirmations and reminders, payment reminders, and follow-up tasks for your staff. We build most of this in n8n and connect it to the WhatsApp Business API, Zoho, HubSpot, Tally exports or plain Google Sheets, depending on what you already use.",
      "Where it helps, an AI chatbot answers common questions in English, Hindi or Hinglish and passes serious enquiries to your team with the details already filled in.",
    ],
    faqs: [
      { q: "Can you automate WhatsApp orders for a Delhi wholesale business?", a: "Yes. We can capture orders and enquiries from WhatsApp into a sheet or CRM, send automatic acknowledgements and price lists, and create tasks for your staff to confirm stock and dispatch." },
      { q: "Can a clinic in Delhi send automatic appointment reminders?", a: "Yes. We set up WhatsApp or SMS confirmations and reminders linked to your booking system or calendar, which usually reduces no-shows." },
      { q: "Do I need the official WhatsApp Business API for automation?", a: "For reliable automated messaging at volume, yes. We help you get set up with an approved provider and build the workflows on top of it." },
    ],
  },

  "graphic-design-agency-delhi": {
    quickAnswer: "Mayank Digital Labs designs logos, packaging, catalogues and social media creatives for Delhi businesses, including product catalogues for wholesalers and exporters, packaging and labels for D2C and food brands, and festive campaign creatives for retailers in markets like Karol Bagh, Lajpat Nagar and Chandni Chowk.",
    heading: "Design for Delhi's Retailers, Brands and Exporters",
    paragraphs: [
      "Design work for Delhi businesses often starts with something practical. Wholesalers and exporters need product catalogues that buyers can browse on WhatsApp or print for trade fairs at Pragati Maidan. Food, cosmetics and home brands need packaging and labels that meet FSSAI or legal metrology requirements and still look good on a shelf or in an Instagram flat lay. Retailers in Karol Bagh, Lajpat Nagar and Chandni Chowk need festive and wedding season creatives every year.",
      "We build one visual identity for your brand and apply it across all of these, so your logo, colours and typography stay consistent from the shop signboard to the catalogue PDF to the Instagram grid.",
      "AI-assisted tools help us produce product mock-ups and social creatives quickly, and a designer checks every asset before it goes out. Most creative requests turn around within 48 hours.",
    ],
    faqs: [
      { q: "Can you design a product catalogue for a Delhi wholesaler or exporter?", a: "Yes. We design print-ready and WhatsApp-friendly PDF catalogues, with product photos, codes, MOQs and contact details laid out so buyers can order quickly." },
      { q: "Do you design food packaging with FSSAI details for Delhi brands?", a: "Yes. We design packaging and labels with space for the mandatory FSSAI, nutrition and legal metrology details, working from the information you provide." },
      { q: "Can you create festive creatives for Diwali and wedding season?", a: "Yes. We plan festive creative sets in advance so posts, banners and in-store material are ready before the season starts." },
    ],
  },

  "ai-reels-video-editing-delhi": {
    quickAnswer: "Mayank Digital Labs produces Instagram Reels and YouTube Shorts for Delhi businesses, combining on-location shoots or your own phone footage with AI-assisted editing, captions and motion graphics. Popular Delhi formats include market and store walkthroughs, food and cafe reels, product try-ons for fashion brands, and expert explainer videos for clinics and coaching institutes.",
    heading: "Reels That Fit How Delhi Discovers Businesses",
    paragraphs: [
      "Delhi audiences find new shops, cafes and brands through reels more than through search. Store walkthroughs from markets like Lajpat Nagar, Sarojini Nagar and Chandni Chowk, food reels from Old Delhi and Hauz Khas, outfit try-ons for fashion labels, and short expert explainers from doctors, CAs and coaching faculty all perform well when they are fast, clear and captioned.",
      "We plan each month's reels around these formats, shoot several in one session at your location or send your team a simple shot list for phone recording, and then edit with AI-assisted tools for quicker cuts, auto captions in English or Hindi, and motion graphics.",
      "Most reels are delivered within 24 to 48 hours of receiving footage, so festive and trend-based content goes live on time.",
    ],
    faqs: [
      { q: "Can you add Hindi captions to our reels?", a: "Yes. We can caption reels in English, Hindi or both, which helps them perform for Delhi audiences who watch without sound." },
      { q: "Do you shoot on location in Delhi?", a: "Yes. We can plan shoot days at your store, clinic, cafe or office in Delhi, or edit footage your team records using our shot list." },
      { q: "What kind of reels work best for Delhi retail stores?", a: "Store walkthroughs, new arrival reveals, try-ons, price and offer reels, and behind-the-scenes clips usually work best, especially when they show the store's market and location clearly." },
    ],
  },
};
