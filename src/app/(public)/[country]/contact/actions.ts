"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function createLead(
  countryCode: string,
  _prevState: { success: boolean; message: string },
  formData: FormData
) {
  const supabase = await createSupabaseServerClient();
  const payload = {
    country_code: countryCode,
    person_type: formData.get("person_type")?.toString() ?? "parent",
    name: formData.get("name")?.toString() ?? "",
    email: formData.get("email")?.toString() ?? "",
    phone: formData.get("phone")?.toString() ?? "",
    stage_key: formData.get("stage_key")?.toString() ?? "",
    grade_bucket: formData.get("grade_bucket")?.toString() ?? "",
    subject: formData.get("subject")?.toString() ?? "",
    message: formData.get("message")?.toString() ?? "",
  };

  const { error } = await supabase.from("leads").insert(payload);

  if (error) {
    return { success: false, message: "Something went wrong. Please try again." };
  }

  return { success: true, message: "Thanks! Weâ€™ll be in touch within 24 hours." };
}
