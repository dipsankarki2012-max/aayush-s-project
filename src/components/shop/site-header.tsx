import { Link } from "@tanstack/react-router";
import { LogOut, Menu, ShoppingBag, Store, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { useAuth } from "./auth";
import { useCart } from "./cart";

const links = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "Our story" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out.");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2.5" aria-label="Bhada Pasal home">
          <span className="grid size-9 place-items-center rounded-full border border-border bg-benefits-background text-foreground transition-colors group-hover:border-primary">
            <Store className="size-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg tracking-tight text-foreground">Bhada Pasal</span>
            <span className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              Kitchenware
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-sm text-foreground" }}
              activeOptions={{ exact: link.to === "/" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <div className="hidden items-center gap-2 md:flex">
              <span className="max-w-[10rem] truncate text-sm text-muted-foreground" title={user.name}>
                {user.name}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-benefits-background/60"
              >
                <LogOut className="size-4" aria-hidden="true" />
                Log out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden h-10 items-center gap-2 rounded-full border border-border px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-benefits-background/60 md:inline-flex"
            >
              <UserRound className="size-4" aria-hidden="true" />
              Log in
            </Link>
          )}
          <Link
            to="/cart"
            className="relative inline-flex h-10 items-center gap-2 rounded-full border border-border px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-benefits-background/60"
            aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
          >
            <ShoppingBag className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 ? (
              <span className="grid min-w-5 place-items-center rounded-full bg-foreground px-1.5 py-0.5 text-[11px] font-semibold leading-none text-background">
                {count}
              </span>
            ) : null}
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[82vw] max-w-xs bg-background">
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">Bhada Pasal</SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col" aria-label="Mobile navigation">
                {links.map((link) => (
                  <SheetClose asChild key={link.to}>
                    <Link
                      to={link.to}
                      className="border-b border-border/60 py-4 text-lg font-medium text-foreground"
                      activeProps={{
                        className:
                          "border-b border-border/60 py-4 text-lg font-medium text-primary",
                      }}
                      activeOptions={{ exact: link.to === "/" }}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
                {user ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="border-b border-border/60 py-4 text-left text-lg font-medium text-foreground"
                  >
                    Log out ({user.name})
                  </button>
                ) : (
                  <SheetClose asChild>
                    <Link to="/login" className="border-b border-border/60 py-4 text-lg font-medium text-foreground">
                      Log in
                    </Link>
                  </SheetClose>
                )}
              </nav>
              <SheetClose asChild>
                <Link
                  to="/shop"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
                >
                  Browse the collection
                </Link>
              </SheetClose>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
