import Link from "next/link";
import { getCountries } from "@/lib/data";

export default async function NotFound() {
  const countries = await getCountries();
  const fallbackCountry = countries[0]?.code ?? "uk";

  return (
    <section className="section-shell pt-16">
      <div className="rounded-3xl bg-white/80 p-8 shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">404 Error</p>
        <h1 className="mt-3 text-4xl font-semibold text-slate-900">Page Not Found</h1>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          The page you requested is unavailable or may have been moved. Use the links below to continue exploring
          mayankdigitallab.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900" href="/">
            Home
          </Link>
          <Link
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900"
            href={`/${fallbackCountry}/services`}
          >
            Services
          </Link>
          <Link
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900"
            href={`/${fallbackCountry}/blog`}
          >
            Blog
          </Link>
          <Link
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900"
            href={`/${fallbackCountry}/contact`}
          >
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
