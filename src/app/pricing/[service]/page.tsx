import { redirect } from "next/navigation";
import { getCountries } from "@/lib/data";
import { getPricingConfigBySlug } from "@/lib/pricing-pages";

export default async function PricingServiceAliasPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const config = getPricingConfigBySlug(service);
  if (!config) {
    redirect("/pricing");
  }

  const countries = await getCountries();
  const fallback = countries[0]?.code ?? "uk";
  redirect(`/${fallback}/pricing/${service}`);
}

