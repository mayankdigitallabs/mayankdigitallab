import { Container } from "@/components/ui/Container";

/**
 * Scale With Confidence
 * ─────────────────────
 * Stripe-style crossing-ribbon band. Two wide ribbons (each drawn as many
 * thin parallel SVG lines) cross through the centre. One ribbon sweeps
 * low-left to high-right (amber/orange), the other sweeps high-left to
 * low-right (violet/pink). Where they cross we stack a bright white/pink
 * highlight so the crossing reads as pure light.
 */

const stats = [
  { value: "150+", label: "Projects delivered worldwide" },
  { value: "40+",  label: "Happy clients across 12 countries" },
  { value: "4.9★", label: "Average client rating" },
];

/* Tunable ribbon parameters */
const RIBBON_LINES = 90;          // density of each ribbon
const VB_W = 1600;
const VB_H = 700;

/** Build two crossing ribbons. A = amber (bottom-left → top-right),
 *  B = violet (top-left → bottom-right). Each line is a cubic bezier. */
function ribbonPath(index: number, total: number, direction: "A" | "B") {
  // t goes -1 to 1 across the ribbon thickness
  const t = (index / (total - 1)) * 2 - 1;
  // Ribbon thickness (px in viewBox)
  const thickness = 110;
  const offset = t * thickness;

  if (direction === "A") {
    // Amber: starts low-left, arcs up to meet centre, ends high-right
    const y0 = 520 + offset * 0.2;
    const y1 = 220 + offset * 0.9;
    const c1y = 340 + offset * 0.6;
    const c2y = 300 + offset * 0.8;
    return `M -100 ${y0}
            C 450 ${c1y}, 650 ${360 + offset}, 800 ${360 + offset}
            S 1200 ${c2y}, 1700 ${y1}`;
  }
  // B: Violet, starts high-left, arcs down through centre, ends low-right
  const y0 = 220 - offset * 0.9;
  const y1 = 520 - offset * 0.2;
  const c1y = 300 - offset * 0.8;
  const c2y = 340 - offset * 0.6;
  return `M -100 ${y0}
          C 450 ${c1y}, 650 ${360 - offset}, 800 ${360 - offset}
          S 1200 ${c2y}, 1700 ${y1}`;
}

export function ScaleWithConfidence() {
  return (
    <section className="relative overflow-hidden bg-[#0a0624] py-20 text-white sm:py-28">
      {/* CSS */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes mdl-ribbon-drift {
            0%, 100% { transform: translateY(0) scaleY(1); }
            50%      { transform: translateY(-6px) scaleY(1.02); }
          }
          @keyframes mdl-ribbon-breathe {
            0%, 100% { opacity: 0.85; }
            50%      { opacity: 1; }
          }
          @keyframes mdl-cross-glow {
            0%, 100% { opacity: 0.55; transform: scale(1); }
            50%      { opacity: 0.95; transform: scale(1.08); }
          }
          @keyframes mdl-flicker {
            0%, 100% { opacity: 0.5; }
            50%      { opacity: 0.9; }
          }
          .mdl-ribbon-a, .mdl-ribbon-b {
            transform-origin: center;
            animation: mdl-ribbon-drift 10s ease-in-out infinite,
                       mdl-ribbon-breathe 6s ease-in-out infinite;
          }
          .mdl-ribbon-b { animation-delay: -3s, -2s; }
          .mdl-cross-core { animation: mdl-cross-glow 4s ease-in-out infinite; }
          .mdl-bg-blob    { animation: mdl-flicker 7s ease-in-out infinite; }
        `,
        }}
      />

      {/* Backdrop glows */}
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-fuchsia-600/20 blur-3xl mdl-bg-blob" />
      <div className="pointer-events-none absolute right-1/4 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-violet-600/25 blur-3xl mdl-bg-blob" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/30 blur-3xl" />

      {/* Ribbons SVG */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[80%] w-full -translate-y-1/2"
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          {/* Amber ribbon gradient */}
          <linearGradient id="mdl-grad-a" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#f59e0b" stopOpacity="0" />
            <stop offset="12%"  stopColor="#f59e0b" stopOpacity="0.85" />
            <stop offset="42%"  stopColor="#fbbf24" stopOpacity="0.95" />
            <stop offset="52%"  stopColor="#ffffff" stopOpacity="1" />
            <stop offset="62%"  stopColor="#f472b6" stopOpacity="0.9" />
            <stop offset="88%"  stopColor="#a855f7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
          </linearGradient>
          {/* Violet ribbon gradient */}
          <linearGradient id="mdl-grad-b" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#8b5cf6" stopOpacity="0" />
            <stop offset="12%"  stopColor="#8b5cf6" stopOpacity="0.75" />
            <stop offset="42%"  stopColor="#c084fc" stopOpacity="0.95" />
            <stop offset="52%"  stopColor="#ffffff" stopOpacity="1" />
            <stop offset="62%"  stopColor="#fbbf24" stopOpacity="0.9" />
            <stop offset="88%"  stopColor="#d4820a" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#d4820a" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="mdl-cross-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#ffffff" stopOpacity="1" />
            <stop offset="30%"  stopColor="#fde68a" stopOpacity="0.85" />
            <stop offset="60%"  stopColor="#f472b6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
          </radialGradient>
          <filter id="mdl-soft">
            <feGaussianBlur stdDeviation="0.4" />
          </filter>
          <filter id="mdl-bloom">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        {/* Ribbon A: amber (low-left → high-right) */}
        <g className="mdl-ribbon-a" filter="url(#mdl-soft)">
          {Array.from({ length: RIBBON_LINES }).map((_, i) => {
            const t = (i / (RIBBON_LINES - 1)) * 2 - 1;
            const opacity = 0.85 - Math.abs(t) * 0.6;
            return (
              <path
                key={`a-${i}`}
                d={ribbonPath(i, RIBBON_LINES, "A")}
                stroke="url(#mdl-grad-a)"
                strokeWidth="1"
                fill="none"
                opacity={opacity}
              />
            );
          })}
        </g>

        {/* Ribbon B: violet (high-left → low-right) */}
        <g className="mdl-ribbon-b" filter="url(#mdl-soft)">
          {Array.from({ length: RIBBON_LINES }).map((_, i) => {
            const t = (i / (RIBBON_LINES - 1)) * 2 - 1;
            const opacity = 0.85 - Math.abs(t) * 0.6;
            return (
              <path
                key={`b-${i}`}
                d={ribbonPath(i, RIBBON_LINES, "B")}
                stroke="url(#mdl-grad-b)"
                strokeWidth="1"
                fill="none"
                opacity={opacity}
              />
            );
          })}
        </g>

        {/* Bright crossing core */}
        <ellipse
          cx="800"
          cy="360"
          rx="140"
          ry="20"
          fill="url(#mdl-cross-grad)"
          filter="url(#mdl-bloom)"
          className="mdl-cross-core"
        />
        <ellipse
          cx="800"
          cy="360"
          rx="60"
          ry="8"
          fill="#ffffff"
          opacity="0.85"
          filter="url(#mdl-soft)"
          className="mdl-cross-core"
        />
      </svg>

      {/* Content */}
      <Container className="relative z-10">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
            <span className="text-white">Scale with confidence.</span>{" "}
            <span className="text-slate-400">
              Handle every lead, campaign, and workflow with consistent
              speed and reliability, even during peak growth periods.
            </span>
          </h2>
        </div>

        <div className="mt-[22rem] grid gap-10 sm:mt-[26rem] sm:grid-cols-3 sm:gap-6 lg:mt-[28rem]">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                <span className="bg-gradient-to-r from-amber-300 via-pink-300 to-violet-400 bg-clip-text text-transparent">
                  {s.value}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-400 sm:text-base">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
