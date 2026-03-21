import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CTA({
  countryCode,
  title,
  description,
  buttonLabel,
}: {
  countryCode: string;
  title: string;
  description: string;
  buttonLabel: string;
}) {
  return (
    <section className="section-shell">
      <div className="glass mt-16 rounded-3xl bg-slate-900 px-8 py-10 text-white shadow-2xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-semibold">{title}</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-200">{description}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-primary text-white">
              <Link href={`/${countryCode}/contact`}>{buttonLabel}</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10">
              <a href="https://wa.me/918882663340" target="_blank" rel="noopener noreferrer">
                WhatsApp Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
