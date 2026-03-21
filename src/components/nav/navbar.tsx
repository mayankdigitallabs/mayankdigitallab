import Link from "next/link";
import Image from "next/image";
import { MegaMenu } from "@/components/nav/mega-menu";
import { CountrySwitcher } from "@/components/nav/country-switcher";
import type { Country } from "@/lib/data";
import type { MegaMenuColumn } from "@/lib/nav";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar({
  countries,
  currentCountry,
  subjectColumns,
  programColumns,
}: {
  countries: Country[];
  currentCountry: string;
  subjectColumns: MegaMenuColumn[];
  programColumns: MegaMenuColumn[];
}) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/40 bg-white/70 backdrop-blur-xl">
      <div className="section-shell flex items-center justify-between py-4">
        <div className="flex items-center gap-6">
          <Link href={`/${currentCountry}`} className="flex items-center gap-3">
            <Image
              src="/logo.svg"
              alt="mayankdigitallab digital marketing agency in Gurugram logo"
              width={140}
              height={38}
            />
          </Link>
          <CountrySwitcher countries={countries} current={currentCountry} />
        </div>
        <div className="flex items-center gap-4">
          <MegaMenu
            countryCode={currentCountry}
            subjectColumns={subjectColumns}
            programColumns={programColumns}
          />
          <ThemeToggle />
          <Button asChild className="hidden lg:inline-flex">
            <Link href={`/${currentCountry}/contact`}>Book a Trial</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
