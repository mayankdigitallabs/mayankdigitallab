import fs from "node:fs";
import path from "node:path";

export default function N8nVsMakeVsZapierGuidePage() {
  const htmlPath = path.join(
    process.cwd(),
    "data",
    "n8n-vs-make-vs-zapier-complete-guide-2026.html"
  );
  const html = fs.readFileSync(htmlPath, "utf8");

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

