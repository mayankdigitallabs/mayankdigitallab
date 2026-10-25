import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

type StickyCallBarProps = {
  whatsappText: string;
};

const rawNumber = siteConfig.phone.replace(/[\s+]/g, "");

// Mobile-only fixed bar so a visitor is always one tap away from a call or WhatsApp chat.
export function StickyCallBar({ whatsappText }: StickyCallBarProps) {
  return (
    <>
      <div className="h-16 lg:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-[45] grid grid-cols-2 border-t border-slate-200 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)] lg:hidden">
        <a
          href={`tel:+${rawNumber}`}
          className="flex h-16 items-center justify-center gap-2 text-sm font-semibold text-ink-900"
        >
          <Phone className="h-4 w-4 text-brand-600" />
          Call Now
        </a>
        <a
          href={`https://wa.me/${rawNumber}?text=${encodeURIComponent(whatsappText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-16 items-center justify-center gap-2 text-sm font-semibold text-white"
          style={{ background: "#25D366" }}
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Us
        </a>
      </div>
    </>
  );
}
