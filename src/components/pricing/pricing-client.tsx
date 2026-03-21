"use client";

import { PricingLeadModal } from "@/components/pricing/pricing-lead-modal";
import { PricingAutoPopup } from "@/components/pricing/pricing-auto-popup";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PricingServiceConfig, PricingTier } from "@/lib/pricing-pages";

function getTierMeta(tier: PricingTier) {
  if (tier === "entry") {
    return {
      urgency: "Limited slots available",
      button: "Get Started",
      variant: "default" as const,
    };
  }

  if (tier === "mid") {
    return {
      urgency: "Most popular — filling fast",
      button: "Get Custom Quote",
      variant: "secondary" as const,
    };
  }

  return {
    urgency: "By application only",
    button: "Book Strategy Call",
    variant: "outline" as const,
  };
}

export function PricingClient({
  countryCode,
  config,
}: {
  countryCode: string;
  config: PricingServiceConfig;
}) {
  return (
    <div className="space-y-7">
      <PricingAutoPopup countryCode={countryCode} defaultService={config.defaultServiceOption} />
      <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-4 text-center text-sm font-semibold text-white shadow-lg sm:text-base">
        🎯 Limited Slots This Month — Book Your Free Strategy Call Today
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {config.plans.map((plan) => {
          const tierMeta = getTierMeta(plan.tier);
          return (
            <Card key={plan.name} className="rounded-3xl border border-slate-200 bg-white/75 shadow-xl backdrop-blur-xl">
              <CardHeader className="space-y-2">
                <CardTitle className="text-xl text-slate-900">{plan.tier === "entry" ? "Launch Plan" : plan.name}</CardTitle>
                <p className="text-3xl font-semibold text-slate-900">{plan.tier === "entry" ? "Starting ₹24,999" : "Custom Pricing"}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-6 text-slate-600">{plan.description}</p>
                <ul className="space-y-2 text-sm text-slate-700">
                  {plan.features.map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
                <p className="rounded-xl bg-slate-900/90 px-3 py-2 text-xs font-semibold text-slate-100">{tierMeta.urgency}</p>
                <PricingLeadModal
                  countryCode={countryCode}
                  defaultService={config.defaultServiceOption}
                  triggerLabel={tierMeta.button}
                  triggerVariant={tierMeta.variant}
                />
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
