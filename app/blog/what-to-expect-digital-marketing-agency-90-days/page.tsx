import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Agency First 90 Days",
  description: "What to expect from a digital marketing agency in the first 90 days: month-by-month milestones, key metrics to track and honest results timeline for India.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/what-to-expect-digital-marketing-agency-90-days",
  },
  openGraph: {
    title: "What to Expect from a Digital Marketing Agency: 90 Days",
    description: "What to expect from a digital marketing agency in the first 90 days: month-by-month milestones, key metrics to track and honest results timeline for India.",
    url: "https://www.mayankdigitallabs.in/blog/what-to-expect-digital-marketing-agency-90-days",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Digital marketing agency team reviewing 90-day strategy on laptop in office",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What to Expect from a Digital Marketing Agency: 90 Days",
    description: "What to expect from a digital marketing agency in the first 90 days: month-by-month milestones, key metrics to track and honest results timeline for India.",
    images: ["https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    creator: "@mayankdigitallabs",
  },
};

export default function AgencyFirstNinetyDaysPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "what-to-expect-digital-marketing-agency-90-days.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
