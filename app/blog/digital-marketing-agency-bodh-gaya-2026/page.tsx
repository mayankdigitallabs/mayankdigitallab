import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Bodh Gaya 2026 — Mayank Digital Labs",
  description: "Digital marketing for hotels, guesthouses & tour operators in Bodh Gaya. SEO & Google Ads to attract Buddhist pilgrims and tourists from India and abroad.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bodh-gaya-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Bodh Gaya 2026",
    description: "Digital marketing for hotels, guesthouses & tour operators in Bodh Gaya. SEO & Google Ads to attract Buddhist pilgrims and tourists from India and abroad.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bodh-gaya-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/6480363/pexels-photo-6480363.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Bodh Gaya — Mahabodhi Temple UNESCO World Heritage Site",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Bodh Gaya 2026",
    description: "Digital marketing for hotels, guesthouses & tour operators in Bodh Gaya. SEO & Google Ads to attract Buddhist pilgrims and tourists from India and abroad.",
    images: ["https://images.pexels.com/photos/6480363/pexels-photo-6480363.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-bodh-gaya-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
