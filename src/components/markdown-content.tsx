import ReactMarkdown from "react-markdown";

export function MarkdownContent({ content }: { content: string | null }) {
  if (!content) return null;
  return (
    <div className="prose prose-slate max-w-none">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
