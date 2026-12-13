import type { ArtKind, Category, Tone } from "./products";

export interface OrderLine {
  id: string;
  name: string;
  category: Category;
  qty: number;
  price: number;
  art: ArtKind;
  tone: Tone;
}

export interface OrderCustomer {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  notes: string;
}

export interface Order {
  id: string;
  placedAt: string;
  items: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
  customer: OrderCustomer;
  payment: string;
}

const ORDER_KEY = "bhada-pasal:last-order";

export function saveOrder(order: Order) {
  try {
    window.sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
  } catch {
    // Session storage may be unavailable; confirmation still renders from the URL.
  }
}

export function readOrder(id: string): Order | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const raw = window.sessionStorage.getItem(ORDER_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as Partial<Order>;
    if (parsed.id !== id || !Array.isArray(parsed.items)) return undefined;
    return parsed as Order;
  } catch {
    return undefined;
  }
}

export function newOrderId(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const salt = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `BP-${stamp}${salt}`;
}

export function deliveryWindow(placedAt: string): string {
  const start = new Date(placedAt);
  const end = new Date(start.getTime() + 4 * 24 * 60 * 60 * 1000);
  const format = (date: Date) =>
    date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return `${format(start)} – ${format(end)}`;
}
