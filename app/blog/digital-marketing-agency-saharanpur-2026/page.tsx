import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Saharanpur 2026",
  description: "Digital marketing agency in Saharanpur for wood carving furniture, shisham crafts, and education. SEO and Google Ads for Saharanpur businesses in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-saharanpur-2026",
  },
  openGraph: {
    title: "Digital Marketing Saharanpur 2026 - Wood Carving City",
    description: "Digital marketing agency in Saharanpur for wood carving furniture, shisham crafts, and education. SEO and Google Ads for Saharanpur businesses in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-saharanpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/14000470/pexels-photo-14000470.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Saharanpur wood carving furniture UP",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Saharanpur 2026 - Wood Carving City",
    description: "Digital marketing agency in Saharanpur for wood carving furniture, shisham crafts, and education. SEO and Google Ads for Saharanpur businesses in 2026.",
    images: ["https://images.pexels.com/photos/14000470/pexels-photo-14000470.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function SaharanpurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-saharanpur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
