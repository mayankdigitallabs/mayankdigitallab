import { notFound, redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { resourceConfigs } from "@/lib/admin-resources";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploadField } from "@/components/admin/image-upload-field";

export default async function AdminResourceEdit({
  params,
}: {
  params: Promise<{ resource: string; id: string }>;
}) {
  const { resource, id } = await params;
  const config = resourceConfigs[resource];
  if (!config) {
    notFound();
  }

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from(config.table)
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!data) {
    notFound();
  }

  async function updateItem(formData: FormData) {
    "use server";
    const supabaseAction = await createSupabaseServerClient();
    const payload: Record<string, unknown> = {};

    config.fields.forEach((field) => {
      const value = formData.get(field.name);
      if (value === null) return;
      if (field.type === "json") {
        const raw = value.toString().trim();
        payload[field.name] = raw ? JSON.parse(raw) : [];
      } else {
        payload[field.name] = value.toString();
      }
    });

    const { error } = await supabaseAction
      .from(config.table)
      .update(payload)
      .eq("id", id);
    if (error) {
      throw new Error(error.message);
    }

    redirect(`/admin/${resource}`);
  }

  async function deleteItem() {
    "use server";
    const supabaseAction = await createSupabaseServerClient();
    await supabaseAction.from(config.table).delete().eq("id", id);
    redirect(`/admin/${resource}`);
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold">Edit {config.label}</h1>
      <form action={updateItem} className="mt-6 grid gap-4 rounded-2xl bg-white p-6 shadow md:grid-cols-2">
        {config.fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <label className="text-xs font-semibold text-slate-600" htmlFor={field.name}>
              {field.label}
            </label>
            {field.type === "textarea" || field.type === "json" ? (
              <Textarea
                id={field.name}
                name={field.name}
                rows={3}
                defaultValue={
                  field.type === "json"
                    ? JSON.stringify(data[field.name] ?? [])
                    : data[field.name] ?? ""
                }
              />
            ) : (
              <Input id={field.name} name={field.name} defaultValue={data[field.name] ?? ""} />
            )}
            {field.name.endsWith("_url") ? (
              <ImageUploadField inputId={field.name} label="Upload image (optional)" />
            ) : null}
          </div>
        ))}
        <div className="md:col-span-2 flex gap-3">
          <Button type="submit">Save changes</Button>
        </div>
      </form>
      <form action={deleteItem} className="mt-4">
        <Button type="submit" variant="destructive">Delete</Button>
      </form>
    </div>
  );
}
