import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { resourceConfigs } from "@/lib/admin-resources";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploadField } from "@/components/admin/image-upload-field";

type AdminRecord = {
  id: string;
  title?: string | null;
  name?: string | null;
  slug?: string | null;
  country_code?: string | null;
};

export default async function AdminResourcePage({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource } = await params;
  const config = resourceConfigs[resource];
  if (!config) {
    notFound();
  }

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.from(config.table).select("*").order("id");

  async function createItem(formData: FormData) {
    "use server";
    const supabaseAction = await createSupabaseServerClient();
    const payload: Record<string, unknown> = {};

    config.fields.forEach((field) => {
      const value = formData.get(field.name);
      if (value === null || value === "") return;
      if (field.type === "json") {
        const raw = value.toString().trim();
        payload[field.name] = raw ? JSON.parse(raw) : [];
      } else {
        payload[field.name] = value.toString();
      }
    });

    const { error } = await supabaseAction.from(config.table).insert(payload);
    if (error) {
      throw new Error(error.message);
    }

    redirect(`/admin/${resource}`);
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">{config.label}</h1>
        <Button asChild variant="outline">
          <Link href="/admin">Back to dashboard</Link>
        </Button>
      </div>

      <div className="mt-6 rounded-2xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold">Create new</h2>
        <form action={createItem} className="mt-4 grid gap-4 md:grid-cols-2">
            {config.fields.map((field) => (
              <div key={field.name} className="space-y-2">
                <label className="text-xs font-semibold text-slate-600" htmlFor={field.name}>
                  {field.label}
                </label>
                {field.type === "textarea" || field.type === "json" ? (
                  <Textarea id={field.name} name={field.name} rows={3} />
                ) : (
                  <Input
                    id={field.name}
                    name={field.name}
                    required={["title", "name", "slug"].includes(field.name)}
                  />
                )}
                {field.name.endsWith("_url") ? (
                  <ImageUploadField inputId={field.name} label="Upload image (optional)" />
                ) : null}
              </div>
            ))}
          <div className="md:col-span-2">
            <Button type="submit">Create</Button>
          </div>
        </form>
      </div>

      <div className="mt-8 overflow-auto rounded-2xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold">Records</h2>
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase text-slate-500">
              <th className="py-2">ID</th>
              <th className="py-2">Title/Name</th>
              <th className="py-2">Country</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {((data ?? []) as AdminRecord[]).map((item) => (
              <tr key={item.id} className="border-t">
                <td className="py-2 text-xs text-slate-500">{item.id}</td>
                <td className="py-2">{item.title ?? item.name ?? item.slug}</td>
                <td className="py-2">{item.country_code}</td>
                <td className="py-2">
                  <Link className="text-blue-600" href={`/admin/${resource}/${item.id}`}>
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
