"use client";

import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { MegaMenuColumn } from "@/lib/nav";

export function MegaMenu({
  countryCode,
  subjectColumns,
  programColumns,
}: {
  countryCode: string;
  subjectColumns: MegaMenuColumn[];
  programColumns: MegaMenuColumn[];
}) {
  const moreLinks = [
    { label: "Blog", href: `/${countryCode}/blog` },
    { label: "Locations & Hours", href: `/${countryCode}/contact` },
    { label: "For Schools", href: `/${countryCode}/programs` },
    { label: "Impact", href: `/${countryCode}` },
  ];

  return (
    <>
      <div className="hidden lg:flex items-center gap-6">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent">
                Subjects
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[740px] grid-cols-4 gap-4 p-6">
                  {subjectColumns.map((column) => (
                    <div key={column.title} className="space-y-2">
                      <p className="text-sm font-semibold text-slate-900">
                        {column.title}
                      </p>
                      <ul className="space-y-1 text-sm text-slate-600">
                        {column.items.map((item) => (
                          <li key={item.label}>
                            <Link href={item.href ?? "#"} className="hover:text-slate-900">
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent">
                How We Can Help
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[520px] grid-cols-2 gap-6 p-6">
                  {programColumns.map((column) => (
                    <div key={column.title} className="space-y-2">
                      <p className="text-sm font-semibold text-slate-900">
                        {column.title}
                      </p>
                      <ul className="space-y-1 text-sm text-slate-600">
                        {column.items.map((item) => (
                          <li key={item.label}>
                            <Link href={item.href ?? "#"} className="hover:text-slate-900">
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href={`/${countryCode}`}>Why Us</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href={`/${countryCode}/pricing`}>Pricing</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href={`/${countryCode}/contact`}>FAQs</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href={`/${countryCode}/tutors`}>Our Tutors</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost">More</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            {moreLinks.map((link) => (
              <DropdownMenuItem key={link.label} asChild>
                <Link href={link.href}>{link.label}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost">Menu</Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-sm">
            <Accordion type="single" collapsible className="mt-6">
              <AccordionItem value="subjects">
                <AccordionTrigger>Subjects</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4">
                    {subjectColumns.map((column) => (
                      <div key={column.title}>
                        <p className="text-sm font-semibold text-slate-900">{column.title}</p>
                        <ul className="mt-2 space-y-1 text-sm text-slate-600">
                          {column.items.map((item) => (
                            <li key={item.label}>
                              <Link href={item.href ?? "#"}>{item.label}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="programs">
                <AccordionTrigger>How We Can Help</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4">
                    {programColumns.map((column) => (
                      <div key={column.title}>
                        <p className="text-sm font-semibold text-slate-900">{column.title}</p>
                        <ul className="mt-2 space-y-1 text-sm text-slate-600">
                          {column.items.map((item) => (
                            <li key={item.label}>
                              <Link href={item.href ?? "#"}>{item.label}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-6 flex flex-col gap-3 text-sm font-medium">
              <Link href={`/${countryCode}`}>Why Us</Link>
              <Link href={`/${countryCode}/pricing`}>Pricing</Link>
              <Link href={`/${countryCode}/contact`}>FAQs</Link>
              <Link href={`/${countryCode}/tutors`}>Our Tutors</Link>
              {moreLinks.map((link) => (
                <Link key={link.label} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
