import type { Metadata } from "next";
import { IndustryLandingPage, industryMetadata } from "@/components/IndustryLandingPage";
import { getIndustry } from "@/data/industries";

const industry = getIndustry("digital-marketing-for-manufacturers");

export const metadata: Metadata = industryMetadata(industry);

export default function DigitalMarketingForManufacturersPage() {
  return <IndustryLandingPage industry={industry} />;
}
