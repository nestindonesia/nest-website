import Link from "next/link";
import { ArrowRight01Icon, HandshakeIcon } from "@hugeicons/core-free-icons";

import { Icon } from "@/components/shared/icon";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { cta, mailto, partners } from "@/lib/content";
import { cn } from "@/lib/utils";

export function PartnershipSection() {
  return (
    <section
      id="kemitraan"
      className="relative isolate overflow-hidden bg-moss-700 py-28 text-white sm:py-36"
    >
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-moss-700 to-midnight-900/80" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/4 size-96 -translate-y-1/2 rounded-full bg-terracotta/30 blur-3xl" />
        <div className="absolute top-1/3 right-1/5 size-80 rounded-full bg-moss/50 blur-3xl" />
      </div>
      <Icon
        icon={HandshakeIcon}
        strokeWidth={1}
        className="absolute -right-24 -bottom-24 -z-10 size-[28rem] text-white/10"
      />

      <Container className="text-center">
        <p className="text-xs font-bold tracking-[0.25em] text-terracotta-50 uppercase">
          Kemitraan
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
          {cta.title}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">
          {cta.description}
        </p>

        <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
          {partners.map((p) => (
            <li key={p} className="glass rounded-full px-4 py-1.5 text-sm">
              {p}
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a
            href={mailto(cta.subject, cta.template)}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-13 rounded-full px-8 text-base font-bold",
            )}
          >
            Bermitra dengan Kami
            <Icon icon={ArrowRight01Icon} />
          </a>
          <Link
            href="/program"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "glass h-13 rounded-full px-8 text-base font-bold text-white hover:bg-white hover:text-midnight",
            )}
          >
            Jelajahi Program
          </Link>
        </div>
      </Container>
    </section>
  );
}
