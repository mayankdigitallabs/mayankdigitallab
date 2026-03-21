"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PricingLeadForm } from "@/components/pricing/pricing-lead-form";

type PricingLeadModalProps = {
  countryCode: string;
  defaultService: string;
  triggerLabel?: string;
  triggerVariant?: "default" | "secondary" | "outline";
  showTrigger?: boolean;
  title?: string;
  subtitle?: string;
  showNoThanks?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function PricingLeadModal({
  countryCode,
  defaultService,
  triggerLabel = "Get Started",
  triggerVariant = "default",
  showTrigger = true,
  title = "Get Your Free Growth Plan",
  subtitle = "Fill this quick form and our team will reach out within 24 hours.",
  showNoThanks = false,
  open,
  onOpenChange,
}: PricingLeadModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const isControlled = typeof open === "boolean";
  const dialogOpen = isControlled ? open : internalOpen;

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setFormKey((prev) => prev + 1);
    }
    if (!isControlled) {
      setInternalOpen(nextOpen);
    }
    if (!nextOpen) {
      setFormKey((prev) => prev + 1);
    }
    onOpenChange?.(nextOpen);
  };

  const closeOnSuccess = () => {
    window.setTimeout(() => handleOpenChange(false), 1400);
  };

  return (
    <Dialog open={dialogOpen} onOpenChange={handleOpenChange}>
      {showTrigger ? (
        <Button className="w-full" variant={triggerVariant} onClick={() => handleOpenChange(true)}>
          {triggerLabel}
        </Button>
      ) : null}
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-2xl backdrop-blur-xl sm:max-w-2xl sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-xl text-slate-900">{title}</DialogTitle>
          <p className="text-sm text-slate-600">{subtitle}</p>
        </DialogHeader>
        <PricingLeadForm
          key={`${defaultService}-${formKey}`}
          countryCode={countryCode}
          defaultService={defaultService}
          onSuccess={closeOnSuccess}
        />
        {showNoThanks ? (
          <Button type="button" variant="ghost" className="w-full" onClick={() => handleOpenChange(false)}>
            No thanks
          </Button>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
