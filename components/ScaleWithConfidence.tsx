import { Container } from "@/components/ui/Container";

const stats = [
  { value: "150+", label: "Projects delivered worldwide" },
  { value: "40+",  label: "Happy clients across 12 countries" },
  { value: "4.9★", label: "Average client rating" },
];

export function ScaleWithConfidence() {
  return (
    <section className="relative overflow-hidden bg-[#0d0b1e] py-20 text-white sm:py-24">

      {/* Mesh gradient orbs */}
      <div className="pointer-events-none absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-violet-600/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[480px] w-[480px] rounded-full bg-amber-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-600/20 blur-[100px]" />

      {/* Noise texture overlay for depth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      <Container className="relative z-10">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl font-bold leading-[1.18] tracking-tight sm:text-3xl lg:text-4xl">
            <span className="text-white">Scale with confidence.</span>{" "}
            <span className="text-slate-400">
              Handle every lead, campaign, and workflow with consistent
              speed and reliability, even during peak growth periods.
            </span>
          </h2>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {stats.map((s, i) => (
            <div key={s.label}>
              <p
                className={`font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl ${
                  i === 0
                    ? "bg-gradient-to-br from-amber-300 to-orange-400 bg-clip-text text-transparent"
                    : i === 1
                    ? "bg-gradient-to-br from-fuchsia-300 to-violet-400 bg-clip-text text-transparent"
                    : "bg-gradient-to-br from-violet-300 to-cyan-400 bg-clip-text text-transparent"
                }`}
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
