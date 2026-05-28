import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Cold Chain Food Wastage Guide",
  description: "AI cold chain management uses sensors and predictive AI to prevent food wastage from farm to market, cutting India's 40% post-harvest food loss significantly.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-cold-chain-management-food-wastage-2026" },
  openGraph: {
    title: "AI Cold Chain Management: Preventing Food Wastage from Farm to Fork",
    description: "AI cold chain management uses sensors and predictive AI to prevent food wastage from farm to market, cutting India's 40% post-harvest food loss significantly.",
    url: "https://www.mayankdigitallabs.in/blog/ai-cold-chain-management-food-wastage-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3735194/pexels-photo-3735194.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI cold chain food storage management system" }],
  },
  twitter: { card: "summary_large_image", title: "AI Cold Chain Management: Preventing Food Wastage from Farm to Fork", description: "AI sensors and predictive models cut India's 40% post-harvest food loss, saving Rs. 92,000 crore worth of food annually.", images: ["https://images.pexels.com/photos/3735194/pexels-photo-3735194.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-cold-chain-management-food-wastage-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
