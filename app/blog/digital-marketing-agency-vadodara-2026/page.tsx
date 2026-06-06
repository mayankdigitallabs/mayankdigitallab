import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Vadodara 2026",
  description:
    "Digital marketing agency in Vadodara for petrochemical firms, auto component makers, and pharma exporters. SEO and Google Ads for Vadodara business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-vadodara-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Vadodara 2026 - Petrochemicals",
    description:
      "Digital marketing agency in Vadodara for petrochemical firms, auto component makers, and pharma exporters. SEO and Google Ads for Vadodara business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-vadodara-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184395/pexels-photo-3184395.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Vadodara — petrochemical auto component pharma hub Gujarat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Vadodara 2026 - Petrochemicals",
    description:
      "Digital marketing agency in Vadodara for petrochemical firms, auto component makers, and pharma exporters. SEO and Google Ads for Vadodara business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184395/pexels-photo-3184395.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function VadodaraPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-vadodara-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
