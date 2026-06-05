import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Moradabad 2026",
  description: "Digital marketing agency in Moradabad for brass handicraft exports, metalware, and 140-country trade. SEO and Google Ads for Moradabad businesses in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-moradabad-2026",
  },
  openGraph: {
    title: "Digital Marketing Moradabad 2026 - Brass City",
    description: "Digital marketing agency in Moradabad for brass handicraft exports, metalware, and 140-country trade. SEO and Google Ads for Moradabad businesses in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-moradabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184359/pexels-photo-3184359.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Moradabad brass handicrafts exports UP",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Moradabad 2026 - Brass City",
    description: "Digital marketing agency in Moradabad for brass handicraft exports, metalware, and 140-country trade. SEO and Google Ads for Moradabad businesses in 2026.",
    images: ["https://images.pexels.com/photos/3184359/pexels-photo-3184359.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function MoradabadPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-moradabad-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
