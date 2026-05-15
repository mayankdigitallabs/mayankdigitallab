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
  mapEmbedQuery: "Sector 39 Kanhai More, Gurugram, Haryana 122022, India",
  phone: "+91 8882663340",
  email: "mayankdigitallab@gmail.com",
  calendlyUrl: "https://calendly.com/mayankdigitallabs",
  workingHours: "Mon - Sat: 10:00 AM to 7:00 PM IST",
  workingHoursDisplay: "Mon \u2013 Sat: 10:00 AM \u2013 7:00 PM IST",
  workingHoursSchema: { opens: "10:00", closes: "19:00" },
  socialLinks: [
    { label: "Instagram", href: "https://instagram.com/mayankdigitallabs" },
    { label: "LinkedIn", href: "https://linkedin.com/company/mayankdigitallabs" },
    { label: "Facebook", href: "https://facebook.com/mayankdigitallabs" },
    { label: "YouTube", href: "https://youtube.com/@mayankdigitallabs" }
  ],
  trustPoints: ["No spam", "Response within 24 hours", "100% confidential strategy call"]
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" }
];

export const aiAutomationNavItems: NavItem[] = [
  { label: "AI Sales Agent", href: "/ai-agent-automation-services" },
  { label: "AI CRM Automation", href: "/ai-chatbot-crm-automation" },
  { label: "AI Lead Nurture", href: "/ai-lead-qualification-follow-up-automation" },
  { label: "AI Pricing Plans", href: "/pricing?category=ai-agent-automation" }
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
  { label: "AI Agent Automation Services", href: "/ai-agent-automation-services" },
  { label: "AI Chatbot + CRM Automation", href: "/ai-chatbot-crm-automation" },
  { label: "AI Lead Follow-Up Automation", href: "/ai-lead-qualification-follow-up-automation" },
  { label: "Graphic Design Services", href: "/graphic-design-services" },
  { label: "UI/UX Design Services", href: "/ui-ux-design-services" },
  { label: "Audits & Quick Services", href: "/audits" },
  { label: "Blog", href: "/blog" },
  { label: "FAQs", href: "/faqs" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Sitemap", href: "/sitemap.xml" }
];

