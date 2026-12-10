import SeasonalGuidePage, { seasonalMetadata } from "@/components/guides/SeasonalGuide";

export const revalidate = 86400; // ISR: refresh daily (title carries the current year)

export function generateMetadata() {
  return seasonalMetadata("white-christmas");
}

export default function WhiteChristmasPage() {
  return <SeasonalGuidePage slug="white-christmas" />;
}
