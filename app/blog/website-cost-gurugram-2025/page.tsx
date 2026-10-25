import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Website Cost in Gurgaon 2025",
  description:
    "How much does a website cost in Gurgaon (Gurugram)? Real price breakdowns for basic, business and eCommerce websites, with honest numbers and no fluff.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/website-cost-gurugram-2025",
  },
  openGraph: {
    title: "Website Cost in Gurgaon 2025: Real Price Breakdown",
    description:
      "How much does a website cost in Gurgaon (Gurugram)? Real price breakdowns for basic, business and eCommerce websites, with honest numbers and no fluff.",
    url: "https://www.mayankdigitallabs.in/blog/website-cost-gurugram-2025",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "website cost in Gurugram: developer working on laptop building a website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Cost in Gurgaon 2025: Real Price Breakdown",
    description:
      "How much does a website cost in Gurugram in 2025? Honest price breakdowns: basic to eCommerce.",
    images: [
      "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
};

export default function WebsiteCostGurugramPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "website-cost-gurugram-2025.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
