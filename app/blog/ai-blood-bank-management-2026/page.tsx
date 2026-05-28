import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI Blood Bank Management Guide",
  description: "AI blood bank systems predict demand, prevent wastage, and match donors to patients faster. Learn how predictive algorithms are transforming blood supply management.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-blood-bank-management-2026" },
  openGraph: {
    title: "AI Blood Bank Management: Zero Wastage with Predictive Algorithms",
    description: "AI blood bank systems predict demand, prevent wastage, and match donors to patients faster. Learn how predictive algorithms are transforming blood supply management.",
    url: "https://www.mayankdigitallabs.in/blog/ai-blood-bank-management-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI blood bank management system" }],
  },
  twitter: { card: "summary_large_image", title: "AI Blood Bank Management: Zero Wastage with Predictive Algorithms", description: "AI predicts blood demand, prevents wastage, and matches donors faster. Learn how algorithms are transforming blood supply management.", images: ["https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-blood-bank-management-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
