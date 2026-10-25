"use client";

import { useState, useMemo, useCallback } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface ModelPricing {
  name: string;
  inputPerMillion: number;  // USD per 1M input tokens
  outputPerMillion: number; // USD per 1M output tokens
  label: string;
}

interface TextStats {
  chars: number;
  words: number;
  lines: number;
  tokens: number;
}

interface ModelResult extends ModelPricing {
  inputCost: number;
  outputCost: number;
  costPer1000Calls: number;
  tokens: number;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const MODELS: ModelPricing[] = [
  {
    name: "Claude Haiku 3.5",
    label: "haiku",
    inputPerMillion: 0.8,
    outputPerMillion: 4.0,
  },
  {
    name: "Claude Sonnet 4",
    label: "sonnet",
    inputPerMillion: 3.0,
    outputPerMillion: 15.0,
  },
  {
    name: "Claude Opus 4",
    label: "opus",
    inputPerMillion: 15.0,
    outputPerMillion: 75.0,
  },
];

const COLORS = {
  cream: "#faf6ee",
  orange: "#d4820a",
  dark: "#1a1208",
  body: "#2a221a",
  muted: "#72665a",
  border: "#e8ddd0",
  cardBg: "#fff9f2",
  cheapestBg: "#f0faf0",
  cheapestBorder: "#4caf50",
  cheapestText: "#2e7d32",
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

function getStats(text: string): TextStats {
  const chars = text.length;
  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const lines = text === "" ? 0 : text.split("\n").length;
  const tokens = estimateTokens(text);
  return { chars, words, lines, tokens };
}

function computeModelResults(tokens: number): ModelResult[] {
  return MODELS.map((model) => {
    const inputCost = (tokens / 1_000_000) * model.inputPerMillion;
    const outputCost = (tokens / 1_000_000) * model.outputPerMillion;
    const costPer1000Calls = inputCost * 1000;
    return { ...model, inputCost, outputCost, costPer1000Calls, tokens };
  });
}

function formatCost(value: number): string {
  return `$${value.toFixed(6)}`;
}

function formatBulkCost(value: number): string {
  return `$${value.toFixed(2)}`;
}

function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div
      style={{
        flex: "1 1 calc(25% - 12px)",
        minWidth: "120px",
        background: COLORS.cardBg,
        border: `1.5px solid ${COLORS.border}`,
        borderTop: `3px solid ${COLORS.orange}`,
        borderRadius: "8px",
        padding: "14px 16px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: "'Instrument Sans', 'Segoe UI', sans-serif",
          fontSize: "22px",
          fontWeight: 700,
          color: COLORS.dark,
          lineHeight: 1.2,
        }}
      >
        {typeof value === "number" ? formatNumber(value) : value}
      </div>
      <div
        style={{
          fontFamily: "'DM Mono', 'Courier New', monospace",
          fontSize: "11px",
          color: COLORS.muted,
          textTransform: "uppercase",
          letterSpacing: "0.8px",
          marginTop: "4px",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function ResultsTable({
  results,
}: {
  results: ModelResult[];
}) {
  const cheapestIndex = results.reduce(
    (minIdx, r, idx, arr) =>
      r.inputCost < arr[minIdx].inputCost ? idx : minIdx,
    0
  );

  return (
    <div style={{ overflowX: "auto", borderRadius: "10px", border: `1px solid ${COLORS.border}` }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontFamily: "'Instrument Sans', 'Segoe UI', sans-serif",
          fontSize: "14px",
        }}
      >
        <thead>
          <tr
            style={{
              background: COLORS.dark,
              color: COLORS.cream,
            }}
          >
            {["Model", "Est. Tokens", "Input Cost", "Output Cost", "1,000 Calls"].map(
              (header) => (
                <th
                  key={header}
                  style={{
                    padding: "12px 16px",
                    textAlign: header === "Model" ? "left" : "right",
                    fontWeight: 600,
                    fontSize: "12px",
                    letterSpacing: "0.5px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {header}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody>
          {results.map((r, idx) => {
            const isCheapest = idx === cheapestIndex;
            return (
              <tr
                key={r.label}
                style={{
                  background: isCheapest ? COLORS.cheapestBg : idx % 2 === 0 ? COLORS.cream : COLORS.cardBg,
                  borderBottom: `1px solid ${COLORS.border}`,
                }}
              >
                <td
                  style={{
                    padding: "14px 16px",
                    fontWeight: 600,
                    color: COLORS.dark,
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {r.name}
                  {isCheapest && (
                    <span
                      style={{
                        background: COLORS.cheapestBorder,
                        color: "#fff",
                        fontSize: "10px",
                        padding: "2px 7px",
                        borderRadius: "20px",
                        fontWeight: 700,
                        letterSpacing: "0.5px",
                      }}
                    >
                      CHEAPEST
                    </span>
                  )}
                </td>
                <td
                  style={{
                    padding: "14px 16px",
                    textAlign: "right",
                    fontFamily: "'DM Mono', 'Courier New', monospace",
                    color: COLORS.body,
                  }}
                >
                  {formatNumber(r.tokens ?? 0)}
                </td>
                <td
                  style={{
                    padding: "14px 16px",
                    textAlign: "right",
                    fontFamily: "'DM Mono', 'Courier New', monospace",
                    color: isCheapest ? COLORS.cheapestText : COLORS.body,
                    fontWeight: isCheapest ? 700 : 400,
                  }}
                >
                  {formatCost(r.inputCost)}
                </td>
                <td
                  style={{
                    padding: "14px 16px",
                    textAlign: "right",
                    fontFamily: "'DM Mono', 'Courier New', monospace",
                    color: COLORS.body,
                  }}
                >
                  {formatCost(r.outputCost)}
                </td>
                <td
                  style={{
                    padding: "14px 16px",
                    textAlign: "right",
                    fontFamily: "'DM Mono', 'Courier New', monospace",
                    color: COLORS.body,
                    fontWeight: 600,
                  }}
                >
                  {formatBulkCost(r.costPer1000Calls)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function ClaudeTokenEstimator() {
  const [text, setText] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const stats = useMemo<TextStats>(() => getStats(text), [text]);

  const results = useMemo<ModelResult[]>(() => {
    return computeModelResults(stats.tokens).map((r) => ({
      ...r,
      tokens: stats.tokens,
    })) as ModelResult[];
  }, [stats.tokens]);

  const showResults = text.length >= 10;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(String(stats.tokens)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }, [stats.tokens]);

  const handleClear = useCallback(() => {
    setText("");
  }, []);

  return (
    <main
      style={{
        background: COLORS.cream,
        minHeight: "100vh",
        padding: "40px 24px 80px",
        fontFamily: "'Instrument Sans', 'Segoe UI', sans-serif",
      }}
    >
      <div style={{ maxWidth: "860px", margin: "0 auto" }}>

        {/* ── Header ── */}
        <div style={{ marginBottom: "36px" }}>
          <p
            style={{
              fontFamily: "'DM Mono', 'Courier New', monospace",
              fontSize: "11px",
              color: COLORS.orange,
              textTransform: "uppercase",
              letterSpacing: "3px",
              marginBottom: "12px",
            }}
          >
            Free Tool · Mayank Digital Lab
          </p>
          <h1
            style={{
              fontFamily: "'Fraunces', 'Georgia', serif",
              fontSize: "clamp(1.8rem, 5vw, 2.8rem)",
              color: COLORS.dark,
              margin: "0 0 12px",
              lineHeight: 1.2,
              fontWeight: 700,
            }}
          >
            Claude Token Estimator
          </h1>
          <p
            style={{
              fontSize: "16px",
              color: COLORS.muted,
              margin: 0,
              lineHeight: 1.6,
              maxWidth: "640px",
            }}
          >
            Paste any text below to instantly estimate token count and API cost
            for Claude Haiku, Sonnet, and Opus. No sign-up required.
          </p>
        </div>

        {/* ── Textarea ── */}
        <div style={{ marginBottom: "20px" }}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={12}
            placeholder="Paste your prompt or text here..."
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "16px",
              fontSize: "15px",
              fontFamily: "'Instrument Sans', 'Segoe UI', sans-serif",
              color: COLORS.body,
              background: "#fff",
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: "10px",
              resize: "vertical",
              outline: "none",
              lineHeight: 1.65,
              transition: "border-color 0.15s",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = COLORS.orange;
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = COLORS.border;
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "8px",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: "'DM Mono', 'Courier New', monospace",
                fontSize: "12px",
                color: COLORS.muted,
              }}
            >
              {formatNumber(stats.chars)} characters
            </span>
            <div style={{ display: "flex", gap: "10px" }}>
              {text.length > 0 && (
                <>
                  <button
                    onClick={handleCopy}
                    style={{
                      background: copied ? COLORS.cheapestBorder : COLORS.orange,
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      padding: "7px 16px",
                      fontSize: "13px",
                      fontFamily: "'Instrument Sans', 'Segoe UI', sans-serif",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "background 0.15s",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {copied ? "Copied!" : "Copy Token Count"}
                  </button>
                  <button
                    onClick={handleClear}
                    style={{
                      background: "transparent",
                      color: COLORS.muted,
                      border: `1.5px solid ${COLORS.border}`,
                      borderRadius: "6px",
                      padding: "7px 16px",
                      fontSize: "13px",
                      fontFamily: "'Instrument Sans', 'Segoe UI', sans-serif",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Clear
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ── Stats Row ── */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "28px",
          }}
        >
          <StatCard label="Characters" value={stats.chars} />
          <StatCard label="Words" value={stats.words} />
          <StatCard label="Lines" value={stats.lines} />
          <StatCard
            label="Est. Tokens"
            value={stats.tokens === 0 ? "-" : stats.tokens}
          />
        </div>

        {/* ── Results Table ── */}
        {showResults && (
          <div style={{ marginBottom: "28px" }}>
            <h2
              style={{
                fontFamily: "'Fraunces', 'Georgia', serif",
                fontSize: "1.3rem",
                color: COLORS.dark,
                marginBottom: "14px",
                fontWeight: 700,
              }}
            >
              Cost Breakdown by Model
            </h2>
            <ResultsTable results={results} />
            <p
              style={{
                fontFamily: "'DM Mono', 'Courier New', monospace",
                fontSize: "11px",
                color: COLORS.muted,
                marginTop: "10px",
              }}
            >
              * Input cost shown. Output cost assumes the same token count as
              input. "1,000 Calls" = 1,000 identical input calls.
            </p>
          </div>
        )}

        {/* ── Info Box ── */}
        <div
          style={{
            background: "#fff8ee",
            border: `1.5px solid ${COLORS.orange}`,
            borderRadius: "10px",
            padding: "16px 20px",
            marginBottom: "36px",
            display: "flex",
            gap: "12px",
            alignItems: "flex-start",
          }}
        >
          <span style={{ fontSize: "20px", flexShrink: 0, marginTop: "1px" }}>
            💡
          </span>
          <p
            style={{
              margin: 0,
              fontSize: "14px",
              color: COLORS.body,
              lineHeight: 1.65,
            }}
          >
            Token count is an estimate based on{" "}
            <strong>~4 characters per token</strong> for English text. Actual
            counts vary by language, punctuation, and content type. For
            production use, check the{" "}
            <a
              href="https://claude.com/pricing"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: COLORS.orange, fontWeight: 600 }}
            >
              Anthropic tokenizer
            </a>
            .
          </p>
        </div>

        {/* ── CTA ── */}
        <div
          style={{
            background: COLORS.dark,
            color: COLORS.cream,
            borderRadius: "12px",
            padding: "40px 32px",
            marginBottom: "32px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'DM Mono', 'Courier New', monospace",
              fontSize: "11px",
              color: COLORS.orange,
              textTransform: "uppercase",
              letterSpacing: "3px",
              marginBottom: "14px",
            }}
          >
            Mayank Digital Lab
          </p>
          <h2
            style={{
              fontFamily: "'Fraunces', 'Georgia', serif",
              fontSize: "clamp(1.3rem, 3.5vw, 1.9rem)",
              color: COLORS.cream,
              margin: "0 0 14px",
              lineHeight: 1.3,
            }}
          >
            Building something with Claude?
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "#b5a89a",
              maxWidth: "520px",
              margin: "0 auto 24px",
              lineHeight: 1.65,
            }}
          >
            Mayank Digital Lab helps businesses integrate AI into their
            workflows - from prompt engineering to full n8n and Claude
            automation pipelines.
          </p>
          <a
            href="/ai-agent-automation-services"
            style={{
              display: "inline-block",
              background: COLORS.orange,
              color: "#fff",
              fontWeight: 700,
              padding: "13px 28px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "15px",
            }}
          >
            Explore AI Automation Services →
          </a>
        </div>

        {/* ── Footer Note ── */}
        <p
          style={{
            textAlign: "center",
            fontFamily: "'DM Mono', 'Courier New', monospace",
            fontSize: "12px",
            color: COLORS.muted,
          }}
        >
          Pricing sourced from{" "}
          <a
            href="https://claude.com/pricing"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: COLORS.orange }}
          >
            Anthropic&apos;s official docs
          </a>
          . Updated April 2026.
        </p>
      </div>

      {/* ── Responsive styles ── */}
      <style>{`
        @media (max-width: 600px) {
          div[style*="flex: 1 1 calc(25%"] {
            flex: 1 1 calc(50% - 6px) !important;
          }
        }
      `}</style>
    </main>
  );
}
