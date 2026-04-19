import {
  Search,
  Target,
  Megaphone,
  Globe,
  Bot,
  Mail,
  BarChart3,
  FileText,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";

/**
 * Growth Engine Diagram
 * ──────────────────────
 * Stripe-style animated connection diagram showing Mayank Digital Labs
 * at the center with all services connected via flowing dotted lines.
 *
 * Desktop: absolute-positioned nodes + SVG connection lines with animated
 *          dash offset (creates the flowing-data illusion).
 * Mobile:  clean stacked grid fallback.
 */

type Node = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  /* Position in % of the diagram container (desktop only) */
  x: number;
  y: number;
};

const nodes: Node[] = [
  { id: "seo",        label: "SEO",              icon: Search,     x: 15, y: 12 },
  { id: "ads",        label: "Google Ads",       icon: Target,     x: 50, y: 8  },
  { id: "meta",       label: "Meta Ads",         icon: Megaphone,  x: 85, y: 12 },
  { id: "website",    label: "Website Dev",      icon: Globe,      x: 10, y: 50 },
  { id: "ai",         label: "AI Automation",    icon: Bot,        x: 90, y: 50 },
  { id: "email",      label: "Email & CRM",      icon: Mail,       x: 15, y: 88 },
  { id: "analytics",  label: "Analytics",        icon: BarChart3,  x: 50, y: 92 },
  { id: "content",    label: "Content & Blog",   icon: FileText,   x: 85, y: 88 },
];

/* Integration tool cluster — shown as small coloured tiles */
const integrations = [
  { label: "WordPress",    color: "from-blue-500 to-blue-700",    initial: "W" },
  { label: "Shopify",      color: "from-emerald-500 to-emerald-700", initial: "S" },
  { label: "HubSpot",      color: "from-orange-500 to-red-600",    initial: "H" },
  { label: "n8n",          color: "from-pink-500 to-rose-600",     initial: "n" },
  { label: "GA4",          color: "from-amber-500 to-yellow-600",  initial: "G" },
  { label: "Meta",         color: "from-blue-600 to-indigo-700",   initial: "M" },
  { label: "WhatsApp",     color: "from-green-500 to-emerald-600", initial: "W" },
  { label: "Claude AI",    color: "from-violet-500 to-purple-700", initial: "C" },
];

export function GrowthEngineDiagram() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-[#14100a] to-ink-900 py-20 text-white sm:py-24">
      {/* Grid + glow backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(212,130,10,0.15) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/10 blur-3xl" />

      {/* Inline CSS: flowing dashes + central pulse */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes mdl-flow {
            to { stroke-dashoffset: -40; }
          }
          @keyframes mdl-pulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(212,130,10,0.5), 0 0 60px rgba(212,130,10,0.4); }
            50%      { box-shadow: 0 0 0 18px rgba(212,130,10,0), 0 0 80px rgba(212,130,10,0.6); }
          }
          @keyframes mdl-float {
            0%, 100% { transform: translateY(0); }
            50%      { transform: translateY(-4px); }
          }
          .mdl-flow-line {
            stroke-dasharray: 6 6;
            animation: mdl-flow 1.5s linear infinite;
          }
          .mdl-central-pulse {
            animation: mdl-pulse 2.8s ease-in-out infinite;
          }
          .mdl-node-float {
            animation: mdl-float 4s ease-in-out infinite;
          }
        `,
        }}
      />

      <Container className="relative">
        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-300/30 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-200">
            <Sparkles className="h-3.5 w-3.5" />
            How It All Connects
          </p>
          <h2 className="font-heading text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            Your complete growth stack,{" "}
            <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-amber-300 bg-clip-text text-transparent">
              one connected system
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            SEO, ads, website, AI automation, and analytics — all orchestrated by one senior team,
            connected to the tools you already use.
          </p>
        </div>

        {/* ─── DESKTOP DIAGRAM ─── */}
        <div className="relative mx-auto hidden aspect-[16/10] max-w-5xl md:block">
          {/* SVG connection lines — behind nodes */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1000 625"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="mdl-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d4820a" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#d4820a" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            {/* Lines from center (500, 312.5) to each node */}
            {nodes.map((n) => {
              const nx = (n.x / 100) * 1000;
              const ny = (n.y / 100) * 625;
              return (
                <line
                  key={n.id}
                  x1="500"
                  y1="312.5"
                  x2={nx}
                  y2={ny}
                  stroke="url(#mdl-line-grad)"
                  strokeWidth="1.5"
                  className="mdl-flow-line"
                />
              );
            })}
          </svg>

          {/* Central "MDL" node */}
          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <div className="mdl-central-pulse rounded-3xl border border-brand-300/40 bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 px-7 py-5 text-center shadow-2xl">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-amber-100">
                Mayank Digital
              </p>
              <p className="font-heading text-2xl font-bold tracking-tight text-white">
                Labs
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-200">
                Growth Engine
              </p>
            </div>
          </div>

          {/* Service nodes */}
          {nodes.map((node) => {
            const Icon = node.icon;
            return (
              <div
                key={node.id}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
              >
                <div className="mdl-node-float inline-flex items-center gap-2.5 rounded-2xl border border-slate-600/60 bg-gradient-to-br from-slate-800/90 to-slate-900/90 px-4 py-2.5 shadow-xl backdrop-blur transition hover:border-brand-400/70 hover:from-slate-800 hover:to-slate-900">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-sm">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-white whitespace-nowrap">
                    {node.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ─── MOBILE FALLBACK: stacked grid ─── */}
        <div className="md:hidden">
          {/* Central node on top */}
          <div className="mx-auto mb-8 inline-flex w-full max-w-xs justify-center">
            <div className="mdl-central-pulse w-full rounded-3xl border border-brand-300/40 bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 px-6 py-5 text-center shadow-2xl">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-amber-100">
                Mayank Digital
              </p>
              <p className="font-heading text-2xl font-bold tracking-tight text-white">Labs</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-200">
                Growth Engine
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {nodes.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.id}
                  className="flex items-center gap-2.5 rounded-2xl border border-slate-600/60 bg-gradient-to-br from-slate-800/90 to-slate-900/90 px-3 py-2.5 shadow-lg"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 text-white">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-semibold text-white">{node.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── Integration tools strip ─── */}
        <div className="mt-16 rounded-3xl border border-slate-700/50 bg-slate-900/40 p-6 backdrop-blur">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Connects with tools you already use
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {integrations.map((tool) => (
              <div
                key={tool.label}
                className="group flex items-center gap-2.5 rounded-xl border border-slate-700/50 bg-slate-900/60 py-2 pl-2 pr-4 transition hover:border-brand-400/50 hover:bg-slate-900"
              >
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br font-bold text-white shadow-sm ${tool.color}`}
                >
                  {tool.initial}
                </span>
                <span className="text-sm font-semibold text-slate-200 transition group-hover:text-white">
                  {tool.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
