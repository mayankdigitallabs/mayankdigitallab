import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Malappuram 2026",
  description: "Digital marketing for Malappuram NRI remittance firms, coaching hubs and textile retailers. Local SEO and Google Ads to grow your Malappuram business 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-malappuram-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Malappuram 2026",
    description: "Digital marketing for Malappuram NRI remittance firms, coaching hubs and textile retailers. Local SEO and Google Ads to grow your Malappuram business 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-malappuram-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184441/pexels-photo-3184441.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Malappuram NRI services education hub textile retail Kerala",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Malappuram 2026",
    description: "Digital marketing for Malappuram NRI remittance firms, coaching hubs and textile retailers. Local SEO and Google Ads to grow your Malappuram business 2026.",
    images: ["https://images.pexels.com/photos/3184441/pexels-photo-3184441.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function MalappuramPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-malappuram-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
