import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Junagadh 2026",
  description:
    "Digital marketing agency in Junagadh for Gir tourism, kesar mango exporters, and local businesses. SEO and Google Ads to grow your Junagadh business in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-junagadh-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Junagadh 2026 - Gir Tourism & Exports",
    description:
      "Digital marketing agency in Junagadh for Gir tourism, kesar mango exporters, and local businesses. SEO and Google Ads to grow your Junagadh business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-junagadh-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184399/pexels-photo-3184399.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Junagadh — Gir Forest tourism and kesar mango export hub Gujarat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Junagadh 2026 - Gir Tourism & Exports",
    description:
      "Digital marketing agency in Junagadh for Gir tourism, kesar mango exporters, and local businesses. SEO and Google Ads to grow your Junagadh business in 2026.",
    images: [
      "https://images.pexels.com/photos/3184399/pexels-photo-3184399.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function JunagadhPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-junagadh-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
