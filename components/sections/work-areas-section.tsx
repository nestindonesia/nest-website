import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/shared/container";
import { IconBadge } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { Visual } from "@/components/shared/visual";
import { workAreas } from "@/lib/content";
import { cn } from "@/lib/utils";

export function WorkAreasSection() {
  return (
    <section id="bidang-kerja" className="bg-ivory py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Apa yang kami kerjakan"
          title="Bidang kerja"
          description="Dari lapangan ke keputusan: riset, perencanaan, teknologi, pendidikan, dan ekonomi sirkular yang saling menguatkan."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {workAreas.map((area, i) => {
            return (
              <Card
                key={area.title}
                className={cn(
                  "group relative gap-0 overflow-hidden rounded-2xl border-0 bg-white py-0 shadow-sm ring-0 transition hover:shadow-xl",
                  area.href && "hover:-translate-y-1",
                  i < 2 ? "lg:col-span-3" : "lg:col-span-2",
                )}
              >
                {/* Whole card opens the detail page; nothing else is listed here */}
                {area.href && (
                  <Link
                    href={area.href}
                    aria-label={area.title}
                    className="absolute inset-0 z-10 rounded-2xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  />
                )}
                <div
                  className={cn(
                    "relative overflow-hidden",
                    i < 2 ? "aspect-16/9" : "aspect-4/3",
                  )}
                >
                  <Visual
                    src={area.image}
                    alt=""
                    icon={area.icon}
                    sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw"
                    className="transition duration-700 group-hover:scale-105"
                  />
                </div>
                <CardContent className="relative px-6 pt-12 pb-8">
                  <IconBadge
                    icon={area.icon}
                    tone="terracotta"
                    size="lg"
                    className="absolute -top-7 left-6 shadow-lg ring-4 ring-white"
                  />
                  <h3 className="text-xl font-bold text-midnight">
                    {area.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {area.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
