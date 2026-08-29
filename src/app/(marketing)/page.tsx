import { MarketingNavbar } from "@/components/marketing/navbar";
import { MarketingHero } from "@/components/marketing/hero";
import { InteractiveArchitecture } from "@/components/marketing/interactive-architecture";
import { MarketingFeatures } from "@/components/marketing/features";
import { MarketingRoiCalculator } from "@/components/marketing/roi-calculator";
import { MarketingPricingTable } from "@/components/marketing/pricing-table";
import { MarketingFAQ } from "@/components/marketing/faq";
import { MarketingFooter } from "@/components/marketing/footer";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <MarketingNavbar />
      <main className="flex-1">
        <MarketingHero />
        <InteractiveArchitecture />
        <MarketingFeatures />
        <MarketingRoiCalculator />
        <MarketingPricingTable />
        <MarketingFAQ />
      </main>
      <MarketingFooter />
    </div>
  );
}
