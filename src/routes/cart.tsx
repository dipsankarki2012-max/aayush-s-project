import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import {
  cartShipping,
  cartSubtotal,
  FREE_SHIPPING_THRESHOLD,
  useCart,
} from "@/components/shop/cart";
import { formatNpr, getProduct } from "@/components/shop/products";
import { PageHeader, ShopShell } from "@/components/shop/shop-shell";
import { UtensilArt } from "@/components/shop/utensil-art";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your cart — Bhada Pasal" },
      {
        name: "description",
        content: "Review the kitchenware in your Bhada Pasal cart and continue to checkout.",
      },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, setQty, remove, clear } = useCart();
  const lines = items.flatMap((item) => {
    const product = getProduct(item.id);
    return product ? [{ ...item, product }] : [];
  });
  const subtotal = cartSubtotal(items);
  const shipping = cartShipping(subtotal);
  const total = subtotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <ShopShell>
      <PageHeader
        eyebrow="Your cart"
        title={lines.length > 0 ? "Almost ready for the kitchen." : "Your cart is empty."}
        description={
          lines.length > 0
            ? "Check the pieces you picked, adjust quantities, and head to checkout when you’re ready."
            : "Browse the collection and bring home something worth cooking with."
        }
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {lines.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border px-6 py-16 text-center">
            <UtensilArt kind="kadhai" tone="brass" plain className="h-40 w-40" />
            <h2 className="mt-6 font-display text-2xl">Nothing here yet</h2>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Start with an everyday hero like our brass kadhai, or explore the full collection.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
            >
              Shop the collection
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <section aria-labelledby="cart-items">
              <div className="flex items-center justify-between">
                <h2
                  id="cart-items"
                  className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground"
                >
                  {lines.length} {lines.length === 1 ? "item" : "items"}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    clear();
                    toast("Cart cleared");
                  }}
                  className="text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  Clear cart
                </button>
              </div>

              <ul className="mt-4 divide-y divide-border/70 border-y border-border/70">
                {lines.map(({ id, qty, product }) => (
                  <li key={id} className="flex gap-4 py-5">
                    <Link
                      to="/product/$id"
                      params={{ id }}
                      className="shrink-0 overflow-hidden rounded-xl border border-border/70 bg-benefits-background/30"
                    >
                      <UtensilArt
                        kind={product.art}
                        tone={product.tone}
                        className="size-24 sm:size-28"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                            {product.category}
                          </p>
                          <Link
                            to="/product/$id"
                            params={{ id }}
                            className="mt-1 block font-display text-lg leading-snug transition-colors hover:text-primary sm:text-xl"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-1 hidden text-xs text-muted-foreground sm:block">
                            {product.material}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            remove(id);
                            toast(`${product.name} removed`);
                          }}
                          className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                          aria-label={`Remove ${product.name}`}
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                        <div className="inline-flex items-center rounded-full border border-border">
                          <button
                            type="button"
                            onClick={() => setQty(id, qty - 1)}
                            className="grid size-9 place-items-center rounded-full transition-colors hover:bg-benefits-background"
                            aria-label={`Decrease quantity of ${product.name}`}
                          >
                            <Minus className="size-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium" aria-live="polite">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(id, qty + 1)}
                            className="grid size-9 place-items-center rounded-full transition-colors hover:bg-benefits-background"
                            aria-label={`Increase quantity of ${product.name}`}
                          >
                            <Plus className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold">{formatNpr(product.price * qty)}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatNpr(product.price)} each
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <Link
                to="/shop"
                className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                <ArrowRight className="size-4 rotate-180" aria-hidden="true" />
                Continue shopping
              </Link>
            </section>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-3xl border border-border/70 bg-benefits-background/30 p-6">
                <h2 className="font-display text-2xl">Order summary</h2>

                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">Subtotal</dt>
                    <dd className="font-medium">{formatNpr(subtotal)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">Delivery</dt>
                    <dd className="font-medium">{shipping === 0 ? "Free" : formatNpr(shipping)}</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-border/70 pt-3 text-base">
                    <dt className="font-semibold">Total</dt>
                    <dd className="font-display text-xl">{formatNpr(total)}</dd>
                  </div>
                </dl>

                {subtotal < FREE_SHIPPING_THRESHOLD ? (
                  <div className="mt-5 rounded-2xl bg-background/70 p-3">
                    <p className="text-xs text-muted-foreground">
                      Add{" "}
                      <span className="font-semibold text-foreground">{formatNpr(remaining)}</span>{" "}
                      more for free delivery.
                    </p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
                      <div
                        className="h-full rounded-full bg-foreground transition-all"
                        style={{
                          width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <p className="mt-5 rounded-2xl bg-background/70 p-3 text-xs text-muted-foreground">
                    Free delivery unlocked. Nice.
                  </p>
                )}

                <Link
                  to="/checkout"
                  className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Proceed to checkout
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <p className="mt-3 text-center text-[11px] text-muted-foreground">
                  Cash on delivery · eSewa · Khalti
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </ShopShell>
  );
}
