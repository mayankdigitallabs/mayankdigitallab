"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export type Audience = "parent" | "student";

export function PricingModal({
  onSelect,
}: {
  onSelect: (audience: Audience) => void;
}) {
  const [storedAudience] = useState<Audience | null>(() => {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem("pricingAudience") as Audience | null;
  });
  const [open, setOpen] = useState(storedAudience === null);

  useEffect(() => {
    if (storedAudience) onSelect(storedAudience);
  }, [onSelect, storedAudience]);

  const handleSelect = (audience: Audience) => {
    window.localStorage.setItem("pricingAudience", audience);
    onSelect(audience);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you the Student or the Parent/Guardian?</DialogTitle>
        </DialogHeader>
        <div className="mt-4 grid gap-3">
          <Button variant="secondary" onClick={() => handleSelect("parent")}>
            I am the parent/guardian
          </Button>
          <Button variant="secondary" onClick={() => handleSelect("student")}>
            I am the student
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
