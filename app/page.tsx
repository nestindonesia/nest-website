import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { ApproachSection } from "@/components/sections/approach-section";
import { BrandCharacterSection } from "@/components/sections/brand-character-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PartnershipSection } from "@/components/sections/partnership-section";
import { ProgramsSection } from "@/components/sections/programs-section";
import { ValuesSection } from "@/components/sections/values-section";
import { WorkAreasSection } from "@/components/sections/work-areas-section";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <WorkAreasSection />
        <ProgramsSection />
        <ApproachSection />
        <ValuesSection />
        <BrandCharacterSection />
        <PartnershipSection />
      </main>
      <SiteFooter />
    </>
  );
}
