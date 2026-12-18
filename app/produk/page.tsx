import { ShoppingBag01Icon } from "@hugeicons/core-free-icons";
import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProductCatalog } from "@/components/product/product-catalog";
import { ProductImpact } from "@/components/product/product-impact";
import { ProductOrder } from "@/components/product/product-order";
import { PageHero } from "@/components/program/page-hero";
import { products } from "@/lib/content";

export const metadata: Metadata = {
  title: "Produk — NEST Indonesia",
  description: products.intro,
};

export default function ProductsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Beranda", href: "/" }, { label: "Produk" }]}
          eyebrow="Belanja untuk riset"
          title={products.title}
          description={products.intro}
          image={products.image}
          imageAlt={products.imageAlt}
          icon={ShoppingBag01Icon}
        />
        <ProductImpact />
        <ProductCatalog />
        <ProductOrder />
      </main>
      <SiteFooter />
    </>
  );
}
