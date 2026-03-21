import type { GradeBucket, Subject, Program, Exam } from "@/lib/data";

export type MegaMenuColumn = {
  title: string;
  items: { label: string; href?: string }[];
};

export function buildSubjectColumns(
  countryCode: string,
  buckets: GradeBucket[],
  subjects: Subject[]
): MegaMenuColumn[] {
  return buckets.map((bucket) => {
    const matched = subjects.filter((subject) =>
      (subject.available_in_buckets ?? []).includes(bucket.label)
    );
    const fallback = matched.length
      ? matched
      : subjects.filter((subject) => subject.stage_key === bucket.stage_key);

    const bucketSubjects = fallback.slice(0, 6).map((subject) => ({
      label: subject.title,
      href: `/${countryCode}/subjects/${subject.stage_key}/${subject.slug}`,
    }));

    return {
      title: bucket.label,
      items: bucketSubjects,
    };
  });
}

export function buildProgramColumns(
  countryCode: string,
  programs: Program[],
  exams: Exam[]
): MegaMenuColumn[] {
  const programItems = programs.slice(0, 6).map((program) => ({
    label: program.title,
    href: `/${countryCode}/programs/${program.slug}`,
  }));

  const examItems = exams.slice(0, 6).map((exam) => ({
    label: exam.title,
    href: `/${countryCode}/exam-prep/${exam.slug}`,
  }));

  return [
    { title: "Programs", items: programItems },
    { title: "Exam Prep", items: examItems },
  ];
}
