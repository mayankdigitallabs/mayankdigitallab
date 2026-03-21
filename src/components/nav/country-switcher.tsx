"use client";

import { useRouter, usePathname } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Country } from "@/lib/data";

export function CountrySwitcher({
  countries,
  current,
}: {
  countries: Country[];
  current: string;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const handleChange = (value: string) => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) {
      router.push(`/${value}`);
      return;
    }
    segments[0] = value;
    router.push(`/${segments.join("/")}`);
  };

  return (
    <Select value={current} onValueChange={handleChange}>
      <SelectTrigger className="w-[160px] bg-white/80 shadow-sm">
        <SelectValue placeholder="Select country" />
      </SelectTrigger>
      <SelectContent>
        {countries.map((country) => (
          <SelectItem key={country.code} value={country.code}>
            {country.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
