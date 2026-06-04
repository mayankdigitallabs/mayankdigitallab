import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Bikaner 2026",
  description:
    "SEO & Google Ads for Bikaner's namkeen brands, heritage hotels, and handicraft exporters. Grow your Bikaneri business online and attract tourists in 2026.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bikaner-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Bikaner 2026 - Namkeen & Tourism",
    description:
      "SEO & Google Ads for Bikaner's namkeen brands, heritage hotels, and handicraft exporters. Grow your Bikaneri business online and attract tourists in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-bikaner-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3184335/pexels-photo-3184335.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "digital marketing agency Bikaner - Bikaneri bhujia namkeen brand and heritage tourism marketing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Bikaner 2026 - Namkeen & Tourism",
    description:
      "SEO & Google Ads for Bikaner namkeen brands, heritage hotels, and handicraft exporters. Mayank Digital Labs.",
    images: [
      "https://images.pexels.com/photos/3184335/pexels-photo-3184335.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function BikanerPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-bikaner-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
