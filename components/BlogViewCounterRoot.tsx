"use client";

import { usePathname } from "next/navigation";
import { ViewCounter } from "@/components/ViewCounter";

export function BlogViewCounterRoot() {
  const pathname = usePathname();
  if (!pathname) return null;

  const match = pathname.match(/^\/blog\/([a-z0-9][a-z0-9-]{0,99})\/?$/);
  if (!match) return null;
  const slug = match[1];

  return (
    <div
      style={{
        maxWidth: 820,
        margin: "0 auto",
        padding: "20px 24px 8px",
        display: "flex",
        justifyContent: "flex-start",
        background: "#faf6ee",
      }}
    >
      <ViewCounter slug={slug} />
    </div>
  );
}
