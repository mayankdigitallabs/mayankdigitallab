import type { Metadata } from "next";
import { IndustryLandingPage, industryMetadata } from "@/components/IndustryLandingPage";
import { getIndustry } from "@/data/industries";

const industry = getIndustry("digital-marketing-for-real-estate-agents");

export const metadata: Metadata = industryMetadata(industry);

export default function DigitalMarketingForRealEstateAgentsPage() {
  return <IndustryLandingPage industry={industry} />;
}
