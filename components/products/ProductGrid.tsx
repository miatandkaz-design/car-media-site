import Image from "next/image";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";
import { getCarModelName } from "@/lib/i18n/localized";
import { carModels } from "@/lib/data";
import {
  getProductBrandLabel,
  getProductCategoryLabel,
} from "@/lib/products/labels";
import type { Product } from "@/types/database";

type ProductGridProps = {
  products: Product[];
  locale: Locale;
  dict: Dictionary;
};

export function ProductGrid({ products, locale, dict }: ProductGridProps) {
  const ps = dict.productSearch;

  if (products.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border px-6 py-12 text-center text-sm text-muted">
        {ps.noResults}
      </p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} locale={locale} dict={dict} />
        </li>
      ))}
    </ul>
  );
}

function ProductCard({
  product,
  locale,
  dict,
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
}) {
  const ps = dict.productSearch;
  const car = product.car_slug
    ? carModels.find((c) => c.slug === product.car_slug)
    : undefined;
  const carLabel = car ? getCarModelName(car, locale) : ps.universalFit;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-shadow hover:shadow-lg hover:shadow-black/20">
      <a
        href={product.product_url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative aspect-[4/3] overflow-hidden bg-zinc-900"
      >
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-zinc-500">
            {ps.noImage}
          </div>
        )}
      </a>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap gap-1.5">
          {product.brand_slug && (
            <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-300">
              {getProductBrandLabel(product.brand_slug)}
            </span>
          )}
          {product.category_slug && (
            <span className="rounded bg-accent/15 px-2 py-0.5 text-[10px] font-medium text-accent">
              {getProductCategoryLabel(product.category_slug, locale)}
            </span>
          )}
        </div>

        <h2 className="line-clamp-3 text-sm font-semibold leading-snug text-foreground">
          <a
            href={product.product_url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            {product.title}
          </a>
        </h2>

        <p className="mt-auto text-[11px] text-muted">{carLabel}</p>

        <a
          href={product.product_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex text-xs font-semibold text-accent hover:underline"
        >
          {ps.viewProduct} →
        </a>
      </div>
    </article>
  );
}
