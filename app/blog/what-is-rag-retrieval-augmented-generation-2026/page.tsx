import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = {
  title: "What Is RAG? Retrieval-Augmented Generation Guide 2026",
  description: "What is RAG in AI? Learn retrieval-augmented generation with simple examples, architecture basics, and real use cases for chatbots and enterprise apps.",
  alternates: {
    canonical: "https://www.mayankdigitallabs.in/blog/what-is-rag-retrieval-augmented-generation-2026",
  },
  openGraph: {
    title: "What Is RAG? Retrieval-Augmented Generation Guide 2026",
    description: "What is RAG in AI? Learn retrieval-augmented generation with simple examples, architecture basics, and real use cases for chatbots and enterprise apps.",
    url: "https://www.mayankdigitallabs.in/blog/what-is-rag-retrieval-augmented-generation-2026",
    siteName: "Mayank Digital Labs",
    type: "article",
    locale: "en_US",
    images: [
      {
        url: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 630,
        alt: "what is RAG retrieval augmented generation: professional using AI to search documents",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What Is RAG? Retrieval-Augmented Generation Guide 2026",
    description: "What is RAG in AI? Learn retrieval-augmented generation with simple examples, architecture basics, and real use cases for chatbots and enterprise apps.",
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
