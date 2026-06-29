import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Brahmapur 2026",
  description: "Digital marketing for Brahmapur Berhampuri silk weavers, cashew processors, handloom exporters, and Ganjam retailers. SEO and Google Ads for 2026 growth.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-brahmapur-2026",
  },
  openGraph: {
    title: "Digital Marketing Brahmapur 2026",
    description: "Digital marketing for Brahmapur Berhampuri silk weavers, cashew processors, handloom exporters, and Ganjam retailers. SEO and Google Ads for 2026 growth.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-brahmapur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184451/pexels-photo-3184451.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Brahmapur Berhampur Berhampuri silk Phoda Kumbha cashew Ganjam Odisha",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Brahmapur 2026",
    description: "Digital marketing for Brahmapur Berhampuri silk weavers, cashew processors, handloom exporters, and Ganjam retailers. SEO and Google Ads for 2026 growth.",
    images: ["https://images.pexels.com/photos/3184451/pexels-photo-3184451.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BrahmapurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-brahmapur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
