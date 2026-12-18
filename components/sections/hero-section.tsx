import Link from "next/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { Icon } from "@/components/shared/icon";
import { HeroBackdrop } from "@/components/sections/hero-backdrop";
import { HighlightsSection } from "@/components/sections/highlights-section";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { hero } from "@/lib/content";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[86vh] items-end overflow-hidden [clip-path:inset(0)]"
    >
      <HeroBackdrop />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-midnight-900/90 via-midnight/50 to-transparent lg:via-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-midnight-900/80 to-transparent" />

      <Container className="pt-36 pb-10 sm:pb-12">
        <div className="max-w-3xl text-white">
          <p className="glass mb-6 inline-flex items-center gap-3 rounded-full px-4 py-1.5 text-xs font-bold tracking-[0.25em] uppercase">
            <span className="size-1.5 rounded-full bg-terracotta" />
            {hero.eyebrow}
          </p>
          <h1 className="text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {hero.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/program"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-13 rounded-full px-7 text-base font-bold",
              )}
            >
              Lihat Program Kami
              <Icon icon={ArrowRight01Icon} />
            </Link>
            <a
              href="#tentang"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-13 rounded-full border-white/60 bg-transparent px-7 text-base font-bold text-white hover:bg-white hover:text-midnight",
              )}
            >
              Tentang NEST
            </a>
          </div>
        </div>
        <HighlightsSection />
      </Container>
    </section>
  );
}
