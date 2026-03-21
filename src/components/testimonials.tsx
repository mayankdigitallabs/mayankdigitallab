import { Card, CardContent } from "@/components/ui/card";

const trustSignals = [
  {
    title: "Local business focus",
    detail: "Built for Gurugram service businesses that need better visibility and qualified leads.",
  },
  {
    title: "Transparent execution",
    detail: "Clear roadmap, implementation updates, and practical next actions every cycle.",
  },
  {
    title: "Performance-first builds",
    detail: "SEO-ready site structure, mobile optimization, and conversion-focused page flow.",
  },
];

export function Testimonials() {
  return (
    <section className="section-shell">
      <div className="mt-16">
        <h2 className="text-3xl font-semibold">Why Businesses Trust mayankdigitallab</h2>
        <p className="mt-2 text-sm text-slate-600">
          Execution quality, transparency, and practical growth focus for local markets.
        </p>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {trustSignals.map((item) => (
            <Card key={item.title} className="card-shadow">
              <CardContent className="space-y-3 p-6">
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
