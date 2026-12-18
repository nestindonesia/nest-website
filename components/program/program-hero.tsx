import Link from "next/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { Container } from "@/components/shared/container";
import { Icon } from "@/components/shared/icon";
import { programPage, programs } from "@/lib/content";

export function ProgramHero() {
  return (
    <section className="relative isolate overflow-hidden bg-midnight text-white">
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-midnight-900/95 via-midnight/75 to-midnight/30" />

      <Container className="pt-38 pb-16 sm:pt-46">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-white/70"
        >
          <Link href="/" className="hover:text-white">
            Beranda
          </Link>
          <Icon icon={ArrowRight01Icon} className="size-4" />
          <span className="text-white">Program</span>
        </nav>

        <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">
          {programPage.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
          {programPage.description}
        </p>

        {/* Quick jump to each category */}
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {programs.items.map((program) => (
            <li key={program.slug}>
              <a
                href={`#${program.slug}`}
                className="group flex h-full flex-col gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur transition hover:bg-white hover:text-midnight"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-terracotta text-white">
                  <Icon icon={program.icon} />
                </span>
                <span className="font-bold">{program.category}</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
