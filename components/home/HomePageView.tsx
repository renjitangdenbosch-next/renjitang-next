import { BehandelaarsHighlight } from "@/components/sections/BehandelaarsHighlight";
import { BehandelingenGrid } from "@/components/sections/BehandelingenGrid";
import { CTABanner } from "@/components/sections/CTABanner";
import { Hero } from "@/components/sections/Hero";
import { OverOns } from "@/components/sections/OverOns";
import { Testimonials } from "@/components/sections/Testimonials";
import { HomeTrustGrid } from "@/components/sections/HomeTrustGrid";
import { FeestdagenWens } from "@/components/sections/FeestdagenWens";
import { WeerBericht } from "@/components/sections/WeerBericht";
import { VacationNotice } from "@/components/sections/VacationNotice";

export function HomePageView() {
  return (
    <div className="bg-paper text-ink">
      <Hero />
      <WeerBericht />
      <FeestdagenWens />
      <VacationNotice />
      <HomeTrustGrid />
      <BehandelingenGrid />
      <BehandelaarsHighlight />
      <OverOns />
      <Testimonials />
      <CTABanner />
    </div>
  );
}
