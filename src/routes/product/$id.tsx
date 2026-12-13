import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { useCart } from "@/components/shop/cart";
import { formatNpr, getProduct, getRelated } from "@/components/shop/products";
import { ProductCard } from "@/components/shop/product-card";
import { ShopShell } from "@/components/shop/shop-shell";
import { UtensilArt } from "@/components/shop/utensil-art";

export const Route = createFileRoute("/product/$id")({
  head: ({ params }) => {
    const product = getProduct(params.id);
    return {
      meta: [
        { title: product ? `${product.name} — Bhada Pasal` : "Product — Bhada Pasal" },
        {
          name: "description",
          content:
            product?.blurb ??
            "Browse kitchenware from Bhada Pasal — cookware, cutlery, storage and serveware.",
        },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useParams();
  const product = getProduct(id);
  const { add } = useCart();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <ShopShell>
        <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Not found
          </p>
          <h1 className="mt-3 font-display text-3xl">We couldn’t find that piece.</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            It may have sold out or moved shelves. Have a look at the rest of the collection.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to the shop
          </Link>
        </div>
      </ShopShell>
    );
  }

  const related = getRelated(product);

  return (
    <ShopShell>
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav
          className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop" className="transition-colors hover:text-foreground">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to="/shop"
            search={{ category: product.category }}
            className="transition-colors hover:text-foreground"
          >
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-benefits-background/30">
              <UtensilArt
                kind={product.art}
                tone={product.tone}
                className="aspect-square w-full"
                label={product.name}
              />
              {product.badge ? (
                <span className="absolute left-5 top-5 rounded-full bg-foreground px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-background">
                  {product.badge}
                </span>
              ) : null}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { Icon: Truck, title: "Fast delivery", line: "2–5 days across Nepal" },
                { Icon: RotateCcw, title: "Easy returns", line: "7-day return window" },
                { Icon: ShieldCheck, title: "Quality checked", line: "Inspected by hand" },
              ].map(({ Icon, title, line }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-border/70 px-3 py-3 text-center"
                >
                  <Icon className="mx-auto size-4 text-foreground" aria-hidden="true" />
                  <p className="mt-1.5 text-[11px] font-semibold text-foreground">{title}</p>
                  <p className="mt-0.5 text-[10px] leading-tight text-muted-foreground">{line}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              {product.category}
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Star className="size-4 fill-primary text-primary" aria-hidden="true" />
                <span className="font-medium">{product.rating.toFixed(1)}</span>
                <span className="text-muted-foreground">({product.reviews} reviews)</span>
              </span>
              <span className="text-muted-foreground">·</span>
              <span className="text-muted-foreground">{product.material}</span>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl">{formatNpr(product.price)}</span>
              {product.compareAt ? (
                <>
                  <span className="text-base text-muted-foreground line-through">
                    {formatNpr(product.compareAt)}
                  </span>
                  <span className="rounded-full bg-benefits-background px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-foreground">
                    Save {formatNpr(product.compareAt - product.price)}
                  </span>
                </>
              ) : null}
            </div>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-foreground/90">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-border/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center rounded-full border border-border">
                  <button
                    type="button"
                    onClick={() => setQty((value) => Math.max(1, value - 1))}
                    className="grid size-10 place-items-center rounded-full text-foreground transition-colors hover:bg-benefits-background disabled:opacity-40"
                    aria-label="Decrease quantity"
                    disabled={qty <= 1}
                  >
                    <Minus className="size-4" aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold" aria-live="polite">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((value) => Math.min(20, value + 1))}
                    className="grid size-10 place-items-center rounded-full text-foreground transition-colors hover:bg-benefits-background"
                    aria-label="Increase quantity"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">
                  {product.stock > 10 ? "In stock" : `Only ${product.stock} left`} · Ships in 1–2
                  days
                </p>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    add(product.id, qty);
                    toast.success(`${product.name} added to cart`);
                  }}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  <ShoppingBag className="size-4" aria-hidden="true" />
                  Add to cart
                </button>
                <button
                  type="button"
                  onClick={() => {
                    add(product.id, qty);
                    void navigate({ to: "/checkout" });
                  }}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-foreground px-6 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
                >
                  Buy now
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <p>Free delivery on orders over Rs. 2,999.</p>
              <p>Cash on delivery, eSewa and Khalti accepted.</p>
              <p>Questions about sizing? Visit our store or call +977 1 555 0148.</p>
            </div>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-20" aria-labelledby="related-heading">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Keep browsing
                </p>
                <h2 id="related-heading" className="mt-2 font-display text-3xl">
                  More in {product.category}
                </h2>
              </div>
              <Link
                to="/shop"
                search={{ category: product.category }}
                className="hidden text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline sm:inline"
              >
                View all
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </ShopShell>
  );
}
