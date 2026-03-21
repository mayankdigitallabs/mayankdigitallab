export type PricingTier = "entry" | "mid" | "top";

export type PricingPlanCard = {
  name: string;
  description: string;
  priceText: string;
  tier: PricingTier;
  features: string[];
};

export type PricingServiceConfig = {
  slug: string;
  title: string;
  subtitle: string;
  defaultServiceOption: string;
  entryStartingPrice: string;
  plans: PricingPlanCard[];
};

export const serviceOptions = [
  "Website Design & Development",
  "SEO Services",
  "Social Media Marketing",
  "Google Ads Management",
  "Email Marketing",
  "Graphic Design",
  "UI/UX Design",
  "Photography & Videography",
  "AI Automation",
  "Not Sure - Need Guidance",
] as const;

export const budgetOptions = [
  "Under ₹10,000",
  "₹10,000 - ₹25,000",
  "₹25,000 - ₹50,000",
  "₹50,000 - ₹1,00,000",
  "Above ₹1,00,000",
] as const;

export const pricingServiceConfigs: PricingServiceConfig[] = [
  {
    slug: "website",
    title: "Website Design & Development Pricing",
    subtitle: "Conversion-focused websites designed to turn traffic into qualified inquiries.",
    defaultServiceOption: "Website Design & Development",
    entryStartingPrice: "₹25,000",
    plans: [
      {
        name: "Launch Website",
        description: "Ideal for startups and local businesses launching their first serious web presence.",
        priceText: "Starting ₹25,000",
        tier: "entry",
        features: ["Up to 5 pages", "Mobile responsive build", "Lead form setup", "Basic on-page SEO setup"],
      },
      {
        name: "Growth Website",
        description: "Built for businesses that need stronger service positioning and conversion performance.",
        priceText: "Custom Pricing",
        tier: "mid",
        features: ["Custom page architecture", "Conversion copy framework", "Speed optimization", "CRM integration"],
      },
      {
        name: "Scale Website",
        description: "For advanced businesses with multi-service funnels and performance-focused iteration.",
        priceText: "Custom Pricing",
        tier: "top",
        features: ["Advanced funnel pages", "Technical SEO structure", "A/B testing roadmap", "Ongoing CRO support"],
      },
    ],
  },
  {
    slug: "seo",
    title: "SEO Services Pricing",
    subtitle: "Technical and local SEO systems that improve rankings and lead quality over time.",
    defaultServiceOption: "SEO Services",
    entryStartingPrice: "₹18,000",
    plans: [
      {
        name: "SEO Starter",
        description: "Best for small local businesses beginning structured SEO execution.",
        priceText: "Starting ₹18,000",
        tier: "entry",
        features: ["Technical SEO audit", "On-page optimization", "Google Business improvements", "Monthly reporting"],
      },
      {
        name: "SEO Growth",
        description: "For brands that need consistent local visibility and stronger content signals.",
        priceText: "Custom Pricing",
        tier: "mid",
        features: ["Content cluster strategy", "Internal link architecture", "Competitor benchmarking", "Priority fixes"],
      },
      {
        name: "SEO Authority",
        description: "For competitive niches requiring deeper strategy and long-term authority building.",
        priceText: "Custom Pricing",
        tier: "top",
        features: ["Advanced technical roadmap", "Multi-location SEO systems", "Schema strategy", "High-intent landing plans"],
      },
    ],
  },
  {
    slug: "social-media",
    title: "Social Media Marketing Pricing",
    subtitle: "Content and campaign systems built for reach, engagement, and business outcomes.",
    defaultServiceOption: "Social Media Marketing",
    entryStartingPrice: "₹15,000",
    plans: [
      {
        name: "Social Starter",
        description: "A structured baseline for brands that need consistency and quality on social channels.",
        priceText: "Starting ₹15,000",
        tier: "entry",
        features: ["Content calendar", "Creative post design", "Hashtag and caption strategy", "Monthly performance review"],
      },
      {
        name: "Social Growth",
        description: "For brands that need a stronger content engine and consistent audience growth.",
        priceText: "Custom Pricing",
        tier: "mid",
        features: ["Reels-first framework", "Campaign-led posting", "UGC and proof strategy", "Channel optimization"],
      },
      {
        name: "Social Scale",
        description: "For serious growth targets with omni-channel brand and lead generation goals.",
        priceText: "Custom Pricing",
        tier: "top",
        features: ["Multi-platform strategy", "Paid + organic coordination", "Creator collaborations", "Creative sprint support"],
      },
    ],
  },
  {
    slug: "ads-management",
    title: "Google Ads Management Pricing",
    subtitle: "Performance-driven ad strategy focused on qualified leads and efficient spend.",
    defaultServiceOption: "Google Ads Management",
    entryStartingPrice: "₹20,000",
    plans: [
      {
        name: "Ads Starter",
        description: "For businesses launching Google Ads with clear setup and control.",
        priceText: "Starting ₹20,000",
        tier: "entry",
        features: ["Campaign setup", "Keyword and audience targeting", "Basic conversion tracking", "Weekly optimization"],
      },
      {
        name: "Ads Growth",
        description: "For active advertisers needing better CPL and conversion consistency.",
        priceText: "Custom Pricing",
        tier: "mid",
        features: ["Landing page alignment", "Negative keyword systems", "Ad copy testing", "Bid strategy refinement"],
      },
      {
        name: "Ads Scale",
        description: "For high-intent lead funnels and aggressive monthly performance targets.",
        priceText: "Custom Pricing",
        tier: "top",
        features: ["Full-funnel architecture", "Cross-campaign testing", "Attribution framework", "Executive-level reporting"],
      },
    ],
  },
  {
    slug: "email-marketing",
    title: "Email Marketing Pricing",
    subtitle: "Lifecycle-based email campaigns that nurture leads and improve repeat revenue.",
    defaultServiceOption: "Email Marketing",
    entryStartingPrice: "₹12,000",
    plans: [
      {
        name: "Email Starter",
        description: "For businesses starting consistent email communication and basic automation.",
        priceText: "Starting ₹12,000",
        tier: "entry",
        features: ["Template setup", "Welcome flow", "Monthly newsletter calendar", "Basic performance tracking"],
      },
      {
        name: "Email Growth",
        description: "For teams that need segmented campaigns and stronger conversion sequences.",
        priceText: "Custom Pricing",
        tier: "mid",
        features: ["Audience segmentation", "Conversion sequence writing", "A/B subject line testing", "Deliverability improvements"],
      },
      {
        name: "Email Scale",
        description: "For brands requiring advanced lifecycle automation and retention strategy.",
        priceText: "Custom Pricing",
        tier: "top",
        features: ["Advanced automation trees", "CRM behavior triggers", "Revenue-focused campaign planning", "Quarterly optimization sprints"],
      },
    ],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design Pricing",
    subtitle: "Brand-forward visuals for campaigns, content, and high-conversion communication.",
    defaultServiceOption: "Graphic Design",
    entryStartingPrice: "₹10,000",
    plans: [
      {
        name: "Design Starter",
        description: "Great for businesses that need a reliable stream of quality branded creatives.",
        priceText: "Starting ₹10,000",
        tier: "entry",
        features: ["Social post creatives", "Simple marketing collateral", "Brand consistency checks", "Quick turnaround support"],
      },
      {
        name: "Design Growth",
        description: "For teams running frequent campaigns and multi-format design needs.",
        priceText: "Custom Pricing",
        tier: "mid",
        features: ["Campaign packs", "Sales deck design", "Ad creative variations", "Priority revision cycles"],
      },
      {
        name: "Design Scale",
        description: "For brands requiring a strategic design partner across departments and campaigns.",
        priceText: "Custom Pricing",
        tier: "top",
        features: ["Brand system expansion", "Multi-channel assets", "Creative direction support", "Design ops collaboration"],
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design Pricing",
    subtitle: "User-first design systems that improve clarity, trust, and conversion flow.",
    defaultServiceOption: "UI/UX Design",
    entryStartingPrice: "₹22,000",
    plans: [
      {
        name: "UX Starter",
        description: "For focused UX cleanup and interface improvement on key user journeys.",
        priceText: "Starting ₹22,000",
        tier: "entry",
        features: ["UX audit", "Wireframes for key pages", "UI refresh for core screens", "Mobile usability improvements"],
      },
      {
        name: "UX Growth",
        description: "For products needing stronger information architecture and conversion flow.",
        priceText: "Custom Pricing",
        tier: "mid",
        features: ["Flow redesign", "Component library planning", "Prototype validation", "Conversion friction analysis"],
      },
      {
        name: "UX Scale",
        description: "For mature products requiring systematic design and cross-team collaboration.",
        priceText: "Custom Pricing",
        tier: "top",
        features: ["Design system foundation", "Research-backed iteration cycles", "Experiment backlog design", "Stakeholder alignment workshops"],
      },
    ],
  },
  {
    slug: "photography-videography",
    title: "Photography & Videography Pricing",
    subtitle: "Commercial-grade visual production for brand trust, campaigns, and sales assets.",
    defaultServiceOption: "Photography & Videography",
    entryStartingPrice: "₹30,000",
    plans: [
      {
        name: "Visual Starter",
        description: "For businesses that need crisp foundational visual assets for marketing.",
        priceText: "Starting ₹30,000",
        tier: "entry",
        features: ["Half-day shoot", "Basic edit package", "Usage-ready social crops", "Delivery within timeline"],
      },
      {
        name: "Visual Growth",
        description: "For brands running regular campaigns needing richer storytelling and asset depth.",
        priceText: "Custom Pricing",
        tier: "mid",
        features: ["Multi-scene shoot planning", "Video + photo bundle", "Campaign-specific edits", "Creative direction support"],
      },
      {
        name: "Visual Scale",
        description: "For full production engagements with strategy, scripting, and advanced execution.",
        priceText: "Custom Pricing",
        tier: "top",
        features: ["End-to-end production", "Drone and advanced equipment options", "Storyboarding and scripting", "Multi-format distribution edits"],
      },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Automation Pricing",
    subtitle: "Automations that reduce repetitive work and speed up lead handling and operations.",
    defaultServiceOption: "AI Automation",
    entryStartingPrice: "₹35,000",
    plans: [
      {
        name: "Automation Starter",
        description: "For teams implementing their first practical AI workflow with clear ROI.",
        priceText: "Starting ₹35,000",
        tier: "entry",
        features: ["Workflow audit", "One core automation setup", "Team onboarding", "Performance monitoring basics"],
      },
      {
        name: "Automation Growth",
        description: "For businesses scaling automations across sales, support, and marketing tasks.",
        priceText: "Custom Pricing",
        tier: "mid",
        features: ["Multi-step automations", "Tool integrations", "Error handling and logs", "Optimization checkpoints"],
      },
      {
        name: "Automation Scale",
        description: "For advanced organizations building AI-backed ops at scale with governance.",
        priceText: "Custom Pricing",
        tier: "top",
        features: ["Cross-team automation architecture", "Custom API workflows", "Security and review controls", "Quarterly automation roadmap"],
      },
    ],
  },
];

export const allPricingConfig: PricingServiceConfig = {
  slug: "all",
  title: "All Services Pricing",
  subtitle: "Flexible pricing strategy across web, marketing, design, and automation services.",
  defaultServiceOption: "Not Sure - Need Guidance",
  entryStartingPrice: "₹10,000",
  plans: [
    {
      name: "Entry Plan",
      description: "For businesses getting started with one focused growth initiative.",
      priceText: "Starting ₹10,000",
      tier: "entry",
      features: ["Single service focus", "Fast onboarding", "Practical execution roadmap", "Clear deliverable timeline"],
    },
    {
      name: "Growth Plan",
      description: "For teams combining services and targeting stronger monthly outcomes.",
      priceText: "Custom Pricing",
      tier: "mid",
      features: ["Multi-service execution", "Channel coordination", "Weekly strategy support", "Performance improvement cycles"],
    },
    {
      name: "Scale Plan",
      description: "For serious growth goals with integrated design, marketing, and automation systems.",
      priceText: "Custom Pricing",
      tier: "top",
      features: ["Cross-channel strategy", "Senior-led planning", "Custom implementation scope", "Dedicated growth consultation"],
    },
  ],
};

export function getPricingConfigBySlug(slug: string) {
  return pricingServiceConfigs.find((config) => config.slug === slug) ?? null;
}


