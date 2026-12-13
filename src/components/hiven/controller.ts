import { Channel, EJ, EP, EF, EY, INTRO, JAR_R, layout, sceneIndex, WheelGesture } from "./motion";

declare global {
  interface Window {
    bhada?: { go: (n: number, instant?: boolean) => void; readonly state: number };
  }
}

export function startStory(stage: HTMLElement) {
  const nav = stage.querySelector<HTMLElement>(".hiven-nav")!;
  const hero = stage.querySelector<HTMLElement>(".hero-layer")!;
  const heroFrame = stage.querySelector<HTMLElement>(".hero-frame")!;
  const word = stage.querySelector<HTMLElement>(".wordmark")!;
  const ingr = stage.querySelector<HTMLElement>(".ingredients-layer")!;
  const bene = stage.querySelector<HTMLElement>(".benefits-layer")!;
  const rows = stage.querySelector<HTMLElement>(".benefit-rows")!;
  const scene = stage.querySelector<HTMLElement>(".scene-layer")!;
  const cta = stage.querySelector<HTMLElement>(".hiven-cta")!;
  const jar = stage.querySelector<SVGSVGElement>(".pinned-jar")!;
  if (!nav || !hero || !heroFrame || !word || !ingr || !bene || !rows || !scene || !cta || !jar) {
    return () => {};
  }

  const chips = [...stage.querySelectorAll<HTMLElement>(".chip")];
  const reducedQuery = matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = reducedQuery.matches;
  let state = 0;
  let alive = true;
  let raf = 0;
  let vw = innerWidth;
  let vh = stage.clientHeight;
  let L = layout(vw, vh, nav.getBoundingClientRect().bottom);

  const channels = {
    x: new Channel(0),
    y: new Channel(0),
    w: new Channel(0),
    hero: new Channel(1),
    bene: new Channel(0),
    rows: new Channel(0),
    scene: new Channel(0),
    intro: new Channel(0),
  };

  const timers = new Set<ReturnType<typeof setTimeout>>();
  const later = (fn: () => void, delay: number) => {
    const id = setTimeout(() => {
      timers.delete(id);
      if (alive) fn();
    }, delay);
    timers.add(id);
  };
  const clearTimers = () => {
    timers.forEach(clearTimeout);
    timers.clear();
  };

  function measure() {
    vw = innerWidth;
    vh = stage.clientHeight;
    const c = Math.min(vw / 1440, vh / 900);
    nav?.style.setProperty("--nav-y", `${28 * c}px`);
    nav?.style.setProperty("--nav-x", `${42 * c}px`);
    nav?.style.setProperty("--nav-font", `${Math.max(12, 17 * c)}px`);
    L = layout(vw, vh, nav?.getBoundingClientRect().bottom ?? 0);

    const properties: Record<string, number> = {
      s: L.s,
      c: L.c,
      fl: L.fl,
      ft: L.ft,
      chip: L.chip,
      cn: L.cn,
      cs: L.cs,
      rt: L.rt,
      rh: L.rh,
      rp: L.rp,
      rg: L.rg,
      rw: L.rw,
      th: L.th,
      tf: L.tf,
      tb: L.tb,
    };
    for (const [key, value] of Object.entries(properties)) {
      stage.style.setProperty(`--${key}`, `${value}px`);
    }
    stage.style.setProperty("--frame-w", `${1440 * L.s}px`);
    stage.style.setProperty("--frame-h", `${900 * L.s}px`);
    stage.classList.toggle("portrait", L.portrait);

    chips.forEach((chip, i) => {
      const pos = L.chips[i];
      if (!pos) return;
      chip.style.left = `${pos[0]}px`;
      chip.style.top = `${pos[1]}px`;
    });

    rows.style.left = `${L.rowsLeft}px`;
    rows.style.top = `${L.rowsTop}px`;
    cta.style.top = `${L.ctaTop}px`;

    const W = Math.max(...L.keys.map((key) => key[2]));
    jar.style.width = `${W}px`;

    word.style.fontSize = "100px";
    const range = document.createRange();
    range.selectNodeContents(word);
    const width = range.getBoundingClientRect().width;
    const target = L.portrait ? 0.9 * vw : Math.min(960 * L.s, 0.9 * vw);
    const font = (100 * target) / (width || 700);
    word.style.fontSize = `${font}px`;
    const key = L.keys[0];
    if (key) {
      const productTop = key[1] - key[2] * JAR_R;
      word.style.top = `${Math.max((nav?.getBoundingClientRect().bottom ?? 0) + 16, productTop - font - 14)}px`;
    }
  }

  function go(n: number, instant = false) {
    if (!alive) return;
    const previous = state;
    state = sceneIndex(n);
    clearTimers();
    const now = performance.now();
    const snap = instant || reduced;
    const target = L.keys[state];
    if (!target) return;
    const dur = snap ? 0 : 1150;
    channels.x.move(target[0], now, !snap && state === 3 && previous === 2 ? 700 : dur, EJ);
    channels.y.move(
      target[1],
      now,
      !snap && state === 3 && previous === 2 ? 1600 : dur,
      state === 3 && previous === 2 ? EY : EJ,
    );
    channels.w.move(target[2], now, !snap && state === 3 && previous === 2 ? 1600 : dur, EJ);

    const move = (
      key: "hero" | "bene" | "rows" | "scene",
      to: number,
      duration: number,
      ease = EP,
      delay = 0,
    ) => channels[key].move(to, now, snap ? 0 : duration, ease, snap ? 0 : delay);
    move("hero", state === 0 ? 1 : 0, 700);
    move("bene", state >= 2 ? 1 : 0, 650);
    move("scene", state === 3 ? 1 : 0, 650, EP, state === 3 ? 350 : 0);
    move(
      "rows",
      state === 2 ? 1 : 0,
      state === 3 ? 400 : 500,
      EF,
      state === 2 && previous === 3 ? 300 : 0,
    );

    ingr.classList.remove("on");
    bene.classList.remove("on");
    scene.classList.remove("on");
    const layer = state === 1 ? ingr : state === 2 ? bene : state === 3 ? scene : null;
    const delay =
      state === 1 ? (previous > 1 ? 600 : 1000) : state === 2 ? (previous === 3 ? 350 : 550) : 1350;
    if (layer) {
      if (snap) layer.classList.add("on");
      else later(() => layer.classList.add("on"), delay);
    }

    hero.setAttribute("aria-hidden", String(state !== 0));
    ingr.setAttribute("aria-hidden", String(state !== 1));
    bene.setAttribute("aria-hidden", String(state !== 2));
    scene.setAttribute("aria-hidden", String(state !== 3));
    hero.toggleAttribute("inert", state !== 0);
    ingr.toggleAttribute("inert", state !== 1);
    bene.toggleAttribute("inert", state !== 2);
    scene.toggleAttribute("inert", state !== 3);
    const discover = cta.querySelector("a");
    if (discover) discover.tabIndex = state === 3 ? 0 : -1;
    nav?.querySelectorAll("a").forEach((link) => {
      if (Number(link.dataset["go"]) === state) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    stage.dataset["scene"] = String(state);
  }

  function draw(now: number) {
    if (!alive) return;
    Object.values(channels).forEach((channel) => channel.tick(now));
    const W = Math.max(...L.keys.map((key) => key[2]));
    const { x, y, w, hero: hp, bene: bp, rows: rp, scene: sp, intro: ip } = channels;
    jar.style.transform = `translate3d(${x.value - W / 2}px,${y.value - W * JAR_R + ip.value}px,0) scale(${w.value / W})`;
    hero.style.opacity = String(hp.value);
    heroFrame.style.transform = `translate3d(0,${ip.value}px,0) scale(${1 + (1 - hp.value) * 0.06})`;
    bene.style.transform = `translate3d(0,${(1 - bp.value) * vh}px,0)`;
    scene.style.transform = `translate3d(0,${(1 - sp.value) * vh}px,0)`;
    rows.style.opacity = String(rp.value);
    nav?.classList.toggle("light", sp.value > 0.96);
    raf = requestAnimationFrame(draw);
  }

  let introDone = false;

  function begin() {
    if (!alive || introDone) return;
    introDone = true;
    measure();
    go(state, true);
    stage.classList.remove("waiting");
    stage.classList.add("loaded");
    const now = performance.now();
    channels.intro.move(reduced ? 0 : 0.276 * vh, now);
    channels.intro.move(0, now, reduced ? 0 : 1600, INTRO);
  }

  const failsafe = setTimeout(begin, 3000);
  void document.fonts.ready.then(() => {
    clearTimeout(failsafe);
    begin();
  });

  measure();
  go(0, true);
  raf = requestAnimationFrame(draw);

  const gesture = new WheelGesture();
  let inputLock = 0;
  let touchY = 0;
  const step = (direction: number) => {
    const now = performance.now();
    if (now < inputLock) return;
    inputLock = now + (reduced ? 0 : 1000);
    go(state + direction);
  };
  const wheel = (event: WheelEvent) => {
    event.preventDefault();
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? vh : 1);
    const direction = gesture.push(delta, performance.now());
    if (direction) step(direction);
  };
  const touchStart = (event: TouchEvent) => {
    touchY = event.touches[0]?.clientY ?? 0;
  };
  const touchMove = (event: TouchEvent) => event.preventDefault();
  const touchEnd = (event: TouchEvent) => {
    const diff = touchY - (event.changedTouches[0]?.clientY ?? touchY);
    if (Math.abs(diff) > 40) step(Math.sign(diff));
  };
  const key = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (
      event.key === " " &&
      (event.target instanceof HTMLAnchorElement || event.target instanceof HTMLButtonElement)
    )
      return;
    if (["ArrowDown", "PageDown", " ", "ArrowUp", "PageUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      if (event.key === "Home") go(0);
      else if (event.key === "End") go(3);
      else step(["ArrowUp", "PageUp"].includes(event.key) ? -1 : 1);
    }
  };
  const click = (event: MouseEvent) => {
    const link =
      event.target instanceof Element ? event.target.closest<HTMLElement>("[data-go]") : null;
    if (!link) return;
    event.preventDefault();
    go(Number(link.dataset["go"]));
  };
  const resize = () => {
    measure();
    channels.intro.move(0, performance.now());
    go(state, true);
  };
  const motionChange = () => {
    reduced = reducedQuery.matches;
    stage.classList.toggle("reduced", reduced);
    resize();
  };

  stage.classList.toggle("reduced", reduced);
  window.bhada = {
    go,
    get state() {
      return state;
    },
  };
  window.addEventListener("wheel", wheel, { passive: false });
  stage.addEventListener("touchstart", touchStart, { passive: true });
  stage.addEventListener("touchmove", touchMove, { passive: false });
  stage.addEventListener("touchend", touchEnd);
  window.addEventListener("keydown", key);
  stage.addEventListener("click", click);
  window.addEventListener("resize", resize);
  reducedQuery.addEventListener("change", motionChange);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    clearTimeout(failsafe);
    clearTimers();
    delete window.bhada;
    window.removeEventListener("wheel", wheel);
    stage.removeEventListener("touchstart", touchStart);
    stage.removeEventListener("touchmove", touchMove);
    stage.removeEventListener("touchend", touchEnd);
    window.removeEventListener("keydown", key);
    stage.removeEventListener("click", click);
    window.removeEventListener("resize", resize);
    reducedQuery.removeEventListener("change", motionChange);
  };
}
