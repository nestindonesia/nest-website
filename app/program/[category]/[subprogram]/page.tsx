import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";

import { buttonVariants } from "@/components/ui/button";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { DraftNotice } from "@/components/program/draft-notice";
import { PageHero } from "@/components/program/page-hero";
import { ProgramApproach } from "@/components/program/program-approach";
import { ProgramLinkGrid } from "@/components/program/program-link-grid";
import { SpeciesList } from "@/components/program/species-list";
import { PartnershipSection } from "@/components/sections/partnership-section";
import { Container } from "@/components/shared/container";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { programs } from "@/lib/content";
import {
  getSubprogram,
  getSubprograms,
  programHref,
  subprogramHref,
  subprogramIcon,
} from "@/lib/programs";
import { cn } from "@/lib/utils";

// Every path comes from generateStaticParams and is prerendered at build time,
// so navigation never waits on params; skip the dev-only instant check.
export const instant = false;

export function generateStaticParams() {
  return programs.items.flatMap((p) =>
    getSubprograms(p).map((sub) => ({
      category: p.slug,
      subprogram: sub.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/program/[category]/[subprogram]">): Promise<Metadata> {
  const { category, subprogram } = await params;
  const found = getSubprogram(category, subprogram);
  if (!found) return {};
  return {
    title: `${found.subprogram.name} — NEST Indonesia`,
    description: found.subprogram.description,
  };
}

export default async function SubprogramPage({
  params,
}: PageProps<"/program/[category]/[subprogram]">) {
  const { category, subprogram } = await params;
  const found = getSubprogram(category, subprogram);
  if (!found) notFound();

  const { program, subprogram: sub } = found;
  const siblings = getSubprograms(program).filter((s) => s.slug !== sub.slug);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          crumbs={[
            { label: "Beranda", href: "/" },
            { label: "Program", href: "/program" },
            { label: program.category, href: programHref(program) },
            { label: sub.name },
          ]}
          eyebrow={`Program ${program.category}`}
          title={sub.name}
          description={sub.description}
          image={sub.image}
          imageAlt={sub.imageAlt}
          imagePosition={sub.imagePosition}
          icon={subprogramIcon(program, sub)}
        />

        {sub.species.length > 0 ? (
          <section className="py-20 sm:py-28">
            <Container className="grid gap-12 lg:grid-cols-12">
              <SectionHeading
                eyebrow="Spesies fokus"
                title="Spesies yang dipantau"
                description="Spesies fokus menjadi titik awal untuk menentukan pertanyaan riset, lokasi, dan data yang perlu dikumpulkan."
                className="lg:col-span-5"
              />
              <div className="lg:col-span-7">
                <SpeciesList
                  species={sub.species}
                  icon={subprogramIcon(program, sub)}
                />
              </div>
            </Container>
          </section>
        ) : (
          <section className="py-20 sm:py-28">
            <Container>
              <DraftNotice>
                Rincian metode, lokasi, dan hasil pemantauan {sub.name} sedang
                disiapkan oleh tim NEST.
              </DraftNotice>
            </Container>
          </section>
        )}

        {sub.example && (
          <section className="bg-ivory py-20 sm:py-28">
            <Container className="grid gap-10 lg:grid-cols-12">
              <SectionHeading
                eyebrow="Contoh penerapan"
                title="Dari data ke tindakan"
                className="lg:col-span-5"
              />
              <p className="text-lg leading-relaxed text-midnight/80 lg:col-span-7">
                {sub.example}
              </p>
            </Container>
          </section>
        )}

        <ProgramApproach />

        <section className="py-20 sm:py-28">
          <Container>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow={`Program ${program.category}`}
                title={
                  siblings.length
                    ? "Sub-program lainnya"
                    : "Kembali ke kategori"
                }
              />
              <Link
                href={programHref(program)}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 shrink-0 rounded-full px-6 font-bold",
                )}
              >
                <Icon icon={ArrowLeft01Icon} />
                Semua program {program.category}
              </Link>
            </div>
            {siblings.length > 0 && (
              <div className="mt-14">
                <ProgramLinkGrid
                  items={siblings.map((s) => ({
                    href: subprogramHref(program, s),
                    title: s.name,
                    eyebrow: s.species.join(" · "),
                    description: s.description,
                    image: s.image,
                    imageAlt: s.imageAlt,
                    imagePosition: s.imagePosition,
                    icon: subprogramIcon(program, s),
                  }))}
                />
              </div>
            )}
          </Container>
        </section>

        <PartnershipSection />
      </main>
      <SiteFooter />
    </>
  );
}
