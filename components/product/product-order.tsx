import { Mail01Icon, ShoppingBag01Icon } from "@hugeicons/core-free-icons";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Icon, IconBadge } from "@/components/shared/icon";
import { EmailFormat } from "@/components/shared/email-format";
import { mailto, products } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ProductOrder() {
  const { title, description, subject, template } = products.order;

  return (
    <section id="cara-memesan" className="py-20 sm:py-24">
      <Container>
        <div className="rounded-3xl bg-midnight p-8 text-white sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-5">
              <IconBadge icon={ShoppingBag01Icon} tone="terracotta" size="lg" />
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {title}
                </h2>
                <p className="mt-2 max-w-xl leading-relaxed text-white/80">
                  {description}
                </p>
              </div>
            </div>
            <a
              href={mailto(subject, template)}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 shrink-0 self-start rounded-full px-6 font-bold lg:self-auto",
              )}
            >
              <Icon icon={Mail01Icon} />
              Pesan lewat email
            </a>
          </div>

          <EmailFormat
            label="format pemesanan"
            subject={subject}
            template={template}
            className="mt-6 border-t border-white/15 pt-5"
          />
        </div>
      </Container>
    </section>
  );
}
