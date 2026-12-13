import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Store } from "lucide-react";

import { categories } from "./products";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/70 bg-benefits-background/50">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Bhada Pasal home">
            <span className="grid size-9 place-items-center rounded-full border border-border bg-background">
              <Store className="size-4" aria-hidden="true" />
            </span>
            <span className="font-display text-xl">Bhada Pasal</span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Honest kitchenware for everyday cooking — cook, serve and store with pieces made to
            last.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Shop
          </h2>
          <ul className="mt-4 space-y-2.5">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  to="/shop"
                  search={{ category }}
                  className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                >
                  {category}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/shop"
                search={{}}
                className="text-sm text-foreground/80 transition-colors hover:text-foreground"
              >
                All products
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Company
          </h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link
                to="/about"
                className="text-sm text-foreground/80 transition-colors hover:text-foreground"
              >
                Our story
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="text-sm text-foreground/80 transition-colors hover:text-foreground"
              >
                Contact us
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className="text-sm text-foreground/80 transition-colors hover:text-foreground"
              >
                Your cart
              </Link>
            </li>
            <li>
              <Link
                to="/checkout"
                className="text-sm text-foreground/80 transition-colors hover:text-foreground"
              >
                Checkout
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Visit the pasal
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-foreground/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>Jhamsikhel Road, Lalitpur 44700, Nepal</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0" aria-hidden="true" />
              <span>+977 1 555 0148</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0" aria-hidden="true" />
              <span>hello@bhadapasal.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Bhada Pasal. Cook well, live well.</p>
          <p>Cash on delivery · eSewa · Khalti</p>
        </div>
      </div>
    </footer>
  );
}
