import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { CurrencyModeProvider } from "@/components/currency/CurrencyModeProvider";
import { siteConfig } from "@/data/site";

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
    default: "Mayank Digital Labs | Website Development & Marketing Agency Worldwide",
    template: "%s | Mayank Digital Labs"
  },
  description:
    "Mayank Digital Labs is a digital marketing agency serving businesses worldwide with website development, SEO, Google Ads, Meta Ads, social media, email marketing, and AI agent automation.",
  keywords: [
    "website development agency Gurugram",
    "digital marketing agency Gurugram",
    "web developer Gurugram Haryana",
    "SEO agency Gurugram India",
    "website developer near me Gurugram",
    "AI automation agency India",
    "Google Ads expert Gurugram",
    "Meta ads management Gurugram",
    "social media marketing India",
    "Mayank Digital Labs",
    "mayank digital labs Gurugram"
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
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
    title: "Mayank Digital Labs",
    description: siteConfig.tagline,
    url: siteConfig.domain,
    siteName: "Mayank Digital Labs",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mayank Digital Labs - Website Development & Marketing Agency in Gurugram"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayank Digital Labs",
    description: siteConfig.tagline,
    images: ["/og-image.png"]
  }
};

const placeholderSocialPattern = /^https?:\/\/(www\.)?(instagram|linkedin|facebook|youtube)\.com\/?$/i;
const validSocialLinks = siteConfig.socialLinks
  .map((item) => item.href.trim())
  .filter((href) => href.length > 0 && !placeholderSocialPattern.test(href));

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  name: siteConfig.brandName,
  url: siteConfig.domain,
  image: `${siteConfig.domain}/icon-512.png`,
  logo: `${siteConfig.domain}/icon-512.png`,
  description: siteConfig.tagline,
  areaServed: "Worldwide",
  priceRange: "USD",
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
  contactPoint: {
    "@type": "ContactPoint",
    telephone: siteConfig.phone,
    contactType: "customer support",
    areaServed: "IN",
    availableLanguage: ["en"]
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressLocality: siteConfig.businessLocality,
    addressRegion: siteConfig.businessRegion,
    postalCode: siteConfig.postalCode,
    addressCountry: siteConfig.countryCode
  },
  ...(validSocialLinks.length > 0 ? { sameAs: validSocialLinks } : {})
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.brandName,
  url: siteConfig.domain,
  inLanguage: "en"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className={`${heading.variable} ${body.variable} font-body`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <CurrencyModeProvider>
          <div className="relative min-h-screen">
            <Header />
            <main>{children}</main>
            <Footer />
            <BackToTop />
          </div>
        </CurrencyModeProvider>
      </body>
    </html>
  );
}

