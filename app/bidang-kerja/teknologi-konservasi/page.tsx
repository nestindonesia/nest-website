import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageHero } from "@/components/program/page-hero";
import { PartnershipSection } from "@/components/sections/partnership-section";
import { Container } from "@/components/shared/container";
import { IconBadge } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { technologyPage, workAreas } from "@/lib/content";

const area = workAreas.find(
  (a) => a.href === "/bidang-kerja/teknologi-konservasi",
)!;
const parts = area.parts ?? [];

export const metadata: Metadata = {
  title: "Teknologi konservasi — NEST Indonesia",
  description: technologyPage.description,
};

export default function TechnologyPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          crumbs={[
            { label: "Beranda", href: "/" },
            { label: "Bidang Kerja", href: "/#bidang-kerja" },
            { label: technologyPage.title },
          ]}
          eyebrow="Bidang kerja"
          title={technologyPage.title}
          description={technologyPage.description}
          image={technologyPage.image}
          imageAlt={technologyPage.imageAlt}
          icon={area.icon}
        />

        <section className="py-20 sm:py-28">
          <Container>
            <ol className="grid gap-6 md:grid-cols-2">
              {parts.map((part, i) => (
                <li
                  key={part.name}
                  id={part.name
                    .toLowerCase()
                    .split(" (")[0]
                    .replace(/\s+/g, "-")}
                  className="scroll-mt-28 rounded-2xl border border-border bg-white p-7 shadow-sm sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <IconBadge icon={part.icon} tone="terracotta" size="lg" />
                    <span className="text-sm font-extrabold text-terracotta/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-extrabold text-midnight">
                    {part.name}
                  </h3>
                  <p className="mt-2 font-semibold text-moss-700">
                    {part.description}
                  </p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {part.details}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className="bg-ivory py-20 sm:py-28">
          <Container>
            <SectionHeading
              eyebrow="Dari data ke keputusan"
              title="Didukung pengelolaan data"
            />
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {technologyPage.support.map((item) => (
                <li
                  key={item.title}
                  className="rounded-2xl bg-white p-7 shadow-sm"
                >
                  <h3 className="text-lg font-bold text-midnight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <PartnershipSection />
      </main>
      <SiteFooter />
    </>
  );
}
