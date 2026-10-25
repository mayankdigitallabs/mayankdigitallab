import { FAQItem } from "@/lib/types";

export type IndustryIcon =
  | "search"
  | "map"
  | "star"
  | "whatsapp"
  | "ads"
  | "website"
  | "social"
  | "video"
  | "calendar"
  | "analytics"
  | "linkedin"
  | "users"
  | "shield";

export type Industry = {
  slug: string;
  name: string;
  cardTitle: string;
  cardDescription: string;
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  keywords: string[];
  image: string;
  imageAlt: string;
  label: string;
  heading: [string, string, string];
  subtitle: string;
  problemsTitle: string;
  intro: string;
  problems: { title: string; description: string }[];
  servicesTitle: string;
  services: { icon: IndustryIcon; title: string; description: string }[];
  // One list per tier in industryPackageTiers, same order.
  packagePoints: [string[], string[], string[]];
  steps: { when: string; title: string; detail: string }[];
  ctaTitle: string;
  faqs: FAQItem[];
  relatedLinks: { label: string; href: string; description: string }[];
  whatsappText: string;
};

// Prices mirror the SEO, ads, and social retainers in data/pricing.ts.
export const industryPackageTiers = [
  {
    badge: "Starter",
    name: "Get Found Locally",
    price: "INR 9,999/month",
    note: "Best for a single location",
    featured: false
  },
  {
    badge: "Most Popular",
    name: "Steady Enquiries",
    price: "INR 19,999/month",
    note: "SEO + ads management",
    featured: true
  },
  {
    badge: "Growth",
    name: "Market Leader",
    price: "INR 34,999+/month",
    note: "Multi-channel, multi-location",
    featured: false
  }
] as const;

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;

export const industries: Industry[] = [
  {
    slug: "digital-marketing-for-doctors",
    name: "Doctors & Clinics",
    cardTitle: "Doctors & Clinics",
    cardDescription: "More patient appointments from Google Maps, local SEO, and WhatsApp booking.",
    metaTitle: "Digital Marketing for Doctors 2026",
    metaDescription:
      "Digital marketing for doctors and clinics in India: get more patient bookings from Google Maps, local SEO, and WhatsApp. Plans from INR 9,999/month in 2026.",
    ogTitle: "Digital Marketing for Doctors & Clinics in India (2026)",
    keywords: [
      "digital marketing for doctors",
      "clinic marketing india",
      "seo for doctors",
      "google my business for clinics",
      "healthcare digital marketing agency"
    ],
    image: pexels(4021775),
    imageAlt: "Doctor in scrubs with stethoscope, digital marketing for doctors and clinics",
    label: "FOR DOCTORS & CLINICS",
    heading: ["More patients.", "Fewer empty", "OPD slots."],
    subtitle:
      "Patients now pick a doctor on Google Maps before they ever call. We make sure your clinic shows up first, looks trustworthy, and is easy to book.",
    problemsTitle: "Why good clinics still lose patients online",
    intro:
      "Digital marketing for doctors means getting your clinic found on Google when a nearby patient searches for your speciality, and making it easy for them to book. Most clinics lose these patients to a competitor with more reviews, not better care.",
    problems: [
      {
        title: "Not visible on Google Maps",
        description:
          "\"Dermatologist near me\" or \"child specialist in Sector 56\" shows three clinics in the map pack. If your Google Business Profile is incomplete, you are not one of them."
      },
      {
        title: "Too few reviews",
        description:
          "A clinic with 12 reviews loses to one with 340, even if your outcomes are better. Most happy patients never leave a review unless you ask the right way."
      },
      {
        title: "Phone keeps ringing during OPD",
        description:
          "Staff miss calls while handling patients at the counter. Every missed call is a patient who books with the next clinic on the list."
      },
      {
        title: "Website that does not convert",
        description:
          "Slow pages, no doctor profile, no timings, no booking button. Patients bounce back to Google and pick someone else within seconds."
      }
    ],
    servicesTitle: "Patient acquisition for clinics, done properly",
    services: [
      {
        icon: "map",
        title: "Google Business Profile",
        description:
          "Complete setup with speciality categories, services, photos, timings, and weekly posts so you rank in the local map pack."
      },
      {
        icon: "star",
        title: "Review Generation System",
        description:
          "A simple WhatsApp follow-up after each visit that asks happy patients for a Google review. Clinics typically add 20 to 40 reviews a month."
      },
      {
        icon: "search",
        title: "Local SEO for Specialities",
        description:
          "Pages for each treatment and area you serve, such as \"PCOS treatment in Dwarka\", so you rank for the exact searches patients type."
      },
      {
        icon: "calendar",
        title: "WhatsApp Appointment Booking",
        description:
          "Patients book, reschedule, and get reminders on WhatsApp. Fewer no-shows and less pressure on your front desk."
      },
      {
        icon: "ads",
        title: "Google Ads for High-Value Treatments",
        description:
          "Targeted campaigns for treatments that matter most to your practice, with call tracking so you know cost per appointment."
      },
      {
        icon: "shield",
        title: "Compliance-Aware Content",
        description:
          "Content that educates without making outcome guarantees or misleading claims, in line with NMC professional conduct guidelines."
      }
    ],
    packagePoints: [
      [
        "Google Business Profile setup and weekly posts",
        "Review request system on WhatsApp",
        "Local SEO for 1 location and up to 5 treatments",
        "Monthly report: calls, direction requests, reviews"
      ],
      [
        "Everything in Starter",
        "Google Ads management for 1 to 2 treatments",
        "Treatment pages written and optimised each month",
        "Call tracking and cost per appointment reporting"
      ],
      [
        "Everything in Steady Enquiries",
        "Multiple branches or doctors",
        "Instagram and YouTube patient education content",
        "WhatsApp booking bot with reminders"
      ]
    ],
    steps: [
      {
        when: "Week 1 to 2",
        title: "Audit and fix the basics",
        detail: "We fix your Google profile, NAP details, website speed, and booking buttons so no enquiry is wasted."
      },
      {
        when: "Week 3 to 6",
        title: "Reviews and content",
        detail: "The review system goes live and treatment pages are published for your top searches."
      },
      {
        when: "Month 2 to 3",
        title: "Ads and scale",
        detail: "Ads run on proven treatments, and budget moves to whatever brings appointments at the lowest cost."
      }
    ],
    ctaTitle: "Want to see how many patients you are missing?",
    faqs: [
      {
        question: "Is digital marketing allowed for doctors in India?",
        answer:
          "Yes, with limits. NMC guidelines restrict exaggerated claims, outcome guarantees, and paid testimonials. You can still run an informative website, a Google Business Profile, patient education content, and ads that describe your services and timings. We keep all content factual and avoid anything that could be read as solicitation or a guaranteed result."
      },
      {
        question: "How long does it take for a clinic to rank on Google Maps?",
        answer:
          "Most clinics see a clear jump in map pack visibility within 6 to 10 weeks once the profile is complete and reviews start coming in. Highly competitive specialities in metro areas, such as dermatology or dental in Gurugram, can take 3 to 4 months to reach the top three positions."
      },
      {
        question: "How much should a clinic spend on digital marketing?",
        answer:
          "A single-doctor clinic usually does well with INR 9,999 to 19,999 a month for SEO and profile management, plus INR 10,000 to 30,000 in Google Ads spend if you want faster results. Multi-speciality clinics and hospitals spend more because they target many treatments across several areas."
      },
      {
        question: "Do you work with dentists, physiotherapists, and other specialists?",
        answer:
          "Yes. We work with dentists, dermatologists, gynaecologists, paediatricians, physiotherapists, homeopaths, ayurveda clinics, and diagnostic centres. The channels are the same, but keywords, content, and ad strategy are planned around how patients search for each speciality."
      },
      {
        question: "Will you manage our Google reviews and reply to them?",
        answer:
          "Yes. We set up a review request flow and draft polite, privacy-safe replies to every review, including negative ones. We never post fake reviews or buy them, because Google removes them and it can get your profile suspended."
      }
    ],
    relatedLinks: [
      {
        label: "Digital Marketing for Clinics in India",
        href: "/blog/digital-marketing-for-clinics-india",
        description: "Full 2026 strategy guide for clinics, with channel-by-channel advice."
      },
      {
        label: "How to Get Google Reviews Fast",
        href: "/blog/how-to-get-google-reviews-fast-2026",
        description: "The exact review request process we use for clinics and local businesses."
      },
      {
        label: "AI Chatbot + CRM Automation",
        href: "/ai-chatbot-crm-automation",
        description: "Automate WhatsApp booking, reminders, and patient follow-ups."
      }
    ],
    whatsappText: "Hi! I run a clinic and want more patient appointments online. Can we talk?"
  },
  {
    slug: "digital-marketing-for-lawyers",
    name: "Lawyers & Law Firms",
    cardTitle: "Lawyers & Law Firms",
    cardDescription: "Bar Council compliant websites, local SEO, and content that builds trust.",
    metaTitle: "Digital Marketing for Lawyers 2026",
    metaDescription:
      "Digital marketing for lawyers and law firms in India: Bar Council compliant websites, local SEO, and legal content that brings client enquiries in 2026.",
    ogTitle: "Digital Marketing for Lawyers & Law Firms in India (2026)",
    keywords: [
      "digital marketing for lawyers",
      "law firm seo india",
      "lawyer website design",
      "advocate online presence",
      "legal marketing agency"
    ],
    image: pexels(6077326),
    imageAlt: "Judge's gavel on a wooden desk, digital marketing for lawyers and law firms",
    label: "FOR LAWYERS & LAW FIRMS",
    heading: ["Be the advocate", "clients find", "first."],
    subtitle:
      "People search before they call a lawyer. We build a professional, Bar Council compliant online presence that answers their questions and earns their trust.",
    problemsTitle: "Why clients cannot find your practice",
    intro:
      "Digital marketing for lawyers in India is mostly about being findable and credible, not advertising. Bar Council of India rules restrict solicitation, but they allow a website with factual information and published legal knowledge, and that is where most firms are weak.",
    problems: [
      {
        title: "No website, or an outdated one",
        description:
          "Clients search \"divorce lawyer in Saket\" or \"property dispute advocate Gurugram\" and find directory listings, not you."
      },
      {
        title: "Relying only on referrals",
        description:
          "Referrals are great but unpredictable. One slow quarter in referrals means one slow quarter in revenue."
      },
      {
        title: "Fear of breaking BCI rules",
        description:
          "Many advocates avoid online presence completely because they are unsure what is allowed. That leaves the field open to directories and aggregators."
      },
      {
        title: "No content that answers questions",
        description:
          "Clients have urgent questions about bail, maintenance, cheque bounce, or RERA. Firms that answer them online get the call."
      }
    ],
    servicesTitle: "Compliant online presence for legal practices",
    services: [
      {
        icon: "website",
        title: "Professional Law Firm Website",
        description:
          "Factual profile, practice areas, enrolment details, chamber address, and contact, built to the information allowed under BCI Rule 36."
      },
      {
        icon: "search",
        title: "Practice Area SEO",
        description:
          "Educational pages on topics like \"how to file a cheque bounce case\" that rank for the questions your future clients search."
      },
      {
        icon: "map",
        title: "Google Business Profile",
        description:
          "Correct chamber or office listing with practice areas and timings, so you appear in local searches near the court you practise in."
      },
      {
        icon: "linkedin",
        title: "LinkedIn for Corporate Practice",
        description:
          "Thought leadership on LinkedIn for corporate, tax, and IP lawyers who want in-house counsel and founders to know their name."
      },
      {
        icon: "whatsapp",
        title: "Enquiry Handling",
        description:
          "A simple enquiry form and WhatsApp flow that collects matter type and city, so you only spend time on relevant consultations."
      },
      {
        icon: "shield",
        title: "Compliance Review",
        description:
          "Every page is checked against BCI norms: no comparisons, no success-rate claims, no testimonials, and no solicitation language."
      }
    ],
    packagePoints: [
      [
        "Google Business Profile setup for your chamber",
        "On-page SEO for your existing website",
        "2 educational legal articles each month",
        "Monthly report: searches, calls, and enquiries"
      ],
      [
        "Everything in Starter",
        "4 practice area articles each month",
        "LinkedIn profile and content for 1 partner",
        "Enquiry form and WhatsApp intake flow"
      ],
      [
        "Everything in Steady Enquiries",
        "Multi-partner or multi-city firms",
        "Full practice area content hub",
        "Quarterly compliance review of all published content"
      ]
    ],
    steps: [
      {
        when: "Week 1 to 2",
        title: "Compliance and profile check",
        detail: "We review what is allowed for your practice and fix your website and Google listing first."
      },
      {
        when: "Week 3 to 8",
        title: "Publish legal knowledge",
        detail: "Practice area articles go live, written in plain language and reviewed by you before publishing."
      },
      {
        when: "Month 3 onward",
        title: "Grow search visibility",
        detail: "As articles rank, enquiries rise steadily, and we expand into the topics that bring the most relevant matters."
      }
    ],
    ctaTitle: "Want a compliant online presence for your practice?",
    faqs: [
      {
        question: "Can lawyers advertise in India?",
        answer:
          "No. Rule 36 of the Bar Council of India Rules prohibits advocates from advertising or soliciting work. Since 2008, advocates may run a website showing name, address, contact details, enrolment number, qualifications, and areas of practice. Publishing educational legal content is also generally accepted. Paid ads and testimonials are not, so we do not run them for lawyers."
      },
      {
        question: "How do lawyers get clients online without advertising?",
        answer:
          "By being easy to find and genuinely helpful. A factual website, a complete Google Business Profile, and articles that answer real legal questions bring people to you when they search. They read your content, see your experience, and contact you on their own, which is not solicitation."
      },
      {
        question: "What should a law firm website include?",
        answer:
          "Your name, enrolment number, qualifications, practice areas, chamber or office address, contact details, and a professional photo. Add educational articles for your main practice areas. Avoid testimonials, success rates, fee comparisons, and words like best or top, as these can be treated as advertising."
      },
      {
        question: "How long does SEO take for a law firm?",
        answer:
          "Local searches for your name and chamber improve within 4 to 8 weeks. Ranking practice area articles for competitive searches like \"divorce lawyer Delhi\" usually takes 4 to 6 months of consistent publishing, because legal topics are competitive and Google expects strong expertise signals."
      },
      {
        question: "Do you write the legal content yourselves?",
        answer:
          "We research and draft articles in plain language, then you or your associate review them for legal accuracy before anything goes live. Nothing is published without your approval, because the content carries your name and professional reputation."
      }
    ],
    relatedLinks: [
      {
        label: "Local SEO Checklist for Small Businesses",
        href: "/blog/local-seo-checklist-small-business-2026",
        description: "The steps we follow to make a practice show up in local searches."
      },
      {
        label: "Complete SEO Guide 2026",
        href: "/blog/complete-seo-guide-2026",
        description: "How content and SEO bring enquiries without paid advertising."
      },
      {
        label: "Website Development Services",
        href: "/website-development",
        description: "Professional websites built for speed, trust, and enquiries."
      }
    ],
    whatsappText: "Hi! I am an advocate and want to build a compliant online presence. Can we talk?"
  },
  {
    slug: "digital-marketing-for-real-estate-agents",
    name: "Real Estate Agents",
    cardTitle: "Real Estate Agents & Builders",
    cardDescription: "Qualified buyer and tenant leads from Meta, Google, and property portals.",
    metaTitle: "Real Estate Digital Marketing 2026",
    metaDescription:
      "Real estate digital marketing for agents, brokers, and builders in India: qualified buyer leads from Meta and Google Ads with fast WhatsApp follow-up in 2026.",
    ogTitle: "Digital Marketing for Real Estate Agents in India (2026)",
    keywords: [
      "real estate digital marketing",
      "digital marketing for real estate agents",
      "property lead generation india",
      "real estate facebook ads",
      "builder marketing agency"
    ],
    image: pexels(1396122),
    imageAlt: "Modern two-storey house at dusk, digital marketing for real estate agents",
    label: "FOR REAL ESTATE",
    heading: ["Serious buyers.", "Not just", "form fills."],
    subtitle:
      "Property leads are cheap. Qualified ones are not. We run campaigns that filter by budget, location, and timeline, then follow up on WhatsApp in under 5 minutes.",
    problemsTitle: "Why most property leads go nowhere",
    intro:
      "Real estate digital marketing is running ads, SEO, and content that bring in genuine buyers or tenants for specific projects and locations, then following up fast. Most agents get lots of leads but very few site visits, because of poor targeting and slow response.",
    problems: [
      {
        title: "Junk leads from portals",
        description:
          "The same lead is sold to five brokers. By the time you call, they have already spoken to three of them."
      },
      {
        title: "Slow follow-up",
        description:
          "A lead contacted within 5 minutes is many times more likely to convert than one called the next morning. Most agents call hours later."
      },
      {
        title: "Generic ads with no filters",
        description:
          "Ads that do not mention price, location, or configuration attract curiosity clicks, not buyers."
      },
      {
        title: "No personal brand",
        description:
          "Buyers trust agents they have seen before. Without regular video walkthroughs and local market updates, you are just another number."
      }
    ],
    servicesTitle: "Lead generation built for property sales",
    services: [
      {
        icon: "ads",
        title: "Meta Lead Ads with Qualifiers",
        description:
          "Instant forms that ask budget, BHK, and purchase timeline, so your team only calls people who are actually in the market."
      },
      {
        icon: "search",
        title: "Google Search Ads",
        description:
          "Ads for high-intent searches like \"3 BHK in Sector 150 Noida\" or a specific project name, where buyers are ready to visit."
      },
      {
        icon: "whatsapp",
        title: "Instant WhatsApp Follow-Up",
        description:
          "Every lead gets a WhatsApp message with brochure, price sheet, and site visit slots within a minute, day or night."
      },
      {
        icon: "video",
        title: "Property Video Content",
        description:
          "Reels and YouTube walkthroughs for listings and locality guides that build your name as the local expert."
      },
      {
        icon: "website",
        title: "Project Landing Pages",
        description:
          "Fast, single-project pages with RERA number, floor plans, pricing, and a site visit form, built to convert ad traffic."
      },
      {
        icon: "analytics",
        title: "Lead to Site Visit Tracking",
        description:
          "CRM tracking from lead to call to site visit to booking, so you know your real cost per site visit, not just cost per lead."
      }
    ],
    packagePoints: [
      [
        "Meta lead ads for 1 project or locality",
        "Lead qualifier form and Google Sheet or CRM sync",
        "8 creatives a month",
        "Weekly lead quality review"
      ],
      [
        "Everything in Starter",
        "Google Search Ads on project and locality keywords",
        "Instant WhatsApp follow-up with brochure",
        "Project landing page with RERA details"
      ],
      [
        "Everything in Steady Enquiries",
        "Multiple projects or cities",
        "Reels and walkthrough video content",
        "CRM pipeline with site visit and booking tracking"
      ]
    ],
    steps: [
      {
        when: "Week 1",
        title: "Project and buyer research",
        detail: "We map buyer profiles, price bands, and competing projects before writing a single ad."
      },
      {
        when: "Week 2 to 4",
        title: "Launch and filter",
        detail: "Campaigns go live with qualifiers, and WhatsApp follow-up starts responding to every lead instantly."
      },
      {
        when: "Month 2 to 3",
        title: "Optimise for site visits",
        detail: "Budget shifts to the audiences and ads that bring the most site visits, not just the cheapest leads."
      }
    ],
    ctaTitle: "Want buyers who actually show up for site visits?",
    faqs: [
      {
        question: "How do real estate agents get leads online in India?",
        answer:
          "The most reliable sources are Meta lead ads with qualifying questions, Google Search Ads for project and locality names, property portals, and a personal brand on Instagram and YouTube. The key is fast follow-up: responding on WhatsApp within minutes turns far more leads into site visits than calling the next day."
      },
      {
        question: "What is a good cost per lead for real estate ads in India?",
        answer:
          "For mid-segment residential projects, Meta leads typically cost INR 150 to 600 and Google Search leads INR 400 to 1,500, depending on city and budget. Luxury projects cost more per lead. A better number to track is cost per site visit, which usually falls between INR 2,000 and 8,000."
      },
      {
        question: "Are Facebook ads or Google ads better for real estate?",
        answer:
          "Use both for different jobs. Meta is better for volume and reaching people before they start searching, which works for new launches. Google captures people already searching for a project or locality, so the leads are fewer but more serious. Most of our real estate clients split budget around 60 percent Meta and 40 percent Google."
      },
      {
        question: "Do I need a RERA number in my ads?",
        answer:
          "Yes. RERA rules in most states require the project registration number, and the agent registration number where applicable, to be displayed in advertisements. We include it on every ad and landing page to keep campaigns compliant and to build buyer trust."
      },
      {
        question: "Can you work with individual brokers and not just builders?",
        answer:
          "Yes. Many of our real estate clients are independent brokers and small agencies. For them, we focus on a personal brand, locality SEO, and lean Meta campaigns that fit a monthly ad budget of INR 15,000 to 50,000."
      }
    ],
    relatedLinks: [
      {
        label: "AI Chatbots for Real Estate",
        href: "/blog/ai-real-estate-chatbot-property-2026",
        description: "How AI chatbots qualify property leads and book site visits automatically."
      },
      {
        label: "Facebook Ads vs Google Ads ROI in India",
        href: "/blog/facebook-vs-google-ads-india-roi-2026",
        description: "Where each platform performs best and how to split your budget."
      },
      {
        label: "AI Lead Qualification + Follow-Up",
        href: "/ai-lead-qualification-follow-up-automation",
        description: "Automated lead scoring and instant follow-up for property enquiries."
      }
    ],
    whatsappText: "Hi! I am in real estate and want better quality buyer leads. Can we talk?"
  },
  {
    slug: "digital-marketing-for-photographers",
    name: "Photographers & Studios",
    cardTitle: "Photographers & Studios",
    cardDescription: "Wedding, portrait, and product shoot bookings from Instagram and Google.",
    metaTitle: "Digital Marketing for Photographers",
    metaDescription:
      "Digital marketing for photographers & studios in India: more wedding, portrait, and product shoot bookings from Instagram, Google, a portfolio site in 2026.",
    ogTitle: "Digital Marketing for Photographers in India (2026)",
    keywords: [
      "digital marketing for photographers",
      "photography studio marketing",
      "wedding photographer seo",
      "photographer instagram marketing",
      "photography website india"
    ],
    image: pexels(1264210),
    imageAlt: "Photographer holding a camera in a sunflower field, digital marketing for photographers",
    label: "FOR PHOTOGRAPHERS",
    heading: ["Your work is", "great. Let's get", "it booked."],
    subtitle:
      "Great photos do not get bookings on their own. We help photographers and studios turn Instagram followers and Google searches into confirmed shoots.",
    problemsTitle: "Why talented photographers stay underbooked",
    intro:
      "Digital marketing for photographers means turning your portfolio into a steady stream of enquiries through Instagram, Google search, and a fast portfolio website. Most photographers post beautiful work but have no system to turn views into booked dates.",
    problems: [
      {
        title: "Likes, but no bookings",
        description:
          "Followers love your posts, but there is no clear path from a reel to a price enquiry to a booked date."
      },
      {
        title: "Invisible on Google",
        description:
          "Couples search \"wedding photographer in Jaipur\" months before the wedding. Without a site and Google profile, you never appear."
      },
      {
        title: "Price shoppers only",
        description:
          "Without a strong brand story, enquiries start and end with \"what is your rate?\" and you compete on price."
      },
      {
        title: "Seasonal cash flow",
        description:
          "Wedding season is packed and the rest of the year is quiet. Few photographers market product, maternity, or corporate shoots for off-season."
      }
    ],
    servicesTitle: "Marketing that fills your calendar",
    services: [
      {
        icon: "social",
        title: "Instagram Growth and Reels",
        description:
          "A content plan built around behind-the-scenes reels, client stories, and carousels that make people want to enquire."
      },
      {
        icon: "website",
        title: "Fast Portfolio Website",
        description:
          "A portfolio that loads fast on mobile, shows packages, and has an enquiry form that asks event date and location upfront."
      },
      {
        icon: "map",
        title: "Google Business Profile",
        description:
          "Your studio listed for wedding, pre-wedding, maternity, and product photography searches in your city."
      },
      {
        icon: "search",
        title: "Location and Venue SEO",
        description:
          "Blog posts on popular venues and pre-wedding locations, which couples search while planning, linking back to your packages."
      },
      {
        icon: "ads",
        title: "Off-Season Campaigns",
        description:
          "Targeted Meta ads for maternity, newborn, product, and corporate headshots to keep bookings steady between wedding seasons."
      },
      {
        icon: "star",
        title: "Reviews and Referrals",
        description:
          "Automated review requests after album delivery, plus referral offers that turn past clients into your sales team."
      }
    ],
    packagePoints: [
      [
        "Google Business Profile setup and posting",
        "Instagram profile and highlights optimisation",
        "8 posts or reels planned each month",
        "Review request after every delivery"
      ],
      [
        "Everything in Starter",
        "12 to 16 posts and reels each month",
        "Meta ads for 1 shoot category",
        "Venue and location SEO articles"
      ],
      [
        "Everything in Steady Enquiries",
        "Portfolio website refresh or rebuild",
        "Ads across wedding and off-season categories",
        "Enquiry CRM with follow-up reminders"
      ]
    ],
    steps: [
      {
        when: "Week 1 to 2",
        title: "Brand and portfolio review",
        detail: "We pick your best work, clarify your style and packages, and fix your profile and website."
      },
      {
        when: "Week 3 to 6",
        title: "Content engine",
        detail: "A steady reel and post schedule starts, with every post leading to a clear enquiry option."
      },
      {
        when: "Month 2 to 3",
        title: "Ads and SEO",
        detail: "Ads fill off-season dates and venue articles start pulling in couples planning months ahead."
      }
    ],
    ctaTitle: "Want more booked shoots, not just more likes?",
    faqs: [
      {
        question: "How do photographers get more clients in India?",
        answer:
          "Combine a strong Instagram presence with Google visibility. Instagram builds desire with reels and client stories, while a Google Business Profile and portfolio website catch people actively searching. Add a review request after every delivery and a referral offer for past clients, and enquiries become far more predictable."
      },
      {
        question: "Is Instagram enough for a photography business?",
        answer:
          "Not on its own. Instagram is great for discovery, but couples and brands often search on Google when they are ready to book. A portfolio website and Google listing give you a second, high-intent source of leads and protect you if your Instagram reach drops."
      },
      {
        question: "How much should a photographer spend on ads?",
        answer:
          "Start with INR 10,000 to 20,000 a month on Meta ads for one category, such as maternity or pre-wedding shoots, and measure cost per enquiry. Wedding photographers in metros often spend more during peak booking months, around 4 to 6 months before wedding season."
      },
      {
        question: "Should photographers show prices on their website?",
        answer:
          "Showing a starting price usually helps. It filters out enquiries that are far below your budget and makes serious clients more comfortable reaching out. You can show packages starting from a certain amount and keep custom quotes for larger events."
      },
      {
        question: "Do you also help product and commercial photographers?",
        answer:
          "Yes. For product and commercial photographers, we focus on LinkedIn, Google search for \"product photography in your city\", and outreach to D2C brands and e-commerce sellers, rather than Instagram-first wedding marketing."
      }
    ],
    relatedLinks: [
      {
        label: "How to Build a Personal Brand on Social Media",
        href: "/blog/how-to-build-personal-brand-social-media-2026",
        description: "Turn your Instagram into a booking channel, not just a gallery."
      },
      {
        label: "How to Get Google Reviews Fast",
        href: "/blog/how-to-get-google-reviews-fast-2026",
        description: "The review process that helps studios rank in local searches."
      },
      {
        label: "Website Development Services",
        href: "/website-development",
        description: "Fast portfolio websites that turn visitors into enquiries."
      }
    ],
    whatsappText: "Hi! I am a photographer and want more bookings. Can we talk?"
  },
  {
    slug: "digital-marketing-for-retail-shops",
    name: "Retail Shops",
    cardTitle: "Retail Shops & Showrooms",
    cardDescription: "More walk-ins and WhatsApp orders with Google Maps and local ads.",
    metaTitle: "Digital Marketing for Retail Shops",
    metaDescription:
      "Digital marketing for retail shops and showrooms in India: more walk-ins and WhatsApp orders from Google Maps, local ads, and Instagram. Plans for 2026.",
    ogTitle: "Digital Marketing for Retail Shops in India (2026)",
    keywords: [
      "digital marketing for retail shops",
      "local shop marketing",
      "showroom digital marketing",
      "google maps for shops",
      "whatsapp marketing for retailers"
    ],
    image: pexels(1005638),
    imageAlt: "Supermarket aisle with a shopping cart, digital marketing for retail shops",
    label: "FOR RETAIL & SHOWROOMS",
    heading: ["More footfall.", "More orders", "on WhatsApp."],
    subtitle:
      "Your customers check Google Maps and Instagram before they visit. We help shops, showrooms, and local stores get found, get visited, and get repeat buyers.",
    problemsTitle: "Why nearby customers walk past your store",
    intro:
      "Digital marketing for retail shops means using Google Maps, local ads, Instagram, and WhatsApp to bring nearby customers into your store and keep them coming back. Most shops have no online presence beyond a basic listing, so customers go to the competitor they found first.",
    problems: [
      {
        title: "Not showing in \"near me\" searches",
        description:
          "\"Furniture showroom near me\" or \"saree shop in Lajpat Nagar\" shows the stores with complete Google listings and recent photos."
      },
      {
        title: "Customers buy once and disappear",
        description:
          "You have phone numbers from billing but never contact customers again, so repeat sales depend on chance."
      },
      {
        title: "Losing sales to online marketplaces",
        description:
          "Customers check prices online and buy there because they do not know you stock it, deliver locally, or offer better service."
      },
      {
        title: "Festival season goes to waste",
        description:
          "Diwali, wedding season, and end-of-season sales come every year, but there is no plan to reach customers before competitors do."
      }
    ],
    servicesTitle: "Local marketing that brings people through the door",
    services: [
      {
        icon: "map",
        title: "Google Maps Optimisation",
        description:
          "Complete listing with products, photos, offers, and timings so your store ranks for nearby product searches."
      },
      {
        icon: "whatsapp",
        title: "WhatsApp Broadcast and Catalogue",
        description:
          "A WhatsApp Business catalogue and regular broadcasts for new arrivals and offers to customers who opted in."
      },
      {
        icon: "ads",
        title: "Local Radius Ads",
        description:
          "Meta and Google ads shown only to people within 3 to 10 km of your store, so every rupee targets real visitors."
      },
      {
        icon: "social",
        title: "Instagram for Stores",
        description:
          "Reels of new stock, styling ideas, and in-store moments that turn local followers into walk-ins."
      },
      {
        icon: "calendar",
        title: "Festival Campaign Planning",
        description:
          "Campaigns planned 3 to 4 weeks before Diwali, Eid, wedding season, and sales, not the night before."
      },
      {
        icon: "star",
        title: "Reviews and Loyalty",
        description:
          "Review requests after purchase and simple repeat-purchase offers that bring customers back every season."
      }
    ],
    packagePoints: [
      [
        "Google Business Profile with products and offers",
        "Weekly Google posts and photo updates",
        "WhatsApp Business catalogue setup",
        "Review request system"
      ],
      [
        "Everything in Starter",
        "Local radius ads on Meta and Google",
        "12 Instagram posts and reels each month",
        "Monthly WhatsApp broadcast campaigns"
      ],
      [
        "Everything in Steady Enquiries",
        "Multiple stores or branches",
        "Festival and sale campaign planning",
        "Customer database and repeat-purchase automation"
      ]
    ],
    steps: [
      {
        when: "Week 1",
        title: "Fix your listing",
        detail: "Google listing, photos, products, and WhatsApp catalogue are completed in the first week."
      },
      {
        when: "Week 2 to 6",
        title: "Local reach",
        detail: "Radius ads and Instagram content start, aimed at people who can actually walk into your store."
      },
      {
        when: "Month 2 to 3",
        title: "Repeat customers",
        detail: "WhatsApp broadcasts and loyalty offers bring past buyers back, which is the cheapest sale you will ever make."
      }
    ],
    ctaTitle: "Want more customers walking into your store?",
    faqs: [
      {
        question: "How can a local shop get more customers online?",
        answer:
          "Start with a complete Google Business Profile showing products, photos, and offers, since most local shoppers check Maps before visiting. Then add a WhatsApp Business catalogue, regular Instagram posts of new stock, and small radius ads targeting people within a few kilometres of your store."
      },
      {
        question: "Is WhatsApp marketing effective for retail stores?",
        answer:
          "Yes, when customers have opted in. WhatsApp messages are read far more often than SMS or email in India. Use it for new arrivals, festival offers, and order updates, but keep it to a few relevant messages a month so customers do not block you."
      },
      {
        question: "How much does digital marketing cost for a small shop?",
        answer:
          "A single store can start with INR 9,999 a month for Google listing management, posts, and a review system. Add INR 5,000 to 15,000 a month in local ad spend if you want faster footfall growth. Multi-store retailers and showrooms usually need a larger plan."
      },
      {
        question: "Should a shop sell online too?",
        answer:
          "It depends on your products and margins. Many shops do well with a WhatsApp catalogue and local delivery before investing in a full e-commerce website. If you have unique products or a strong brand, a Shopify store or marketplace listing can add a meaningful second revenue stream."
      },
      {
        question: "When should we start festival season marketing?",
        answer:
          "Three to four weeks before the festival. That gives time to build awareness, collect WhatsApp opt-ins, and warm up ad audiences. Starting a week before means competing with every other shop at the most expensive time to advertise."
      }
    ],
    relatedLinks: [
      {
        label: "Local SEO Checklist for Small Businesses",
        href: "/blog/local-seo-checklist-small-business-2026",
        description: "Step-by-step list to rank your store in Google Maps."
      },
      {
        label: "Facebook Ads for Local Businesses",
        href: "/blog/facebook-ads-local-business-guide-2026",
        description: "How to run radius ads that bring nearby customers to your store."
      },
      {
        label: "E-commerce Ecosystem Services",
        href: "/ecommerce-ecosystem",
        description: "Sell on Amazon, Flipkart, and your own store alongside your shop."
      }
    ],
    whatsappText: "Hi! I run a shop and want more customers. Can we talk?"
  },
  {
    slug: "digital-marketing-for-restaurants",
    name: "Restaurants & Cafes",
    cardTitle: "Restaurants & Cafes",
    cardDescription: "Table bookings and direct orders from Google, Instagram, and reviews.",
    metaTitle: "Digital Marketing for Restaurants",
    metaDescription:
      "Digital marketing for restaurants and cafes in India: more table bookings and direct orders from Google Maps, Instagram reels, and reviews. Plans for 2026.",
    ogTitle: "Digital Marketing for Restaurants & Cafes in India (2026)",
    keywords: [
      "digital marketing for restaurants",
      "restaurant marketing india",
      "cafe instagram marketing",
      "restaurant google maps ranking",
      "direct online orders restaurant"
    ],
    image: pexels(262978),
    imageAlt: "Waiter serving plated dishes in a restaurant, digital marketing for restaurants",
    label: "FOR RESTAURANTS & CAFES",
    heading: ["Full tables.", "Fewer aggregator", "commissions."],
    subtitle:
      "Diners decide where to eat on Google Maps and Instagram. We help restaurants and cafes get discovered, get reviewed, and get direct orders without paying 25 percent commission on every one.",
    problemsTitle: "Why great food is not enough",
    intro:
      "Digital marketing for restaurants means getting your place discovered on Google Maps and Instagram, earning strong reviews, and turning diners into repeat customers and direct orders. Many restaurants depend entirely on aggregators and lose a large share of every order to commission.",
    problems: [
      {
        title: "Aggregator commission eats profit",
        description:
          "Delivery apps take a large cut of every order. Without a direct ordering channel, growing sales does not grow profit."
      },
      {
        title: "Low rating on Google",
        description:
          "A 3.9 rating with a few angry reviews pushes diners to the 4.5-rated place next door, even if your food is better."
      },
      {
        title: "Inconsistent Instagram",
        description:
          "Posting only when someone has time means the account looks inactive, and food bloggers and locals stop noticing you."
      },
      {
        title: "Weekday tables stay empty",
        description:
          "Weekends are busy, Monday to Thursday are not. There is no plan to fill slow days with offers or events."
      }
    ],
    servicesTitle: "Marketing that fills tables and cuts commission",
    services: [
      {
        icon: "map",
        title: "Google Maps and Menu Listing",
        description:
          "Updated photos, menu, timings, and booking link so you show up for \"cafe near me\" and cuisine searches."
      },
      {
        icon: "social",
        title: "Instagram Reels",
        description:
          "Food reels, kitchen stories, and new dish launches shot and planned to stop the scroll and drive visits."
      },
      {
        icon: "star",
        title: "Review Management",
        description:
          "Table cards and WhatsApp follow-ups that ask happy diners for reviews, plus professional replies to every review."
      },
      {
        icon: "whatsapp",
        title: "Direct WhatsApp Ordering",
        description:
          "Order and table booking on WhatsApp, with a customer list you own, so repeat orders do not pay commission."
      },
      {
        icon: "users",
        title: "Influencer and Blogger Visits",
        description:
          "Local food creator visits planned around launches and slow days, chosen for real local reach, not inflated follower counts."
      },
      {
        icon: "ads",
        title: "Slow-Day Campaigns",
        description:
          "Radius ads for weekday offers, happy hours, and events, shown only to people close enough to come in."
      }
    ],
    packagePoints: [
      [
        "Google Business Profile with menu and photos",
        "Review request and reply system",
        "8 Instagram posts and reels each month",
        "Monthly report: calls, directions, bookings"
      ],
      [
        "Everything in Starter",
        "12 to 16 posts and reels each month",
        "WhatsApp ordering and booking setup",
        "Local radius ads for slow days"
      ],
      [
        "Everything in Steady Enquiries",
        "Multiple outlets or cloud kitchen brands",
        "Monthly influencer and blogger visits",
        "Customer database and repeat order campaigns"
      ]
    ],
    steps: [
      {
        when: "Week 1 to 2",
        title: "Listings and reviews",
        detail: "Google profile, menu, and photos are updated, and the review request system goes live at every table."
      },
      {
        when: "Week 3 to 6",
        title: "Content and direct orders",
        detail: "Reel shoots start, and WhatsApp ordering launches so regulars can order without an app."
      },
      {
        when: "Month 2 to 3",
        title: "Fill slow days",
        detail: "Weekday campaigns, creator visits, and repeat order offers lift covers on your quietest days."
      }
    ],
    ctaTitle: "Want fuller tables and more direct orders?",
    faqs: [
      {
        question: "How do restaurants get more customers online?",
        answer:
          "Keep your Google Maps listing complete with photos, menu, and timings, since most diners search there first. Post food reels on Instagram consistently, ask every happy table for a Google review, and offer direct ordering on WhatsApp so regulars can reorder without aggregator commission."
      },
      {
        question: "How can a restaurant reduce dependence on Zomato and Swiggy?",
        answer:
          "Keep aggregators for discovery, but move repeat customers to direct ordering. Include a card with a WhatsApp ordering number in every delivery, offer a small discount on direct orders, and build a customer list you own. Even moving a quarter of repeat orders saves significant commission every month."
      },
      {
        question: "How do I improve my restaurant's Google rating?",
        answer:
          "Ask more happy diners to leave reviews, since most unhappy diners review on their own. Use table cards with a QR code and a short WhatsApp follow-up after delivery orders. Reply to every negative review calmly and fix the issue mentioned. Ratings usually improve within 2 to 3 months."
      },
      {
        question: "Is Instagram marketing worth it for a cafe?",
        answer:
          "Yes. Cafes are visual and social, and Instagram is where people discover new places to try with friends. Consistent reels of signature dishes, ambience, and behind-the-scenes moments, combined with local creator visits, bring a steady stream of first-time visitors."
      },
      {
        question: "How much does restaurant digital marketing cost?",
        answer:
          "A single outlet can start at INR 9,999 a month for Google listing, reviews, and basic Instagram. Most restaurants that want strong Instagram and ads choose the INR 19,999 plan. Add INR 5,000 to 20,000 a month for ads and creator visits, depending on your city and goals."
      }
    ],
    relatedLinks: [
      {
        label: "How to Get Google Reviews Fast",
        href: "/blog/how-to-get-google-reviews-fast-2026",
        description: "Review tactics that work for restaurants and cafes."
      },
      {
        label: "AI WhatsApp Chatbot Setup",
        href: "/blog/ai-whatsapp-chatbot-setup-2026",
        description: "Take orders and table bookings automatically on WhatsApp."
      },
      {
        label: "AI Chatbot + CRM Automation",
        href: "/ai-chatbot-crm-automation",
        description: "Automate ordering, bookings, and repeat customer offers."
      }
    ],
    whatsappText: "Hi! I run a restaurant/cafe and want more customers. Can we talk?"
  },
  {
    slug: "digital-marketing-for-gyms",
    name: "Gyms & Fitness Studios",
    cardTitle: "Gyms & Fitness Studios",
    cardDescription: "Trial sign-ups and memberships from local ads, Instagram, and Google.",
    metaTitle: "Digital Marketing for Gyms 2026",
    metaDescription:
      "Digital marketing for gyms and fitness studios in India: more trial sign-ups and memberships from local ads, Instagram, and Google Maps. Plans for 2026.",
    ogTitle: "Digital Marketing for Gyms & Fitness Studios in India (2026)",
    keywords: [
      "digital marketing for gyms",
      "gym marketing ideas india",
      "fitness studio marketing",
      "gym lead generation",
      "yoga studio marketing"
    ],
    image: pexels(1954524),
    imageAlt: "Man running on a treadmill in a modern gym, digital marketing for gyms",
    label: "FOR GYMS & FITNESS",
    heading: ["More trials.", "More members", "who stay."],
    subtitle:
      "People pick a gym within a few kilometres of home or office. We make sure they find yours first, book a free trial, and stay past the first month.",
    problemsTitle: "Why gyms struggle to grow membership",
    intro:
      "Digital marketing for gyms means using local ads, Instagram, Google Maps, and WhatsApp follow-up to bring nearby people in for a trial and turn them into paying members. The hard part is not getting leads, it is converting trials and keeping members beyond three months.",
    problems: [
      {
        title: "January rush, then silence",
        description:
          "Sign-ups spike in January and before summer, then drop. Without year-round campaigns, revenue swings every quarter."
      },
      {
        title: "Leads that never visit",
        description:
          "Ad leads sign up for a trial but never show up, because nobody followed up quickly or reminded them."
      },
      {
        title: "High member churn",
        description:
          "Members leave after one or two months. Replacing them costs far more than keeping them engaged."
      },
      {
        title: "Same offer as every gym",
        description:
          "\"Flat 50 percent off\" looks the same as the gym down the road. Without a clear story, you compete only on price."
      }
    ],
    servicesTitle: "Membership growth for fitness businesses",
    services: [
      {
        icon: "ads",
        title: "Local Trial Campaigns",
        description:
          "Meta ads within 3 to 5 km offering a free trial or assessment, with forms that capture goals and preferred timing."
      },
      {
        icon: "whatsapp",
        title: "Trial Follow-Up on WhatsApp",
        description:
          "Instant confirmation, reminders before the trial, and a follow-up after, so far more leads actually show up."
      },
      {
        icon: "social",
        title: "Instagram Transformations",
        description:
          "Trainer content, member stories, and class reels that show your community, not just equipment."
      },
      {
        icon: "map",
        title: "Google Maps Visibility",
        description:
          "Complete listing for \"gym near me\", \"CrossFit\", \"yoga classes\", and \"zumba\" searches in your area."
      },
      {
        icon: "users",
        title: "Retention Campaigns",
        description:
          "Check-in messages, challenges, and renewal reminders that keep members active and renewing."
      },
      {
        icon: "star",
        title: "Reviews and Referrals",
        description:
          "Bring-a-friend offers and review requests from members who just hit a milestone."
      }
    ],
    packagePoints: [
      [
        "Google Business Profile and class schedule",
        "8 Instagram posts and reels each month",
        "Review and referral request system",
        "Monthly report: enquiries, trials, reviews"
      ],
      [
        "Everything in Starter",
        "Local Meta trial campaigns",
        "WhatsApp trial confirmation and reminders",
        "12 to 16 posts and reels each month"
      ],
      [
        "Everything in Steady Enquiries",
        "Multiple branches or studio brands",
        "Member retention and renewal automation",
        "Seasonal challenge and transformation campaigns"
      ]
    ],
    steps: [
      {
        when: "Week 1",
        title: "Offer and audience",
        detail: "We shape a trial offer that stands out and map the neighbourhoods and offices within reach."
      },
      {
        when: "Week 2 to 4",
        title: "Trials start",
        detail: "Ads go live with WhatsApp follow-up, so every lead gets a booking confirmation and reminder."
      },
      {
        when: "Month 2 to 3",
        title: "Convert and retain",
        detail: "We track trial-to-member rate and start retention campaigns to cut drop-offs after month one."
      }
    ],
    ctaTitle: "Want more trials that turn into members?",
    faqs: [
      {
        question: "How do gyms get more members?",
        answer:
          "Run local ads offering a free trial or fitness assessment, follow up on WhatsApp within minutes, and remind people before their trial. Show real member stories on Instagram and keep your Google listing complete. Then focus on retention, because keeping a member is far cheaper than finding a new one."
      },
      {
        question: "What is a good cost per lead for gym ads in India?",
        answer:
          "Gym trial leads on Meta usually cost INR 80 to 300 in most Indian cities, higher for premium gyms in metros. The more useful number is cost per new member, which is typically INR 1,000 to 4,000 when follow-up is fast and the trial experience is good."
      },
      {
        question: "Which social media platform is best for gyms?",
        answer:
          "Instagram is the main platform for gyms and fitness studios, because people want to see trainers, classes, and transformations before joining. Facebook ads reach an older local audience well, and YouTube works for trainers building a personal brand with workout content."
      },
      {
        question: "How can a gym reduce member churn?",
        answer:
          "Check in with new members in their first 30 days, since most drop-offs happen then. Use WhatsApp for workout reminders, monthly challenges, and progress check-ins. Send renewal reminders two weeks before expiry with a small loyalty benefit. Members who feel noticed renew far more often."
      },
      {
        question: "Do you work with yoga, dance, and martial arts studios?",
        answer:
          "Yes. Yoga studios, dance academies, martial arts schools, CrossFit boxes, and personal trainers all follow a similar trial-to-member journey. We adjust the content and offer for each, for example a free first class for a yoga studio instead of a fitness assessment."
      }
    ],
    relatedLinks: [
      {
        label: "Facebook Ads for Local Businesses",
        href: "/blog/facebook-ads-local-business-guide-2026",
        description: "Set up radius ads that bring nearby people in for a trial."
      },
      {
        label: "AI WhatsApp Chatbot Setup",
        href: "/blog/ai-whatsapp-chatbot-setup-2026",
        description: "Automate trial bookings, reminders, and renewals."
      },
      {
        label: "AI Lead Qualification + Follow-Up",
        href: "/ai-lead-qualification-follow-up-automation",
        description: "Instant follow-up so trial leads actually show up."
      }
    ],
    whatsappText: "Hi! I run a gym/fitness studio and want more members. Can we talk?"
  },
  {
    slug: "digital-marketing-for-coaching-institutes",
    name: "Coaching Institutes",
    cardTitle: "Coaching Institutes & Schools",
    cardDescription: "Admission enquiries and demo class bookings before every batch.",
    metaTitle: "Coaching Institute Marketing 2026",
    metaDescription:
      "Digital marketing for coaching institutes in India: more admission enquiries and demo class bookings from Google, Meta, and YouTube before each batch in 2026.",
    ogTitle: "Digital Marketing for Coaching Institutes in India (2026)",
    keywords: [
      "digital marketing for coaching institutes",
      "coaching centre marketing",
      "admission lead generation",
      "tuition classes marketing",
      "education digital marketing agency"
    ],
    image: pexels(5905445),
    imageAlt: "Empty classroom with a whiteboard and desks, digital marketing for coaching institutes",
    label: "FOR COACHING INSTITUTES",
    heading: ["Full batches,", "every admission", "season."],
    subtitle:
      "Parents and students research for weeks before they enrol. We make sure your institute shows up, answers their questions, and books them into a demo class.",
    problemsTitle: "Why seats stay empty before a new batch",
    intro:
      "Digital marketing for coaching institutes means reaching students and parents while they compare options, through Google, Meta ads, YouTube, and WhatsApp, and turning enquiries into demo classes and admissions. Most institutes start marketing too late and follow up too slowly.",
    problems: [
      {
        title: "Marketing starts too late",
        description:
          "Ads go live two weeks before the batch, when families have already shortlisted. Admission decisions start 6 to 8 weeks earlier."
      },
      {
        title: "Enquiries not followed up",
        description:
          "Counsellors are busy teaching or handling walk-ins. Online enquiries wait a day, and the parent has already visited a competitor."
      },
      {
        title: "Results not shown properly",
        description:
          "Toppers and selections are your strongest proof, but they sit on a banner outside the centre instead of online where parents look."
      },
      {
        title: "Losing to big online brands",
        description:
          "National ed-tech brands outspend you on ads. Local institutes need to win on proximity, personal attention, and local results."
      }
    ],
    servicesTitle: "Admissions marketing for institutes",
    services: [
      {
        icon: "ads",
        title: "Admission Season Campaigns",
        description:
          "Meta and Google ads planned 6 to 8 weeks before each batch, targeting the right classes, exams, and nearby areas."
      },
      {
        icon: "calendar",
        title: "Demo Class Booking",
        description:
          "A simple booking flow on WhatsApp and your website that schedules free demo classes and sends reminders."
      },
      {
        icon: "search",
        title: "Local and Exam SEO",
        description:
          "Pages for \"JEE coaching in Rohini\", \"NEET classes near me\", or \"class 10 tuition in Kota\" to capture high-intent searches."
      },
      {
        icon: "video",
        title: "YouTube and Reels",
        description:
          "Short concept videos, topper interviews, and exam tips from your faculty that build trust with students and parents."
      },
      {
        icon: "star",
        title: "Results and Reviews",
        description:
          "Result pages, topper stories, and parent reviews on Google that answer the first question every family asks."
      },
      {
        icon: "whatsapp",
        title: "Counsellor Follow-Up System",
        description:
          "Every enquiry routed to a counsellor on WhatsApp instantly, with reminders until it is closed."
      }
    ],
    packagePoints: [
      [
        "Google Business Profile with courses and results",
        "Local SEO for 1 centre and core courses",
        "8 posts and reels each month",
        "Parent review request system"
      ],
      [
        "Everything in Starter",
        "Admission season Meta and Google ads",
        "Demo class booking flow on WhatsApp",
        "Results and topper pages on your website"
      ],
      [
        "Everything in Steady Enquiries",
        "Multiple centres or online batches",
        "YouTube content plan with faculty",
        "Counsellor CRM with enquiry tracking"
      ]
    ],
    steps: [
      {
        when: "8 weeks before batch",
        title: "Plan and prepare",
        detail: "We set the batch calendar, offers, and audiences, and build result pages and booking flows."
      },
      {
        when: "6 to 2 weeks before",
        title: "Admission push",
        detail: "Ads and content run at full strength, and every enquiry is booked into a demo class."
      },
      {
        when: "After batch starts",
        title: "Review and repeat",
        detail: "We measure cost per admission by course and carry the learnings into the next intake."
      }
    ],
    ctaTitle: "Want a full batch this admission season?",
    faqs: [
      {
        question: "How do coaching institutes get more admissions?",
        answer:
          "Start marketing 6 to 8 weeks before each batch, show results and toppers online, and offer a free demo class. Run Meta and Google ads targeting nearby students and parents, and make sure every enquiry gets a WhatsApp reply within minutes. Fast follow-up and visible results are what convert enquiries into admissions."
      },
      {
        question: "What is the best way to market tuition classes locally?",
        answer:
          "A complete Google Business Profile, parent reviews, and local radius ads work best for tuition classes. Add short exam tip videos from your teachers on Instagram and YouTube, and a referral offer for existing students. Parents trust recommendations and nearby options more than national brands for school-level tuition."
      },
      {
        question: "How much does coaching institute marketing cost?",
        answer:
          "A single centre can start at INR 9,999 a month for Google listing, local SEO, and content. During admission season, most institutes add INR 20,000 to 1,00,000 in ad spend depending on courses and city. Competitive exam coaching like JEE or NEET costs more per lead than school tuition."
      },
      {
        question: "Should a coaching institute advertise on YouTube?",
        answer:
          "Yes, but content first. Free concept videos and exam strategies from your faculty build trust and attract students who later enrol. Once you have good videos, running them as ads to students in your area is an affordable way to stay visible through the year."
      },
      {
        question: "Do you work with schools and preschools too?",
        answer:
          "Yes. Schools and preschools follow a similar admission cycle, but the audience is mostly parents and the decision takes longer. We focus on campus video tours, parent reviews, admission open day campaigns, and fast enquiry follow-up."
      }
    ],
    relatedLinks: [
      {
        label: "Google Ads Budget Guide for India",
        href: "/blog/google-ads-budget-guide-india-2026",
        description: "How much to spend during admission season, and where."
      },
      {
        label: "Website Not Getting Leads? 12 Fixes",
        href: "/blog/website-not-getting-leads-12-reasons-fixes-2026",
        description: "Common reasons institute websites fail to convert parents."
      },
      {
        label: "AI Lead Qualification + Follow-Up",
        href: "/ai-lead-qualification-follow-up-automation",
        description: "Route every admission enquiry to a counsellor instantly."
      }
    ],
    whatsappText: "Hi! I run a coaching institute and want more admissions. Can we talk?"
  },
  {
    slug: "digital-marketing-for-startups",
    name: "Startups",
    cardTitle: "Startups & Founders",
    cardDescription: "Early traction with SEO, performance marketing, and founder-led content.",
    metaTitle: "Digital Marketing for Startups 2026",
    metaDescription:
      "Digital marketing for startups in India: find first customers with SEO, performance ads, and founder-led LinkedIn content, without burning runway in 2026.",
    ogTitle: "Digital Marketing for Startups in India (2026)",
    keywords: [
      "digital marketing for startups",
      "startup marketing agency india",
      "growth marketing for startups",
      "startup seo",
      "performance marketing for startups"
    ],
    image: pexels(3182773),
    imageAlt: "Startup team working on laptops around a table, digital marketing for startups",
    label: "FOR STARTUPS",
    heading: ["Traction", "without burning", "your runway."],
    subtitle:
      "Most startups do not need a big agency. They need someone to find the one or two channels that work, prove them cheaply, and then scale what is working.",
    problemsTitle: "Why startup marketing burns cash",
    intro:
      "Digital marketing for startups is the process of finding, testing, and scaling the channels that bring paying customers at a cost the business can sustain. Most early-stage startups spread a small budget across too many channels and learn nothing clear from any of them.",
    problems: [
      {
        title: "Doing every channel at once",
        description:
          "SEO, ads, Instagram, LinkedIn, and influencers all at once, with too little budget in each to know what works."
      },
      {
        title: "Tracking that does not work",
        description:
          "No proper analytics or attribution, so nobody knows which channel brought the paying customers."
      },
      {
        title: "Agency retainers built for big brands",
        description:
          "Large agencies charge for account managers and decks. Startups need hands-on execution and fast experiments."
      },
      {
        title: "Founder invisible online",
        description:
          "In B2B, buyers and investors check the founder on LinkedIn. A quiet profile is a missed opportunity."
      }
    ],
    servicesTitle: "Growth marketing for early-stage teams",
    services: [
      {
        icon: "analytics",
        title: "Tracking and Analytics Setup",
        description:
          "GA4 or Mixpanel, conversion events, and UTM structure, so every rupee spent can be traced to sign-ups and revenue."
      },
      {
        icon: "ads",
        title: "Performance Marketing Tests",
        description:
          "Small, structured Google and Meta experiments to find a channel with acceptable customer acquisition cost before scaling."
      },
      {
        icon: "search",
        title: "SEO and Content Engine",
        description:
          "Bottom-of-funnel content like comparison and alternatives pages that brings buyers, not just traffic."
      },
      {
        icon: "linkedin",
        title: "Founder-Led LinkedIn",
        description:
          "Content strategy and ghostwriting for founders, which works well for B2B sales, hiring, and fundraising."
      },
      {
        icon: "website",
        title: "Landing Page Optimisation",
        description:
          "Fast landing pages with clear positioning and tested headlines, so paid traffic actually converts."
      },
      {
        icon: "users",
        title: "Lifecycle and Retention",
        description:
          "Onboarding emails, WhatsApp nudges, and win-back flows that raise activation and reduce churn."
      }
    ],
    packagePoints: [
      [
        "Analytics and conversion tracking setup",
        "SEO foundation and 2 articles each month",
        "Landing page review and fixes",
        "Monthly growth report with next experiments"
      ],
      [
        "Everything in Starter",
        "Google and Meta performance tests",
        "4 bottom-of-funnel articles each month",
        "Founder LinkedIn content, 8 posts each month"
      ],
      [
        "Everything in Steady Enquiries",
        "Scaling of proven paid channels",
        "Lifecycle email and WhatsApp automation",
        "Weekly growth sprint with your team"
      ]
    ],
    steps: [
      {
        when: "Week 1 to 2",
        title: "Measure first",
        detail: "Tracking, positioning, and a channel hypothesis list, ranked by cost and expected speed to results."
      },
      {
        when: "Week 3 to 8",
        title: "Run experiments",
        detail: "Two or three channels tested with clear budgets and success criteria, reviewed every week."
      },
      {
        when: "Month 3 onward",
        title: "Scale the winner",
        detail: "Budget moves to the channel with the best acquisition cost, and weak tests are stopped quickly."
      }
    ],
    ctaTitle: "Want to find the channel that actually works?",
    faqs: [
      {
        question: "What is the best marketing strategy for a startup with a small budget?",
        answer:
          "Pick one or two channels where your customers already spend time, set up proper tracking, and run small, focused experiments. For B2B, that is often founder-led LinkedIn and SEO. For consumer products, it is usually Meta ads and creators. Scale only what shows a sustainable cost per customer."
      },
      {
        question: "How much should a startup spend on marketing?",
        answer:
          "Early-stage startups often spend 10 to 20 percent of revenue, or a fixed monthly test budget before revenue. A practical start in India is INR 20,000 to 50,000 a month in ad spend plus execution, enough to learn from 2 to 3 channels without risking runway."
      },
      {
        question: "Should a startup hire an agency or an in-house marketer?",
        answer:
          "Before product-market fit, a hands-on agency or freelancer is usually cheaper and faster than a full-time hire, because you need many skills in small amounts. Once one channel clearly works and needs daily attention, hiring someone in-house to own it makes sense."
      },
      {
        question: "Is SEO worth it for an early-stage startup?",
        answer:
          "Yes, if you can wait 4 to 6 months for results. Start with bottom-of-funnel pages such as comparisons, alternatives, and use-case pages, which bring buyers rather than casual readers. SEO is one of the few channels whose cost per customer keeps falling over time."
      },
      {
        question: "Do you work with SaaS, D2C, and service startups?",
        answer:
          "Yes. For SaaS we focus on SEO, LinkedIn, and product-led onboarding. For D2C brands, Meta ads, creators, and marketplaces. For service startups, Google Ads, local SEO, and referrals. The first month is always about finding where your customers actually come from."
      }
    ],
    relatedLinks: [
      {
        label: "B2B Lead Generation in India",
        href: "/blog/b2b-lead-generation-india-2026",
        description: "Channels and tactics that bring B2B pipeline for early-stage companies."
      },
      {
        label: "GA4 Alternatives: Mixpanel and More",
        href: "/blog/ga4-alternatives-mixpanel-best-analytics-tools-2026",
        description: "Choose the right analytics stack before you spend on ads."
      },
      {
        label: "AI Agent Automation Services",
        href: "/ai-agent-automation-services",
        description: "Automate lead handling and follow-up as you grow."
      }
    ],
    whatsappText: "Hi! I am a startup founder and need help with growth marketing. Can we talk?"
  },
  {
    slug: "digital-marketing-for-manufacturers",
    name: "Manufacturers & Exporters",
    cardTitle: "Manufacturers & Exporters",
    cardDescription: "B2B enquiries from Google, LinkedIn, and IndiaMART, beyond trade fairs.",
    metaTitle: "Digital Marketing for Manufacturers",
    metaDescription:
      "Digital marketing for manufacturers and exporters in India: steady B2B enquiries from Google, LinkedIn, and IndiaMART, beyond trade fairs and dealers in 2026.",
    ogTitle: "Digital Marketing for Manufacturers in India (2026)",
    keywords: [
      "digital marketing for manufacturers",
      "b2b marketing for manufacturers india",
      "industrial seo",
      "exporter lead generation",
      "manufacturing company website"
    ],
    image: pexels(2760241),
    imageAlt: "Engineer in a hard hat inspecting machinery in a factory, digital marketing for manufacturers",
    label: "FOR MANUFACTURERS",
    heading: ["B2B enquiries", "beyond trade", "fairs."],
    subtitle:
      "Procurement teams and importers now search online before they shortlist suppliers. We help manufacturers get found for their products, specs, and certifications.",
    problemsTitle: "Why manufacturers miss online buyers",
    intro:
      "Digital marketing for manufacturers is about getting your products found by procurement managers, distributors, and importers when they search for suppliers online. Most manufacturers rely on trade fairs, dealers, and IndiaMART, and lose bigger orders to suppliers with better online visibility.",
    problems: [
      {
        title: "Outdated website",
        description:
          "A brochure site with no product specs, certifications, or enquiry form tells buyers you are small or not serious."
      },
      {
        title: "Only on IndiaMART",
        description:
          "Marketplace leads are shared with dozens of competing suppliers and pushed down to the lowest price."
      },
      {
        title: "Not found for product searches",
        description:
          "Buyers search specific terms like \"SS 316 flanges manufacturer\" or \"polycarbonate sheet supplier\". You are not on page one."
      },
      {
        title: "No export visibility",
        description:
          "International buyers cannot find you on Google, LinkedIn, or global directories, so export enquiries stay rare."
      }
    ],
    servicesTitle: "B2B lead generation for industrial businesses",
    services: [
      {
        icon: "website",
        title: "Product Catalogue Website",
        description:
          "Product pages with specifications, sizes, grades, certifications, and downloadable datasheets that buyers need to shortlist you."
      },
      {
        icon: "search",
        title: "Industrial and Product SEO",
        description:
          "Rank for the exact product, grade, and application terms procurement teams search, in India and target export markets."
      },
      {
        icon: "ads",
        title: "Google Ads for B2B",
        description:
          "Tightly targeted search campaigns on high-value product terms with negative keywords to filter out retail buyers."
      },
      {
        icon: "linkedin",
        title: "LinkedIn for Procurement",
        description:
          "Company page content and targeted outreach to purchase heads, plant managers, and importers in your sectors."
      },
      {
        icon: "map",
        title: "B2B Portal Management",
        description:
          "Optimised IndiaMART, TradeIndia, and export directory listings, so marketplace leads stay a strong secondary source."
      },
      {
        icon: "whatsapp",
        title: "Enquiry to Quote Tracking",
        description:
          "Enquiries captured into a CRM with quote follow-up reminders, so large RFQs never slip through the cracks."
      }
    ],
    packagePoints: [
      [
        "Website audit and product page improvements",
        "SEO for 10 to 15 core products",
        "Google Business Profile for the plant or office",
        "Monthly enquiry and ranking report"
      ],
      [
        "Everything in Starter",
        "Google Ads on high-value product terms",
        "LinkedIn company page content",
        "IndiaMART and TradeIndia listing optimisation"
      ],
      [
        "Everything in Steady Enquiries",
        "Export market SEO and directories",
        "LinkedIn outreach to procurement teams",
        "CRM with RFQ and quote follow-up"
      ]
    ],
    steps: [
      {
        when: "Week 1 to 3",
        title: "Product and buyer mapping",
        detail: "We list your high-margin products, buyer industries, and the terms they search, in India and abroad."
      },
      {
        when: "Week 4 to 8",
        title: "Catalogue and campaigns",
        detail: "Product pages are rebuilt with specs and datasheets, and search campaigns start on the best terms."
      },
      {
        when: "Month 3 onward",
        title: "Grow organic enquiries",
        detail: "SEO and LinkedIn start bringing direct enquiries, reducing your dependence on shared marketplace leads."
      }
    ],
    ctaTitle: "Want direct B2B enquiries for your products?",
    faqs: [
      {
        question: "How can manufacturers get B2B leads online?",
        answer:
          "Build a website with detailed product pages, specifications, and certifications, then rank it for the exact product terms buyers search. Add Google Ads on high-value products, a strong LinkedIn presence for procurement teams, and well-managed IndiaMART listings. Direct website enquiries are usually larger and less price-driven than marketplace leads."
      },
      {
        question: "Is IndiaMART enough for a manufacturing business?",
        answer:
          "It is a useful source, but risky as the only one. IndiaMART leads are shared with many suppliers and often compete on price. A company website that ranks on Google brings buyers directly to you, which gives better margins and makes you less dependent on one platform."
      },
      {
        question: "Does SEO work for industrial products?",
        answer:
          "Yes, and often very well. Industrial searches are specific, such as a product grade, size, or application, and fewer competitors optimise for them. A well-built product page can rank within 2 to 4 months and bring steady enquiries from serious buyers for years."
      },
      {
        question: "How do exporters find international buyers online?",
        answer:
          "Rank your website for product terms in your target countries, list on global B2B directories, and use LinkedIn to reach importers and distributors directly. Product pages with international standards, certifications, and export experience build the trust overseas buyers need before sending an RFQ."
      },
      {
        question: "Should manufacturers use LinkedIn?",
        answer:
          "Yes. Purchase heads, plant managers, and importers are active on LinkedIn. Regular posts about projects, capacity, and quality processes keep you visible, and targeted outreach to decision-makers in your buyer industries can open conversations that trade fairs alone would not."
      }
    ],
    relatedLinks: [
      {
        label: "B2B Lead Generation in India",
        href: "/blog/b2b-lead-generation-india-2026",
        description: "Proven B2B channels for manufacturers and industrial suppliers."
      },
      {
        label: "LinkedIn Marketing for B2B",
        href: "/blog/linkedin-marketing-b2b-delhi-ncr",
        description: "How to reach procurement teams and decision-makers on LinkedIn."
      },
      {
        label: "Website Development Services",
        href: "/website-development",
        description: "Product catalogue websites built for B2B buyers."
      }
    ],
    whatsappText: "Hi! I run a manufacturing/export business and want more B2B enquiries. Can we talk?"
  }
];

export function getIndustry(slug: string): Industry {
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) {
    throw new Error(`Unknown industry slug: ${slug}`);
  }
  return industry;
}
