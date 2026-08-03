import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Alwar 2026",
  description:
    "Digital marketing agency in Alwar for Sariska Tiger Reserve tourism, dairy supply chain, and auto parts manufacturing. SEO and Google Ads to grow your Alwar business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-alwar-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Alwar 2026 - NCR Gateway",
    description:
      "Digital marketing agency in Alwar for Sariska Tiger Reserve tourism, dairy supply chain, and auto parts manufacturing. SEO and Google Ads to grow your Alwar business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-alwar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/792381/pexels-photo-792381.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Bengal tiger, the species that draws wildlife tourists to Sariska Tiger Reserve near Alwar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Alwar 2026 - NCR Gateway",
    description:
      "Digital marketing agency in Alwar for Sariska Tiger Reserve tourism, dairy supply chain, and auto parts manufacturing. SEO and Google Ads to grow your Alwar business in 2026.",
    images: [
      "https://images.pexels.com/photos/792381/pexels-photo-792381.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function AlwarPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-alwar-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
