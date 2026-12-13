import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Package, Truck } from "lucide-react";
import { useEffect, useState } from "react";

import { deliveryWindow, readOrder, type Order } from "@/components/shop/orders";
import { formatNpr } from "@/components/shop/products";
import { PageHeader, ShopShell } from "@/components/shop/shop-shell";
import { UtensilArt } from "@/components/shop/utensil-art";

export const Route = createFileRoute("/order/$id")({
  head: () => ({
    meta: [{ title: "Order confirmed — Bhada Pasal" }],
  }),
  component: OrderPage,
});

const paymentLabels: Record<string, string> = {
  cod: "Cash on delivery",
  esewa: "eSewa",
  khalti: "Khalti",
};

function OrderPage() {
  const { id } = Route.useParams();
  const [order, setOrder] = useState<Order | undefined>(undefined);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setOrder(readOrder(id));
    setLoaded(true);
  }, [id]);

  return (
    <ShopShell>
      <PageHeader
        eyebrow="Order confirmed"
        title={order ? "Thank you — your order is in." : "Order received."}
        description={
          order
            ? "We’ve saved your order on this device. Our team will call to confirm before it leaves the store."
            : "We couldn’t find the full details for this order on this device, but the confirmation is below."
        }
      />

      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border/70 bg-benefits-background/30 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-foreground text-background">
                <Check className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Order number
                </p>
                <p className="font-display text-2xl">{order?.id ?? id}</p>
              </div>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-foreground px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              <Package className="size-4" aria-hidden="true" />
              Continue shopping
            </Link>
          </div>

          {order ? (
            <>
              <div className="mt-6 grid gap-4 border-t border-border/70 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Estimated delivery
                  </p>
                  <p className="mt-1 text-sm font-medium">{deliveryWindow(order.placedAt)}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Payment
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    {paymentLabels[order.payment] ?? order.payment}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Total</p>
                  <p className="mt-1 text-sm font-medium">{formatNpr(order.total)}</p>
                </div>
              </div>

              <div className="mt-8 grid gap-8 md:grid-cols-[1.3fr_1fr]">
                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Items
                  </h2>
                  <ul className="mt-4 space-y-4">
                    {order.items.map((item) => (
                      <li key={item.id} className="flex items-center gap-3">
                        <div className="relative shrink-0 overflow-hidden rounded-lg border border-border/60">
                          <UtensilArt kind={item.art} tone={item.tone} className="size-14" />
                          <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-foreground text-[10px] font-semibold text-background">
                            {item.qty}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {item.category} · {formatNpr(item.price)} each
                          </p>
                        </div>
                        <p className="text-sm font-semibold">{formatNpr(item.price * item.qty)}</p>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-6 space-y-2 border-t border-border/70 pt-4 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Subtotal</dt>
                      <dd>{formatNpr(order.subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Delivery</dt>
                      <dd>{order.shipping === 0 ? "Free" : formatNpr(order.shipping)}</dd>
                    </div>
                    <div className="flex justify-between border-t border-border/70 pt-2 text-base font-semibold">
                      <dt>Total</dt>
                      <dd className="font-display text-xl">{formatNpr(order.total)}</dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Delivering to
                  </h2>
                  <div className="mt-4 rounded-2xl bg-background/70 p-4 text-sm leading-relaxed">
                    <p className="font-medium">{order.customer.fullName}</p>
                    <p className="text-muted-foreground">{order.customer.address}</p>
                    <p className="text-muted-foreground">
                      {order.customer.city}
                      {order.customer.pincode ? ` – ${order.customer.pincode}` : ""}
                    </p>
                    <p className="mt-2 text-muted-foreground">{order.customer.phone}</p>
                    {order.customer.email ? (
                      <p className="text-muted-foreground">{order.customer.email}</p>
                    ) : null}
                    {order.customer.notes ? (
                      <p className="mt-2 border-t border-border/60 pt-2 text-xs text-muted-foreground">
                        Note: {order.customer.notes}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-4 flex items-start gap-2 rounded-2xl bg-background/70 p-4 text-[11px] leading-snug text-muted-foreground">
                    <Truck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>
                      This is a demo storefront. No payment was taken and this order is stored only
                      in your browser.
                    </span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <p className="mt-6 text-sm text-muted-foreground">
              {loaded
                ? "Order details are not available on this device."
                : "Loading order details…"}
            </p>
          )}
        </div>
      </div>
    </ShopShell>
  );
}
