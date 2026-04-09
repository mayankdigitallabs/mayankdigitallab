import fs from "node:fs";
import path from "node:path";

export default function CloudMisconfigurationPage() {
  const htmlPath = path.join(process.cwd(), "data", "cloud-misconfiguration-cost-guide-2026.html");
  const html = fs.readFileSync(htmlPath, "utf8");

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
