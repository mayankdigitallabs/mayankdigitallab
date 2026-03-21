"use client";

import { useEffect, useMemo, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { createPricingLead } from "@/app/(public)/[country]/pricing/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { budgetOptions, serviceOptions } from "@/lib/pricing-pages";

type PricingLeadFormProps = {
  countryCode: string;
  defaultService: string;
  onSuccess?: () => void;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Submitting..." : "Get My Free Growth Plan 🚀"}
    </Button>
  );
}

export function PricingLeadForm({ countryCode, defaultService, onSuccess }: PricingLeadFormProps) {
  const action = useMemo(() => createPricingLead.bind(null, countryCode), [countryCode]);
  const [state, formAction] = useFormState(action, { success: false, message: "" });
  const [service, setService] = useState(defaultService);
  const [budget, setBudget] = useState("");

  useEffect(() => {
    if (state.success && onSuccess) {
      onSuccess();
    }
  }, [onSuccess, state.success]);

  return (
    <form action={formAction} className="mt-3 space-y-4">
      <input type="hidden" name="service" value={service} />
      <input type="hidden" name="budget" value={budget} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Input name="name" placeholder="Full Name" required />
        <Input name="phone" placeholder="Phone Number" required />
      </div>
      <Input name="email" type="email" placeholder="Email" required />
      <div className="grid gap-3 sm:grid-cols-2">
        <Select value={service} onValueChange={setService}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select Service" />
          </SelectTrigger>
          <SelectContent>
            {serviceOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={budget} onValueChange={setBudget}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Budget Range" />
          </SelectTrigger>
          <SelectContent>
            {budgetOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Textarea name="message" rows={4} placeholder="Message (optional)" />
      <SubmitButton />
      {state.message ? (
        <p className={`text-center text-sm ${state.success ? "text-emerald-600" : "text-red-600"}`}>{state.message}</p>
      ) : null}
    </form>
  );
}
