import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { programs } from "@/lib/content";

export function ProgramFocus() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-12">
        <SectionHeading
          eyebrow="Pendekatan"
          title={programs.focusTitle}
          className="lg:col-span-5"
        />
        <div className="space-y-5 text-lg leading-relaxed text-midnight/80 lg:col-span-7">
          {programs.focus.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Container>
    </section>
  );
}
