import { ReactNode } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const { isAdmin } = await requireAdmin();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const navItems = [
    { label: "Dashboard", href: "/admin" },
    { label: "Subjects", href: "/admin/subjects" },
    { label: "Exams", href: "/admin/exams" },
    { label: "Programs", href: "/admin/programs" },
    { label: "Pricing", href: "/admin/pricing_plans" },
    { label: "Tutors", href: "/admin/tutors" },
    { label: "Blog", href: "/admin/blog_posts" },
    { label: "Leads", href: "/admin/leads" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <aside className="w-64 border-r bg-white p-6">
          <p className="text-lg font-semibold">Admin</p>
          <nav className="mt-6 space-y-2 text-sm">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="block rounded-lg px-3 py-2 hover:bg-slate-100">
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
