import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { ProductCard } from "@/components/shop/product-card";
import { categories, products, type Category } from "@/components/shop/products";
import { PageHeader, ShopShell } from "@/components/shop/shop-shell";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

interface ShopSearch {
  category?: Category;
  q?: string;
}

const sortLabels: Record<SortKey, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  rating: "Top rated",
};

export const Route = createFileRoute("/shop/")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const rawCategory = typeof search["category"] === "string" ? search["category"] : "";
    const category = categories.find((item) => item === rawCategory);
    const q = typeof search["q"] === "string" ? search["q"] : "";
    return {
      ...(category ? { category } : {}),
      ...(q ? { q } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Shop — Bhada Pasal" },
      {
        name: "description",
        content:
          "Browse cookware, cutlery, storage and serveware from Bhada Pasal. Honest kitchen pieces, delivered across Nepal.",
      },
      { property: "og:title", content: "Shop — Bhada Pasal" },
      {
        property: "og:description",
        content: "Cookware, cutlery, storage and serveware for everyday cooking.",
      },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const [category, setCategory] = useState<Category | "All">(search.category ?? "All");
  const [term, setTerm] = useState(search.q ?? "");
  const [sort, setSort] = useState<SortKey>("featured");

  useEffect(() => {
    setCategory(search.category ?? "All");
  }, [search.category]);

  useEffect(() => {
    setTerm(search.q ?? "");
  }, [search.q]);

  const visible = useMemo(() => {
    const needle = term.trim().toLowerCase();
    const list = products.filter((product) => {
      const inCategory = category === "All" || product.category === category;
      const inSearch =
        !needle ||
        `${product.name} ${product.blurb} ${product.category} ${product.material}`
          .toLowerCase()
          .includes(needle);
      return inCategory && inSearch;
    });
    if (sort === "price-asc") return list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return list.sort((a, b) => b.price - a.price);
    if (sort === "rating") return list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, term, sort]);

  const options: (Category | "All")[] = ["All", ...categories];

  return (
    <ShopShell>
      <PageHeader
        eyebrow="The collection"
        title="Kitchenware that earns its place on your counter."
        description="Cookware, cutlery, storage and serveware chosen for daily use — sturdy, easy to care for, and honestly priced."
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-foreground" aria-hidden="true" />
            {products.length} products in store
          </span>
          <span>Free delivery over Rs. 2,999</span>
          <span>7-day easy returns</span>
        </div>
      </PageHeader>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="sticky top-16 z-30 -mx-4 border-b border-border/60 bg-background/95 px-4 py-4 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {options.map((option) => {
                const active = option === category;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setCategory(option)}
                    className={
                      active
                        ? "whitespace-nowrap rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
                        : "whitespace-nowrap rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                    }
                    aria-pressed={active}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label className="relative flex-1 sm:w-64">
                <span className="sr-only">Search products</span>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={term}
                  onChange={(event) => setTerm(event.target.value)}
                  placeholder="Search pots, knives, jars…"
                  className="h-10 w-full rounded-full border border-border bg-background pl-9 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground"
                />
              </label>
              <label className="relative">
                <span className="sr-only">Sort products</span>
                <SlidersHorizontal
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortKey)}
                  className="h-10 w-full appearance-none rounded-full border border-border bg-background pl-9 pr-8 text-sm text-foreground outline-none focus:border-foreground sm:w-52"
                >
                  {(Object.keys(sortLabels) as SortKey[]).map((key) => (
                    <option key={key} value={key}>
                      {sortLabels[key]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>

        <div className="py-10">
          <p className="mb-6 text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{visible.length}</span>{" "}
            {visible.length === 1 ? "product" : "products"}
            {category !== "All" ? ` in ${category}` : ""}
            {term ? ` matching “${term}”` : ""}
          </p>

          {visible.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-border px-6 py-20 text-center">
              <p className="font-display text-2xl">Nothing on this shelf yet.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try a different category or clear your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setTerm("");
                  setSort("featured");
                }}
                className="mt-6 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </ShopShell>
  );
}
