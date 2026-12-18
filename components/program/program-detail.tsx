import Link from "next/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/shared/container";
import { Icon, IconBadge } from "@/components/shared/icon";
import { buttonVariants } from "@/components/ui/button";
import { programs } from "@/lib/content";
import { getSubprograms, programHref, subprogramHref } from "@/lib/programs";
import { cn } from "@/lib/utils";
import { Visual } from "@/components/shared/visual";

type Program = (typeof programs.items)[number];

export function ProgramDetail({
  program,
  index,
  total,
}: {
  program: Program;
  index: number;
  total: number;
}) {
  const reversed = index % 2 === 1;
  const subprograms = getSubprograms(program);

  return (
    <section
      id={program.slug}
      className={cn("py-20 sm:py-28", reversed ? "bg-ivory" : "bg-white")}
    >
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className={cn("relative", reversed && "lg:order-2")}>
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
            <Visual
              src={program.image}
              alt={program.imageAlt}
              icon={program.icon}
              style={{ objectPosition: program.imagePosition }}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <IconBadge
            icon={program.icon}
            tone="terracotta"
            size="lg"
            className="absolute -bottom-7 left-8 shadow-lg ring-4 ring-white"
          />
        </div>

        <div>
          <p className="text-sm font-extrabold tracking-[0.2em] text-terracotta">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-midnight sm:text-5xl">
            {program.category}
          </h2>
          <p className="mt-3 text-sm font-bold tracking-[0.15em] text-moss-700 uppercase">
            {program.title}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-midnight/80">
            {program.description}
          </p>

          {subprograms.length > 0 ? (
            <div className="mt-8 space-y-4">
              {subprograms.map((sub) => (
                <Link
                  key={sub.slug}
                  href={subprogramHref(program, sub)}
                  className="group block rounded-2xl border border-border bg-white p-6 shadow-sm transition hover:border-terracotta/40 hover:shadow-md"
                >
                  <h3 className="flex items-center justify-between gap-4 font-bold text-midnight group-hover:text-terracotta">
                    {sub.name}
                    <Icon
                      icon={ArrowRight01Icon}
                      className="size-4 transition-transform group-hover:translate-x-1"
                    />
                  </h3>
                  {sub.species.length > 0 && (
                    <>
                      <p className="mt-1 text-xs font-bold tracking-[0.15em] text-muted-foreground uppercase">
                        Spesies fokus
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {sub.species.map((s) => (
                          <Badge
                            key={s}
                            variant="outline"
                            className="h-7 rounded-full border-moss/30 bg-moss-50 px-3 text-xs text-moss-700"
                          >
                            {s}
                          </Badge>
                        ))}
                      </div>
                    </>
                  )}
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-8">
              <p className="text-xs font-bold tracking-[0.15em] text-muted-foreground uppercase">
                Fokus
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {program.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="h-7 rounded-full border-moss/30 bg-moss-50 px-3 text-xs text-moss-700"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <Link
            href={programHref(program)}
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-8 h-12 rounded-full px-6 font-bold",
            )}
          >
            Lihat program {program.category}
            <Icon icon={ArrowRight01Icon} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
