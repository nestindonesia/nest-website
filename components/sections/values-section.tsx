import { Container } from "@/components/shared/container";
import { IconBadge } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { values } from "@/lib/content";

export function ValuesSection() {
  return (
    <section id="nilai" className="bg-ivory py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Nilai organisasi"
          title="Nilai yang memandu setiap langkah"
          align="center"
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-2 lg:grid-cols-4">
          {values.items.map((value) => (
            <li
              key={value.title}
              className="group bg-white p-7 transition hover:bg-moss-50"
            >
              <IconBadge
                icon={value.icon}
                tone="moss-soft"
                className="transition-colors group-hover:bg-moss group-hover:text-white"
              />
              <h3 className="mt-5 text-lg font-bold text-midnight">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-2xl bg-moss p-8 text-white sm:flex sm:items-center sm:gap-10 sm:p-10">
          <div className="flex shrink-0 items-center gap-4 sm:w-80">
            <IconBadge
              icon={values.accessibleScience.icon}
              tone="glass"
              size="lg"
            />
            <h3 className="text-2xl font-extrabold">
              {values.accessibleScience.title}
            </h3>
          </div>
          <p className="mt-3 leading-relaxed text-white/90 sm:mt-0">
            {values.accessibleScience.description}
          </p>
        </div>
      </Container>
    </section>
  );
}
