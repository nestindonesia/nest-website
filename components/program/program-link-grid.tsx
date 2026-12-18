import Link from "next/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

import { Icon, IconBadge } from "@/components/shared/icon";
import { Visual } from "@/components/shared/visual";

export type ProgramLink = {
  href: string;
  title: string;
  eyebrow?: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  icon: IconSvgElement;
};

/** Grid of image cards linking to category or sub-program pages. */
export function ProgramLinkGrid({ items }: { items: ProgramLink[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative aspect-16/10 overflow-hidden">
              <Visual
                src={item.image}
                alt={item.imageAlt}
                icon={item.icon}
                style={{ objectPosition: item.imagePosition }}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="relative flex flex-1 flex-col px-6 pt-12 pb-6">
              <IconBadge
                icon={item.icon}
                tone="terracotta"
                size="lg"
                className="absolute -top-7 left-6 shadow-lg ring-4 ring-white"
              />
              {item.eyebrow && (
                <p className="text-xs font-bold tracking-[0.15em] text-moss-700 uppercase">
                  {item.eyebrow}
                </p>
              )}
              <h3 className="mt-2 text-xl font-bold text-midnight">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-terracotta">
                Lihat detail
                <Icon
                  icon={ArrowRight01Icon}
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
