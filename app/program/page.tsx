import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProgramApproach } from "@/components/program/program-approach";
import { ProgramDetail } from "@/components/program/program-detail";
import { ProgramFocus } from "@/components/program/program-focus";
import { ProgramHero } from "@/components/program/program-hero";
import { PartnershipSection } from "@/components/sections/partnership-section";
import { programPage, programs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Program — NEST Indonesia",
  description: programPage.description,
};

export default function ProgramPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <ProgramHero />
        {programs.items.map((program, i) => (
          <ProgramDetail
            key={program.slug}
            program={program}
            index={i}
            total={programs.items.length}
          />
        ))}
        <ProgramFocus />
        <ProgramApproach />
        <PartnershipSection />
      </main>
      <SiteFooter />
    </>
  );
}
