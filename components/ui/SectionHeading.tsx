import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
  dark?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
  dark = false,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn("mb-10 space-y-4", centered ? "text-center" : "text-left", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]",
            dark
              ? "border-brand-300/30 bg-brand-400/10 text-brand-200"
              : "border-brand-200 bg-brand-50 text-brand-700"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-heading text-3xl font-semibold leading-tight sm:text-4xl",
          dark ? "text-white" : "text-ink-900"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-3xl text-base leading-relaxed sm:text-lg",
            centered ? "mx-auto" : undefined,
            dark ? "text-slate-300" : "text-slate-600"
          )}
        >
          {description}
        </p>
      ) : null}
      {action}
    </div>
  );
}
