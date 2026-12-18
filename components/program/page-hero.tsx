import Link from "next/link";
import type { IconSvgElement } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { Container } from "@/components/shared/container";
import { Icon, IconBadge } from "@/components/shared/icon";
import { Visual } from "@/components/shared/visual";

type Crumb = { label: string; href?: string };

export function PageHero({
  crumbs,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imagePosition,
  icon,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  icon?: IconSvgElement;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-midnight-900 text-white">
      {/* On large screens the photo sits on the right so the title never covers the subject */}
      <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[62%]">
        <Visual
          src={image}
          alt={imageAlt}
          icon={icon}
          tone="dark"
          preload
          sizes="(min-width: 1024px) 62vw, 100vw"
          style={{ objectPosition: imagePosition }}
        />
        <div className="absolute inset-y-0 left-0 hidden w-2/5 bg-linear-to-r from-midnight-900 to-transparent lg:block" />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-midnight-900/90 via-midnight-900/60 to-midnight-900/20 lg:hidden" />

      <Container className="pt-38 pb-20 sm:pt-46 sm:pb-28">
        <nav aria-label="Breadcrumb">
          <ol className="glass inline-flex flex-wrap items-center gap-2 rounded-full px-4 py-1.5 text-sm text-white/75">
            {crumbs.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {i > 0 && <Icon icon={ArrowRight01Icon} className="size-4" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 flex items-start gap-5">
          {icon && (
            <IconBadge
              icon={icon}
              tone="terracotta"
              size="lg"
              className="mt-1 hidden sm:inline-flex"
            />
          )}
          <div>
            {eyebrow && (
              <p className="glass inline-flex rounded-full px-3.5 py-1 text-xs font-bold tracking-[0.2em] text-terracotta-50 uppercase">
                {eyebrow}
              </p>
            )}
            <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
              {description}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
