"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { aiAutomationNavItems, navItems, pricingNavItems, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/BrandLogo";
import { PrimaryLink } from "@/components/ui/PrimaryLink";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDesktopPricingOpen, setIsDesktopPricingOpen] = useState(false);
  const [isDesktopAIOpen, setIsDesktopAIOpen] = useState(false);
  const [isMobilePricingOpen, setIsMobilePricingOpen] = useState(false);
  const [isMobileAIOpen, setIsMobileAIOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isLinkActive = (href: string) => {
    const path = href.split("?")[0] ?? href;
    return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
  };

  const isPricingDropdownActive = pricingNavItems.some((item) => isLinkActive(item.href));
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
    setIsSearchOpen(false);
    setSearchQuery("");
  }, [pathname]);

  useEffect(() => {
    if (isSearchOpen) searchInputRef.current?.focus();
  }, [isSearchOpen]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) router.push(`/blog?q=${encodeURIComponent(q)}`);
    else router.push("/blog");
  }

  return (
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

          {isSearchOpen ? (
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-1">
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blogs..."
                className="w-44 rounded-lg border border-slate-600 bg-slate-800/80 px-3 py-1.5 text-sm text-slate-100 placeholder-slate-400 outline-none focus:border-brand-400"
              />
              <button type="submit" aria-label="Submit search" className="text-slate-300 hover:text-white">
                <Search size={16} />
              </button>
              <button type="button" onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }} aria-label="Close search" className="text-slate-400 hover:text-white">
                <X size={16} />
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search blogs"
              className="text-slate-300 transition hover:text-white"
            >
              <Search size={18} />
            </button>
          )}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <PrimaryLink href="/contact">Get Free Growth Plan</PrimaryLink>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-600 text-slate-100 lg:hidden"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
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
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3">
              <Search size={15} className="shrink-0 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blogs..."
                className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-400 outline-none"
              />
            </form>
            <PrimaryLink href="/contact" className="mt-4 w-full">
              Get Free Growth Plan
            </PrimaryLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
