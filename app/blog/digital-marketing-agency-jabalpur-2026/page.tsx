import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Jabalpur 2026",
  description: "Digital marketing agency in Jabalpur for defense suppliers, marble exporters, and tourism operators. SEO and Google Ads for Jabalpur businesses in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jabalpur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Jabalpur 2026",
    description: "Digital marketing agency in Jabalpur for defense suppliers, marble exporters, and tourism operators. SEO and Google Ads for Jabalpur businesses in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jabalpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184376/pexels-photo-3184376.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Jabalpur defense suppliers marble exporters Bhedaghat",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Jabalpur 2026",
    description: "Digital marketing agency in Jabalpur for defense suppliers, marble exporters, and tourism operators. SEO and Google Ads for Jabalpur businesses in 2026.",
    images: ["https://images.pexels.com/photos/3184376/pexels-photo-3184376.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function JabalpurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-jabalpur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
