import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Web Design Agency Ghaziabad 2026",
  description: "Looking for a web design agency in Ghaziabad? Discover what top agencies offer, how much they cost, and how to pick the right one for your business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/web-design-agency-ghaziabad-2026",
  },
  openGraph: {
    title: "Web Design Agency in Ghaziabad 2026 - Complete Hiring Guide",
    description: "Looking for a web design agency in Ghaziabad? Discover what top agencies offer, how much they cost, and how to pick the right one for your business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/web-design-agency-ghaziabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Web design agency Ghaziabad - website mockup on desktop monitor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Design Agency Ghaziabad 2026 - Complete Hiring Guide",
    description: "Looking for a web design agency in Ghaziabad? Discover what top agencies offer, how much they cost, and how to pick the right one for your business in 2026.",
    images: ["https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function WebDesignAgencyGhaziabadPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "web-design-agency-ghaziabad-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
