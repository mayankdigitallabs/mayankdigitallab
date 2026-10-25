import { NavItem } from "@/lib/types";

// Edit brand details, links, and contact information here.
export const siteConfig = {
  brandName: "Mayank Digital Labs",
  shortBrand: "Mayank Digital Labs",
  // TODO: Update to custom domain e.g. https://mayankdigitallabs.com
  domain: "https://www.mayankdigitallabs.in",
  tagline: "Mayank Kumar Prajapati's digital marketing & AI agency in Delhi NCR, India. SEO, web development, Google Ads & AI automation for businesses across India.",
  address: "Sector 39 Kanhai More, Gurugram, Haryana,122022 India",
  businessLocality: "Gurugram",
  businessRegion: "Haryana",
  postalCode: "122022",
  countryCode: "IN",
  mapEmbedQuery: "Mayank Digital Labs, Sector 39, Gurugram, Haryana 122022",
  phone: "+91 8882663340",
  email: "hello@mayankdigitallabs.in",
  calendlyUrl: "https://calendly.com/mayankdigitallab",
  workingHours: "Mon - Sat: 10:00 AM to 7:00 PM IST",
  workingHoursDisplay: "Mon \u2013 Sat: 10:00 AM \u2013 7:00 PM IST",
  workingHoursSchema: { opens: "10:00", closes: "19:00" },
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/mayankdigitallabs/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/mayankdigital-lab-6847b6401/" },
    { label: "Facebook", href: "https://www.facebook.com/mayankdigitallabs" },
    { label: "YouTube", href: "https://youtube.com/@mayankdigitallabs" }
  ],
  trustPoints: ["No spam", "Response within 24 hours", "100% confidential strategy call"]
};

// Pages that set their own `openGraph` lose the root opengraph-image, so they reference it explicitly.
export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Mayank Digital Labs - Website Development, SEO & AI Automation Agency in Gurugram, India"
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" }
];

export const aiAutomationNavItems: NavItem[] = [
  { label: "AI Sales Agent", href: "/ai-agent-automation-services" },
  { label: "AI CRM Automation", href: "/ai-chatbot-crm-automation" },
  { label: "AI Lead Nurture", href: "/ai-lead-qualification-follow-up-automation" },
  { label: "AI Pricing Plans", href: "/pricing?category=ai-agent-automation" }
];

export const ecommerceNavItems: NavItem[] = [
  { label: "E-commerce Ecosystem", href: "/ecommerce-ecosystem" },
  { label: "Amazon", href: "/ecommerce-ecosystem/amazon-account-management" },
  { label: "Flipkart", href: "/ecommerce-ecosystem/flipkart-seller-account-management" },
  { label: "Myntra", href: "/ecommerce-ecosystem/myntra-brand-account-management" },
  { label: "Nike", href: "/ecommerce-ecosystem/nike-partner-program-support" },
  { label: "Tira", href: "/ecommerce-ecosystem/tira-beauty-seller-onboarding" }
];

export const pricingNavItems: NavItem[] = [
  { label: "All Pricing", href: "/pricing" },
  { label: "Website Pricing", href: "/pricing?category=website-packages" },
  { label: "SEO Pricing", href: "/pricing?category=seo-retainers" },
  { label: "Social Media Pricing", href: "/pricing?category=social-media" },
  { label: "Ads Management Pricing", href: "/pricing?category=ads-management" },
  { label: "Email Marketing Pricing", href: "/pricing?category=email-marketing" },
  { label: "Graphic Design Pricing", href: "/pricing?category=graphic-design" },
  { label: "UI/UX Design Pricing", href: "/pricing?category=ui-ux-design" },
  { label: "AI Automation Pricing", href: "/pricing?category=ai-agent-automation" }
];

export const footerResources = [
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Audits & Quick Services", href: "/audits" },
  { label: "Blog", href: "/blog" },
  { label: "Cities We Serve", href: "/locations" },
  { label: "Industries We Serve", href: "/industries" },
  { label: "FAQs", href: "/faqs" }
];

export const footerLegalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Sitemap", href: "/sitemap.xml" }
];

