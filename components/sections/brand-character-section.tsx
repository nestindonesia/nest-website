import { Container } from "@/components/shared/container";
import { IconBadge } from "@/components/shared/icon";
import { brandCharacter } from "@/lib/content";

export function BrandCharacterSection() {
  return (
    <section aria-label="Karakter merek" className="py-24 sm:py-28">
      <Container>
        <div className="grid gap-10 border-y border-border py-14 md:grid-cols-3">
          {brandCharacter.words.map((word) => (
            <div
              key={word.title}
              className="flex flex-col items-center text-center md:items-start md:text-left"
            >
              <IconBadge
                icon={word.icon}
                tone="terracotta-soft"
                className="mb-5"
              />
              <p className="text-5xl font-extrabold tracking-tight text-moss-700 sm:text-6xl">
                {word.title}
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {word.description}
              </p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-lg text-midnight/80">
          {brandCharacter.description}
        </p>
      </Container>
    </section>
  );
}
