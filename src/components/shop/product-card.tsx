import { Link } from "@tanstack/react-router";
import { Plus, Star } from "lucide-react";
import { toast } from "sonner";

import { useCart } from "./cart";
import { formatNpr, type Product } from "./products";
import { UtensilArt } from "./utensil-art";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  return (
    <article className="group flex flex-col">
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="relative block overflow-hidden rounded-2xl border border-border/70 bg-benefits-background/30"
        aria-label={`View ${product.name}`}
      >
        <UtensilArt
          kind={product.art}
          tone={product.tone}
          className="aspect-square w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-foreground px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-background">
            {product.badge}
          </span>
        ) : null}
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {product.category}
        </p>
        <div className="mt-1 flex items-start justify-between gap-3">
          <Link
            to="/product/$id"
            params={{ id: product.id }}
            className="font-display text-lg leading-snug text-foreground transition-colors hover:text-primary"
          >
            {product.name}
          </Link>
          <button
            type="button"
            onClick={() => {
              add(product.id);
              toast.success(`${product.name} added to cart`);
            }}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Star className="size-3.5 fill-primary text-primary" aria-hidden="true" />
          <span className="font-medium text-foreground">{product.rating.toFixed(1)}</span>
          <span>({product.reviews})</span>
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-sm font-semibold text-foreground">{formatNpr(product.price)}</span>
          {product.compareAt ? (
            <span className="text-xs text-muted-foreground line-through">
              {formatNpr(product.compareAt)}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
