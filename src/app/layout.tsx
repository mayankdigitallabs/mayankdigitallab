import { ThemeProvider } from "next-themes";
import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";
import { Fraunces, Space_Grotesk } from "next/font/google";
import { absoluteUrl, defaultRobots, getBaseUrl } from "@/lib/seo";

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-heading", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: "Website Design Services in Gurugram | mayankdigitallab",
    template: "%s",
  },
  description:
    "Mayank Digital Lab is a Gurugram website design agency helping local businesses grow with SEO-ready websites, better speed, and lead-focused UX.",
  robots: defaultRobots,
  alternates: {
    canonical: absoluteUrl("/"),
    languages: {
      en: absoluteUrl("/"),
      hi: absoluteUrl("/hi"),
      "x-default": absoluteUrl("/"),
    },
  },
  openGraph: {
    title: "Website Design Services in Gurugram | mayankdigitallab",
    description:
      "Mayank Digital Lab is a Gurugram website design agency helping local businesses grow with SEO-ready websites, better speed, and lead-focused UX.",
    url: absoluteUrl("/"),
    siteName: "mayankdigitallab",
    type: "website",
    images: [
      {
        url: absoluteUrl("/hero-portal.svg"),
        width: 1200,
        height: 630,
        alt: "mayankdigitallab digital marketing agency in Gurugram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Design Services in Gurugram | mayankdigitallab",
    description:
      "Mayank Digital Lab is a Gurugram website design agency helping local businesses grow with SEO-ready websites, better speed, and lead-focused UX.",
    images: [absoluteUrl("/hero-portal.svg")],
  },
  verification: {
    google: googleSiteVerification,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} ${fraunces.variable}`}>
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}');
                `,
              }}
            />
          </>
        ) : null}
        <Script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "mayankdigitallab",
              image: absoluteUrl("/logo.svg"),
              url: absoluteUrl("/"),
              telephone: "+91-8882663340",
              email: "mayankdigitallab@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Sector 39, Choti Mata Chowk, Kanahi More",
                addressLocality: "Gurugram",
                addressRegion: "Haryana",
                postalCode: "122022",
                addressCountry: "IN",
              },
              areaServed: ["Gurugram", "Delhi NCR"],
              priceRange: "$$",
            }),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
