import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Prayagraj 2026",
  description: "Digital marketing agency in Prayagraj (Allahabad) offering SEO, Google Ads and website design for local businesses. Rank higher in Prayagraj searches in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-prayagraj-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Prayagraj 2026",
    description: "Digital marketing agency in Prayagraj (Allahabad) offering SEO, Google Ads and website design for local businesses. Rank higher in Prayagraj searches in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-prayagraj-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/30218192/pexels-photo-30218192.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Prayagraj - Kumbh Mela at Triveni Sangam Allahabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Prayagraj 2026",
    description: "Digital marketing agency in Prayagraj (Allahabad) offering SEO, Google Ads and website design for local businesses. Rank higher in Prayagraj searches in 2026.",
    images: ["https://images.pexels.com/photos/30218192/pexels-photo-30218192.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-prayagraj-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
