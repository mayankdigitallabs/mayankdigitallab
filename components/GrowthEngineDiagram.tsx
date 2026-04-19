import { Zap } from "lucide-react";
import { Container } from "@/components/ui/Container";

// ── ViewBox ───────────────────────────────────────────────────
const VW = 1440;
const VH = 720;
const toL = (x: number) => `${(x / VW) * 100}%`;
const toT = (y: number) => `${(y / VH) * 100}%`;

type Pt = { x: number; y: number };
type LabelPt = Pt & { label: string };

// ── CENTER ────────────────────────────────────────────────────
const C: Pt = { x: 720, y: 355 };

// Each category is centred over its children group
// WD/GD: children 110–575 → centre 342  →  category x = 342
// DM:    children 840–1340 → centre 1090 →  category x = 1090
// AU:    columns 1042 & 1302 → centre 1172

// ── CATEGORY NODES ───────────────────────────────────────────
const WD: Pt = { x: 342, y: 222 };
const DM: Pt = { x: 1090, y: 222 };
const GD: Pt = { x: 342, y: 488 };
const AU: Pt = { x: 1172, y: 488 };

// ── LEAF NODES — children symmetric around their category ─────
// WD/GD: 4 nodes, 155 px spacing, centred on 342
const wdLeaves: LabelPt[] = [
  { x: 110, y: 90,  label: "Website & AMC" },
  { x: 265, y: 90,  label: "Custom Web Apps" },
  { x: 420, y: 90,  label: "E-Commerce Store" },
  { x: 575, y: 90,  label: "Speed & SEO Opt." },
];

// DM: 5 nodes, 125 px spacing, centred on 1090
const dmLeaves: LabelPt[] = [
  { x: 840,  y: 90, label: "SEO" },
  { x: 965,  y: 90, label: "Google Ads" },
  { x: 1090, y: 90, label: "Meta Ads" },
  { x: 1215, y: 90, label: "Growth Ads" },
  { x: 1340, y: 90, label: "Analytics" },
];

// GD: same x spread as WD
const gdLeaves: LabelPt[] = [
  { x: 110, y: 625, label: "Video Reel Editing" },
  { x: 265, y: 625, label: "Brand Identity Kit" },
  { x: 420, y: 625, label: "UI/UX Design (Figma)" },
  { x: 575, y: 625, label: "Brochure & Print" },
];

// Automation: 2-column × 3-row grid, 260 px apart
const AU_L = 1042;
const AU_R = 1302;
const auLeaves: LabelPt[] = [
  { x: AU_L, y: 572, label: "Email Drip Sequences" },
  { x: AU_R, y: 572, label: "CRM Automation" },
  { x: AU_L, y: 638, label: "Lead Gen Automation" },
  { x: AU_R, y: 638, label: "WhatsApp Auto-Reply" },
  { x: AU_L, y: 704, label: "AI Chatbot Integration" },
  { x: AU_R, y: 704, label: "Reporting Dashboard" },
];

const categories = [
  { pt: WD, label: "Website Design",    leaves: wdLeaves },
  { pt: DM, label: "Digital Marketing", leaves: dmLeaves },
  { pt: GD, label: "Graphic Design",    leaves: gdLeaves },
  { pt: AU, label: "Automation",        leaves: auLeaves },
];

// Straight-line path helper
const L = (a: Pt, b: Pt) => `M ${a.x} ${a.y} L ${b.x} ${b.y}`;

// Mobile card groups
const mobileGroups = [
  {
    title: "Website Design",
    items: ["Website & AMC", "Custom Web Apps", "E-Commerce Store", "Speed & SEO Opt."],
  },
  {
    title: "Digital Marketing",
    items: ["SEO", "Google Ads", "Meta Ads", "Growth Ads", "Analytics"],
  },
  {
    title: "Graphic Design",
    items: ["Video Reel Editing", "Brand Identity Kit", "UI/UX Design (Figma)", "Brochure & Print"],
  },
  {
    title: "Automation",
    items: ["Email Drip Sequences", "CRM Automation (HubSpot)", "Lead Gen Automation", "WhatsApp Auto-Reply", "AI Chatbot Integration", "Reporting Dashboard"],
  },
];

export function GrowthEngineDiagram() {
  return (
    <section className="relative overflow-hidden bg-[#0d1b4b] py-16 text-white sm:py-20">
      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(99,102,241,0.28) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Animations */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes mdl-dash  { to { stroke-dashoffset: -20; } }
          @keyframes mdl-pulse {
            0%,100% { box-shadow: 0 0 0 0 rgba(99,102,241,.5), 0 0 40px rgba(99,102,241,.25); }
            50%      { box-shadow: 0 0 0 14px rgba(99,102,241,0), 0 0 60px rgba(99,102,241,.5); }
          }
          .mdl-dash  { animation: mdl-dash  1.6s linear infinite; }
          .mdl-pulse { animation: mdl-pulse 2.6s ease-in-out infinite; }
        `,
        }}
      />

      <Container className="relative">
        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-indigo-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-200">
            How It All Connects
          </p>
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Your complete growth stack,{" "}
            <span className="bg-gradient-to-r from-indigo-300 to-cyan-300 bg-clip-text text-transparent">
              one connected system
            </span>
          </h2>
        </div>

        {/* ── DESKTOP ── */}
        <div className="relative mx-auto hidden max-w-5xl md:block" style={{ aspectRatio: "1440/720" }}>
          {/* SVG lines */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 ${VW} ${VH}`}
            preserveAspectRatio="none"
            aria-hidden
          >
            {/* Center → category: solid */}
            {categories.map(({ pt, label }) => (
              <path
                key={`c-${label}`}
                d={L(C, pt)}
                stroke="rgba(129,140,248,0.65)"
                strokeWidth="1.5"
                fill="none"
              />
            ))}

            {/* Category → leaves: dashed animated */}
            {categories.map(({ pt, label, leaves }) =>
              leaves.map((leaf, i) => (
                <path
                  key={`${label}-${i}`}
                  d={L(pt, leaf)}
                  stroke="rgba(129,140,248,0.45)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                  fill="none"
                  className="mdl-dash"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))
            )}

            {/* Dot at each leaf junction */}
            {categories.flatMap(({ leaves }) =>
              leaves.map((leaf, i) => (
                <circle
                  key={`dot-${leaf.x}-${leaf.y}`}
                  cx={leaf.x}
                  cy={leaf.y}
                  r="3"
                  fill="rgba(129,140,248,0.6)"
                />
              ))
            )}
          </svg>

          {/* ── Center node ── */}
          <div
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: toL(C.x), top: toT(C.y) }}
          >
            <div className="mdl-pulse rounded-2xl border border-indigo-300/50 bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-700 px-6 py-4 text-center shadow-2xl">
              <Zap className="mx-auto mb-1 h-4 w-4 text-indigo-200" />
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-indigo-200">
                Mayank Digital
              </p>
              <p className="font-heading text-xl font-bold leading-tight text-white">Labs</p>
              <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-indigo-200">
                Growth Engine
              </p>
            </div>
          </div>

          {/* ── Category nodes ── */}
          {categories.map(({ pt, label }) => (
            <div
              key={label}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: toL(pt.x), top: toT(pt.y) }}
            >
              <div className="rounded-xl border border-indigo-400/50 bg-gradient-to-br from-indigo-600 to-indigo-700 px-4 py-2 shadow-lg">
                <span className="text-sm font-bold text-white">{label}</span>
              </div>
            </div>
          ))}

          {/* ── Leaf nodes ── */}
          {categories.flatMap(({ leaves }) =>
            leaves.map((leaf) => (
              <div
                key={`${leaf.x}-${leaf.y}`}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                style={{ left: toL(leaf.x), top: toT(leaf.y) }}
              >
                <div className="rounded-lg border border-indigo-400/60 bg-[#1a2860] px-3 py-1.5 shadow-md">
                  <span className="whitespace-nowrap text-[11px] font-semibold text-slate-100">
                    {leaf.label}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* ── MOBILE ── */}
        <div className="space-y-4 md:hidden">
          <div className="mb-6 rounded-2xl border border-indigo-300/40 bg-gradient-to-br from-indigo-500 to-indigo-700 p-4 text-center shadow-xl">
            <p className="text-[9px] font-bold uppercase tracking-widest text-indigo-200">
              Mayank Digital
            </p>
            <p className="font-heading text-2xl font-bold text-white">Labs</p>
            <p className="text-[9px] font-semibold uppercase tracking-widest text-indigo-200">
              Growth Engine
            </p>
          </div>
          {mobileGroups.map((group) => (
            <div key={group.title} className="rounded-xl border border-indigo-500/30 bg-[#111d4a] p-4">
              <p className="mb-3 text-sm font-bold text-indigo-300">{group.title}</p>
              <div className="grid grid-cols-2 gap-2">
                {group.items.map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-indigo-500/25 bg-[#162156] px-2.5 py-1.5"
                  >
                    <span className="text-xs font-medium text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
