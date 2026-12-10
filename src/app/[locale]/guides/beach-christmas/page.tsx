import SeasonalGuidePage, { seasonalMetadata } from "@/components/guides/SeasonalGuide";

export const revalidate = 86400; // ISR: refresh daily (title carries the current year)

export function generateMetadata() {
  return seasonalMetadata("beach-christmas");
}

export default function BeachChristmasPage() {
  return <SeasonalGuidePage slug="beach-christmas" />;
}
