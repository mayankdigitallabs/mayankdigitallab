import type { ReactNode } from "react";
import { BlogViewCounterRoot } from "@/components/BlogViewCounterRoot";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <BlogViewCounterRoot />
    </>
  );
}
