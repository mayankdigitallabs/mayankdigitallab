"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useState } from "react";
import { createLead } from "@/app/(public)/[country]/contact/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Sending..." : "Send message"}
    </Button>
  );
}

export function LeadForm({
  countryCode,
  stageOptions,
  gradeOptions,
  subjectOptions,
}: {
  countryCode: string;
  stageOptions: { value: string; label: string }[];
  gradeOptions: { value: string; label: string }[];
  subjectOptions: { value: string; label: string }[];
}) {
  const action = createLead.bind(null, countryCode);
  const [state, formAction] = useFormState(action, {
    success: false,
    message: "",
  });
  const [personType, setPersonType] = useState("parent");
  const [stageKey, setStageKey] = useState("");
  const [gradeBucket, setGradeBucket] = useState("");
  const [subject, setSubject] = useState("");

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="person_type" value={personType} />
      <input type="hidden" name="stage_key" value={stageKey} />
      <input type="hidden" name="grade_bucket" value={gradeBucket} />
      <input type="hidden" name="subject" value={subject} />
      <div className="grid gap-4 md:grid-cols-2">
        <Input name="name" placeholder="Parent or student name" required />
        <Input name="email" type="email" placeholder="Email address" required />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Input name="phone" placeholder="Phone number" />
        <Select value={personType} onValueChange={setPersonType}>
          <SelectTrigger>
            <SelectValue placeholder="I am a..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="parent">Parent/Guardian</SelectItem>
            <SelectItem value="student">Student</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Select value={stageKey} onValueChange={setStageKey}>
          <SelectTrigger>
            <SelectValue placeholder="Stage" />
          </SelectTrigger>
          <SelectContent>
            {stageOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={gradeBucket} onValueChange={setGradeBucket}>
          <SelectTrigger>
            <SelectValue placeholder="Year/Grade" />
          </SelectTrigger>
          <SelectContent>
            {gradeOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={subject} onValueChange={setSubject}>
          <SelectTrigger>
            <SelectValue placeholder="Subject" />
          </SelectTrigger>
          <SelectContent>
            {subjectOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Textarea name="message" rows={4} placeholder="Tell us about your goals" />
      <SubmitButton />
      {state.message ? (
        <p className={`text-sm ${state.success ? "text-green-600" : "text-red-600"}`}>
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
