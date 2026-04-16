import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "What is RAG? Retrieval-Augmented Generation Guide 2026",
  description: "RAG explained simply — what it is, how it works, how AI agents use it, and whether newer alternatives like GraphRAG are better in 2026.",
  alternates: {
    canonical: "https://mayankdigitallab.vercel.app/blog/what-is-rag-retrieval-augmented-generation-2026",
  },
  openGraph: {
    title: "What is RAG? Retrieval-Augmented Generation Explained Simply (2026)",
    description: "RAG explained simply — what it is, how it works, how AI agents use it, and whether newer alternatives like GraphRAG are better in 2026.",
    url: "https://mayankdigitallab.vercel.app/blog/what-is-rag-retrieval-augmented-generation-2026",
    siteName: "Mayank Digital Lab",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "what is RAG retrieval augmented generation — professional using AI to search documents",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What is RAG? Retrieval-Augmented Generation Explained Simply (2026)",
    description: "RAG explained simply — how it works, AI agent use cases, real-world examples, and the best alternatives in 2026.",
    images: ["https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  },
};

export default function BlogSlugPage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), "data", "what-is-rag-retrieval-augmented-generation-2026.html"),
    "utf8"
  );
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
