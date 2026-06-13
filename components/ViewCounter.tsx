"use client";

import { useEffect, useState } from "react";

function formatViewCount(n: number): string {
  if (n < 1000) return String(n);
  if (n < 10000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  if (n < 1000000) return Math.round(n / 1000) + "K";
  return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
}

interface Props {
  slug: string;
}

export function ViewCounter({ slug }: Props) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    const sessionKey = `mdl:viewed:${slug}`;
    const alreadyCounted =
      typeof window !== "undefined" && sessionStorage.getItem(sessionKey);

    async function run() {
      try {
        if (alreadyCounted) {
          const res = await fetch(`/api/views/${slug}`, { cache: "no-store" });
          const data = await res.json();
          if (!cancelled) setCount(typeof data.count === "number" ? data.count : 0);
          return;
        }
        const res = await fetch(`/api/views/${slug}`, {
          method: "POST",
          cache: "no-store",
        });
        const data = await res.json();
        if (!cancelled) setCount(typeof data.count === "number" ? data.count : 0);
        try {
          sessionStorage.setItem(sessionKey, "1");
        } catch {}
      } catch {
        if (!cancelled) setCount(0);
      }
    }
    run();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (count === null) {
    return (
      <span
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: 12,
          color: "#72665a",
          letterSpacing: "0.3px",
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
        }}
        aria-label="Loading read count"
      >
        <EyeIcon />
        <span style={{ opacity: 0.5 }}>...</span>
      </span>
    );
  }

  if (count === 0) return null;

  return (
    <span
      style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: 12,
        color: "#b86e08",
        letterSpacing: "0.3px",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "4px 12px",
        borderRadius: 999,
        background: "rgba(212,130,10,0.12)",
        border: "1px solid rgba(212,130,10,0.28)",
      }}
      aria-label={`${count} people read this blog`}
    >
      <EyeIcon />
      <span>
        <strong style={{ color: "#d4820a", fontWeight: 700 }}>
          {formatViewCount(count)}
        </strong>{" "}
        reads
      </span>
    </span>
  );
}

function EyeIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
