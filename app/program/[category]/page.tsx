import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { DraftNotice } from "@/components/program/draft-notice";
import { PageHero } from "@/components/program/page-hero";
import { ProgramApproach } from "@/components/program/program-approach";
import { ProgramLinkGrid } from "@/components/program/program-link-grid";
import { PartnershipSection } from "@/components/sections/partnership-section";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { programs } from "@/lib/content";
import {
  getProgram,
  getSubprograms,
  programHref,
  subprogramHref,
  subprogramIcon,
} from "@/lib/programs";

// Every path comes from generateStaticParams and is prerendered at build time,
// so navigation never waits on params; skip the dev-only instant check.
export const instant = false;

export function generateStaticParams() {
  return programs.items.map((p) => ({ category: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/program/[category]">): Promise<Metadata> {
  const program = getProgram((await params).category);
  if (!program) return {};
  return {
    title: `${program.category} — Program NEST Indonesia`,
    description: program.description,
  };
}

export default async function CategoryPage({
  params,
}: PageProps<"/program/[category]">) {
  const program = getProgram((await params).category);
  if (!program) notFound();

  const subprograms = getSubprograms(program);
  const others = programs.items.filter((p) => p.slug !== program.slug);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          crumbs={[
            { label: "Beranda", href: "/" },
            { label: "Program", href: "/program" },
            { label: program.category },
          ]}
          eyebrow={program.title}
          title={program.category}
          description={program.description}
          image={program.image}
          imageAlt={program.imageAlt}
          imagePosition={
            "bannerImagePosition" in program
              ? program.bannerImagePosition
              : program.imagePosition
          }
          icon={program.icon}
        />

        <section className="py-20 sm:py-28">
          <Container>
            {subprograms.length > 0 ? (
              <>
                <SectionHeading
                  eyebrow="Sub-program"
                  title={`Program ${program.category}`}
                  description={`${subprograms.length} sub-program dalam kategori ${program.category}.`}
                />
                <div className="mt-14">
                  <ProgramLinkGrid
                    items={subprograms.map((sub) => ({
                      href: subprogramHref(program, sub),
                      title: sub.name,
                      eyebrow: sub.species.join(" · "),
                      description: sub.description,
                      image: sub.image,
                      imageAlt: sub.imageAlt,
                      imagePosition: sub.imagePosition,
                      icon: subprogramIcon(program, sub),
                    }))}
                  />
                </div>
              </>
            ) : (
              <div className="grid gap-10 lg:grid-cols-12">
                <SectionHeading
                  eyebrow="Fokus"
                  title={`Fokus ${program.category}`}
                  className="lg:col-span-5"
                />
                <div className="space-y-6 lg:col-span-7">
                  <div className="flex flex-wrap gap-2">
                    {program.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="h-8 rounded-full border-moss/30 bg-moss-50 px-4 text-sm text-moss-700"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <DraftNotice category={program.category} />
                </div>
              </div>
            )}
          </Container>
        </section>

        <ProgramApproach />

        <section className="bg-ivory py-20 sm:py-28">
          <Container>
            <SectionHeading
              eyebrow="Jelajahi"
              title="Kategori program lainnya"
            />
            <div className="mt-14">
              <ProgramLinkGrid
                items={others.map((p) => ({
                  href: programHref(p),
                  title: p.category,
                  eyebrow: p.title,
                  description: p.description,
                  image: p.image,
                  imageAlt: p.imageAlt,
                  imagePosition: p.imagePosition,
                  icon: p.icon,
                }))}
              />
            </div>
          </Container>
        </section>

        <PartnershipSection />
      </main>
      <SiteFooter />
    </>
  );
}
