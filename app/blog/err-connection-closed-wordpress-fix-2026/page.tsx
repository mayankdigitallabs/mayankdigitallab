import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "ERR_CONNECTION_CLOSED WordPress Fix: Causes Solved 2026 — Mayank Digital Labs",
  description: "ERR_CONNECTION_CLOSED on WordPress? Fix 10 causes fast: DNS conflicts, CNAME loops, SSL errors, GoDaddy and Hostinger hosting issues. Step-by-step guide 2026.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/err-connection-closed-wordpress-fix-2026",
  },
  openGraph: {
    title: "ERR_CONNECTION_CLOSED WordPress Fix: Causes Solved (2026)",
    description: "ERR_CONNECTION_CLOSED on WordPress? Fix 10 causes fast: DNS conflicts, CNAME loops, SSL errors, GoDaddy and Hostinger hosting issues. Step-by-step guide 2026.",
    url: "https://www.mayankdigitallabs.in/blog/err-connection-closed-wordpress-fix-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "ERR_CONNECTION_CLOSED WordPress fix 2026 — developer troubleshooting DNS and hosting connection error on laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ERR_CONNECTION_CLOSED WordPress Fix: Causes Solved (2026)",
    description: "ERR_CONNECTION_CLOSED on WordPress? Fix 10 causes fast: DNS conflicts, CNAME loops, SSL errors, GoDaddy and Hostinger issues. Step-by-step 2026.",
    images: ["https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function ErrConnectionClosedWordpressPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "err-connection-closed-wordpress-fix-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
