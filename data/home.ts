export interface BannerSlideRight {
  icon: string;
  label: string;
  value: string;
  href?: string;
}

export interface BannerSlide {
  id: string;
  isHero?: boolean;
  label: string;
  titleLines: string[];
  subtitle: string;
  href: string;
  image: string;
  imageAlt: string;
  right: BannerSlideRight[];
}

export const bannerSlides: BannerSlide[] = [
  {
    id: "hero",
    isHero: true,
    label: "Digital Growth Partner",
    titleLines: ["Grow your brand", "with SEO, Ads &", "AI Automation."],
    subtitle: "We help businesses across India (Delhi, Gurugram, Noida, Faridabad) scale with website development, SEO, Google & Meta ads, and lifecycle email campaigns.",
    href: "/contact#lead-form",
    image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1920",
    imageAlt: "Digital marketing agency team collaboration and strategy session",
    right: [
      { icon: "star", label: "Client Rating", value: "4.9/5 · 40+ clients worldwide" },
      { icon: "phone", label: "Call Us", value: "+91 8882663340", href: "tel:+918882663340" },
      { icon: "calendar", label: "Free Strategy Call", value: "Book a 30-min roadmap →", href: "/contact#lead-form" },
    ],
  },
  {
    id: "website",
    label: "Website Development",
    titleLines: ["Websites built", "to convert", "every visitor."],
    subtitle: "High-performance, lead-focused websites built to turn visitors into qualified leads and sales conversations.",
    href: "/services#website-design-development",
    image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1920",
    imageAlt: "Developer coding a high-performance website on a laptop",
    right: [
      { icon: "dollar", label: "Starting From", value: "USD $300 / project" },
      { icon: "target", label: "Best For", value: "Startups & service businesses" },
      { icon: "arrow", label: "Get Started", value: "Free strategy call →", href: "/contact#lead-form" },
    ],
  },
  {
    id: "ai-automation",
    label: "AI Automation",
    titleLines: ["AI agents that", "run your revenue", "ops nonstop."],
    subtitle: "Setup from USD $600 (INR 49,999) with monthly support from USD $180 (INR 14,999). Qualify leads, sync CRM, automate follow-ups.",
    href: "/pricing?category=ai-agent-automation",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1920",
    imageAlt: "AI automation technology concept for business revenue operations",
    right: [
      { icon: "dollar", label: "Starting From", value: "USD $600 setup · $180/mo support" },
      { icon: "zap", label: "Delivery", value: "2–4 weeks to go live" },
      { icon: "arrow", label: "View Scope", value: "AI automation packages →", href: "/ai-agent-automation-services" },
    ],
  },
  {
    id: "crm",
    label: "AI Chatbot",
    titleLines: ["Never miss a lead", "with AI chatbot", "& CRM sync."],
    subtitle: "Automate lead qualification, CRM updates, and follow-ups across web, WhatsApp, and email — 24/7 without adding headcount.",
    href: "/ai-chatbot-crm-automation",
    image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1920",
    imageAlt: "Team collaborating on CRM and customer communication workflows",
    right: [
      { icon: "dollar", label: "Starting From", value: "USD $600 setup · $180/mo support" },
      { icon: "message", label: "Channels", value: "Web, WhatsApp & email" },
      { icon: "arrow", label: "Learn More", value: "Chatbot + CRM scope →", href: "/ai-chatbot-crm-automation" },
    ],
  },
  {
    id: "seo",
    label: "SEO Services",
    titleLines: ["Content that ranks", "and compounds", "over time."],
    subtitle: "End-to-end SEO covering technical fixes, on-page optimization, content planning, and authority building — results in 90 days.",
    href: "/services#seo-services",
    image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1920",
    imageAlt: "SEO analytics dashboard showing organic traffic and keyword rankings",
    right: [
      { icon: "dollar", label: "Starting From", value: "USD $120 / month" },
      { icon: "trending", label: "Avg Result", value: "+250% organic traffic in 90 days" },
      { icon: "arrow", label: "Get Started", value: "Free SEO strategy →", href: "/contact#lead-form" },
    ],
  },
  {
    id: "ads",
    label: "Performance Ads",
    titleLines: ["ROI-driven ads", "on Google & Meta", "that scale."],
    subtitle: "Performance marketing campaigns optimised for lower CPA, stronger ROAS, and predictable lead flow — with transparent weekly reporting.",
    href: "/services#performance-ads",
    image: "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=1920",
    imageAlt: "Paid advertising campaign analytics dashboard on laptop screen",
    right: [
      { icon: "dollar", label: "Starting From", value: "USD $120 / month management" },
      { icon: "bar", label: "Avg Result", value: "-40% cost per acquisition" },
      { icon: "arrow", label: "Get Started", value: "Free ads audit →", href: "/audits" },
    ],
  },
  {
    id: "social",
    label: "Social & Email",
    titleLines: ["Build authority", "and grow your", "audience fast."],
    subtitle: "Brand-led social media strategy, content calendars, and lifecycle email systems that build retention and improve repeat revenue.",
    href: "/services#social-media-marketing",
    image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920",
    imageAlt: "Team planning social media and email marketing campaign strategy",
    right: [
      { icon: "dollar", label: "Social From", value: "USD $95 / month" },
      { icon: "dollar", label: "Email From", value: "USD $85 / month" },
      { icon: "arrow", label: "Get Started", value: "Free growth strategy →", href: "/contact#lead-form" },
    ],
  },
  {
    id: "design",
    label: "Graphic Design",
    titleLines: ["Visual identity", "that makes your", "brand unforgettable."],
    subtitle: "High-impact design systems and campaign creatives built to boost clarity, engagement, and brand recall across every channel.",
    href: "/graphic-design-services",
    image: "https://images.pexels.com/photos/4348404/pexels-photo-4348404.jpeg?auto=compress&cs=tinysrgb&w=1920",
    imageAlt: "Graphic designer creating brand identity and visual designs",
    right: [
      { icon: "dollar", label: "Starting From", value: "USD $180 / project" },
      { icon: "palette", label: "Deliverables", value: "Brand kit + social templates" },
      { icon: "arrow", label: "Get Started", value: "Free strategy call →", href: "/contact#lead-form" },
    ],
  },
  {
    id: "uiux",
    label: "UI/UX Design",
    titleLines: ["User journeys", "engineered to", "convert visitors."],
    subtitle: "User-centred wireframes and interface design for websites, products, and conversion funnels — cleaner journeys, lower friction.",
    href: "/ui-ux-design-services",
    image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1920",
    imageAlt: "UI/UX design wireframes and product interface mockups on desk",
    right: [
      { icon: "dollar", label: "Starting From", value: "USD $300 / project" },
      { icon: "layout", label: "Deliverables", value: "Wireframes + high-fidelity UI" },
      { icon: "arrow", label: "Get Started", value: "Free strategy call →", href: "/contact#lead-form" },
    ],
  },
];

export const heroSlides = [
  {
    title: "Website Development That Converts",
    subtitle: "Launch trust-building, lead-focused websites built for business growth.",
    href: "/services#website-design-development",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Website development workspace with code and design tools"
  },
  {
    title: "AI Agents & Automation for Revenue Ops",
    subtitle:
      "Setup from USD $600 (INR 49,999) with monthly support from USD $180 (INR 14,999).",
    href: "/pricing?category=ai-agent-automation",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "AI automation concept visual for business operations"
  },
  {
    title: "AI Chatbot + CRM Automation",
    subtitle:
      "Automate lead qualification, CRM updates, and follow-ups across web, WhatsApp, and email.",
    href: "/ai-chatbot-crm-automation",
    image:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Team collaborating on customer communication and CRM workflows"
  },
  {
    title: "SEO & Content That Compounds",
    subtitle: "Capture high-intent traffic with technical, on-page, and off-page SEO.",
    href: "/services#seo-services",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "SEO analytics dashboard and search performance chart"
  },
  {
    title: "Google & Meta Ads That Scale",
    subtitle: "Run ROI-driven paid campaigns with transparent reporting.",
    href: "/services#performance-ads",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Paid advertising campaign analytics on laptop screen"
  },
  {
    title: "Social + Email Growth Engine",
    subtitle: "Build brand authority and improve retention across channels.",
    href: "/services#social-media-marketing",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Social media and email marketing campaign planning"
  },
  {
    title: "Graphic Design That Elevates Brands",
    subtitle: "Build premium visual identity, social creatives, and campaign assets.",
    href: "/graphic-design-services",
    image:
      "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "Designer workspace with color swatches and brand design material"
  },
  {
    title: "UI/UX Design for Better Conversions",
    subtitle: "Improve user journeys with wireframes, interfaces, and conversion-first UX.",
    href: "/ui-ux-design-services",
    image:
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=70",
    imageAlt: "UI/UX design wireframes and product interface mockups"
  }
];

export const homeAiAutomationPlans = [
  {
    badge: "AI Starter",
    name: "Lead Capture Agent Setup",
    audience: "For businesses starting AI automation",
    setup: "Setup: USD $600 - $1,450 | INR 49,999 - 1,20,000",
    support: "Support: USD $180 - $360/month | INR 14,999 - 29,999/month",
    timeline: "Delivery: 2-4 weeks",
    points: [
      "Website + WhatsApp AI chat assistant",
      "Lead qualification with instant routing",
      "Basic CRM integration and handoff logic",
      "Weekly optimization and transcript insights"
    ]
  },
  {
    badge: "Most Popular",
    name: "Sales Assistant + CRM Agent",
    audience: "For growing teams with active lead flow",
    setup: "Setup: USD $1,500 - $3,375 | INR 1,25,000 - 2,80,000",
    support: "Support: USD $420 - $965/month | INR 34,999 - 79,999/month",
    timeline: "Delivery: 4-7 weeks",
    points: [
      "Multi-step qualification and appointment booking",
      "CRM updates, follow-up reminders, and escalation rules",
      "Email + WhatsApp sequencing with context memory",
      "Monthly strategy review and automation tuning"
    ]
  },
  {
    badge: "Enterprise",
    name: "Multi-Agent Growth System",
    audience: "For scale-ready brands and larger teams",
    setup: "Setup: USD $4,220 - $10,250+ | INR 3,50,000 - 8,50,000+",
    support: "Support: USD $1,085 - $3,010/month | INR 89,999 - 2,49,999/month",
    timeline: "Delivery: 8-14 weeks",
    points: [
      "Sales, support, and reporting agents in one stack",
      "Custom workflows with approvals and fallback controls",
      "Advanced analytics, QA monitoring, and playbooks",
      "Dedicated growth pod with leadership reporting"
    ]
  }
];

export const homePricingSummary = [
  {
    name: "Launch",
    audience: "Startups and solo founders",
    price: "From USD $300 | INR 24,999",
    inHouseEquivalent: "$8,000/mo developer salary",
    points: [
      "Lead-focused business website",
      "Basic SEO setup",
      "Contact funnel setup",
      "30-day post-launch support"
    ]
  },
  {
    name: "Growth",
    audience: "Growing brands",
    price: "From USD $480/month | INR 39,999/month",
    inHouseEquivalent: "$8,000/mo combined team cost",
    points: [
      "SEO + social media management",
      "Monthly strategy and reporting",
      "Content and creative direction",
      "Conversion optimization support"
    ],
    featured: true
  },
  {
    name: "Performance",
    audience: "Scale-ready businesses",
    price: "From USD $720/month | INR 59,999/month",
    inHouseEquivalent: "$12,000/mo marketing team",
    points: [
      "Google + Meta ads management",
      "Landing pages and funnel support",
      "Advanced analytics and attribution",
      "Weekly optimization loops"
    ]
  },
  {
    name: "Full Stack Partner",
    audience: "Established brands",
    price: "Custom from USD $1,085/month | INR 89,999/month",
    inHouseEquivalent: "$25,000/mo in-house team",
    points: [
      "Website + SEO + ads + email stack",
      "Dedicated growth pod",
      "Creative and campaign execution",
      "Leadership-level growth reporting"
    ]
  }
];
