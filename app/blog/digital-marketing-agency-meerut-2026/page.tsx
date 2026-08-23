import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Meerut 2026",
  description: "Digital marketing agency in Meerut for sports goods makers, musical instrument makers, and agriculture businesses. SEO and Google Ads for growth in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-meerut-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Meerut 2026 - Sports Hub",
    description: "Digital marketing agency in Meerut for sports goods makers, musical instrument makers, and agriculture businesses. SEO and Google Ads for growth in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-meerut-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184356/pexels-photo-3184356.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Meerut sports goods manufacturing UP",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Meerut 2026 - Sports Hub",
    description: "Digital marketing agency in Meerut for sports goods makers, musical instrument makers, and agriculture businesses. SEO and Google Ads for growth in 2026.",
    images: ["https://images.pexels.com/photos/3184356/pexels-photo-3184356.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function MeerutPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-meerut-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
