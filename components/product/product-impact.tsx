import Link from "next/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { Container } from "@/components/shared/container";
import { Icon, IconBadge } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { products } from "@/lib/content";

export function ProductImpact() {
  const { impact } = products;
  return (
    <section className="bg-moss py-20 text-white sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Dampak"
            title={impact.title}
            description={impact.description}
            tone="light"
          />
          <Link
            href="/program"
            className="mt-8 inline-flex items-center gap-2 font-bold text-white underline-offset-4 hover:underline"
          >
            Lihat program riset NEST
            <Icon icon={ArrowRight01Icon} className="size-4" />
          </Link>
        </div>
        <ol className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          {impact.steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/15"
            >
              <div className="flex items-center justify-between">
                <IconBadge icon={step.icon} tone="terracotta" />
                <span className="text-sm font-extrabold text-white/50">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-5 text-lg font-bold">{step.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
