import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { DesktopNav } from "@/components/layout/desktop-nav";
import { HeaderShell } from "@/components/layout/header-shell";
import { MobileNav } from "@/components/layout/mobile-nav";
import { cta, mailto } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <HeaderShell>
      {/* Transparent over the hero photo; solid white after scrolling */}
      <div className="border-b border-transparent bg-linear-to-b from-midnight-900/60 to-transparent transition-colors duration-300 group-data-[solid=true]/header:border-border/70 group-data-[solid=true]/header:bg-white/95 group-data-[solid=true]/header:bg-none group-data-[solid=true]/header:backdrop-blur">
        <Container className="flex h-18 items-center justify-between gap-6">
          <Logo preload adaptive className="h-11" />
          <DesktopNav />
          <div className="flex items-center gap-2">
            <a
              href={mailto(cta.subject, cta.template)}
              className={cn(
                buttonVariants({ size: "lg" }),
                "hidden h-11 rounded-full px-6 text-sm font-bold sm:inline-flex",
              )}
            >
              Bermitra dengan Kami
            </a>
            <MobileNav />
          </div>
        </Container>
      </div>
    </HeaderShell>
  );
}
