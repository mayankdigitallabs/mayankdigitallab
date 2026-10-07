// E-commerce Ecosystem: hub + per-marketplace pages.
// Only list a marketplace here if the team can actually deliver on it.
// Add or remove entries and the hub, homepage section, nav, sitemap and pages update together.

export type MarketplaceFaq = { question: string; answer: string };

export type Marketplace = {
  slug: string;
  name: string;
  /** Short label used on logo cards */
  cardTagline: string;
  /** Metadata (title <= 38 chars, description 150-158 chars) */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Platform-specific extras shown on the marketplace page */
  extrasHeading: string;
  extras: { title: string; detail: string }[];
  /** True for brand or partner-program channels, which show an extra eligibility note */
  partnerProgram?: boolean;
  faqs: MarketplaceFaq[];
};

export const marketplaces: Marketplace[] = [
  {
    slug: "amazon-account-management",
    name: "Amazon",
    cardTagline: "Seller Central, PPC and Brand Registry",
    metaTitle: "Amazon Account Management Services",
    metaDescription:
      "Amazon account management services for Indian brands. Listings, A+ Content, PPC, inventory and account health handled by one team. Get a free account audit.",
    h1: "Amazon Account Management Services",
    intro:
      "Amazon account management means one team runs your Seller Central account end to end: listings, content, pricing, ads, inventory and account health. We set up and run Amazon for brands that want sales growth without hiring an in-house marketplace team.",
    extrasHeading: "Amazon-specific work we handle",
    extras: [
      {
        title: "Amazon PPC (Sponsored Ads)",
        detail:
          "Sponsored Products, Brands and Display campaigns with keyword harvesting, negative keyword hygiene and weekly bid and budget changes against your target ACoS."
      },
      {
        title: "Brand Registry",
        detail:
          "Trademark-backed Brand Registry enrolment, plus brand protection basics such as reporting hijackers and incorrect listing edits."
      },
      {
        title: "A+ Content and Brand Store",
        detail:
          "Enhanced brand content, comparison charts and a multi-page Brand Store built around your product range and top search terms."
      },
      {
        title: "FBA and FBM planning",
        detail:
          "Choosing the right fulfilment model per SKU, inbound shipment planning and stock-out prevention so you keep the Buy Box."
      },
      {
        title: "Account health and policy issues",
        detail:
          "Monitoring the Account Health dashboard, answering policy warnings and filing plans of action when a listing or account is flagged."
      }
    ],
    faqs: [
      {
        question: "Do you need access to my Seller Central account?",
        answer:
          "You always own the account. We work through limited-access user permissions that you grant and can remove at any time, so you keep full control of your brand, funds and data."
      },
      {
        question: "Do you manage Amazon PPC with a fixed ACoS target?",
        answer:
          "We agree a target ACoS or ROAS per product group during onboarding, based on your margins. Reports show spend, sales and ACoS by campaign so you can see exactly what the budget did."
      }
    ]
  },
  {
    slug: "flipkart-seller-account-management",
    name: "Flipkart",
    cardTagline: "Seller Hub and Flipkart Ads",
    metaTitle: "Flipkart Seller Account Management",
    metaDescription:
      "Flipkart seller account management for brands and D2C sellers. Seller Hub setup, catalogue, Flipkart Ads, returns and sale events handled. Get a free audit.",
    h1: "Flipkart Seller Account Management",
    intro:
      "Flipkart seller account management covers the full Seller Hub workflow: registration, catalogue, pricing, ads, order issues and returns. We run it as one monthly service so your listings stay accurate and your ad spend stays accountable.",
    extrasHeading: "Flipkart-specific work we handle",
    extras: [
      {
        title: "Seller Hub setup and compliance",
        detail:
          "Registration, GST and bank verification, category approvals and brand-related documentation so you can start listing without back-and-forth."
      },
      {
        title: "Flipkart Ads",
        detail:
          "Product listing ads and search campaigns with budget pacing, keyword and placement review, and reporting tied to orders, not just clicks."
      },
      {
        title: "Catalogue quality",
        detail:
          "Complete attribute data, image standards and titles that match Flipkart catalogue guidelines, which reduces listing rejections and quality flags."
      },
      {
        title: "Sale event planning",
        detail:
          "Stock, pricing and promotion planning ahead of large sale events so you are not out of stock or mispriced when traffic peaks."
      },
      {
        title: "Returns, RTO and order issues",
        detail:
          "Tracking return and RTO reasons, raising claims where eligible and fixing the listing or packaging problems that cause repeat returns."
      }
    ],
    faqs: [
      {
        question: "Can you manage Flipkart if I already sell on Amazon?",
        answer:
          "Yes. Most clients run both. We keep catalogue data, pricing rules and inventory consistent across the two so you do not oversell, and report both in the same monthly dashboard."
      },
      {
        question: "Who handles returns and RTO on Flipkart?",
        answer:
          "We monitor return and RTO reports, raise claims where you are eligible and flag the listing or packaging issues behind repeat returns. Physical returns handling stays with your warehouse or logistics partner."
      }
    ]
  },
  {
    slug: "myntra-brand-account-management",
    name: "Myntra",
    cardTagline: "Brand onboarding and style-guide compliance",
    metaTitle: "Myntra Brand Account Management",
    metaDescription:
      "Myntra brand account management for fashion and lifestyle labels. Onboarding, style-guide compliant catalogue, ads and reporting from one team. Free audit.",
    h1: "Myntra Brand Account Management",
    intro:
      "Myntra brand account management is the work of onboarding a fashion or lifestyle label, building a catalogue that follows Myntra style guidelines, and then running ads, stock and performance reviews each season. We handle that as one managed service.",
    extrasHeading: "Myntra-specific work we handle",
    extras: [
      {
        title: "Brand onboarding",
        detail:
          "Preparing brand, trademark and commercial documentation, and coordinating the onboarding process so your brand reaches the live catalogue faster."
      },
      {
        title: "Style-guide compliance",
        detail:
          "Image angles, background and size standards, size charts, fabric and care attributes, and naming conventions that match Myntra content guidelines."
      },
      {
        title: "Seasonal assortment planning",
        detail:
          "Planning which styles to list and refresh around seasons and sale windows, with stock depth checked per size."
      },
      {
        title: "Myntra Ads",
        detail:
          "Ad campaigns on high-intent placements with creative and budget changes based on style-level performance."
      },
      {
        title: "Returns and size-fit analysis",
        detail:
          "Reading return reasons by style and size, then fixing size charts, images and descriptions that drive fit-related returns."
      }
    ],
    faqs: [
      {
        question: "How long does Myntra brand onboarding take?",
        answer:
          "Timelines depend on Myntra's category review and how ready your documents and catalogue are. We prepare everything in advance so the process is not delayed on your side, but approval timing is decided by Myntra."
      },
      {
        question: "Do you do product photography for Myntra listings?",
        answer:
          "Yes, as an add-on. We produce images to Myntra style-guide specifications, or we review your existing shoots and tell you which ones need a reshoot before submission."
      }
    ]
  },
  {
    slug: "nike-partner-program-support",
    name: "Nike",
    cardTagline: "Brand and partner program support",
    metaTitle: "Nike Partner Program Support",
    metaDescription:
      "Support for authorised sportswear and footwear partners selling Nike-brand products online. Catalogue, content compliance and reporting. Get a free audit.",
    h1: "Nike Partner Program Support",
    intro:
      "Nike partner program support is for authorised resellers, distributors and brand partners who sell Nike-brand products online. We help you meet the content, catalogue and reporting requirements of your partner agreement across the channels you sell on.",
    partnerProgram: true,
    extrasHeading: "Partner-program work we handle",
    extras: [
      {
        title: "Authorisation and documentation",
        detail:
          "Organising your reseller or distributor authorisation and brand documents so listing approvals on marketplaces go through cleanly."
      },
      {
        title: "Brand content compliance",
        detail:
          "Titles, images, claims and pricing presentation that follow the brand guidelines in your partner agreement."
      },
      {
        title: "Size and variant catalogue",
        detail:
          "Accurate size, colourway and style-code mapping so variants display correctly and stock stays in sync."
      },
      {
        title: "Pricing and MAP monitoring",
        detail:
          "Watching live prices against agreed minimum advertised price rules and flagging breaches by other sellers."
      },
      {
        title: "Reporting for brand reviews",
        detail:
          "Sell-through, stock and ad reports shaped to the format your brand contact expects."
      }
    ],
    faqs: [
      {
        question: "Can you get me approved to sell Nike products?",
        answer:
          "No. Authorisation to sell Nike-brand products comes from Nike or its authorised distributors. We help authorised partners with catalogue, compliance and reporting once that approval is in place."
      },
      {
        question: "Are you affiliated with Nike?",
        answer:
          "No. Mayank Digital Labs is an independent agency. Nike is a trademark of its owner and is used here only to describe the channel we support."
      }
    ]
  },
  {
    slug: "tira-beauty-seller-onboarding",
    name: "Tira",
    cardTagline: "Beauty brand onboarding and catalogue",
    metaTitle: "Tira Beauty Seller Onboarding",
    metaDescription:
      "Tira beauty seller onboarding for cosmetics and personal care brands. Brand onboarding, shade and ingredient catalogue, ads and reporting. Free audit.",
    h1: "Tira Beauty Seller Onboarding and Management",
    intro:
      "Tira beauty seller onboarding is the process of getting a cosmetics or personal care brand approved and live on Tira, then managing its catalogue, content and performance. We prepare the brand, run the catalogue and report on results monthly.",
    partnerProgram: true,
    extrasHeading: "Tira-specific work we handle",
    extras: [
      {
        title: "Brand onboarding",
        detail:
          "Preparing brand story, licences, product documents and commercial details, and coordinating the onboarding steps with the platform team."
      },
      {
        title: "Shade and variant catalogue",
        detail:
          "Shade-level listings with swatch images, sizes and variant mapping so shoppers can pick the right product."
      },
      {
        title: "Ingredient and regulatory fields",
        detail:
          "Ingredient lists, usage instructions, batch, expiry and manufacturer details filled in as the category requires."
      },
      {
        title: "Brand content and visuals",
        detail:
          "Product images, short video and benefit-led descriptions written for beauty shoppers."
      },
      {
        title: "Promotions and ads",
        detail:
          "Launch offers, bundles and ad placements planned against stock and margin, with a monthly result review."
      }
    ],
    faqs: [
      {
        question: "Do you guarantee approval on Tira?",
        answer:
          "No. Approval is decided by the platform. We make sure your brand documents, catalogue and product compliance details are complete and well presented before you apply, which avoids avoidable delays."
      },
      {
        question: "Which beauty categories can you manage?",
        answer:
          "Makeup, skincare, haircare, fragrance and personal care. Category rules differ, so we check the requirements for your category during the free account audit."
      }
    ]
  }
];

export function getMarketplace(slug: string): Marketplace | undefined {
  return marketplaces.find((m) => m.slug === slug);
}

/** Work included for every marketplace (same template on each page). */
export const commonResponsibilities = [
  {
    title: "Account setup",
    detail: "Registration, tax and bank verification, category approvals and user roles."
  },
  {
    title: "Listing and catalogue creation",
    detail: "Titles, attributes, images and variants written to each platform's catalogue rules."
  },
  {
    title: "A+ content or brand store",
    detail: "Rich brand content and storefront pages where the platform supports them."
  },
  {
    title: "Pricing and inventory sync",
    detail: "Pricing rules and stock levels kept consistent so you do not oversell."
  },
  {
    title: "Ads management",
    detail: "Campaign setup, bid and budget changes, and spend reported against sales."
  },
  {
    title: "Returns and order issues",
    detail: "Return reasons, claims and order problems tracked and followed up."
  },
  {
    title: "Account health",
    detail: "Policy warnings, listing flags and quality scores watched and fixed early."
  }
];

export const processSteps = [
  { step: "01", title: "Onboard", detail: "Free account audit, goals, access and documents collected." },
  { step: "02", title: "Set up", detail: "Account, catalogue, content and ad structure built." },
  { step: "03", title: "Launch", detail: "Listings go live with checked pricing and stock." },
  { step: "04", title: "Optimize", detail: "Weekly changes to ads, content and pricing from real data." },
  { step: "05", title: "Report", detail: "One dashboard and one monthly report across every marketplace." }
];

/** No prices published: scope depends on SKU count and marketplaces, so quotes follow the free audit. */
export const servicePackages = [
  {
    badge: "Starter",
    name: "Setup",
    summary: "For brands launching on a marketplace for the first time.",
    points: [
      "Account registration and verification",
      "Catalogue and listing creation",
      "Basic content and image checks",
      "Launch checklist and handover"
    ]
  },
  {
    badge: "Growth",
    name: "Management and Ads",
    summary: "For live sellers who want steady sales growth.",
    featured: true,
    points: [
      "Everything in Starter",
      "Monthly listing and content optimisation",
      "Ads management with weekly changes",
      "Pricing, inventory and returns follow-up",
      "Monthly performance report"
    ]
  },
  {
    badge: "Full Management",
    name: "Done-for-you",
    summary: "For brands that want us to run every marketplace.",
    points: [
      "Everything in Growth",
      "Multi-marketplace catalogue and stock sync",
      "Account health and policy handling",
      "Sale event planning",
      "Dedicated account manager and one dashboard"
    ]
  }
];

export const addOns = [
  { title: "Product photography", detail: "Marketplace-ready images, lifestyle shots and short video." },
  { title: "SEO-optimised listings", detail: "Keyword research and listing copy for marketplace search." },
  { title: "Ad management", detail: "Standalone ads management for sellers who handle the rest in-house." },
  { title: "Reporting", detail: "Custom dashboards and monthly reviews across channels." }
];

/** What the monthly report covers. Replace or extend with real client numbers when available. */
export const reportMetrics = [
  "Sales and units by marketplace and SKU",
  "Ad spend, ACoS or ROAS by campaign",
  "Listing quality and catalogue issues fixed",
  "Return and cancellation rate with reasons",
  "Account health and open policy issues",
  "Next month's priorities"
];

/**
 * Add real, approved client results here and they will render on the hub and marketplace pages.
 * Left empty on purpose: do not publish numbers that were not measured.
 */
export const caseStudies: {
  client: string;
  marketplace: string;
  result: string;
  detail: string;
}[] = [];

export const hubFaqs: MarketplaceFaq[] = [
  {
    question: "How much does marketplace account management cost?",
    answer:
      "Pricing depends on how many marketplaces you sell on, how many SKUs you have and whether ads are included. We give a fixed monthly quote after a free account audit, so you know the scope before you commit."
  },
  {
    question: "How long does it take to go live on a marketplace?",
    answer:
      "If your documents are ready, account setup and catalogue creation usually take two to four weeks. Brand onboarding on platforms like Myntra and Tira also depends on the platform's own review time."
  },
  {
    question: "Who owns the marketplace account?",
    answer:
      "You do. Every account is registered in your business name and you keep the login, funds and data. We work through limited-access roles that you can remove at any time."
  },
  {
    question: "Can one team manage all my marketplaces?",
    answer:
      "Yes. That is the point of the ecosystem service: one team, one dashboard and one monthly report across every marketplace you select."
  },
  {
    question: "Do you guarantee sales or rankings?",
    answer:
      "No. Marketplace rankings and approvals are decided by the platforms. We control the inputs: catalogue quality, content, pricing, ads and account health, and we report the results openly."
  }
];

/** Reused from the live Nouriva e-commerce project (data/projects.ts). Swap for a dedicated hero when one is ready. */
export const ecommerceHeroImage =
  "https://images.unsplash.com/photo-1461532257246-777de18cd58b?auto=format&fit=crop&w=1400&q=80";
