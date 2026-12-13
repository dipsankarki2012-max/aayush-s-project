import { describe, expect, it } from "vitest";
import { Channel, EJ, JAR_R, layout, sceneIndex, WheelGesture } from "./motion";

describe("Bhada Pasal scene rules", () => {
  it("keeps scene navigation within the four states", () => {
    expect(sceneIndex(-1)).toBe(0);
    expect(sceneIndex(4)).toBe(3);
  });
  it("requires a wheel accumulation beyond 24 pixels", () => {
    const wheel = new WheelGesture();
    expect(wheel.push(12, 0)).toBe(0);
    expect(wheel.push(12, 20)).toBe(0);
    expect(wheel.push(1, 40)).toBe(1);
  });
  it("ignores wheel input for 1000 milliseconds rather than queuing it", () => {
    const wheel = new WheelGesture();
    expect(wheel.push(30, 0)).toBe(1);
    expect(wheel.push(60, 999)).toBe(0);
    expect(wheel.push(100, 1000)).toBe(1);
  });
  it("does not treat a long wheel inertia tail as another gesture", () => {
    const wheel = new WheelGesture();
    expect(wheel.push(30, 0)).toBe(1);
    for (let t = 100; t <= 1500; t += 100) expect(wheel.push(20, t)).toBe(0);
    expect(wheel.push(30, 1800)).toBe(1);
  });
  it("anchors the desktop product to the hero counter and final pedestal", () => {
    const l = layout(1440, 900, 60);
    expect(l.keys[0]).toEqual([720, 490, 290]);
    expect(l.keys[3]).toEqual([720, 697, 183]);
  });
  it("caps the portrait hero product at 48 percent of the viewport", () => {
    const l = layout(320, 568, 40);
    expect(l.keys[0]?.[2]).toBe(153.6);
  });
  it("keeps the portrait ingredients product below every label", () => {
    const l = layout(320, 568, 40),
      product = l.keys[1];
    if (!product) throw new Error("Missing ingredients key");
    const lowest = Math.max(
      ...l.chips.map((p) => (p[1] ?? 0) + l.chip / 2 + 0.2 * l.chip + 1.2 * l.cn + 4 + 1.3 * l.cs),
    );
    expect(product[1] - product[2] * JAR_R).toBeGreaterThanOrEqual(lowest + 10 - 1e-9);
  });
  it("always centres the benefits product at 63 percent along the pedestal", () => {
    for (const [w = 0, h = 0] of [
      [1440, 900],
      [390, 844],
    ]) {
      const l = layout(w, h, 50);
      expect(l.keys[2]?.[0]).toBeCloseTo(l.hx + 0.63 * l.hw);
    }
  });
  it("finishes a product tween in 1150 milliseconds and interrupts from its live value", () => {
    const c = new Channel(0);
    c.move(100, 0, 1150, EJ);
    const live = c.tick(400);
    expect(live).toBeGreaterThan(0);
    expect(live).toBeLessThan(100);
    c.move(200, 400, 1150, EJ);
    expect(c.tick(400)).toBe(live);
    expect(c.tick(1550)).toBe(200);
  });
});
