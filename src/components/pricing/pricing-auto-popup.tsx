"use client";

import { useEffect, useRef, useState } from "react";
import { PricingLeadModal } from "@/components/pricing/pricing-lead-modal";

const SESSION_KEY = "pricing_auto_popup_shown";

export function PricingAutoPopup({
  countryCode,
  defaultService,
}: {
  countryCode: string;
  defaultService: string;
}) {
  const [open, setOpen] = useState(false);
  const hasShown = useRef(false);

  useEffect(() => {
    const previouslyShown = window.sessionStorage.getItem(SESSION_KEY) === "1";
    if (previouslyShown) return;

    const showPopup = () => {
      if (hasShown.current) return;
      hasShown.current = true;
      window.sessionStorage.setItem(SESSION_KEY, "1");
      setOpen(true);
    };

    const timerId = window.setTimeout(showPopup, 30000);
    const onMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 0) {
        showPopup();
      }
    };

    document.addEventListener("mouseout", onMouseLeave);
    return () => {
      window.clearTimeout(timerId);
      document.removeEventListener("mouseout", onMouseLeave);
    };
  }, []);

  return (
    <PricingLeadModal
      countryCode={countryCode}
      defaultService={defaultService}
      title="Wait! Get Your FREE Growth Plan 🎯"
      subtitle="Tell us your requirements and get a custom strategy within 24 hours"
      showNoThanks
      showTrigger={false}
      open={open}
      onOpenChange={setOpen}
    />
  );
}

