import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "LinkedIn Marketing B2B Delhi NCR",
  description:
    "Want more B2B leads from LinkedIn in Delhi NCR? Full guide on profile optimization, content strategy, outreach, and LinkedIn Ads for Indian B2B brands.",
  keywords: [
    "linkedin marketing delhi ncr",
    "linkedin b2b marketing india",
    "linkedin agency delhi",
    "linkedin ads india",
    "b2b linkedin strategy india 2026",
  ],
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/linkedin-marketing-b2b-delhi-ncr",
  },
  openGraph: {
    title: "LinkedIn Marketing for B2B Businesses in Delhi NCR",
    description:
      "Want more B2B leads from LinkedIn in Delhi NCR? Full guide on profile optimization, content strategy, outreach, and LinkedIn Ads for Indian B2B brands.",
    url: "https://www.mayankdigitallabs.in/blog/linkedin-marketing-b2b-delhi-ncr",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/16564260/pexels-photo-16564260.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "LinkedIn marketing for B2B businesses in Delhi NCR: smartphone showing LinkedIn app",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LinkedIn Marketing for B2B Businesses in Delhi NCR",
    description:
      "Profile, content, outreach, and Ads playbook for Delhi NCR B2B brands on LinkedIn in 2026. Real INR cost ranges and pipeline metrics inside.",
    images: [
      "https://images.pexels.com/photos/16564260/pexels-photo-16564260.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function LinkedinMarketingB2BDelhiNcrPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "linkedin-marketing-b2b-delhi-ncr.html"),
    "utf8",
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
