import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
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
        <div className="flex items-center gap-3.5">
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.22em]"
            style={{ color: dark ? "#d4820a" : "#8a5209" }}
          >
            {eyebrow}
          </span>
          <div className="h-px w-11" style={{ background: dark ? "#d4820a" : "#8a5209" }} />
        </div>
      ) : null}
      <h2
        className={cn(
          "font-heading text-4xl font-bold leading-tight break-words sm:text-5xl lg:text-6xl",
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
