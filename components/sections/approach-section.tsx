import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/components/shared/container";
import { Icon, IconBadge } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { approach } from "@/lib/content";

export function ApproachSection() {
  return (
    <section
      id="cara-kerja"
      className="relative isolate overflow-hidden bg-midnight py-24 text-white sm:py-32"
    >
      {/* Soft colour fields give the glass cards something to refract */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-40 -left-24 size-112 rounded-full bg-terracotta/35 blur-3xl" />
        <div className="absolute top-72 left-1/3 size-96 rounded-full bg-moss/40 blur-3xl" />
        <div className="absolute top-32 -right-20 size-104 rounded-full bg-terracotta-600/25 blur-3xl" />
      </div>

      <Container>
        <SectionHeading
          eyebrow="DNA Book"
          title={approach.title}
          description={approach.description}
          tone="light"
        />

        <h3 className="mt-16 text-sm font-bold tracking-[0.2em] text-terracotta uppercase">
          Cara kerja NEST
        </h3>
        <ol className="mt-6 grid gap-4 md:grid-cols-4">
          {approach.steps.map((step, i) => (
            <li key={step.title} className="glass relative rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <IconBadge icon={step.icon} tone="terracotta" />
                <span className="text-sm font-extrabold text-white/40">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-5 text-xl font-bold">{step.title}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                {step.description}
              </p>
              {i < approach.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-3 hidden -translate-y-1/2 text-xl text-terracotta md:block"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="text-3xl font-extrabold">Lima ciri kerja NEST</h3>
            <p className="mt-5 leading-relaxed text-white/75">
              {approach.example}
            </p>
          </div>
          <Accordion
            defaultValue={[approach.traits[0].title]}
            className="lg:col-span-7"
          >
            {approach.traits.map((trait) => (
              <AccordionItem
                key={trait.title}
                value={trait.title}
                className="border-white/15 not-last:border-b"
              >
                <AccordionTrigger className="items-center py-5 text-xl font-bold text-white hover:no-underline **:data-[slot=accordion-trigger-icon]:text-terracotta">
                  <span className="flex items-center gap-4">
                    <Icon
                      icon={trait.icon}
                      className="size-6 text-terracotta"
                    />
                    {trait.title}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 pl-10 text-base leading-relaxed text-white/75">
                  {trait.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}
