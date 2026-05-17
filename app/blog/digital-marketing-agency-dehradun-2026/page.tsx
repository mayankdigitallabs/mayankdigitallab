import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Dehradun 2026 — Mayank Digital Labs",
  description:
    "Top digital marketing agency in Dehradun for SEO, Google Ads, website design & AI automation. Grow your Dehradun business online in 2026. Free consultation.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dehradun-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency in Dehradun 2026",
    description:
      "Top digital marketing agency in Dehradun for SEO, Google Ads, website design & AI automation. Grow your Dehradun business online in 2026. Free consultation.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-dehradun-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/33641502/pexels-photo-33641502.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital Marketing Agency Dehradun — trekkers in snowy Uttarakhand mountains",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Dehradun 2026",
    description:
      "Top digital marketing agency in Dehradun for SEO, Google Ads, website design & AI automation. Grow your Dehradun business online in 2026. Free consultation.",
    images: [
      "https://images.pexels.com/photos/33641502/pexels-photo-33641502.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function DigitalMarketingDehradunPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "digital-marketing-agency-dehradun-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
