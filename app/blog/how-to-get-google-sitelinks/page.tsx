import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "8 Ways to Get Google Sitelinks 2026",
  description:
    "Google sitelinks boost branded CTR up to 50%. Apply 8 proven SEO steps for internal links, sitemap, schema, and brand authority. India 2026 guide inside.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/how-to-get-google-sitelinks",
  },
  openGraph: {
    title: "8 Ways to Get Google Sitelinks Fast: SEO Guide 2026",
    description:
      "Google sitelinks boost branded CTR up to 50%. Apply 8 proven SEO steps for internal links, sitemap, schema, and brand authority. India 2026 guide inside.",
    url: "https://www.mayankdigitallabs.in/blog/how-to-get-google-sitelinks",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/13628541/pexels-photo-13628541.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Google sitelinks analytics dashboard on a laptop screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "8 Ways to Get Google Sitelinks Fast: SEO Guide 2026",
    description:
      "Google sitelinks boost branded CTR up to 50%. Apply 8 proven SEO steps for internal links, sitemap, schema, and brand authority. India 2026 guide inside.",
    images: [
      "https://images.pexels.com/photos/13628541/pexels-photo-13628541.jpeg?auto=compress&cs=tinysrgb&w=1200",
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
