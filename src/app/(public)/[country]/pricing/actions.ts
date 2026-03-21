"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";

type PricingLeadState = {
  success: boolean;
  message: string;
};

const successMessage = "Thank you! We'll contact you in 24 hours 🎉";

function buildMessage(baseMessage: string, monthlyBudget: string) {
  const trimmed = baseMessage.trim();
  if (!trimmed) return `Budget: ${monthlyBudget}`;
  return `${trimmed}\n\nBudget: ${monthlyBudget}`;
}

async function sendLeadEmailNotification(payload: {
  name: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}) {
  const resendApiKey = process.env.RESEND_API_KEY;
  const sender = process.env.LEAD_EMAIL_FROM ?? "Pricing Leads <onboarding@resend.dev>";
  const now = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  if (!resendApiKey) {
    console.warn("RESEND_API_KEY is missing. Skipping pricing lead email notification.");
    return;
  }

  const subject = `New Lead - ${payload.service} - ${payload.name}`;
  const text = [
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    `Service: ${payload.service}`,
    `Budget: ${payload.budget}`,
    `Message: ${payload.message || "-"}`,
    `Time: ${now}`,
  ].join("\n");

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: sender,
      to: ["mayankdigitallab@gmail.com"],
      subject,
      text,
    }),
    cache: "no-store",
  });
}

export async function createPricingLead(
  countryCode: string,
  _prevState: PricingLeadState,
  formData: FormData
): Promise<PricingLeadState> {
  const name = formData.get("name")?.toString().trim() ?? "";
  const phone = formData.get("phone")?.toString().trim() ?? "";
  const email = formData.get("email")?.toString().trim() ?? "";
  const service = formData.get("service")?.toString().trim() ?? "";
  const budget = formData.get("budget")?.toString().trim() ?? "";
  const message = formData.get("message")?.toString().trim() ?? "";

  if (!name || !phone || !email || !service || !budget) {
    return { success: false, message: "Please fill all required fields." };
  }

  const supabase = await createSupabaseServerClient();
  const payload = {
    country_code: countryCode,
    person_type: "business",
    name,
    email,
    phone,
    subject: service,
    grade_bucket: budget,
    message: buildMessage(message, budget),
  };

  const { error } = await supabase.from("leads").insert(payload);

  if (error) {
    return { success: false, message: "Something went wrong. Please try again." };
  }

  try {
    await sendLeadEmailNotification({ name, phone, email, service, budget, message });
  } catch (emailError) {
    console.error("Pricing lead email notification failed:", emailError);
  }

  return { success: true, message: successMessage };
}
