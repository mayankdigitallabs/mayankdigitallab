import Link from "next/link";
import { Instagram, Linkedin, Facebook, Youtube, Phone, Mail, MapPin } from "lucide-react";
import { footerResources, footerLegalLinks, siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/BrandLogo";

const socialIconMap = {
  Instagram,
  LinkedIn: Linkedin,
  Facebook,
  YouTube: Youtube
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-gradient-to-b from-ink-900 via-[#0d1633] to-[#0a122a] text-slate-200">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
      </div>

      <Container className="relative py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo compact className="mb-4" />
            <h3 className="text-lg font-semibold text-white">About Mayank Digital Labs</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Mayank Digital Labs helps startups and growth teams worldwide scale with conversion-focused
              websites, SEO, social media, ads, and lifecycle marketing.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Services</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {services
                .filter(s => !["branding-creatives", "graphic-design", "ui-ux-design"].includes(s.slug))
                .map((service) => (
                  <li key={service.slug}>
                    <Link className="text-slate-300 transition hover:text-brand-200" href={`/services#${service.slug}`}>
                      {service.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Resources</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {footerResources.map((resource) => (
                <li key={resource.label}>
                  <Link className="text-slate-300 transition hover:text-brand-200" href={resource.href}>
                    {resource.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Contact</h3>
            <ul className="mt-3 space-y-3 text-sm text-slate-300">
              <li className="flex gap-2">
                <MapPin size={16} className="mt-1 shrink-0 text-brand-300" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-brand-300" />
                <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="text-slate-300 transition hover:text-brand-200">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0 text-brand-300" />
                <a href={`mailto:${siteConfig.email}`} className="text-slate-300 transition hover:text-brand-200">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-2">
              {siteConfig.socialLinks.map((link) => {
                const Icon = socialIconMap[link.label as keyof typeof socialIconMap];
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-label={link.label}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-500/70 bg-white/5 text-slate-200 transition hover:border-brand-300 hover:text-brand-200"
                  >
                    {Icon ? <Icon size={16} /> : link.label.slice(0, 1)}
                  </a>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a href="/checkout" aria-label="Pay with Razorpay">
                <img
                  src="/razorpay-logo.svg"
                  alt="Pay with Razorpay"
                  width="140"
                  height="36"
                  className="h-9 w-auto rounded bg-white px-2 py-1"
                />
              </a>
              <a
                href="https://global.showmelocal.com/39914659-mayank-digital-labs-website-designer-gurugram"
                target="_blank"
                rel="noreferrer"
                aria-label="Mayank Digital Labs on ShowMeLocal"
              >
                <img
                  src="/showmelocal-badge.svg"
                  alt="Listed on ShowMeLocal"
                  width="100"
                  height="36"
                  className="h-9 w-auto"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-700 pt-6 text-sm text-slate-400">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <p>&copy; {new Date().getFullYear()} Mayank Digital Labs. All rights reserved.</p>
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {footerLegalLinks.map((link) => (
                <li key={link.label}>
                  <Link className="text-slate-400 transition hover:text-brand-200" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}


