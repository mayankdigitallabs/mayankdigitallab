"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";

const stats = [
  { value: "150+", label: "Projects delivered worldwide" },
  { value: "40+",  label: "Happy clients across 12 countries" },
  { value: "4.9★", label: "Average client rating" },
];

function RibbonCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef   = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let t = 0;

    function resize() {
      if (!canvas) return;
      canvas.width  = canvas.offsetWidth  * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx!.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    resize();
    window.addEventListener("resize", resize);

    function draw() {
      if (!canvas || !ctx) return;
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);

      t += 0.0012;

      const LINES  = 90;   // lines per ribbon band
      const SPREAD = 140;  // half-thickness (px) — wide ribbon
      const sway   = Math.sin(t) * 14;

      // ── Ribbon A: lower-left → upper-right  (salmon → magenta → violet) ──
      for (let i = 0; i < LINES; i++) {
        const frac = i / (LINES - 1);                        // 0..1 across ribbon
        const off  = (frac - 0.5) * SPREAD * 2;             // -SPREAD..+SPREAD
        // Smooth cosine edge fade — thick in centre, feathers at edges
        const fade = Math.cos((frac - 0.5) * Math.PI) ** 1.6;
        const a    = fade * 0.88;

        // Anchor points — extends slightly off-canvas so ribbon fills edge-to-edge
        const sy  = H * 0.78 + off * 0.55 + sway;
        const ey  = H * 0.12 + off * 0.55 - sway;
        const cx1 = W * 0.30,  cy1 = H * 0.68 + off * 0.35 + sway * 0.5;
        const cx2 = W * 0.70,  cy2 = H * 0.22 + off * 0.35 - sway * 0.5;

        const g = ctx.createLinearGradient(0, sy, W, ey);
        g.addColorStop(0,    `rgba(255,145,80,0)`);
        g.addColorStop(0.06, `rgba(255,125,65,${a})`);
        g.addColorStop(0.28, `rgba(255,95,130,${a})`);
        g.addColorStop(0.50, `rgba(255,55,165,${a})`);
        g.addColorStop(0.72, `rgba(195,55,235,${a})`);
        g.addColorStop(0.94, `rgba(135,75,255,${a * 0.75})`);
        g.addColorStop(1,    `rgba(120,75,255,0)`);

        ctx.beginPath();
        ctx.moveTo(0, sy);
        ctx.bezierCurveTo(cx1, cy1, cx2, cy2, W, ey);
        ctx.strokeStyle = g;
        ctx.lineWidth   = 1.15;
        ctx.stroke();
      }

      // ── Ribbon B: upper-left → lower-right  (violet → magenta → salmon) ──
      for (let i = 0; i < LINES; i++) {
        const frac = i / (LINES - 1);
        const off  = (frac - 0.5) * SPREAD * 2;
        const fade = Math.cos((frac - 0.5) * Math.PI) ** 1.6;
        const a    = fade * 0.88;

        const sy  = H * 0.22 + off * 0.55 - sway;
        const ey  = H * 0.88 + off * 0.55 + sway;
        const cx1 = W * 0.30,  cy1 = H * 0.32 + off * 0.35 - sway * 0.5;
        const cx2 = W * 0.70,  cy2 = H * 0.78 + off * 0.35 + sway * 0.5;

        const g = ctx.createLinearGradient(0, sy, W, ey);
        g.addColorStop(0,    `rgba(120,75,255,0)`);
        g.addColorStop(0.06, `rgba(135,75,255,${a * 0.75})`);
        g.addColorStop(0.28, `rgba(195,55,235,${a})`);
        g.addColorStop(0.50, `rgba(255,55,165,${a})`);
        g.addColorStop(0.72, `rgba(255,95,130,${a})`);
        g.addColorStop(0.94, `rgba(255,125,65,${a})`);
        g.addColorStop(1,    `rgba(255,145,80,0)`);

        ctx.beginPath();
        ctx.moveTo(0, sy);
        ctx.bezierCurveTo(cx1, cy1, cx2, cy2, W, ey);
        ctx.strokeStyle = g;
        ctx.lineWidth   = 1.15;
        ctx.stroke();
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}

export function ScaleWithConfidence() {
  return (
    <section className="relative overflow-hidden bg-[#0b1033] py-16 text-white sm:py-20">
      <RibbonCanvas />

      <Container className="relative z-10 flex flex-col justify-between gap-0" style={{ minHeight: "340px" }}>
        {/* Heading — top-left */}
        <div className="max-w-xl">
          <h2 className="font-heading text-2xl font-bold leading-[1.18] tracking-tight sm:text-3xl lg:text-4xl">
            <span className="text-white">Scale with confidence.</span>{" "}
            <span className="text-slate-400">
              Handle every lead, campaign, and workflow with consistent
              speed and reliability, even during peak growth periods.
            </span>
          </h2>
        </div>

        {/* Stats — bottom-left, pushed down */}
        <div className="mt-auto grid gap-8 pt-28 sm:grid-cols-3 sm:pt-32">
          {stats.map((s, i) => (
            <div key={s.label}>
              <p
                className="font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
                style={{
                  color: i === 0 ? "#ff7eb3" : i === 1 ? "#c084fc" : "#818cf8",
                }}
              >
                {s.value}
              </p>
              <p className="mt-2 text-sm text-slate-400 sm:text-base">{s.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
