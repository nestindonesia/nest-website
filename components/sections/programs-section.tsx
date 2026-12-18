import Link from "next/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { Container } from "@/components/shared/container";
import { Icon, IconBadge } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { programs } from "@/lib/content";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Visual } from "@/components/shared/visual";

export function ProgramsSection() {
  return (
    <section id="program" className="py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Program awal"
            title="Spesies fokus, dampak luas"
            description={programs.intro}
          />
          <Link
            href="/program"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 shrink-0 rounded-full px-6 font-bold",
            )}
          >
            Lihat semua program
            <Icon icon={ArrowRight01Icon} />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {programs.items.map((program, i) => (
            <Link
              key={program.category}
              href={`/program/${program.slug}`}
              className={cn(
                "group relative isolate flex flex-col overflow-hidden rounded-2xl bg-midnight-900 text-white",
                i < 2 ? "lg:col-span-3" : "lg:col-span-2",
              )}
            >
              {/* Photo on top, text below, so the animal is never under the text */}
              <div className="relative h-64 shrink-0 overflow-hidden sm:h-72">
                <Visual
                  src={program.image}
                  alt={program.imageAlt}
                  icon={program.icon}
                  tone="dark"
                  style={{ objectPosition: program.imagePosition }}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="transition duration-700 group-hover:scale-105"
                />
              </div>
              {/* Liquid glass text panel: a blurred copy of the photo shows through */}
              <div className="relative flex flex-1 flex-col overflow-hidden px-7 pt-6 pb-7">
                <div aria-hidden="true" className="absolute inset-0 -z-10">
                  <Visual
                    src={program.image}
                    alt=""
                    icon={program.icon}
                    tone="dark"
                    style={{ objectPosition: "50% 100%" }}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="scale-125 blur-2xl"
                  />
                </div>
                <div className="absolute inset-0 -z-10 bg-midnight-900/30" />
                <div className="glass-dark absolute inset-0 -z-10 rounded-none border-x-0 border-b-0" />
                <div className="flex items-center gap-3">
                  <h3 className="text-3xl leading-tight font-extrabold">
                    {program.category}
                  </h3>
                  <IconBadge icon={program.icon} tone="glass" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  {program.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-white/90 group-hover:text-white">
                  Lihat detail
                  <Icon
                    icon={ArrowRight01Icon}
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 grid gap-10 rounded-2xl bg-moss-50 p-8 sm:p-12 lg:grid-cols-12">
          <h3 className="text-2xl font-extrabold text-midnight sm:text-3xl lg:col-span-4">
            {programs.focusTitle}
          </h3>
          <div className="space-y-5 leading-relaxed text-midnight/80 lg:col-span-8">
            {programs.focus.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
