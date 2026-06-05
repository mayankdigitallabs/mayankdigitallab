import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Sagar 2026",
  description: "Digital marketing agency in Sagar MP for educational institutes, agri-traders, and local businesses. SEO and Google Ads to grow your Sagar business 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-sagar-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Sagar MP 2026",
    description: "Digital marketing agency in Sagar MP for educational institutes, agri-traders, and local businesses. SEO and Google Ads to grow your Sagar business 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-sagar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184379/pexels-photo-3184379.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Sagar MP education and agriculture",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Sagar MP 2026",
    description: "Digital marketing agency in Sagar MP for educational institutes, agri-traders, and local businesses. SEO and Google Ads to grow your Sagar business 2026.",
    images: ["https://images.pexels.com/photos/3184379/pexels-photo-3184379.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function SagarPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-sagar-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
