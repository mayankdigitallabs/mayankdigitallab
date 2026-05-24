import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AuditsStrip } from "@/components/AuditsStrip";
import { BackToTop } from "@/components/BackToTop";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CurrencyModeProvider } from "@/components/currency/CurrencyModeProvider";
import { siteConfig } from "@/data/site";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AmplitudeInit } from "@/components/AmplitudeInit";
import { MixpanelInit } from "@/components/MixpanelInit";

const heading = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap"
});

const body = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: "Mayank Digital Labs | Top Digital Marketing & AI Agency India",
    template: "%s | Mayank Digital Labs"
  },
  description:
    "Mayank Digital Labs by Mayank Kumar Prajapati — top digital marketing & AI agency in Delhi NCR, India. SEO, web development, Google Ads & AI automation.",
  keywords: [
    // Brand
    "Mayank Digital Labs",
    "mayank digital labs Gurugram",
    "mayank digital",
    "mayankdigital",
    "Mayank Kumar Prajapati",

    // NCR & Delhi
    "digital marketing agency Gurugram",
    "website development agency Gurugram",
    "web developer Gurugram Haryana",
    "SEO agency Gurugram India",
    "Google Ads expert Gurugram",
    "Meta ads management Gurugram",
    "digital agency in NCR",
    "digital marketing agency NCR",
    "digital agency Delhi NCR",
    "SEO agency Delhi NCR",
    "web development company NCR",
    "digital marketing company Noida",
    "digital marketing agency Faridabad",
    "digital marketing agency Ghaziabad",
    "best digital agency in NCR",

    // AI keywords
    "AI automation agency India",
    "AI agency India",
    "AI company India",
    "AI agency in NCR",
    "AI company in NCR",
    "AI agency Delhi NCR",
    "AI automation company NCR",
    "AI marketing agency NCR",
    "artificial intelligence agency Delhi NCR",
    "AI agency Gurugram",
    "AI agency Noida",
    "best AI agency in NCR",
    "top AI company in India",
    "top digital marketing agency India",
    "social media marketing India",

    // Jharkhand
    "digital marketing agency Ranchi",
    "SEO agency Ranchi",
    "website development Ranchi",
    "AI agency Ranchi",
    "digital marketing agency Jamshedpur",
    "SEO agency Jamshedpur",
    "website development Jamshedpur",
    "digital marketing agency Bokaro",
    "digital marketing agency Dhanbad",
    "digital marketing agency Lohardaga",
    "digital marketing agency Gumla",
    "digital marketing Jharkhand",
    "best digital agency Jharkhand",

    // Bihar
    "digital marketing agency Patna",
    "SEO agency Patna",
    "website development Patna",
    "AI agency Patna",
    "digital marketing agency Gaya",
    "digital marketing agency Bodh Gaya",
    "digital marketing Bihar",
    "best digital agency Bihar",

    // Uttar Pradesh
    "digital marketing agency Lucknow",
    "SEO agency Lucknow",
    "website development Lucknow",
    "AI agency Lucknow",
    "digital marketing agency Gorakhpur",
    "digital marketing agency Prayagraj",
    "digital marketing agency Allahabad",
    "digital marketing agency Varanasi",
    "digital marketing agency Kashi",
    "digital marketing agency Mathura",
    "digital marketing agency Agra",
    "digital marketing agency Kanpur",
    "digital marketing Uttar Pradesh",
    "best digital agency UP",

    // Uttarakhand
    "digital marketing agency Dehradun",
    "SEO agency Dehradun",
    "digital marketing agency Haridwar",
    "digital marketing agency Rishikesh",
    "digital marketing agency Nainital",
    "digital marketing agency Mussoorie",
    "digital marketing Uttarakhand",
    "AI agency Uttarakhand",

    // Himachal Pradesh
    "digital marketing agency Shimla",
    "SEO agency Shimla",
    "digital marketing agency Manali",
    "digital marketing agency Dharamsala",
    "digital marketing Himachal Pradesh",
    "AI agency Himachal Pradesh",

    // Tourist destinations India
    "digital marketing agency for tourist businesses India",
    "SEO for hotels India",
    "digital marketing for travel agencies India",
    "SEO for tourist places India",
    "hotel website development India",
    "tourism digital marketing India",
    "travel agency SEO India",
    "digital marketing Rajasthan",
    "digital marketing agency Jaipur",
    "digital marketing agency Udaipur",
    "digital marketing agency Jodhpur",
    "digital marketing Goa",
    "digital marketing Kerala",
    "digital marketing Kashmir",
    "digital marketing Leh Ladakh",
    "digital marketing agency Shimla Manali",
    "digital marketing Andaman",
    "digital marketing Mysore",
    "digital marketing Ooty",
    "digital marketing Rishikesh Haridwar"
  ],
  robots: {
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  other: {
    robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" }
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"]
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Mayank Digital Labs | Digital Marketing & AI Agency India",
    description: siteConfig.tagline,
    url: siteConfig.domain,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayank Digital Labs | Digital Marketing & AI Agency India",
    description: siteConfig.tagline
  }
};

const placeholderSocialPattern = /^https?:\/\/(www\.)?(instagram|linkedin|facebook|youtube)\.com\/?$/i;
const validSocialLinks = siteConfig.socialLinks
  .map((item) => item.href.trim())
  .filter((href) => href.length > 0 && !placeholderSocialPattern.test(href));

/* ── Unified @graph schema: Organization + WebSite cross-referenced ── */
const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${siteConfig.domain}/#organization`,
      name: siteConfig.brandName,
      alternateName: ["MDL", "Mayank Digital", "MayankDigital", "mayankdigital"],
      url: siteConfig.domain,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteConfig.domain}/#logo`,
        url: `${siteConfig.domain}/icon-512.png`,
        width: 512,
        height: 512,
        caption: siteConfig.brandName
      },
      image: `${siteConfig.domain}/og-image.png`,
      description:
        "Mayank Digital Labs, founded by Mayank Kumar Prajapati, is a full-service digital marketing and AI agency based in Gurugram, Delhi NCR, India. We serve businesses across India and globally with website development, SEO, Google Ads, Meta Ads, social media marketing, email automation, AI automation, graphic design, and UI/UX design.",
      foundingDate: "2019",
      slogan: siteConfig.tagline,
      areaServed: "Worldwide",
      priceRange: "$$",
      currenciesAccepted: "INR, USD",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: siteConfig.workingHoursSchema.opens,
          closes: siteConfig.workingHoursSchema.closes
        }
      ],
      telephone: siteConfig.phone,
      email: siteConfig.email,
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: siteConfig.phone,
          contactType: "customer support",
          areaServed: "Worldwide",
          availableLanguage: ["English", "Hindi"]
        },
        {
          "@type": "ContactPoint",
          email: siteConfig.email,
          contactType: "sales",
          availableLanguage: ["English", "Hindi"]
        }
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address,
        addressLocality: siteConfig.businessLocality,
        addressRegion: siteConfig.businessRegion,
        postalCode: siteConfig.postalCode,
        addressCountry: siteConfig.countryCode
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "28.4595",
        longitude: "77.0266"
      },
      founder: {
        "@type": "Person",
        "@id": `${siteConfig.domain}/#founder`,
        name: "Mayank Kumar Prajapati",
        jobTitle: "Founder & Digital Growth Strategist"
      },
      numberOfEmployees: {
        "@type": "QuantitativeValue",
        minValue: 2,
        maxValue: 10
      },
      knowsAbout: [
        "Search Engine Optimization",
        "Website Development",
        "Google Ads Management",
        "Meta Ads Management",
        "AI Agent Automation",
        "Social Media Marketing",
        "Email Marketing Automation",
        "Graphic Design",
        "UI/UX Design",
        "Performance Marketing",
        "CRM Automation",
        "WhatsApp Automation"
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital Marketing Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Design & Development", url: `${siteConfig.domain}/services#website-design-development` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO Services", url: `${siteConfig.domain}/services#seo-services` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Google Ads Management", url: `${siteConfig.domain}/services#google-ads-management` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Meta Ads Management", url: `${siteConfig.domain}/services#meta-ads-management` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Agent Automation", url: `${siteConfig.domain}/ai-agent-automation-services` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social Media Marketing", url: `${siteConfig.domain}/services#social-media-marketing` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Email Marketing & Automation", url: `${siteConfig.domain}/services#email-marketing` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Graphic Design Services", url: `${siteConfig.domain}/graphic-design-services` } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "UI/UX Design Services", url: `${siteConfig.domain}/ui-ux-design-services` } }
        ]
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "40",
        bestRating: "5",
        worstRating: "1"
      },
      ...(validSocialLinks.length > 0 ? { sameAs: validSocialLinks } : {})
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.domain}/#website`,
      name: siteConfig.brandName,
      url: siteConfig.domain,
      inLanguage: "en",
      publisher: { "@id": `${siteConfig.domain}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteConfig.domain}/blog?search={search_term_string}`
        },
        "query-input": "required name=search_term_string"
      }
    }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="msvalidate.01" content="6143500606CEAE10B0723A4684D27EC2" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className={`${heading.variable} ${body.variable} font-body`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
        <CurrencyModeProvider>
          <div className="relative min-h-screen">
            <Header />
            <main>{children}</main>
            <AuditsStrip />
            <Footer />
            <BackToTop />
            <WhatsAppButton />
            <Analytics />
            <SpeedInsights />
            <AmplitudeInit />
            <MixpanelInit />
          </div>
        </CurrencyModeProvider>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9YYF3Z53X0"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-9YYF3Z53X0');
        `}</Script>
      </body>
    </html>
  );
}

