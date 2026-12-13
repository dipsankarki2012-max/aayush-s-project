import { act, cleanup, renderHook } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  CartProvider,
  cartShipping,
  cartSubtotal,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FEE,
  useCart,
} from "./cart";

const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(CartProvider, null, children);

describe("cart totals", () => {
  it("sums product prices by quantity", () => {
    expect(
      cartSubtotal([
        { id: "stoneware-mug", qty: 2 },
        { id: "serving-spoons", qty: 1 },
      ]),
    ).toBe(2270);
    expect(cartSubtotal([{ id: "missing-product", qty: 3 }])).toBe(0);
    expect(cartSubtotal([])).toBe(0);
  });

  it("free shipping threshold and fee", () => {
    expect(cartShipping(0)).toBe(0);
    expect(cartShipping(FREE_SHIPPING_THRESHOLD - 1)).toBe(SHIPPING_FEE);
    expect(cartShipping(FREE_SHIPPING_THRESHOLD)).toBe(0);
    expect(cartShipping(FREE_SHIPPING_THRESHOLD + 100)).toBe(0);
  });
});

describe("cart state", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(cleanup);

  it("adds, merges, updates and clears items", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.add("stoneware-mug", 2));
    expect(result.current.items).toEqual([{ id: "stoneware-mug", qty: 2 }]);
    expect(result.current.count).toBe(2);

    act(() => result.current.add("stoneware-mug"));
    expect(result.current.items).toEqual([{ id: "stoneware-mug", qty: 3 }]);

    act(() => result.current.setQty("stoneware-mug", 5));
    expect(result.current.items).toEqual([{ id: "stoneware-mug", qty: 5 }]);

    act(() => result.current.setQty("stoneware-mug", 0));
    expect(result.current.items).toEqual([]);
    expect(result.current.count).toBe(0);
  });

  it("persists the cart in local storage", () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    act(() => result.current.add("brass-kadhai", 1));
    expect(window.localStorage.getItem("bhada-pasal:cart")).toBe(
      JSON.stringify([{ id: "brass-kadhai", qty: 1 }]),
    );
  });
});
