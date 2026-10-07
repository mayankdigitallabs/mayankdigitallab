"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { aiAutomationNavItems, ecommerceNavItems, navItems, pricingNavItems, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/BrandLogo";
import { PrimaryLink } from "@/components/ui/PrimaryLink";
import { getAllBlogPosts } from "@/data/blogs";
import { siteSearchIndex } from "@/data/siteSearchIndex";

const TRENDING = ["SEO", "AI Automation", "Google Ads", "n8n Workflows", "Website Cost", "Zoho CRM"];

const SERVICE_CARDS = [
  {
    title: "Website Development",
    desc: "Next.js, WordPress & Shopify sites that rank and convert",
    href: "/pricing?category=website-packages",
  },
  {
    title: "SEO",
    desc: "Rank on Google and drive qualified organic traffic",
    href: "/pricing?category=seo-retainers",
  },
  {
    title: "Google & Meta Ads",
    desc: "Paid campaigns optimised for leads and ROAS",
    href: "/pricing?category=ads-management",
  },
  {
    title: "AI Automation",
    desc: "n8n workflows, WhatsApp bots & CRM automation",
    href: "/pricing?category=ai-agent-automation",
  },
];

const allPosts = getAllBlogPosts();

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDesktopPricingOpen, setIsDesktopPricingOpen] = useState(false);
  const [isDesktopAIOpen, setIsDesktopAIOpen] = useState(false);
  const [isDesktopEcomOpen, setIsDesktopEcomOpen] = useState(false);
  const [isMobileEcomOpen, setIsMobileEcomOpen] = useState(false);
  const [isMobilePricingOpen, setIsMobilePricingOpen] = useState(false);
  const [isMobileAIOpen, setIsMobileAIOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<{ title: string; type: string; href: string }[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isLinkActive = (href: string) => {
    const path = href.split("?")[0] ?? href;
    return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
  };

  const isPricingDropdownActive = pricingNavItems.some((item) => isLinkActive(item.href));
  const isEcomDropdownActive = pathname.startsWith("/ecommerce-ecosystem");
  const isAIDropdownActive = aiAutomationNavItems.some((item) => isLinkActive(item.href));

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const next = window.scrollY > 10;
        setHasScrolled((prev) => (prev === next ? prev : next));
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsDesktopPricingOpen(false);
    setIsDesktopAIOpen(false);
    setIsMobilePricingOpen(false);
    setIsMobileAIOpen(false);
    closeSearch();
  }, [pathname]);

  useEffect(() => {
    if (isSearchOpen) searchInputRef.current?.focus();
  }, [isSearchOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isSearchOpen]);

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim().length >= 2) {
      const q = val.toLowerCase();
      const siteMatches = siteSearchIndex
        .filter(item =>
          item.title.toLowerCase().includes(q) ||
          item.keywords.some(k => k.toLowerCase().includes(q))
        )
        .slice(0, 5)
        .map(item => ({ title: item.title, type: item.type, href: item.href }));
      const blogMatches = allPosts
        .filter(p =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.keywords ?? []).some(k => k.toLowerCase().includes(q))
        )
        .slice(0, 10)
        .map(p => ({ title: p.title, type: "Blog", href: `/blog/${p.slug}` }));
      setSuggestions([...siteMatches, ...blogMatches].slice(0, 12));
    } else {
      setSuggestions([]);
    }
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    closeSearch();
    if (q) router.push(`/blog?q=${encodeURIComponent(q)}`);
    else router.push("/blog");
  }

  function handleTrendingClick(term: string) {
    closeSearch();
    router.push(`/blog?q=${encodeURIComponent(term)}`);
  }

  function closeSearch() {
    setIsSearchOpen(false);
    setSearchQuery("");
    setSuggestions([]);
  }

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all",
          hasScrolled
            ? "border-b border-slate-700/80 bg-ink-900/95 backdrop-blur-md"
            : "bg-ink-900/80 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label={`${siteConfig.shortBrand} home`} className="shrink-0">
            <BrandLogo />
          </Link>

          <nav className="hidden items-center gap-4 lg:flex">
            {navItems.filter((item) => item.href === "/" || item.href === "/services").map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition",
                  isLinkActive(item.href) ? "text-white" : "text-slate-300 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            ))}

            <div
              className={cn("relative", isDesktopPricingOpen && "z-50")}
              onMouseEnter={() => setIsDesktopPricingOpen(true)}
              onMouseLeave={() => setIsDesktopPricingOpen(false)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setIsDesktopPricingOpen(false);
                }
              }}
            >
              <button
                type="button"
                onClick={() => setIsDesktopPricingOpen((prev) => !prev)}
                className={cn(
                  "inline-flex items-center gap-1.5 text-sm font-medium transition",
                  isPricingDropdownActive || isDesktopPricingOpen ? "text-white" : "text-slate-300 hover:text-white"
                )}
                aria-haspopup="menu"
                aria-expanded={isDesktopPricingOpen}
                aria-label="Open Pricing menu"
              >
                Pricing
                <ChevronDown className={cn("h-4 w-4 transition", isDesktopPricingOpen && "rotate-180")} />
              </button>

              <div
                className={cn(
                  "absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-2 transition",
                  isDesktopPricingOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
                )}
              >
                <div role="menu" className="rounded-2xl border border-slate-700 bg-ink-900/95 p-2 shadow-xl backdrop-blur-md">
                  <p className="px-2 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.11em] text-slate-400">
                    Pricing Categories
                  </p>
                  <div className="grid gap-1">
                    {pricingNavItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setIsDesktopPricingOpen(false)}
                        className={cn(
                          "rounded-xl px-3 py-2.5 text-sm transition",
                          isLinkActive(item.href)
                            ? "bg-slate-800 text-white"
                            : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                        )}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={cn("relative", isDesktopAIOpen && "z-50")}
              onMouseEnter={() => setIsDesktopAIOpen(true)}
              onMouseLeave={() => setIsDesktopAIOpen(false)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setIsDesktopAIOpen(false);
                }
              }}
            >
              <button
                type="button"
                onClick={() => setIsDesktopAIOpen((prev) => !prev)}
                className={cn(
                  "inline-flex items-center gap-1.5 text-sm font-medium transition",
                  isAIDropdownActive || isDesktopAIOpen ? "text-white" : "text-slate-300 hover:text-white"
                )}
                aria-haspopup="menu"
                aria-expanded={isDesktopAIOpen}
                aria-label="Open AI Automation menu"
              >
                AI Automation
                <ChevronDown className={cn("h-4 w-4 transition", isDesktopAIOpen && "rotate-180")} />
              </button>

              <div
                className={cn(
                  "absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-2 transition",
                  isDesktopAIOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
                )}
              >
                <div role="menu" className="rounded-2xl border border-slate-700 bg-ink-900/95 p-2 shadow-xl backdrop-blur-md">
                  <p className="px-2 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.11em] text-slate-400">
                    AI Solutions
                  </p>
                  <div className="grid gap-1">
                    {aiAutomationNavItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setIsDesktopAIOpen(false)}
                        className={cn(
                          "rounded-xl px-3 py-2.5 text-sm transition",
                          isLinkActive(item.href)
                            ? "bg-slate-800 text-white"
                            : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                        )}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={cn("relative", isDesktopEcomOpen && "z-50")}
              onMouseEnter={() => setIsDesktopEcomOpen(true)}
              onMouseLeave={() => setIsDesktopEcomOpen(false)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setIsDesktopEcomOpen(false);
                }
              }}
            >
              <button
                type="button"
                onClick={() => setIsDesktopEcomOpen((prev) => !prev)}
                className={cn(
                  "inline-flex items-center gap-1.5 text-sm font-medium transition",
                  isEcomDropdownActive || isDesktopEcomOpen ? "text-white" : "text-slate-300 hover:text-white"
                )}
                aria-haspopup="menu"
                aria-expanded={isDesktopEcomOpen}
                aria-label="Open E-commerce menu"
              >
                E-commerce
                <ChevronDown className={cn("h-4 w-4 transition", isDesktopEcomOpen && "rotate-180")} />
              </button>

              <div
                className={cn(
                  "absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-2 transition",
                  isDesktopEcomOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
                )}
              >
                <div role="menu" className="rounded-2xl border border-slate-700 bg-ink-900/95 p-2 shadow-xl backdrop-blur-md">
                  <p className="px-2 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.11em] text-slate-400">
                    Marketplaces
                  </p>
                  <div className="grid gap-1">
                    {ecommerceNavItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setIsDesktopEcomOpen(false)}
                        className={cn(
                          "rounded-xl px-3 py-2.5 text-sm transition",
                          isLinkActive(item.href)
                            ? "bg-slate-800 text-white"
                            : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                        )}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {navItems
              .filter((item) => item.href !== "/" && item.href !== "/services" && item.href !== "/pricing")
              .map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition",
                  isLinkActive(item.href) ? "text-white" : "text-slate-300 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search"
              className="text-slate-300 transition hover:text-white"
            >
              <Search size={18} />
            </button>
          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <PrimaryLink href="/contact">Get Free Growth Plan</PrimaryLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-300 hover:text-white"
            >
              <Search size={20} />
            </button>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-600 text-slate-100"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isMenuOpen ? (
          <div className="lg:hidden">
            <div className="border-t border-slate-700 bg-ink-900 px-4 pb-6 pt-4 sm:px-6">
              <nav className="grid gap-2">
                {navItems.filter((item) => item.href === "/" || item.href === "/services").map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-sm font-medium transition",
                      isLinkActive(item.href)
                        ? "bg-slate-800 text-white"
                        : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="rounded-xl border border-slate-700/80 bg-slate-900/60">
                  <button
                    type="button"
                    onClick={() => setIsMobilePricingOpen((prev) => !prev)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition",
                      isPricingDropdownActive || isMobilePricingOpen
                        ? "bg-slate-800 text-white"
                        : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                    )}
                    aria-expanded={isMobilePricingOpen}
                    aria-label="Toggle Pricing links"
                  >
                    <span>Pricing</span>
                    <ChevronDown className={cn("h-4 w-4 transition", isMobilePricingOpen && "rotate-180")} />
                  </button>
                  <div className={cn("grid transition-all", isMobilePricingOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
                      <div className="grid gap-1 px-2 pb-2">
                        {pricingNavItems.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => {
                              setIsMenuOpen(false);
                              setIsMobilePricingOpen(false);
                            }}
                            className={cn(
                              "rounded-lg px-3 py-2 text-sm transition",
                              isLinkActive(item.href)
                                ? "bg-slate-800 text-white"
                                : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                            )}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-700/80 bg-slate-900/60">
                  <button
                    type="button"
                    onClick={() => setIsMobileAIOpen((prev) => !prev)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition",
                      isAIDropdownActive || isMobileAIOpen
                        ? "bg-slate-800 text-white"
                        : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                    )}
                    aria-expanded={isMobileAIOpen}
                    aria-label="Toggle AI Automation links"
                  >
                    <span>AI Automation</span>
                    <ChevronDown className={cn("h-4 w-4 transition", isMobileAIOpen && "rotate-180")} />
                  </button>
                  <div className={cn("grid transition-all", isMobileAIOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
                      <div className="grid gap-1 px-2 pb-2">
                        {aiAutomationNavItems.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => {
                              setIsMenuOpen(false);
                              setIsMobileAIOpen(false);
                            }}
                            className={cn(
                              "rounded-lg px-3 py-2 text-sm transition",
                              isLinkActive(item.href)
                                ? "bg-slate-800 text-white"
                                : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                            )}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-700/80 bg-slate-900/60">
                  <button
                    type="button"
                    onClick={() => setIsMobileEcomOpen((prev) => !prev)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition",
                      isEcomDropdownActive || isMobileEcomOpen
                        ? "bg-slate-800 text-white"
                        : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                    )}
                    aria-expanded={isMobileEcomOpen}
                    aria-label="Toggle E-commerce links"
                  >
                    <span>E-commerce</span>
                    <ChevronDown className={cn("h-4 w-4 transition", isMobileEcomOpen && "rotate-180")} />
                  </button>
                  <div className={cn("grid transition-all", isMobileEcomOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
                      <div className="grid gap-1 px-2 pb-2">
                        {ecommerceNavItems.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => {
                              setIsMenuOpen(false);
                              setIsMobileEcomOpen(false);
                            }}
                            className={cn(
                              "rounded-lg px-3 py-2 text-sm transition",
                              isLinkActive(item.href)
                                ? "bg-slate-800 text-white"
                                : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                            )}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {navItems
                  .filter((item) => item.href !== "/" && item.href !== "/services" && item.href !== "/pricing")
                  .map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-sm font-medium transition",
                      isLinkActive(item.href)
                        ? "bg-slate-800 text-white"
                        : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <PrimaryLink href="/contact" className="mt-4 w-full">
                Get Free Growth Plan
              </PrimaryLink>
            </div>
          </div>
        ) : null}
      </header>

      {/* Full-screen search overlay */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[200] flex flex-col"
          style={{ background: "rgba(8,5,1,0.94)", backdropFilter: "blur(14px)" }}
          role="dialog"
          aria-modal="true"
          aria-label="Site search"
        >
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-400 transition hover:border-slate-500 hover:text-white sm:right-8 sm:top-8"
          >
            <X size={20} />
          </button>

          <div className="flex-1 overflow-y-auto px-5 pt-20 sm:px-10 sm:pt-28">
            <div className="mx-auto w-full max-w-3xl">
              <p className="mb-7 font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "#d4820a" }}>
                Search Mayank Digital Labs
              </p>

              <form onSubmit={handleSearchSubmit}>
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Try 'SEO', 'AI automation', 'Google Ads'..."
                  className="w-full bg-transparent pb-5 text-2xl font-light text-slate-100 placeholder-slate-600 outline-none sm:text-4xl"
                  style={{ borderBottom: "1px solid rgba(212,130,10,0.35)" }}
                  autoComplete="off"
                  spellCheck={false}
                />
              </form>

              {/* Live suggestions */}
              {suggestions.length > 0 && (
                <div className="mt-3 grid">
                  {suggestions.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeSearch}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                    >
                      <Search size={13} className="shrink-0 opacity-40" />
                      <span className="flex-1">{item.title}</span>
                      <span
                        className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                        style={{ background: "rgba(212,130,10,0.12)", color: "#d4820a" }}
                      >
                        {item.type}
                      </span>
                    </Link>
                  ))}
                  <Link
                    href={`/blog?q=${encodeURIComponent(searchQuery.trim())}`}
                    onClick={closeSearch}
                    className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs transition hover:bg-white/5"
                    style={{ color: "#d4820a" }}
                  >
                    <Search size={12} className="shrink-0" />
                    See all results for &ldquo;{searchQuery.trim()}&rdquo;
                  </Link>
                </div>
              )}

              {/* Trending chips + service cards — shown when input is empty */}
              {!searchQuery && (
                <>
                  <div className="mt-10 flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                      Trending:
                    </span>
                    {TRENDING.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => handleTrendingClick(term)}
                        className="rounded-full border border-slate-600 px-4 py-1.5 text-sm text-slate-300 transition hover:border-slate-400 hover:text-white"
                      >
                        {term}
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {SERVICE_CARDS.map((card) => (
                      <Link
                        key={card.title}
                        href={card.href}
                        onClick={closeSearch}
                        className="group flex flex-col justify-between rounded-xl p-4 transition"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-100">{card.title}</p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-500">{card.desc}</p>
                        </div>
                        <span
                          className="mt-4 inline-block self-start rounded-full px-3 py-1 text-xs font-medium transition group-hover:opacity-90"
                          style={{ background: "rgba(212,130,10,0.15)", border: "1px solid rgba(212,130,10,0.3)", color: "#f5c97a" }}
                        >
                          See Pricing
                        </span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
