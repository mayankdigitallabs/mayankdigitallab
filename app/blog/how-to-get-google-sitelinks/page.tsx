import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Get Google Sitelinks: 8 Step Guide",
  description:
    "Learn how Google sitelinks work and 8 proven steps to get sitelinks for your website. Internal links, schema, sitemap, and indexing tips for India 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-to-get-google-sitelinks",
  },
  openGraph: {
    title: "How to Get Google Sitelinks: 8 Proven Steps for 2026",
    description:
      "Learn how Google sitelinks work and 8 proven steps to get sitelinks for your website. Internal links, schema, sitemap, and indexing tips for India 2026.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-get-google-sitelinks",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Google sitelinks analytics dashboard on a laptop screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Get Google Sitelinks: 8 Proven Steps for 2026",
    description:
      "Learn how Google sitelinks work and 8 proven steps to get sitelinks for your website. Internal links, schema, sitemap, and indexing tips for India 2026.",
    images: [
      "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function HowToGetGoogleSitelinksPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "how-to-get-google-sitelinks.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
