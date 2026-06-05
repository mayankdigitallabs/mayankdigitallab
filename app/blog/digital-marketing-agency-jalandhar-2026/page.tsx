import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Digital Marketing Jalandhar 2026",
  description: "Digital marketing agency in Jalandhar for sports goods, hand tools, and NRI diaspora brands. SEO and Meta Ads to grow your Jalandhar business in 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jalandhar-2026",
  },
  openGraph: {
    title: "Digital Marketing Agency Jalandhar 2026 - Sports Goods",
    description: "Digital marketing agency in Jalandhar for sports goods, hand tools, and NRI diaspora brands. SEO and Meta Ads to grow your Jalandhar business in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/digital-marketing-agency-jalandhar-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{
      url: "https://images.pexels.com/photos/3184345/pexels-photo-3184345.jpeg?auto=compress&cs=tinysrgb&w=1200",
      width: 1200,
      height: 630,
      alt: "digital marketing agency Jalandhar sports goods manufacturing hub Punjab",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency Jalandhar 2026 - Sports Goods",
    description: "Digital marketing agency in Jalandhar for sports goods, hand tools, and NRI diaspora brands. SEO and Meta Ads to grow your Jalandhar business in 2026.",
    images: ["https://images.pexels.com/photos/3184345/pexels-photo-3184345.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function JalandharPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "digital-marketing-agency-jalandhar-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
