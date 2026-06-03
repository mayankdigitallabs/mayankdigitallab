import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "B2B Lead Generation India 2026",
  description:
    "B2B lead generation India 2026: 7 proven strategies - LinkedIn outreach, Google Ads, WhatsApp automation, and AI follow-up. Cut CPL and close more B2B deals.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/b2b-lead-generation-india-2026",
  },
  openGraph: {
    title: "B2B Lead Generation India 2026: Strategies That Work",
    description:
      "B2B lead generation India 2026: 7 proven strategies - LinkedIn outreach, Google Ads, WhatsApp automation, and AI follow-up. Cut CPL and close more B2B deals.",
    url: "https://www.mayankdigitallabs.in/blog/b2b-lead-generation-india-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "B2B lead generation India - business team in meeting discussing strategy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "B2B Lead Generation India 2026: Strategies That Work",
    description:
      "B2B lead generation India 2026: 7 proven strategies - LinkedIn outreach, Google Ads, WhatsApp automation, and AI follow-up. Cut CPL and close more B2B deals.",
    images: [
      "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function B2bLeadGenerationIndiaPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "b2b-lead-generation-india-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
