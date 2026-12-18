"use client";

import Link from "next/link";
import {
  createContext,
  useContext,
  useState,
  type ComponentProps,
} from "react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Icon } from "@/components/shared/icon";
import { navItems, products, programs } from "@/lib/content";
import { getSubprograms, programHref, subprogramHref } from "@/lib/programs";
import { productHref, productsInCategory } from "@/lib/products";
import { cn } from "@/lib/utils";

const itemClass =
  "inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold text-midnight transition-colors hover:bg-moss-50 hover:text-moss-700 group-data-[solid=false]/header:text-white group-data-[solid=false]/header:hover:bg-white/15 group-data-[solid=false]/header:hover:text-white";

// Close the open dropdown when one of its links is followed.
const CloseMenuContext = createContext<() => void>(() => {});

/**
 * Plain next/link for menu entries. Base UI's NavigationMenu.Link stops Next.js
 * from scrolling to a #hash target after client navigation, so links like
 * /produk#enamel-pin are rendered as ordinary Links that close the menu.
 */
function MenuLink({
  className,
  onClick,
  ...props
}: ComponentProps<typeof Link>) {
  const closeMenu = useContext(CloseMenuContext);
  return (
    <Link
      {...props}
      onClick={(event) => {
        onClick?.(event);
        closeMenu();
      }}
      className={cn(
        "flex items-center gap-2 rounded-lg p-2 text-sm transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    />
  );
}

export function DesktopNav() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <CloseMenuContext.Provider value={() => setValue(null)}>
      <NavigationMenu
        aria-label="Navigasi utama"
        align="center"
        className="hidden lg:flex"
        value={value}
        onValueChange={(next) => setValue(next as string | null)}
      >
        <NavigationMenuList className="gap-1">
          {navItems.map((item) =>
            item.href === "/program" || item.href === "/produk" ? (
              <NavigationMenuItem key={item.href} value={item.href}>
                <NavigationMenuTrigger
                  className={`${itemClass} bg-transparent data-popup-open:bg-moss-50 data-popup-open:text-moss-700 group-data-[solid=false]/header:bg-transparent! group-data-[solid=false]/header:text-white! group-data-[solid=false]/header:hover:bg-white/15! group-data-[solid=false]/header:data-popup-open:bg-white/15!`}
                >
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="p-0">
                  {item.href === "/program" ? <ProgramMenu /> : <ProductMenu />}
                </NavigationMenuContent>
              </NavigationMenuItem>
            ) : (
              <NavigationMenuItem key={item.href}>
                <MenuLink href={item.href} className={itemClass}>
                  {item.label}
                </MenuLink>
              </NavigationMenuItem>
            ),
          )}
        </NavigationMenuList>
      </NavigationMenu>
    </CloseMenuContext.Provider>
  );
}

function ProgramMenu() {
  return (
    <div className="w-[680px]">
      <ul className="grid grid-cols-2 gap-1 p-3">
        {programs.items.map((program) => {
          const subs = getSubprograms(program);
          return (
            <li key={program.slug} className="rounded-xl p-1">
              <MenuLink
                href={programHref(program)}
                className="flex items-start gap-3 rounded-xl p-3 hover:bg-moss-50"
              >
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-terracotta-50 text-terracotta">
                  <Icon icon={program.icon} />
                </span>
                <span className="flex flex-col">
                  <span className="font-bold text-midnight">
                    {program.category}
                  </span>
                  <span className="text-xs leading-snug text-muted-foreground">
                    {program.title}
                  </span>
                </span>
              </MenuLink>
              {subs.length > 0 && (
                <ul className="mt-1 ml-[3.75rem] space-y-0.5 border-l border-border pl-3">
                  {subs.map((sub) => (
                    <li key={sub.slug}>
                      <MenuLink
                        href={subprogramHref(program, sub)}
                        className="rounded-md px-2 py-1.5 text-xs font-medium text-midnight/80 hover:bg-moss-50 hover:text-moss-700"
                      >
                        {sub.name}
                      </MenuLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between border-t border-border bg-ivory px-6 py-4">
        <p className="text-sm text-muted-foreground">
          Lima kategori program NEST Indonesia
        </p>
        <MenuLink
          href="/program"
          className="gap-2 text-sm font-bold text-terracotta hover:bg-transparent hover:text-terracotta-600"
        >
          Lihat semua program
          <Icon icon={ArrowRight01Icon} className="size-4" />
        </MenuLink>
      </div>
    </div>
  );
}
function ProductMenu() {
  return (
    <div className="w-[720px]">
      <ul className="grid grid-cols-3 gap-1 p-3">
        {products.categories.map((category) => (
          <li key={category.slug} className="p-1">
            <MenuLink
              href={`/produk#${category.slug}`}
              className="flex items-start gap-3 rounded-xl p-3 hover:bg-moss-50"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-terracotta-50 text-terracotta">
                <Icon icon={category.icon} />
              </span>
              <span className="flex flex-col">
                <span className="font-bold text-midnight">{category.name}</span>
                <span className="text-xs leading-snug text-muted-foreground">
                  {category.description}
                </span>
              </span>
            </MenuLink>
            <ul className="mt-1 ml-[3.75rem] space-y-0.5 border-l border-border pl-3">
              {productsInCategory(category.slug).map((item) => (
                <li key={item.name}>
                  <MenuLink
                    href={productHref(item)}
                    className="rounded-md px-2 py-1.5 text-xs font-medium text-midnight/80 hover:bg-moss-50 hover:text-moss-700"
                  >
                    {item.name}
                  </MenuLink>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-4 border-t border-border bg-moss-50 px-6 py-4">
        <p className="text-xs leading-snug text-moss-700">
          Keuntungan penjualan mendanai riset NEST di situs penting.
        </p>
        <MenuLink
          href="/produk"
          className="shrink-0 gap-2 text-sm font-bold text-terracotta hover:bg-transparent hover:text-terracotta-600"
        >
          Lihat semua produk
          <Icon icon={ArrowRight01Icon} className="size-4" />
        </MenuLink>
      </div>
    </div>
  );
}
