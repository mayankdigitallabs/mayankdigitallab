import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Kollam 2026",
  description: "Digital marketing for Kollam cashew exporters, coir product makers, and houseboat tour operators. SEO and Google Ads to grow your Kollam business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kollam-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Kollam 2026",
    description: "Digital marketing for Kollam cashew exporters, coir product makers, and houseboat tour operators. SEO and Google Ads to grow your Kollam business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kollam-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184438/pexels-photo-3184438.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Kollam cashew exporters coir houseboat backwater Kerala",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Kollam 2026",
    description: "Digital marketing for Kollam cashew exporters, coir product makers, and houseboat tour operators. SEO and Google Ads to grow your Kollam business in 2026.",
    images: ["https://images.pexels.com/photos/3184438/pexels-photo-3184438.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function KollamPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-kollam-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
