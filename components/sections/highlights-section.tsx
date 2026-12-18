import { IconBadge } from "@/components/shared/icon";
import { highlights } from "@/lib/content";

/** Key figures as a liquid-glass bar sitting on the hero photo. */
export function HighlightsSection() {
  return (
    <section
      aria-label="Sekilas NEST"
      className="glass-dark mt-12 grid grid-cols-2 overflow-hidden rounded-2xl text-white sm:mt-16 lg:grid-cols-4"
    >
      {highlights.map((item) => (
        <div
          key={item.label}
          className="border-white/15 p-4 odd:border-r sm:p-7 [&:nth-child(-n+2)]:border-b lg:not-last:border-r lg:[&:nth-child(-n+2)]:border-b-0"
        >
          <div className="flex items-center justify-between">
            <p className="text-4xl font-extrabold tracking-tight text-terracotta-50 sm:text-5xl">
              {item.value}
            </p>
            <IconBadge
              icon={item.icon}
              tone="glass"
              className="hidden sm:inline-flex"
            />
          </div>
          <p className="mt-2 text-sm font-bold sm:mt-3 sm:text-base">
            {item.label}
          </p>
          <p className="mt-1 text-xs text-white/75 sm:text-sm">{item.detail}</p>
        </div>
      ))}
    </section>
  );
}
