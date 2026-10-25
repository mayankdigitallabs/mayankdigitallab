import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "Shopify Claude AI Connector 2026",
  description:
    "Shopify Claude AI connector 2026: connect Anthropic Claude to your store via MCP for product descriptions, customer support and inventory automation.",
  alternates: {
    canonical:
      "https://www.mayankdigitallabs.in/blog/shopify-claude-ai-connector-2026",
  },
  openGraph: {
    title: "Shopify Claude AI Connector: Setup Guide 2026",
    description:
      "Shopify Claude AI connector 2026: connect Anthropic Claude to your store via MCP for product descriptions, customer support and inventory automation.",
    url: "https://www.mayankdigitallabs.in/blog/shopify-claude-ai-connector-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/35541612/pexels-photo-35541612.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "Shopify Claude AI connector - ecommerce store on laptop with AI automation workflow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Claude AI Connector: Setup Guide 2026",
    description:
      "Shopify Claude AI connector 2026: connect Anthropic Claude to your store via MCP for product descriptions, customer support and inventory automation.",
    images: [
      "https://images.pexels.com/photos/35541612/pexels-photo-35541612.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    creator: "@mayankdigitallabs",
  },
};

export default function ShopifyClaudeAiConnectorPage() {
  const html = fs.readFileSync(
    path.join(
      process.cwd(),
      "data",
      "shopify-claude-ai-connector-2026.html"
    ),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
