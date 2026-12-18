import { Container } from "@/components/shared/container";
import { IconBadge } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { approach, programPage } from "@/lib/content";

export function ProgramApproach() {
  return (
    <section className="bg-midnight py-20 text-white sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Cara kerja NEST"
          title={programPage.approachTitle}
          description={programPage.approachDescription}
          tone="light"
        />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {approach.steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10"
            >
              <div className="flex items-center justify-between">
                <IconBadge icon={step.icon} tone="terracotta" />
                <span className="text-sm font-extrabold text-white/40">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-5 text-xl font-bold">{step.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-3xl leading-relaxed text-white/75">
          {approach.example}
        </p>
      </Container>
    </section>
  );
}
