import { getCountries, getSubjects, getPrograms, getTutors, getBlogPosts } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";

export default async function AdminDashboard() {
  const [countries, subjects, programs, tutors, posts] = await Promise.all([
    getCountries(),
    getSubjects("uk"),
    getPrograms("uk"),
    getTutors("uk"),
    getBlogPosts("uk"),
  ]);

  const stats = [
    { label: "Countries", value: countries.length },
    { label: "Subjects (UK)", value: subjects.length },
    { label: "Programs (UK)", value: programs.length },
    { label: "Tutors (UK)", value: tutors.length },
    { label: "Published posts (UK)", value: posts.length },
  ];

  return (
    <div>
      <h1 className="text-3xl font-semibold">Admin dashboard</h1>
      <p className="mt-2 text-sm text-slate-600">Quick snapshot of content.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-2xl font-semibold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
