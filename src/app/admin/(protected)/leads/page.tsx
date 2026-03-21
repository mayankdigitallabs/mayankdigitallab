import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type LeadRecord = {
  id: string;
  name?: string | null;
  email?: string | null;
  country_code?: string | null;
  stage_key?: string | null;
  subject?: string | null;
  status?: string | null;
};

export default async function LeadsPage({
  searchParams,
}: {
  searchParams?: { status?: string };
}) {
  const supabase = await createSupabaseServerClient();
  const statusFilter = searchParams?.status ?? "all";

  let query = supabase.from("leads").select("*").order("created_at", { ascending: false });
  if (statusFilter !== "all") {
    query = query.eq("status", statusFilter);
  }

  const { data: leads } = await query;

  async function updateStatus(formData: FormData) {
    "use server";
    const supabaseAction = await createSupabaseServerClient();
    const id = formData.get("id")?.toString() ?? "";
    const status = formData.get("status")?.toString() ?? "new";
    await supabaseAction.from("leads").update({ status }).eq("id", id);
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Leads</h1>
        <div className="flex gap-2 text-sm">
          <Link href="/admin/leads?status=all">All</Link>
          <Link href="/admin/leads?status=new">New</Link>
          <Link href="/admin/leads?status=contacted">Contacted</Link>
          <Link href="/admin/leads?status=converted">Converted</Link>
          <Link href="/admin/leads?status=closed">Closed</Link>
        </div>
      </div>

      <div className="mt-6 overflow-auto rounded-2xl bg-white p-6 shadow">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase text-slate-500">
              <th className="py-2">Name</th>
              <th className="py-2">Email</th>
              <th className="py-2">Country</th>
              <th className="py-2">Stage</th>
              <th className="py-2">Subject</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {((leads ?? []) as LeadRecord[]).map((lead) => (
              <tr key={lead.id} className="border-t">
                <td className="py-2">{lead.name}</td>
                <td className="py-2">{lead.email}</td>
                <td className="py-2">{lead.country_code}</td>
                <td className="py-2">{lead.stage_key}</td>
                <td className="py-2">{lead.subject}</td>
                <td className="py-2">
                  <form action={updateStatus} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={lead.id} />
                    <select
                      name="status"
                      defaultValue={lead.status ?? "new"}
                      className="h-9 w-[150px] rounded-md border border-slate-200 px-2 text-sm"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="converted">Converted</option>
                      <option value="closed">Closed</option>
                    </select>
                    <Button size="sm" type="submit">Update</Button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
