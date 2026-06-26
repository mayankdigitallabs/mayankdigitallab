import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Kannur 2026",
  description: "Digital marketing for Kannur handloom textile, plywood units and Theyyam beach tourism. Local SEO and Google Ads to grow your Kannur business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kannur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Kannur 2026",
    description: "Digital marketing for Kannur handloom textile, plywood units and Theyyam beach tourism. Local SEO and Google Ads to grow your Kannur business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-kannur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184442/pexels-photo-3184442.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Kannur handloom textile plywood Theyyam beach tourism Kerala",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Kannur 2026",
    description: "Digital marketing for Kannur handloom textile, plywood units and Theyyam beach tourism. Local SEO and Google Ads to grow your Kannur business in 2026.",
    images: ["https://images.pexels.com/photos/3184442/pexels-photo-3184442.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function KannurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-kannur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
