import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Website Not Getting Leads? 12 Fixes",
  description:
    "Website not generating leads in 2026? 12 specific reasons with free diagnostic tools (GSC, PageSpeed, GA4) and exact fixes. Self-audit checklist inside.",
  keywords: [
    "website not generating leads",
    "why is my website not getting traffic",
    "how to get leads from website india",
    "website conversion optimization",
    "low website traffic fix",
    "website not converting visitors",
    "improve website lead generation",
    "website seo audit india",
    "free website audit tools",
    "website not ranking on google",
    "small business website leads",
    "increase website inquiries"
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/website-not-getting-leads-12-reasons-fixes-2026",
  },
  openGraph: {
    title: "Website Not Getting Leads? 12 Reasons + Fixes for 2026",
    description:
      "Website not generating leads in 2026? 12 specific reasons with free diagnostic tools (GSC, PageSpeed, GA4) and exact fixes. Self-audit checklist inside.",
    url: "https://www.mayankdigitallabs.in/blog/website-not-getting-leads-12-reasons-fixes-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/6963944/pexels-photo-6963944.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Diagnosing why a website is not generating leads",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Not Getting Leads? 12 Reasons + Fixes for 2026",
    description:
      "Website not generating leads in 2026? 12 specific reasons with free diagnostic tools (GSC, PageSpeed, GA4) and exact fixes. Self-audit checklist inside.",
    images: [
      "https://images.pexels.com/photos/6963944/pexels-photo-6963944.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function WebsiteNotGettingLeads12ReasonsFixes2026Page() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "website-not-getting-leads-12-reasons-fixes-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
