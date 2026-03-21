import { ReactNode } from "react";
import { getCountries, getGradeBuckets, getSubjects, getPrograms, getExams } from "@/lib/data";
import { buildProgramColumns, buildSubjectColumns } from "@/lib/nav";
import { Navbar } from "@/components/nav/navbar";
import Link from "next/link";
import { MapPin, Navigation, Phone } from "lucide-react";

export default async function CountryLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ country: string }>;
}) {
  const { country: countryCode } = await params;
  const [countries, buckets, subjects, programs, exams] = await Promise.all([
    getCountries(),
    getGradeBuckets(countryCode),
    getSubjects(countryCode),
    getPrograms(countryCode),
    getExams(countryCode),
  ]);

  const resolvedCountries =
    countries.length > 0
      ? countries
      : [
          {
            id: "local",
            code: countryCode,
            name: countryCode.toUpperCase(),
            currency: "",
            default_grade_system: "",
          },
        ];
  const subjectColumns = buildSubjectColumns(countryCode, buckets, subjects);
  const programColumns = buildProgramColumns(countryCode, programs, exams);

  return (
    <div className="relative">
      <div className="bg-noise" aria-hidden="true" />
      <div className="bg-orb left-[-120px] top-[120px] bg-[radial-gradient(circle,#ffd0bf,transparent_70%)]" />
      <div className="bg-orb right-[-180px] top-[420px] bg-[radial-gradient(circle,#b4c6ff,transparent_70%)]" />
      <Navbar
        countries={resolvedCountries}
        currentCountry={countryCode}
        subjectColumns={subjectColumns}
        programColumns={programColumns}
      />
      <main className="relative z-10">{children}</main>
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        <a
          href="https://wa.me/918882663340?text=Hi%20Mayank%20Digital%20Lab%2C%20I%20need%20help%20with%20my%20website%20and%20SEO."
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-green-600 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-green-700"
        >
          WhatsApp
        </a>
        <a
          href="tel:+918882663340"
          className="rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-slate-800"
        >
          Call 8882663340
        </a>
      </div>
      <footer className="mt-20 border-t border-white/40 bg-slate-900 text-slate-200">
        <div className="section-shell grid gap-10 py-14 md:grid-cols-4">
          <div>
            <p className="text-xl font-semibold text-white">mayankdigitallab</p>
            <p className="mt-2 text-sm text-slate-400">
              Website designer and digital solutions in Gurugram.
            </p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-white">Programs</p>
            <Link href={`/${countryCode}/programs`}>Programs</Link>
            <Link href={`/${countryCode}/subjects`}>Subjects</Link>
            <Link href={`/${countryCode}/exam-prep`}>Exam Prep</Link>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-white">Company</p>
            <Link href={`/${countryCode}/tutors`}>Tutors</Link>
            <Link href={`/${countryCode}/pricing`}>Pricing</Link>
            <Link href={`/${countryCode}/blog`}>Blog</Link>
            <Link href={`/${countryCode}/services`}>Gurugram Services</Link>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-white">Contact</p>
            <p>mayankdigitallab@gmail.com</p>
            <p>8882663340</p>
          </div>
        </div>
        <div className="section-shell border-t border-slate-700/70 pb-10 pt-7">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="overflow-hidden rounded-2xl border border-slate-700">
              <iframe
                title="mayankdigitallab footer location map"
                src="https://www.google.com/maps?q=28.442969,77.050862&z=16&output=embed"
                width="100%"
                height="200"
                className="h-[200px] w-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-800/60 p-4 text-sm text-slate-300">
              <h3 className="text-base font-semibold text-white">Local NAP</h3>
              <p className="mt-3 flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-blue-400" />
                <span>mayankdigitallab, Sector 39, Gurugram, Haryana 122022</span>
              </p>
              <p className="mt-2 flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 text-blue-400" />
                <a href="tel:+918882663340" className="hover:text-white">
                  8882663340
                </a>
              </p>
              <p className="mt-3 flex items-start gap-2">
                <Navigation className="mt-0.5 h-4 w-4 text-blue-400" />
                <a
                  href="https://maps.app.goo.gl/etzmm9UxZTFd5pRM6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700"
                >
                  Get Directions
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
