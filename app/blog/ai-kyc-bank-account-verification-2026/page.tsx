import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "AI KYC: Bank Account in 60 Seconds",
  description: "AI KYC lets you open a bank account in 60 seconds using video verification. How Indian banks, Paytm, and fintech apps verify customers instantly with AI.",
  alternates: { canonical: "https://www.mayankdigitallabs.in/blog/ai-kyc-bank-account-verification-2026" },
  openGraph: {
    title: "AI KYC India: Open Bank Account in 60 Seconds",
    description: "AI KYC lets you open a bank account in 60 seconds using video verification. How Indian banks, Paytm, and fintech apps verify customers instantly with AI.",
    url: "https://www.mayankdigitallabs.in/blog/ai-kyc-bank-account-verification-2026",
    siteName: "Mayank Digital Labs", type: "article", locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/4386346/pexels-photo-4386346.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "AI KYC video verification bank account India" }],
  },
  twitter: { card: "summary_large_image", title: "AI KYC India: Open Bank Account in 60 Seconds", description: "From 7 days to 60 seconds. How AI KYC is transforming bank account opening across India's banks and fintechs.", images: ["https://images.pexels.com/photos/4386346/pexels-photo-4386346.jpeg?auto=compress&cs=tinysrgb&w=1200"] },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "ai-kyc-bank-account-verification-2026.html"), "utf8");
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
