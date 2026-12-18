"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown01Icon, Menu01Icon } from "@hugeicons/core-free-icons";

import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Icon } from "@/components/shared/icon";
import { Logo } from "@/components/shared/logo";
import { cta, mailto, navItems, products, programs } from "@/lib/content";
import { getSubprograms, programHref, subprogramHref } from "@/lib/programs";
import { productHref, productsInCategory } from "@/lib/products";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [programOpen, setProgramOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            className="lg:hidden group-data-[solid=false]/header:text-white group-data-[solid=false]/header:hover:bg-white/15 group-data-[solid=false]/header:hover:text-white"
            aria-label="Buka menu"
          />
        }
      >
        <Icon icon={Menu01Icon} className="size-6" />
      </SheetTrigger>
      <SheetContent side="right" className="w-[85%] bg-ivory sm:max-w-sm">
        <SheetHeader className="p-6">
          <SheetTitle className="sr-only">Menu navigasi</SheetTitle>
          <Logo />
        </SheetHeader>
        <nav className="flex flex-col overflow-y-auto px-6">
          {navItems.map((item) =>
            item.href === "/program" ? (
              <div key={item.href} className="border-b border-border">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    onClick={close}
                    className="flex-1 py-4 text-lg font-semibold text-midnight hover:text-terracotta"
                  >
                    {item.label}
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon-lg"
                    aria-expanded={programOpen}
                    aria-controls="mobile-program-menu"
                    aria-label={
                      programOpen
                        ? "Tutup submenu program"
                        : "Buka submenu program"
                    }
                    onClick={() => setProgramOpen((v) => !v)}
                  >
                    <Icon
                      icon={ArrowDown01Icon}
                      className={cn(
                        "size-5 transition-transform",
                        programOpen && "rotate-180",
                      )}
                    />
                  </Button>
                </div>
                {programOpen && (
                  <ul id="mobile-program-menu" className="space-y-1 pb-4">
                    {programs.items.map((program) => (
                      <li key={program.slug}>
                        <Link
                          href={programHref(program)}
                          onClick={close}
                          className="flex items-center gap-3 rounded-lg px-2 py-2 font-semibold text-midnight hover:bg-moss-50"
                        >
                          <span className="inline-flex size-8 items-center justify-center rounded-full bg-terracotta-50 text-terracotta">
                            <Icon icon={program.icon} className="size-4" />
                          </span>
                          {program.category}
                        </Link>
                        {getSubprograms(program).length > 0 && (
                          <ul className="mt-1 mb-2 ml-6 border-l border-border pl-5">
                            {getSubprograms(program).map((sub) => (
                              <li key={sub.slug}>
                                <Link
                                  href={subprogramHref(program, sub)}
                                  onClick={close}
                                  className="block py-1.5 text-sm text-midnight/75 hover:text-terracotta"
                                >
                                  {sub.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : item.href === "/produk" ? (
              <div key={item.href} className="border-b border-border">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    onClick={close}
                    className="flex-1 py-4 text-lg font-semibold text-midnight hover:text-terracotta"
                  >
                    {item.label}
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon-lg"
                    aria-expanded={productOpen}
                    aria-controls="mobile-product-menu"
                    aria-label={
                      productOpen
                        ? "Tutup submenu produk"
                        : "Buka submenu produk"
                    }
                    onClick={() => setProductOpen((v) => !v)}
                  >
                    <Icon
                      icon={ArrowDown01Icon}
                      className={cn(
                        "size-5 transition-transform",
                        productOpen && "rotate-180",
                      )}
                    />
                  </Button>
                </div>
                {productOpen && (
                  <ul id="mobile-product-menu" className="space-y-1 pb-4">
                    {products.categories.map((category) => (
                      <li key={category.slug}>
                        <Link
                          href={`/produk#${category.slug}`}
                          onClick={close}
                          className="flex items-center gap-3 rounded-lg px-2 py-2 font-semibold text-midnight hover:bg-moss-50"
                        >
                          <span className="inline-flex size-8 items-center justify-center rounded-full bg-terracotta-50 text-terracotta">
                            <Icon icon={category.icon} className="size-4" />
                          </span>
                          {category.name}
                        </Link>
                        <ul className="mt-1 mb-2 ml-6 border-l border-border pl-5">
                          {productsInCategory(category.slug).map((p) => (
                            <li key={p.name}>
                              <Link
                                href={productHref(p)}
                                onClick={close}
                                className="block py-1.5 text-sm text-midnight/75 hover:text-terracotta"
                              >
                                {p.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                className="border-b border-border py-4 text-lg font-semibold text-midnight hover:text-terracotta"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <Separator className="my-2 opacity-0" />
        <div className="px-6">
          <a
            href={mailto(cta.subject, cta.template)}
            onClick={() => setOpen(false)}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full rounded-full text-base",
            )}
          >
            Bermitra dengan Kami
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
