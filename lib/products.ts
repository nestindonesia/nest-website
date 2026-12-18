import { products } from "@/lib/content";

export type ProductItem = (typeof products.items)[number];

/** URL-safe anchor for a product card, e.g. "Tote bag NEST" -> "tote-bag-nest". */
export function productSlug(item: ProductItem) {
  return item.name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const productHref = (item: ProductItem) =>
  `/produk#${productSlug(item)}`;

export function productsInCategory(categorySlug: string) {
  return products.items.filter((item) => item.category === categorySlug);
}
