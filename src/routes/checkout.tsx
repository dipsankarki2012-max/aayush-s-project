import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, CreditCard, Landmark, Truck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { cartShipping, cartSubtotal, useCart } from "@/components/shop/cart";
import { newOrderId, saveOrder, type Order, type OrderLine } from "@/components/shop/orders";
import { formatNpr, getProduct } from "@/components/shop/products";
import { PageHeader, ShopShell } from "@/components/shop/shop-shell";
import { UtensilArt } from "@/components/shop/utensil-art";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Bhada Pasal" },
      {
        name: "description",
        content: "Complete your Bhada Pasal order with delivery and payment details.",
      },
    ],
  }),
  component: CheckoutPage,
});

interface CheckoutForm {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  notes: string;
}

const paymentOptions = [
  { id: "cod", label: "Cash on delivery", line: "Pay when your order arrives", Icon: Truck },
  { id: "esewa", label: "eSewa", line: "Pay from your eSewa wallet", Icon: CreditCard },
  { id: "khalti", label: "Khalti", line: "Pay from your Khalti wallet", Icon: Landmark },
];

const inputClass =
  "h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground";

function CheckoutPage() {
  const { items, clear } = useCart();
  const navigate = useNavigate();
  const [payment, setPayment] = useState("cod");
  const lines = items.flatMap((item) => {
    const product = getProduct(item.id);
    return product ? [{ ...item, product }] : [];
  });
  const subtotal = cartSubtotal(items);
  const shipping = cartShipping(subtotal);
  const total = subtotal + shipping;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutForm>({
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      pincode: "",
      notes: "",
    },
  });

  const onSubmit = handleSubmit((values) => {
    if (lines.length === 0) return;
    const orderLines: OrderLine[] = lines.map(({ product, qty }) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      qty,
      price: product.price,
      art: product.art,
      tone: product.tone,
    }));
    const order: Order = {
      id: newOrderId(),
      placedAt: new Date().toISOString(),
      items: orderLines,
      subtotal,
      shipping,
      total,
      customer: {
        fullName: values.fullName,
        phone: values.phone,
        email: values.email,
        address: values.address,
        city: values.city,
        pincode: values.pincode,
        notes: values.notes,
      },
      payment,
    };
    saveOrder(order);
    clear();
    toast.success("Order placed — thank you!");
    void navigate({ to: "/order/$id", params: { id: order.id } });
  });

  return (
    <ShopShell>
      <PageHeader
        eyebrow="Checkout"
        title="Where should we send it?"
        description="This is a front-end demo checkout — no payment is actually taken and your details stay on this device."
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {lines.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border px-6 py-16 text-center">
            <h2 className="font-display text-2xl">Your cart is empty</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Add a few pieces before heading to checkout.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
            >
              Shop the collection
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14"
          >
            <div className="space-y-8">
              <section aria-labelledby="delivery-heading">
                <div className="flex items-baseline justify-between">
                  <h2 id="delivery-heading" className="font-display text-2xl">
                    Delivery details
                  </h2>
                  <span className="text-xs text-muted-foreground">* required</span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-xs font-medium text-foreground">
                      Full name *
                    </span>
                    <input
                      {...register("fullName", {
                        required: "Please enter your name",
                        minLength: { value: 2, message: "Name is too short" },
                      })}
                      className={inputClass}
                      autoComplete="name"
                      placeholder="Sita Sharma"
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName ? (
                      <span className="mt-1 block text-xs text-destructive">
                        {errors.fullName.message}
                      </span>
                    ) : null}
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-foreground">
                      Phone *
                    </span>
                    <input
                      {...register("phone", {
                        required: "Please enter a phone number",
                        pattern: {
                          value: /^[+0-9][0-9 ()-]{6,15}$/,
                          message: "Enter a valid phone number",
                        },
                      })}
                      className={inputClass}
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="+977 98XXXXXXXX"
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone ? (
                      <span className="mt-1 block text-xs text-destructive">
                        {errors.phone.message}
                      </span>
                    ) : null}
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-foreground">
                      Email (optional)
                    </span>
                    <input
                      {...register("email", {
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email",
                        },
                      })}
                      className={inputClass}
                      autoComplete="email"
                      inputMode="email"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email ? (
                      <span className="mt-1 block text-xs text-destructive">
                        {errors.email.message}
                      </span>
                    ) : null}
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-xs font-medium text-foreground">
                      Street address *
                    </span>
                    <textarea
                      {...register("address", {
                        required: "Please enter your address",
                        minLength: { value: 8, message: "Add a little more detail" },
                      })}
                      className="min-h-24 w-full rounded-xl border border-border bg-background px-3.5 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground"
                      autoComplete="street-address"
                      placeholder="House no, street, area / landmark"
                      aria-invalid={Boolean(errors.address)}
                    />
                    {errors.address ? (
                      <span className="mt-1 block text-xs text-destructive">
                        {errors.address.message}
                      </span>
                    ) : null}
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-foreground">City *</span>
                    <input
                      {...register("city", { required: "Please enter your city" })}
                      className={inputClass}
                      autoComplete="address-level2"
                      placeholder="Lalitpur"
                      aria-invalid={Boolean(errors.city)}
                    />
                    {errors.city ? (
                      <span className="mt-1 block text-xs text-destructive">
                        {errors.city.message}
                      </span>
                    ) : null}
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-foreground">
                      Postal code (optional)
                    </span>
                    <input
                      {...register("pincode")}
                      className={inputClass}
                      autoComplete="postal-code"
                      inputMode="numeric"
                      placeholder="44700"
                    />
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-xs font-medium text-foreground">
                      Delivery notes (optional)
                    </span>
                    <textarea
                      {...register("notes")}
                      className="min-h-20 w-full rounded-xl border border-border bg-background px-3.5 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground"
                      placeholder="Landmark, preferred delivery time, gift note…"
                    />
                  </label>
                </div>
              </section>

              <section aria-labelledby="payment-heading">
                <h2 id="payment-heading" className="font-display text-2xl">
                  Payment
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {paymentOptions.map(({ id, label, line, Icon }) => {
                    const active = payment === id;
                    return (
                      <label
                        key={id}
                        className={
                          active
                            ? "flex cursor-pointer flex-col rounded-2xl border border-foreground bg-benefits-background/40 p-4"
                            : "flex cursor-pointer flex-col rounded-2xl border border-border p-4 transition-colors hover:border-foreground/50"
                        }
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={id}
                          checked={active}
                          onChange={() => setPayment(id)}
                          className="sr-only"
                        />
                        <Icon className="size-4" aria-hidden="true" />
                        <span className="mt-3 text-sm font-semibold">{label}</span>
                        <span className="mt-1 text-[11px] leading-snug text-muted-foreground">
                          {line}
                        </span>
                      </label>
                    );
                  })}
                </div>
                <p className="mt-3 text-[11px] text-muted-foreground">
                  Demo checkout: wallet payments are simulated and no money is transferred.
                </p>
              </section>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  to="/cart"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                  Back to cart
                </Link>
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-8 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Place order · {formatNpr(total)}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-3xl border border-border/70 bg-benefits-background/30 p-6">
                <h2 className="font-display text-2xl">Your order</h2>
                <ul className="mt-5 space-y-4">
                  {lines.map(({ id, qty, product }) => (
                    <li key={id} className="flex items-center gap-3">
                      <div className="relative shrink-0 overflow-hidden rounded-lg border border-border/60">
                        <UtensilArt kind={product.art} tone={product.tone} className="size-14" />
                        <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-foreground text-[10px] font-semibold text-background">
                          {qty}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatNpr(product.price)} each
                        </p>
                      </div>
                      <p className="text-sm font-semibold">{formatNpr(product.price * qty)}</p>
                    </li>
                  ))}
                </ul>

                <dl className="mt-6 space-y-3 border-t border-border/70 pt-5 text-sm">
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

                <div className="mt-5 flex items-start gap-2 rounded-2xl bg-background/70 p-3 text-[11px] leading-snug text-muted-foreground">
                  <Truck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>
                    Delivery in 2–5 working days across Nepal. We’ll call to confirm before
                    dispatch.
                  </span>
                </div>
              </div>
            </aside>
          </form>
        )}
      </div>
    </ShopShell>
  );
}
