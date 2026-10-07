export interface SiteSearchItem {
  title: string;
  type: "Service" | "Pricing" | "Page" | "Blog";
  href: string;
  keywords: string[];
}

export const siteSearchIndex: SiteSearchItem[] = [
  {
    title: "E-commerce Ecosystem: Marketplace Management",
    type: "Service",
    href: "/ecommerce-ecosystem",
    keywords: ["ecommerce", "marketplace", "amazon", "flipkart", "myntra", "nike", "tira", "seller account management", "account audit"],
  },
  {
    title: "Amazon Account Management Services",
    type: "Service",
    href: "/ecommerce-ecosystem/amazon-account-management",
    keywords: ["amazon", "seller central", "amazon ppc", "brand registry", "a+ content"],
  },
  {
    title: "Flipkart Seller Account Management",
    type: "Service",
    href: "/ecommerce-ecosystem/flipkart-seller-account-management",
    keywords: ["flipkart", "seller hub", "flipkart ads"],
  },
  {
    title: "Myntra Brand Account Management",
    type: "Service",
    href: "/ecommerce-ecosystem/myntra-brand-account-management",
    keywords: ["myntra", "fashion marketplace", "brand onboarding"],
  },
  {
    title: "Nike Partner Program Support",
    type: "Service",
    href: "/ecommerce-ecosystem/nike-partner-program-support",
    keywords: ["nike", "partner program", "sportswear"],
  },
  {
    title: "Tira Beauty Seller Onboarding",
    type: "Service",
    href: "/ecommerce-ecosystem/tira-beauty-seller-onboarding",
    keywords: ["tira", "beauty", "cosmetics marketplace"],
  },
  // ── Pages ────────────────────────────────────────────────────────────────
  {
    title: "Home",
    type: "Page",
    href: "/",
    keywords: ["mayank digital labs", "digital marketing agency", "gurugram", "india", "home"],
  },
  {
    title: "About Mayank Digital Labs",
    type: "Page",
    href: "/about",
    keywords: ["about", "team", "founder", "mayank", "mayank kumar prajapati", "agency history", "who we are"],
  },
  {
    title: "Contact Us",
    type: "Page",
    href: "/contact",
    keywords: ["contact", "call", "strategy call", "free consultation", "get in touch", "book meeting"],
  },
  {
    title: "Portfolio — Client Case Studies",
    type: "Page",
    href: "/portfolio",
    keywords: ["portfolio", "case studies", "work", "projects", "results", "clients"],
  },
  {
    title: "Gallery — Creative Work",
    type: "Page",
    href: "/gallery",
    keywords: ["gallery", "designs", "creative", "website design", "ad creatives", "branding work"],
  },
  {
    title: "Client Testimonials & Reviews",
    type: "Page",
    href: "/testimonials",
    keywords: ["testimonials", "reviews", "clients", "feedback", "ratings", "what clients say"],
  },
  {
    title: "FAQs",
    type: "Page",
    href: "/faqs",
    keywords: ["faq", "questions", "answers", "common questions", "help"],
  },
  {
    title: "Blog — Digital Marketing & AI",
    type: "Page",
    href: "/blog",
    keywords: ["blog", "articles", "guides", "seo tips", "ai automation blog", "digital marketing blog"],
  },
  {
    title: "Audits & Quick Services",
    type: "Page",
    href: "/audits",
    keywords: ["audit", "seo audit", "website audit", "quick services", "free audit"],
  },
  {
    title: "Privacy Policy",
    type: "Page",
    href: "/privacy-policy",
    keywords: ["privacy", "privacy policy", "data", "gdpr"],
  },
  {
    title: "Terms & Conditions",
    type: "Page",
    href: "/terms",
    keywords: ["terms", "conditions", "legal", "refund policy"],
  },

  // ── Services ─────────────────────────────────────────────────────────────
  {
    title: "Website Design & Development",
    type: "Service",
    href: "/services#website-design-development",
    keywords: ["website", "web design", "web development", "next.js", "wordpress", "shopify", "landing page", "ecommerce website"],
  },
  {
    title: "SEO Services",
    type: "Service",
    href: "/services#seo-services",
    keywords: ["seo", "search engine optimization", "rank on google", "organic traffic", "local seo", "technical seo", "on page seo"],
  },
  {
    title: "Google Ads Management",
    type: "Service",
    href: "/services#google-ads-management",
    keywords: ["google ads", "ppc", "pay per click", "search ads", "display ads", "adwords", "google advertising"],
  },
  {
    title: "Meta Ads Management",
    type: "Service",
    href: "/services#meta-ads-management",
    keywords: ["meta ads", "facebook ads", "instagram ads", "social media ads", "facebook advertising", "meta advertising"],
  },
  {
    title: "Social Media Marketing",
    type: "Service",
    href: "/services#social-media-marketing",
    keywords: ["social media", "instagram marketing", "facebook marketing", "linkedin marketing", "content creation", "reels", "social media management"],
  },
  {
    title: "Email Marketing & Automation",
    type: "Service",
    href: "/services#email-marketing",
    keywords: ["email marketing", "newsletter", "email automation", "drip campaign", "email campaign", "mailchimp", "klaviyo"],
  },
  {
    title: "Graphic Design Services",
    type: "Service",
    href: "/graphic-design-services",
    keywords: ["graphic design", "logo design", "branding", "banner design", "poster design", "social media graphics", "brand identity"],
  },
  {
    title: "UI/UX Design Services",
    type: "Service",
    href: "/ui-ux-design-services",
    keywords: ["ui ux design", "user interface", "user experience", "wireframe", "figma", "app design", "website ux"],
  },
  {
    title: "AI Sales Agent Automation",
    type: "Service",
    href: "/ai-agent-automation-services",
    keywords: ["ai sales agent", "ai agent", "ai automation", "sales automation", "chatbot", "n8n", "make.com", "workflow automation"],
  },
  {
    title: "AI CRM & Chatbot Automation",
    type: "Service",
    href: "/ai-chatbot-crm-automation",
    keywords: ["crm automation", "zoho crm", "salesforce", "ai chatbot", "whatsapp bot", "crm integration", "customer automation"],
  },
  {
    title: "AI Lead Qualification & Follow-up",
    type: "Service",
    href: "/ai-lead-qualification-follow-up-automation",
    keywords: ["lead qualification", "lead follow up", "lead nurturing", "automated follow up", "ai lead generation", "lead automation"],
  },
  {
    title: "All Services",
    type: "Service",
    href: "/services",
    keywords: ["services", "what we do", "digital marketing services", "all services", "offerings"],
  },

  // ── Pricing ───────────────────────────────────────────────────────────────
  {
    title: "All Pricing Plans",
    type: "Pricing",
    href: "/pricing",
    keywords: ["pricing", "cost", "packages", "plans", "how much", "rates", "fees"],
  },
  {
    title: "Website Development Pricing",
    type: "Pricing",
    href: "/pricing?category=website-packages",
    keywords: ["website cost", "website pricing", "web development cost", "website packages", "how much website costs"],
  },
  {
    title: "SEO Pricing & Retainers",
    type: "Pricing",
    href: "/pricing?category=seo-retainers",
    keywords: ["seo pricing", "seo cost", "seo retainer", "seo packages", "monthly seo", "how much seo costs"],
  },
  {
    title: "Social Media Pricing",
    type: "Pricing",
    href: "/pricing?category=social-media",
    keywords: ["social media pricing", "social media cost", "social media packages", "instagram management cost"],
  },
  {
    title: "Google & Meta Ads Pricing",
    type: "Pricing",
    href: "/pricing?category=ads-management",
    keywords: ["ads pricing", "google ads cost", "facebook ads cost", "meta ads pricing", "ppc pricing", "advertising cost"],
  },
  {
    title: "Email Marketing Pricing",
    type: "Pricing",
    href: "/pricing?category=email-marketing",
    keywords: ["email marketing pricing", "email campaign cost", "newsletter pricing"],
  },
  {
    title: "Graphic Design Pricing",
    type: "Pricing",
    href: "/pricing?category=graphic-design",
    keywords: ["graphic design pricing", "logo design cost", "design packages"],
  },
  {
    title: "UI/UX Design Pricing",
    type: "Pricing",
    href: "/pricing?category=ui-ux-design",
    keywords: ["ui ux pricing", "design cost", "app design pricing", "figma design cost"],
  },
  {
    title: "AI Automation Pricing",
    type: "Pricing",
    href: "/pricing?category=ai-agent-automation",
    keywords: ["ai automation pricing", "chatbot cost", "n8n pricing", "automation packages", "ai agent cost"],
  },
];
