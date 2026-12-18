import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { Separator } from "@/components/ui/separator";
import { Icon } from "@/components/shared/icon";
import {
  Location01Icon,
  Mail01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { contact, navItems, whatsapp } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-midnight-900 text-white/70">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <Logo color="light" className="h-14" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            Inisiatif konservasi dan lingkungan yang berakar di Indonesia —
            menghubungkan riset biodiversitas, teknologi lapangan, dan
            kemitraan.
          </p>
          <p className="mt-6 text-xl font-bold tracking-tight text-ivory">
            Trust · Balance · Hope
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
            Jelajahi
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-terracotta">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
            Hubungi kami
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 break-all hover:text-terracotta"
              >
                <Icon icon={Mail01Icon} className="size-4" />
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={whatsapp("Halo NEST Indonesia,")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-terracotta"
              >
                <Icon icon={WhatsappIcon} className="size-4" />
                {contact.whatsapp.display}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <Icon icon={Location01Icon} className="size-4" />
              {contact.location}
            </li>
            {contact.socials.map((s) => (
              <li key={s.label}>
                {s.href ? (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-terracotta"
                  >
                    <Icon icon={s.icon} className="size-4" />
                    {s.label}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <Icon icon={s.icon} className="size-4" />
                    {s.label}: {s.handle}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Separator className="bg-white/10" />

      <Container className="flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 NEST Indonesia. Beyond Conservation.</p>
        <p>Biodiversity • Science • Technology • Collaboration</p>
      </Container>
    </footer>
  );
}
