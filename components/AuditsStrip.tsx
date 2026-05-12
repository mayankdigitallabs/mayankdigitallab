import Link from "next/link";

export function AuditsStrip() {
  return (
    <div className="border-t border-brand-500/20 bg-gradient-to-r from-ink-900 via-[#0d1633] to-ink-900">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
          <span className="font-mono text-[10px] uppercase tracking-widest text-brand-400">
            Fixed-Price Services
          </span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span>
            <span className="font-semibold text-white">Strategy Call</span>
            <span className="ml-1.5 font-mono text-brand-300">₹499</span>
          </span>
          <span className="text-slate-600">·</span>
          <span>
            <span className="font-semibold text-white">SEO Audit</span>
            <span className="ml-1.5 font-mono text-brand-300">₹1,999</span>
          </span>
          <span className="text-slate-600">·</span>
          <span>
            <span className="font-semibold text-white">Ads Audit</span>
            <span className="ml-1.5 font-mono text-brand-300">₹2,499</span>
          </span>
        </div>
        <Link
          href="/audits"
          className="shrink-0 rounded-lg bg-brand-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Get Started →
        </Link>
      </div>
    </div>
  );
}
