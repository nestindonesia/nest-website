import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/shared/container";
import { Icon, IconBadge } from "@/components/shared/icon";
import { products } from "@/lib/content";
import { productSlug, productsInCategory } from "@/lib/products";
import { cn } from "@/lib/utils";

type Item = (typeof products.items)[number];

function ProductCard({ item }: { item: Item }) {
  return (
    <li
      id={productSlug(item)}
      className="group flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Placeholder visual until real product photos are available */}
      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-linear-to-br from-ivory-50 via-ivory to-terracotta-100">
        {/* Soft studio light and a floor shadow, like a product shot */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/0.95),transparent_55%)]" />
        <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_120%,transparent_0,transparent_22px,var(--color-terracotta)_23px,transparent_24px)] opacity-[0.06]" />
        <div className="absolute bottom-[22%] h-4 w-1/2 rounded-full bg-midnight/10 blur-md transition-all duration-500 group-hover:w-2/5 group-hover:bg-midnight/15" />
        <Icon
          icon={item.icon}
          strokeWidth={1.25}
          className="relative size-24 text-terracotta-600 transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-110"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-muted-foreground shadow-sm ring-1 ring-border">
          Foto menyusul
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-midnight">{item.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>
        <Badge
          variant="outline"
          className="mt-4 h-7 w-fit rounded-full border-moss/30 bg-moss-50 px-3 text-xs text-moss-700"
        >
          Segera hadir
        </Badge>
      </div>
    </li>
  );
}

export function ProductCatalog() {
  return (
    <>
      {products.categories.map((category, i) => {
        const items = productsInCategory(category.slug);
        return (
          <section
            key={category.slug}
            id={category.slug}
            className={cn(
              "py-20 sm:py-24",
              i % 2 === 1 ? "bg-ivory" : "bg-white",
            )}
          >
            <Container>
              <div className="flex items-start gap-5">
                <IconBadge icon={category.icon} tone="terracotta" size="lg" />
                <div>
                  <h2 className="text-3xl font-extrabold tracking-tight text-midnight sm:text-4xl">
                    {category.name}
                  </h2>
                  <p className="mt-2 max-w-2xl text-lg text-midnight/75">
                    {category.description}
                  </p>
                </div>
              </div>
              <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((item) => (
                  <ProductCard key={item.name} item={item} />
                ))}
              </ul>
            </Container>
          </section>
        );
      })}
    </>
  );
}
