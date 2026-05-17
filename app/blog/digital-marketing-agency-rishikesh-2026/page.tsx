import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Rishikesh 2026 — Mayank Digital Labs",
  description:
    "Digital marketing for yoga schools, retreat centers & hotels in Rishikesh. SEO & Google Ads to attract international tourists and spiritual seekers in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-rishikesh-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Rishikesh 2026",
    description:
      "Digital marketing for yoga schools, retreat centers & hotels in Rishikesh. SEO & Google Ads to attract international tourists and spiritual seekers in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-rishikesh-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/15896015/pexels-photo-15896015.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Rishikesh — Laxmanjhula Bridge Rishikesh Uttarakhand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Rishikesh 2026",
    description:
      "Digital marketing for yoga schools, retreat centers & hotels in Rishikesh. SEO & Google Ads to attract international tourists and spiritual seekers in 2026.",
    images: [
      "https://images.pexels.com/photos/15896015/pexels-photo-15896015.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingRishikeshPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-rishikesh-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
