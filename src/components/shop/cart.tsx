import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { getProduct } from "./products";

const STORAGE_KEY = "bhada-pasal:cart";

export interface CartItem {
  id: string;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((entry) => {
      if (!entry || typeof entry !== "object") return [];
      const record = entry as Record<string, unknown>;
      const id = typeof record["id"] === "string" ? record["id"] : null;
      const qty = typeof record["qty"] === "number" ? record["qty"] : 0;
      if (!id || !getProduct(id) || qty < 1) return [];
      return [{ id, qty: Math.min(99, Math.round(qty)) }];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setItems(readCart());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be unavailable in private mode; the cart still works in memory.
    }
  }, [items, ready]);

  const add = useCallback((id: string, qty = 1) => {
    if (!getProduct(id)) return;
    setItems((current) => {
      const existing = current.find((item) => item.id === id);
      if (existing) {
        return current.map((item) =>
          item.id === id ? { id, qty: Math.min(99, item.qty + Math.max(1, qty)) } : item,
        );
      }
      return [...current, { id, qty: Math.min(99, Math.max(1, qty)) }];
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((current) => {
      if (qty < 1) return current.filter((item) => item.id !== id);
      return current.map((item) =>
        item.id === id ? { id, qty: Math.min(99, Math.round(qty)) } : item,
      );
    });
  }, []);

  const remove = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((total, item) => total + item.qty, 0);
    return { items, count, add, setQty, remove, clear };
  }, [items, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}

export function cartSubtotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    const product = getProduct(item.id);
    return total + (product ? product.price * item.qty : 0);
  }, 0);
}

export const FREE_SHIPPING_THRESHOLD = 2999;
export const SHIPPING_FEE = 149;

export function cartShipping(subtotal: number): number {
  if (subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return SHIPPING_FEE;
}
