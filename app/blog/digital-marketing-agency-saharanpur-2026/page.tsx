import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Saharanpur 2026",
  description:
    "SEO & B2B marketing for Saharanpur's wood carving exporters and furniture manufacturers. Grow international sales and win local buyer leads online in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-saharanpur-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Saharanpur 2026",
    description:
      "SEO & B2B marketing for Saharanpur's wood carving exporters and furniture manufacturers. Grow international sales and win local buyer leads online in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-saharanpur-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184329/pexels-photo-3184329.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Saharanpur - Wood carving and furniture export business growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Saharanpur 2026",
    description:
      "SEO & B2B marketing for Saharanpur's wood carving exporters and furniture manufacturers. Grow international sales and win local buyer leads online in 2026.",
    images: [
      "https://images.pexels.com/photos/3184329/pexels-photo-3184329.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingSaharanpurPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-saharanpur-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
