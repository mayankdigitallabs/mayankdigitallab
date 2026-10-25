import type { Metadata } from "next";
import { IndustryLandingPage, industryMetadata } from "@/components/IndustryLandingPage";
import { getIndustry } from "@/data/industries";

const industry = getIndustry("digital-marketing-for-photographers");

export const metadata: Metadata = industryMetadata(industry);

export default function DigitalMarketingForPhotographersPage() {
  return <IndustryLandingPage industry={industry} />;
}
