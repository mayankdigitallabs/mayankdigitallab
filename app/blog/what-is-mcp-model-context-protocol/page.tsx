import type { Metadata } from "next";
import Script from "next/script";
import fs from "node:fs";
import path from "node:path";
import { faqSchemas } from "@/lib/faq-schemas";

export const metadata: Metadata = {
  title: "What is MCP? Complete Guide 2026",
  description: "Learn what MCP (Model Context Protocol) is, how it works, and 20 real-world use cases. Step-by-step setup guide with code examples for developers in 2026.",
  keywords: ["MCP", "Model Context Protocol", "MCP tutorial", "MCP guide", "MCP setup", "Claude MCP", "AI tools integration", "MCP server", "MCP client", "anthropic MCP", "AI protocol", "LLM tools", "AI integration 2026"],
  authors: [{ name: "Mayank Digital Labs" }],
  robots: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/what-is-mcp-model-context-protocol"
  },
  openGraph: {
    title: "What is MCP (Model Context Protocol)? Complete Guide 2026",
    description: "Learn what MCP (Model Context Protocol) is, how it works, and 20 real-world use cases. Step-by-step setup guide with code examples for developers in 2026.",
    url: "https://www.mayankdigitallabs.in/blog/what-is-mcp-model-context-protocol",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [{ url: "https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 630, alt: "What is MCP Model Context Protocol: AI circuit board illustration" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "What is MCP (Model Context Protocol)? Complete Guide 2026",
    description: "Learn what MCP (Model Context Protocol) is, how it works, and 20 real-world use cases. Step-by-step setup guide with code examples for developers in 2026.",
    images: ["https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg?auto=compress&cs=tinysrgb&w=1200"]
  },
};

export default function BlogPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "data", "what-is-mcp-model-context-protocol.html"), "utf8");
  const faq = faqSchemas["what-is-mcp-model-context-protocol"];
  return (
    <>
      {faq && <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
