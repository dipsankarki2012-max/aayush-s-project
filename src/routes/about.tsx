import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flame, HeartHandshake, Leaf, ShieldCheck } from "lucide-react";

import { PageHeader, ShopShell } from "@/components/shop/shop-shell";
import { UtensilArt } from "@/components/shop/utensil-art";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our story — Bhada Pasal" },
      {
        name: "description",
        content:
          "Bhada Pasal is a neighbourhood kitchenware store in Lalitpur, stocking honest cookware and everyday essentials.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    Icon: ShieldCheck,
    title: "Buy once, use for years",
    line: "We stock pieces we would keep in our own kitchens — solid materials, sensible design, no gimmicks.",
  },
  {
    Icon: Flame,
    title: "Made for real cooking",
    line: "Every pot, pan and tawa is chosen for how it performs on a daily Nepali stove, not a showroom shelf.",
  },
  {
    Icon: HeartHandshake,
    title: "Advice you can trust",
    line: "Tell us how you cook and we will point you to the right piece — never the most expensive one.",
  },
  {
    Icon: Leaf,
    title: "Fewer, better things",
    line: "Durable kitchenware means less waste. We help you repair, care for and keep what you already own.",
  },
];

function AboutPage() {
  return (
    <ShopShell>
      <PageHeader
        eyebrow="Our story"
        title="A small kitchenware shop with a long memory."
        description="Bhada Pasal began behind a counter in Jhamsikhel, selling the same pots and pans our families had used for decades. Today we still choose every piece the same way: will it cook well, and will it last?"
      >
        <div className="grid max-w-2xl grid-cols-3 gap-4">
          {[
            ["2019", "Doors opened"],
            ["2,400+", "Happy kitchens"],
            ["48 hr", "Store to doorstep"],
          ].map(([stat, label]) => (
            <div key={label}>
              <p className="font-display text-2xl sm:text-3xl">{stat}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {label}
              </p>
            </div>
          ))}
        </div>
      </PageHeader>

      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="overflow-hidden rounded-3xl border border-border/70 bg-benefits-background/30 md:col-span-2">
            <UtensilArt kind="kadhai" tone="brass" className="h-full max-h-[420px] w-full" />
          </div>
          <div className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-3xl border border-border/70 bg-benefits-background/30">
              <UtensilArt kind="jars" tone="ceramic" className="h-48 w-full" />
            </div>
            <div className="overflow-hidden rounded-3xl border border-border/70 bg-benefits-background/30">
              <UtensilArt kind="board" tone="clay" className="h-48 w-full" />
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Why we do this
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
              Good cooking starts with tools you don’t have to think about.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              A kitchen should feel calm. The kadhai that heats evenly, the knife that still takes
              an edge, the jar that actually seals — these small reliabilities add up to better
              meals and easier evenings.
            </p>
            <p>
              We work with small workshops and trusted brands, then test each range ourselves. If a
              product does not survive a season of everyday cooking, it does not make it onto our
              shelves. That is the whole promise.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ Icon, title, line }) => (
            <div key={title}>
              <span className="grid size-10 place-items-center rounded-full border border-border bg-benefits-background/40">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{line}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-3xl bg-benefits-background/50 px-6 py-12 text-center sm:px-12">
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">
            Come by, or start browsing.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Find us on Jhamsikhel Road, or have something useful delivered to your kitchen this
            week.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
            >
              Shop the collection
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              Visit the store
            </Link>
          </div>
        </div>
      </div>
    </ShopShell>
  );
}
