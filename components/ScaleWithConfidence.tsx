import { Container } from "@/components/ui/Container";

const stats = [
  { value: "150+", label: "Projects delivered worldwide" },
  { value: "40+",  label: "Happy clients across 12 countries" },
  { value: "4.9★", label: "Average client rating" },
];

export function ScaleWithConfidence() {
  return (
    <section className="bg-ink-900 py-16 text-white sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl font-bold leading-[1.18] tracking-tight sm:text-3xl lg:text-4xl">
            <span className="text-white">Scale with confidence.</span>{" "}
            <span className="text-slate-400">
              Handle every lead, campaign, and workflow with consistent
              speed and reliability, even during peak growth periods.
            </span>
          </h2>
        </div>

        <div className="mt-12 grid gap-8 sm:mt-14 sm:grid-cols-3">
          {stats.map((s, i) => (
            <div key={s.label}>
              <p
                className={`font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl ${
                  i === 0 ? "text-[#ff7eb3]" : i === 1 ? "text-[#c084fc]" : "text-[#818cf8]"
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
