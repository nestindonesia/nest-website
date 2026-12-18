import { Container } from "@/components/shared/container";
import { IconBadge } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { Visual } from "@/components/shared/visual";
import { about, missions } from "@/lib/content";

export function AboutSection() {
  return (
    <section id="tentang" className="py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Profil organisasi" title={about.title} />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-midnight/80">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <blockquote className="mt-10 rounded-r-2xl border-l-4 border-terracotta bg-linear-to-r from-terracotta-50 to-ivory p-6 sm:p-8">
              <p className="text-xs font-bold tracking-[0.2em] text-moss-700 uppercase">
                Tujuan keberadaan
              </p>
              <p className="mt-3 text-xl leading-snug font-semibold text-midnight sm:text-2xl">
                {about.purpose}
              </p>
            </blockquote>
          </div>

          <div className="relative">
            <div className="relative aspect-4/5 overflow-hidden rounded-2xl">
              <Visual
                src={about.image}
                alt={about.imageAlt}
                style={{ objectPosition: about.imagePosition }}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <div className="relative -mt-24 mr-0 ml-6 rounded-2xl bg-midnight p-7 text-white shadow-2xl sm:ml-16 lg:-ml-12">
              <p className="text-xs font-bold tracking-[0.2em] text-terracotta uppercase">
                Visi
              </p>
              <p className="mt-3 leading-relaxed text-white/90">
                {about.vision}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <h3 className="text-2xl font-extrabold text-midnight sm:text-3xl">
            Misi
          </h3>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {missions.map((m, i) => (
              <li
                key={m.title}
                className="group rounded-2xl border border-border bg-white p-7 transition hover:-translate-y-1 hover:border-moss hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <IconBadge
                    icon={m.icon}
                    className="transition-colors group-hover:bg-terracotta group-hover:text-white"
                  />
                  <span className="text-sm font-extrabold text-terracotta/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h4 className="mt-6 text-lg font-bold text-midnight">
                  {m.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {m.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
