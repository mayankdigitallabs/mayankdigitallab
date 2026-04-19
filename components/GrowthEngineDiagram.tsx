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
  MessageSquare,
  Share2,
  TrendingUp,
  Zap,
  ShoppingCart,
} from "lucide-react";
import { Container } from "@/components/ui/Container";

/**
 * Growth Engine Diagram
 * ─────────────────────
 * Stripe-style dense mesh network. Central MDL node, orbit of 12 services,
 * curved bezier connection paths (center ↔ node + node ↔ neighbour),
 * flowing dash animation + traveling light particles on each path.
 */

type Node = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  x: number; // % of container
  y: number;
};

/* 12 nodes in a tight oval around the centre (shorter lines) */
const nodes: Node[] = [
  { id: "seo",        label: "SEO",            icon: Search,        x: 50, y: 18 },
  { id: "ads",        label: "Google Ads",     icon: Target,        x: 68, y: 22 },
  { id: "meta",       label: "Meta Ads",       icon: Megaphone,     x: 78, y: 35 },
  { id: "ai",         label: "AI Automation",  icon: Bot,           x: 82, y: 50 },
  { id: "ecom",       label: "E-Commerce",     icon: ShoppingCart,  x: 78, y: 65 },
  { id: "content",    label: "Content & Blog", icon: FileText,      x: 68, y: 78 },
  { id: "analytics",  label: "Analytics",      icon: BarChart3,     x: 50, y: 82 },
  { id: "email",      label: "Email & CRM",    icon: Mail,          x: 32, y: 78 },
  { id: "whatsapp",   label: "WhatsApp",       icon: MessageSquare, x: 22, y: 65 },
  { id: "website",    label: "Website Dev",    icon: Globe,         x: 18, y: 50 },
  { id: "social",     label: "Social Media",   icon: Share2,        x: 22, y: 35 },
  { id: "growth",     label: "Growth Ads",     icon: TrendingUp,    x: 32, y: 22 },
];

/* Real brand logos served from simpleicons CDN (SVG, official colours) */
const integrations = [
  { label: "WordPress", logo: "https://cdn.simpleicons.org/wordpress/21759B" },
  { label: "Shopify",   logo: "https://cdn.simpleicons.org/shopify/95BF47" },
  { label: "HubSpot",   logo: "https://cdn.simpleicons.org/hubspot/FF7A59" },
  { label: "n8n",       logo: "https://cdn.simpleicons.org/n8n/EA4B71" },
  { label: "GA4",       logo: "https://cdn.simpleicons.org/googleanalytics/E37400" },
  { label: "Meta",      logo: "https://cdn.simpleicons.org/meta/0467DF" },
  { label: "WhatsApp",  logo: "https://cdn.simpleicons.org/whatsapp/25D366" },
  { label: "Claude AI", logo: "https://cdn.simpleicons.org/claude/D97757" },
];

/* SVG viewBox constants */
const VW = 1000;
const VH = 625;
const CX = 500;
const CY = 312.5;

/* Convert % node coords to viewBox coords */
const toVB = (n: Node) => ({ x: (n.x / 100) * VW, y: (n.y / 100) * VH });

/* Cubic bezier from center to node with mid-curve control points */
function centerCurve(n: Node, i: number) {
  const { x, y } = toVB(n);
  const midX = (CX + x) / 2;
  const midY = (CY + y) / 2;
  // Perpendicular offset to bow the curve
  const dx = x - CX;
  const dy = y - CY;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const bow = (i % 2 === 0 ? 1 : -1) * 25;
  const c1x = midX + nx * bow;
  const c1y = midY + ny * bow;
  return `M ${CX} ${CY} Q ${c1x} ${c1y} ${x} ${y}`;
}

/* Curve between two neighbour nodes (slight arc) */
function neighbourCurve(a: Node, b: Node) {
  const A = toVB(a);
  const B = toVB(b);
  const midX = (A.x + B.x) / 2;
  const midY = (A.y + B.y) / 2;
  // Pull the midpoint toward centre slightly for graceful arcs
  const pullX = midX + (CX - midX) * 0.25;
  const pullY = midY + (CY - midY) * 0.25;
  return `M ${A.x} ${A.y} Q ${pullX} ${pullY} ${B.x} ${B.y}`;
}

export function GrowthEngineDiagram() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ink-900 via-[#14100a] to-ink-900 py-20 text-white sm:py-24">
      {/* Dot grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(212,130,10,0.15) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/10 blur-3xl" />

      {/* Inline animations */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes mdl-flow-dash { to { stroke-dashoffset: -60; } }
          @keyframes mdl-flow-dash-slow { to { stroke-dashoffset: -80; } }
          @keyframes mdl-pulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(212,130,10,0.55), 0 0 80px rgba(212,130,10,0.45); }
            50%      { box-shadow: 0 0 0 22px rgba(212,130,10,0), 0 0 110px rgba(212,130,10,0.7); }
          }
          @keyframes mdl-float {
            0%, 100% { transform: translateY(0); }
            50%      { transform: translateY(-4px); }
          }
          @keyframes mdl-node-glow {
            0%, 100% { opacity: 0.35; }
            50%      { opacity: 0.85; }
          }
          .mdl-flow-primary   { stroke-dasharray: 4 8;  animation: mdl-flow-dash 1.4s linear infinite; }
          .mdl-flow-secondary { stroke-dasharray: 2 10; animation: mdl-flow-dash-slow 2.2s linear infinite; }
          .mdl-central-pulse  { animation: mdl-pulse 2.8s ease-in-out infinite; }
          .mdl-node-float     { animation: mdl-float 4s ease-in-out infinite; }
          .mdl-node-dot       { animation: mdl-node-glow 2.4s ease-in-out infinite; }

          /* Light-particle travelling along each path */
          @keyframes mdl-particle {
            0%   { offset-distance: 0%;   opacity: 0; }
            10%  { opacity: 1; }
            90%  { opacity: 1; }
            100% { offset-distance: 100%; opacity: 0; }
          }
        `,
        }}
      />

      <Container className="relative">
        {/* Heading */}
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
            SEO, ads, website, AI automation, CRM and analytics: an interconnected mesh where
            every channel feeds data into the next.
          </p>
        </div>

        {/* DESKTOP DIAGRAM */}
        <div className="relative mx-auto hidden aspect-[16/11] max-w-4xl md:block">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 ${VW} ${VH}`}
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="mdl-line-primary" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#f59e0b" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#d4820a" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="mdl-line-secondary" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#d4820a" stopOpacity="0.3" />
                <stop offset="50%"  stopColor="#a855f7" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.25" />
              </linearGradient>
              <radialGradient id="mdl-dot-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor="#fbbf24" stopOpacity="1"  />
                <stop offset="60%"  stopColor="#d4820a" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#d4820a" stopOpacity="0" />
              </radialGradient>
              <filter id="mdl-soft-glow">
                <feGaussianBlur stdDeviation="2" />
              </filter>
            </defs>

            {/* Neighbour ring (outer mesh): secondary soft curves */}
            {nodes.map((n, i) => {
              const next = nodes[(i + 1) % nodes.length];
              const skip = nodes[(i + 2) % nodes.length];
              return (
                <g key={`ring-${n.id}`}>
                  <path
                    d={neighbourCurve(n, next)}
                    stroke="url(#mdl-line-secondary)"
                    strokeWidth="1"
                    fill="none"
                    className="mdl-flow-secondary"
                    opacity="0.7"
                  />
                  {/* Every other skip-connection for density */}
                  {i % 2 === 0 && (
                    <path
                      d={neighbourCurve(n, skip)}
                      stroke="url(#mdl-line-secondary)"
                      strokeWidth="0.8"
                      fill="none"
                      className="mdl-flow-secondary"
                      opacity="0.4"
                    />
                  )}
                </g>
              );
            })}

            {/* Center → node primary curves */}
            {nodes.map((n, i) => (
              <path
                key={`c-${n.id}`}
                d={centerCurve(n, i)}
                stroke="url(#mdl-line-primary)"
                strokeWidth="1.4"
                fill="none"
                className="mdl-flow-primary"
              />
            ))}

            {/* Travelling light particles along center curves */}
            {nodes.map((n, i) => {
              const path = centerCurve(n, i);
              const duration = 3 + (i % 4) * 0.6;
              const delay = (i * 0.35).toFixed(2);
              return (
                <circle
                  key={`p-${n.id}`}
                  r="2.8"
                  fill="#fde68a"
                  filter="url(#mdl-soft-glow)"
                  style={{
                    offsetPath: `path('${path}')`,
                    // @ts-expect-error vendor prefix for broader browser support
                    WebkitOffsetPath: `path('${path}')`,
                    animation: `mdl-particle ${duration}s linear ${delay}s infinite`,
                  }}
                />
              );
            })}

            {/* Glow dots at each node position */}
            {nodes.map((n) => {
              const { x, y } = toVB(n);
              return (
                <circle
                  key={`dot-${n.id}`}
                  cx={x}
                  cy={y}
                  r="14"
                  fill="url(#mdl-dot-grad)"
                  className="mdl-node-dot"
                />
              );
            })}

            {/* Center glow halo */}
            <circle cx={CX} cy={CY} r="80" fill="url(#mdl-dot-grad)" opacity="0.6" />
          </svg>

          {/* Central MDL node */}
          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <div className="mdl-central-pulse rounded-3xl border border-brand-300/50 bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 px-7 py-5 text-center shadow-2xl">
              <div className="mb-1 flex items-center justify-center">
                <Zap className="h-4 w-4 text-amber-200" />
              </div>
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
          {nodes.map((node, i) => {
            const Icon = node.icon;
            return (
              <div
                key={node.id}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  animationDelay: `${(i * 0.25).toFixed(2)}s`,
                }}
              >
                <div className="mdl-node-float inline-flex items-center gap-2 rounded-2xl border border-slate-600/70 bg-gradient-to-br from-slate-800/95 to-slate-900/95 px-3.5 py-2 shadow-xl backdrop-blur transition hover:border-brand-400/80 hover:from-slate-800 hover:to-slate-900">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-sm">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-semibold text-white whitespace-nowrap">
                    {node.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE */}
        <div className="md:hidden">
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

        {/* Integrations strip */}
        <div className="mt-16 rounded-3xl border border-slate-700/50 bg-slate-900/40 p-6 backdrop-blur">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Connects with tools you already use
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {integrations.map((tool) => (
              <div
                key={tool.label}
                className="group flex items-center gap-2.5 rounded-xl border border-slate-700/50 bg-white/95 py-2 pl-3 pr-4 transition hover:border-brand-400/60 hover:bg-white"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tool.logo}
                    alt={`${tool.label} logo`}
                    width={28}
                    height={28}
                    loading="lazy"
                    className="h-7 w-7 object-contain"
                  />
                </span>
                <span className="text-sm font-semibold text-slate-800 transition group-hover:text-slate-950">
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
