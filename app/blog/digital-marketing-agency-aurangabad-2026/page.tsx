import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Aurangabad 2026",
  description: "Digital marketing agency in Aurangabad for Ajanta-Ellora tourism, Bajaj Auto suppliers and DMIC firms. SEO, Google Ads and marketing automation in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-aurangabad-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Aurangabad 2026: SEO & Ads",
    description: "Digital marketing agency in Aurangabad for Ajanta-Ellora tourism, Bajaj Auto suppliers and DMIC firms. SEO, Google Ads and marketing automation in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-aurangabad-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/9455189/pexels-photo-9455189.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "The rock-cut Kailasa Temple at Ellora Caves near Aurangabad, a UNESCO World Heritage Site",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Aurangabad 2026: SEO & Ads",
    description: "Digital marketing agency in Aurangabad for Ajanta-Ellora tourism, Bajaj Auto suppliers and DMIC firms. SEO, Google Ads and marketing automation in 2026.",
    images: ["https://images.pexels.com/photos/9455189/pexels-photo-9455189.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function AurangabadPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-aurangabad-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
