import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  Archive,
  CookingPot,
  Flame,
  ShieldCheck,
  Sparkles,
  Star,
  Utensils,
  UtensilsCrossed,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { startStory } from "./controller";
import type { Category } from "@/components/shop/products";

const chips = [
  {
    name: "Cookware",
    line: "Pots, pans & tawas",
    category: "Cookware" as Category,
    Icon: CookingPot,
  },
  {
    name: "Cutlery",
    line: "Knives & serveware",
    category: "Cutlery" as Category,
    Icon: UtensilsCrossed,
  },
  { name: "Best sellers", line: "Loved by regulars", category: null, Icon: Star },
  { name: "Storage", line: "Jars & tiffins", category: "Storage" as Category, Icon: Archive },
  {
    name: "Serveware",
    line: "Plates, bowls & mugs",
    category: "Serveware" as Category,
    Icon: Utensils,
  },
];

const benefits = [
  {
    name: "Built for daily use",
    line: "Honest materials, solid construction, and a finish that survives real kitchens.",
    Icon: ShieldCheck,
  },
  {
    name: "Even, dependable heat",
    line: "Bases tuned for steady cooking, so your food cooks the way it should.",
    Icon: Flame,
  },
  {
    name: "Easy to care for",
    line: "Dishwasher-friendly where it counts, with simple care that keeps the shine.",
    Icon: Sparkles,
  },
];

function PinnedKadhai() {
  return (
    <svg
      className="pinned-jar"
      viewBox="0 0 100 66"
      aria-label="Brass kadhai from Bhada Pasal"
      role="img"
    >
      <defs>
        <linearGradient id="pinBrass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9b678" />
          <stop offset="0.55" stopColor="#bd9355" />
          <stop offset="1" stopColor="#8f6a35" />
        </linearGradient>
        <linearGradient id="pinInner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b4c22" />
          <stop offset="1" stopColor="#8a6531" />
        </linearGradient>
        <radialGradient id="pinShine" cx="35%" cy="35%" r="65%">
          <stop offset="0" stopColor="#f3ddb1" stopOpacity="0.75" />
          <stop offset="1" stopColor="#f3ddb1" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M15 24c-6.5 0.3-9.5 4.6-9.5 8.7s3 8.2 9.5 8.5"
        fill="none"
        stroke="#6d4f26"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M85 24c6.5 0.3 9.5 4.6 9.5 8.7s-3 8.2-9.5 8.5"
        fill="none"
        stroke="#6d4f26"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M16 23h68c-2 21-9.5 36-21 39.5h-26C25.5 59 18 44 16 23Z"
        fill="url(#pinBrass)"
        stroke="#6d4f26"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M21 30c2.5 15 8 26 16.5 31"
        fill="none"
        stroke="#f0d9a9"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />
      <ellipse cx="50" cy="23" rx="34" ry="5.4" fill="#e6c88c" stroke="#6d4f26" strokeWidth="1.1" />
      <ellipse cx="50" cy="23.5" rx="28" ry="3.7" fill="url(#pinInner)" />
      <ellipse cx="50" cy="23.5" rx="28" ry="3.7" fill="url(#pinShine)" opacity="0.35" />
      <path
        d="M26 7.5c4-2.4 10.5-3.6 16-3.6s11 1.2 14 3.2"
        fill="none"
        stroke="#f3e7cf"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

function HeroBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f9f2e6" />
          <stop offset="1" stopColor="#e9d6bb" />
        </linearGradient>
        <linearGradient id="heroArch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6e7cd" />
          <stop offset="1" stopColor="#e3c9a3" />
        </linearGradient>
        <radialGradient id="heroSun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f0cf8f" stopOpacity="0.85" />
          <stop offset="1" stopColor="#f0cf8f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="heroCounter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcc2a0" />
          <stop offset="1" stopColor="#c8a87f" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#heroSky)" />
      <path d="M410 900V330a310 310 0 0 1 620 0v570Z" fill="url(#heroArch)" opacity="0.72" />
      <path
        d="M410 900V330a310 310 0 0 1 620 0v570"
        fill="none"
        stroke="#c6a578"
        strokeWidth="2"
        opacity="0.55"
      />
      <circle cx="720" cy="250" r="240" fill="url(#heroSun)" />
      <g stroke="#b28f60" strokeWidth="2" fill="none" opacity="0.28">
        <path d="M120 180c0 90-30 130-30 200s26 110 26 190" />
        <path d="M1310 150c0 80 26 120 26 190s-30 130-30 220" />
        <path d="M250 120c0 70 18 100 18 160s-14 90-14 150" />
        <path d="M1190 120c0 70-18 100-18 160s14 90 14 150" />
      </g>
      <g stroke="#a98757" strokeWidth="4" fill="none" opacity="0.34" strokeLinecap="round">
        <path d="M96 250c40 0 52 30 52 70s-12 70-52 70" />
        <path d="M134 236v168" />
        <path d="M1344 240c-40 0-52 30-52 70s12 70 52 70" />
        <path d="M1306 226v168" />
      </g>
      <rect x="0" y="490" width="1440" height="410" fill="url(#heroCounter)" />
      <rect x="0" y="486" width="1440" height="9" fill="#c3a175" />
      <rect x="0" y="495" width="1440" height="12" fill="#b28f60" opacity="0.35" />
      <ellipse cx="720" cy="500" rx="215" ry="17" fill="#a9865a" opacity="0.4" />
      <g fill="#b99b70" opacity="0.5">
        <rect x="90" y="540" width="260" height="330" rx="18" />
        <rect x="1090" y="540" width="260" height="330" rx="18" />
      </g>
      <g stroke="#a9865a" strokeWidth="2" fill="none" opacity="0.4">
        <path d="M118 580h204M118 640h204M118 700h204M118 760h204" />
        <path d="M1118 580h204M1118 640h204M1118 700h204M1118 760h204" />
      </g>
    </svg>
  );
}

function SceneBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sceneRoom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#241a13" />
          <stop offset="0.55" stopColor="#3a281c" />
          <stop offset="1" stopColor="#4b3223" />
        </linearGradient>
        <radialGradient id="sceneGlow" cx="50%" cy="52%" r="50%">
          <stop offset="0" stopColor="#e6c08a" stopOpacity="0.5" />
          <stop offset="0.6" stopColor="#c58a52" stopOpacity="0.16" />
          <stop offset="1" stopColor="#c58a52" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="scenePedestal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a5538" />
          <stop offset="1" stopColor="#3b271a" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#sceneRoom)" />
      <ellipse cx="720" cy="520" rx="640" ry="400" fill="url(#sceneGlow)" />
      <g stroke="#231811" strokeWidth="3" opacity="0.8">
        <path d="M720 0v120" />
      </g>
      <path d="M660 120h120l40 46H620Z" fill="#2b1e15" stroke="#1d1410" strokeWidth="2" />
      <ellipse cx="720" cy="166" rx="58" ry="8" fill="#c99a5c" opacity="0.7" />
      <path d="M690 166h60l-28 340" fill="#e6c08a" opacity="0.07" />
      <ellipse cx="720" cy="700" rx="222" ry="34" fill="#2a1c13" opacity="0.7" />
      <path d="M500 700h440l46 200H454Z" fill="url(#scenePedestal)" />
      <ellipse cx="720" cy="700" rx="220" ry="32" fill="#7d573a" />
      <ellipse cx="720" cy="696" rx="170" ry="22" fill="#8c6547" opacity="0.7" />
      <ellipse
        cx="720"
        cy="700"
        rx="178"
        ry="24"
        fill="none"
        stroke="#3a2618"
        strokeWidth="2"
        opacity="0.5"
      />
      <g fill="#f3ddb1" opacity="0.35">
        <circle cx="380" cy="250" r="2" />
        <circle cx="1050" cy="210" r="2" />
        <circle cx="300" cy="560" r="2" />
        <circle cx="1140" cy="600" r="2" />
      </g>
      <g stroke="#c99a5c" strokeWidth="2" fill="none" opacity="0.25">
        <path d="M120 220c0 60 20 90 20 150s-20 100-20 170" />
        <path d="M1320 200c0 60-20 90-20 150s20 100 20 170" />
      </g>
    </svg>
  );
}

export function BhadaStory() {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!stage.current) return;
    return startStory(stage.current);
  }, []);

  return (
    <main ref={stage} className="hiven-stage waiting" aria-label="Bhada Pasal kitchenware story">
      <nav className="hiven-nav" aria-label="Main navigation">
        <a href="#home" data-go={0}>
          Home
        </a>
        <a href="#collection" data-go={1}>
          Collection
        </a>
        <a href="#craft" data-go={2}>
          Craft
        </a>
        <Link to="/shop">Shop</Link>
        <Link to="/about">Our story</Link>
      </nav>

      <section
        className="hero-layer story-layer"
        aria-label="Bhada Pasal kitchenware"
        data-layer="hero"
      >
        <div className="frame hero-frame">
          <HeroBackdrop />
        </div>
        <h1 className="wordmark">BHADA PASAL</h1>
        <p className="hero-tagline">Honest kitchenware for the meals you make every day.</p>
      </section>

      <section
        className="ingredients-layer story-layer"
        aria-label="Shop by category"
        aria-hidden="true"
        inert
        data-layer="ingredients"
      >
        {chips.map(({ name, line, category, Icon }) => (
          <Link
            key={name}
            className="chip"
            to="/shop"
            search={category ? { category } : {}}
            aria-label={`Shop ${name}`}
          >
            <div className="in-w">
              <div className="ingredient-disc">
                <Icon aria-hidden="true" />
              </div>
              <h2>{name}</h2>
              <p>{line}</p>
            </div>
          </Link>
        ))}
      </section>

      <section
        className="benefits-layer story-layer"
        aria-label="Why Bhada Pasal"
        aria-hidden="true"
        inert
        data-layer="benefits"
      >
        <div className="benefit-glow" aria-hidden="true" />
        <div className="benefit-rows">
          {benefits.map(({ name, line, Icon }) => (
            <div className="benefit-row" key={name}>
              <div className="benefit-disc">
                <Icon aria-hidden="true" />
              </div>
              <div className="benefit-text">
                <h3>{name}</h3>
                <p>{line}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="scene-layer story-layer"
        aria-label="Shop the Bhada Pasal collection"
        aria-hidden="true"
        inert
        data-layer="scene"
      >
        <div className="frame scene-frame">
          <SceneBackdrop />
        </div>
        <div className="hiven-cta">
          <h2>
            FROM OUR SHELVES,
            <br />
            TO YOUR KITCHEN.
          </h2>
          <Button variant="discover" asChild>
            <Link to="/shop" tabIndex={-1}>
              Shop the collection
            </Link>
          </Button>
          <p className="cta-note">
            Free delivery on orders over Rs. 2,999 · Cash on delivery available
          </p>
        </div>
      </section>

      <PinnedKadhai />

      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll to explore</span>
        <i />
      </div>
    </main>
  );
}
