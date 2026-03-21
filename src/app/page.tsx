import { redirect } from "next/navigation";
import { getCountries } from "@/lib/data";

export default async function Home() {
  const countries = await getCountries();
  const fallback = countries[0]?.code ?? "uk";
  redirect(`/${fallback}`);
}
