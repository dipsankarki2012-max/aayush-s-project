export const categories = ["Cookware", "Cutlery", "Storage", "Serveware"] as const;

export type Category = (typeof categories)[number];

export type ArtKind =
  | "kadhai"
  | "saucepan"
  | "stockpot"
  | "cooker"
  | "tawa"
  | "pan"
  | "kettle"
  | "cutlery"
  | "knife"
  | "board"
  | "jars"
  | "spicebox"
  | "bottle"
  | "tiffin"
  | "dinner"
  | "bowl"
  | "tumblers"
  | "mug"
  | "steamer";

export type Tone = "brass" | "steel" | "copper" | "clay" | "ceramic" | "noir";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  blurb: string;
  description: string;
  features: string[];
  art: ArtKind;
  tone: Tone;
  material: string;
  stock: number;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "brass-kadhai",
    name: "Heritage Brass Kadhai",
    category: "Cookware",
    price: 3450,
    compareAt: 3990,
    rating: 4.8,
    reviews: 214,
    blurb: "The slow-cooked classic, hand-finished in heavy-gauge brass.",
    description:
      "Our signature kadhai is spun from a single sheet of heavy-gauge brass, then hand-polished for a warm, honest finish. Its rounded base spreads heat evenly so masalas bloom instead of burn, and the twin loop handles stay cool on the stove.",
    features: [
      "Heavy-gauge brass body",
      "Even, retention-style heat",
      "Twin riveted loop handles",
      "Works on gas and induction",
    ],
    art: "kadhai",
    tone: "brass",
    material: "Heavy-gauge brass",
    stock: 18,
    badge: "Bestseller",
  },
  {
    id: "tri-ply-frying-pan",
    name: "Tri-Ply Frying Pan",
    category: "Cookware",
    price: 2290,
    compareAt: 2790,
    rating: 4.7,
    reviews: 168,
    blurb: "Three bonded layers for restaurant-grade searing at home.",
    description:
      "An aluminium core is bonded between two layers of stainless steel, giving you fast, even heat with none of the hot spots. The rolled rim pours cleanly and the stay-cool handle is balanced for flipping.",
    features: [
      "18/10 stainless steel",
      "Induction-ready tri-ply base",
      "Riveted stay-cool handle",
      "Dishwasher safe",
    ],
    art: "pan",
    tone: "steel",
    material: "Tri-ply stainless steel",
    stock: 26,
  },
  {
    id: "hard-anodised-saucepan",
    name: "Hard-Anodised Saucepan",
    category: "Cookware",
    price: 1890,
    rating: 4.6,
    reviews: 96,
    blurb: "A daily saucepan that shrugs off scratches and stains.",
    description:
      "Hard anodising makes the surface twice as tough as steel, so it takes daily chai, dal and sauces in stride. The snug lid traps steam for faster, more flavourful cooking.",
    features: [
      "Scratch-resistant anodised body",
      "Tempered glass lid",
      "Heat-diffusing base",
      "Light enough for everyday use",
    ],
    art: "saucepan",
    tone: "noir",
    material: "Hard-anodised aluminium",
    stock: 34,
  },
  {
    id: "pressure-cooker-5l",
    name: "Everyday Pressure Cooker 5L",
    category: "Cookware",
    price: 4650,
    compareAt: 5290,
    rating: 4.8,
    reviews: 302,
    blurb: "Beans, biryani and stews in a fraction of the time.",
    description:
      "A safety-first pressure cooker with a precision weight valve, locking lid and thick sandwich base. Sized for a family of four to six, it brings dal, rice and curries to the table quickly.",
    features: [
      "5 litre family size",
      "Precision weight valve",
      "Locking safety lid",
      "Induction compatible",
    ],
    art: "cooker",
    tone: "steel",
    material: "Stainless steel",
    stock: 12,
  },
  {
    id: "nonstick-tawa",
    name: "Non-Stick Dosa Tawa",
    category: "Cookware",
    price: 1590,
    rating: 4.5,
    reviews: 141,
    blurb: "A wide, flat tawa for paper-thin dosas and soft rotis.",
    description:
      "The wide cooking surface heats evenly edge to edge, so dosas crisp uniformly and rotis puff. The double non-stick coating releases food cleanly with very little oil.",
    features: [
      "Wide 28 cm surface",
      "PFOA-free non-stick coating",
      "Even-heat base",
      "Cool-touch handles",
    ],
    art: "tawa",
    tone: "noir",
    material: "Non-stick aluminium",
    stock: 41,
  },
  {
    id: "stock-pot-8l",
    name: "Stock Pot 8L",
    category: "Cookware",
    price: 3990,
    rating: 4.7,
    reviews: 87,
    blurb: "Big-batch stocks, pasta and festive feasts.",
    description:
      "A tall, generous stock pot with a tight-fitting lid and helper handles. Its thick base holds temperature steadily, making it ideal for slow simmering and large family meals.",
    features: ["8 litre capacity", "Thick sandwich base", "Helper handles", "Tight-fitting lid"],
    art: "stockpot",
    tone: "steel",
    material: "Stainless steel",
    stock: 9,
    badge: "New",
  },
  {
    id: "kitchen-kettle",
    name: "Whistling Kitchen Kettle",
    category: "Cookware",
    price: 1450,
    rating: 4.6,
    reviews: 119,
    blurb: "A cheerful whistle to start every morning.",
    description:
      "Whether it is chai for two or a full pot of hot water, this kettle heats quickly and whistles when it is ready. The balanced handle and wide spout make pouring safe and easy.",
    features: [
      "1.5 litre capacity",
      "Heat-resistant handle",
      "Wide, clean-pour spout",
      "Gas and induction ready",
    ],
    art: "kettle",
    tone: "brass",
    material: "Stainless steel",
    stock: 22,
  },
  {
    id: "idli-steamer",
    name: "Three-Tier Idli Steamer",
    category: "Cookware",
    price: 1750,
    rating: 4.4,
    reviews: 58,
    blurb: "Soft, fluffy idlis for a hungry household.",
    description:
      "Three stackable trays let you steam a full batch at once, while the domed lid keeps condensation away. Built to last through many Sunday breakfasts.",
    features: [
      "Three stackable trays",
      "Domed condensation lid",
      "Even steam distribution",
      "Compact storage",
    ],
    art: "steamer",
    tone: "steel",
    material: "Stainless steel",
    stock: 17,
  },
  {
    id: "steel-cutlery-24",
    name: "Steel Cutlery Set — 24 Pieces",
    category: "Cutlery",
    price: 2750,
    compareAt: 3290,
    rating: 4.8,
    reviews: 231,
    blurb: "A complete table setting that feels special every day.",
    description:
      "Six place settings of mirror-polished stainless steel: dinner fork, dinner knife, soup spoon and teaspoon. Balanced in the hand and built to resist rust and bends.",
    features: [
      "Six full place settings",
      "Mirror-polished 18/10 steel",
      "Rust and bend resistant",
      "Gift-ready box",
    ],
    art: "cutlery",
    tone: "steel",
    material: "18/10 stainless steel",
    stock: 23,
    badge: "Bestseller",
  },
  {
    id: "chefs-knife",
    name: "Chef's Knife",
    category: "Cutlery",
    price: 1450,
    rating: 4.7,
    reviews: 143,
    blurb: "One sharp, well-balanced knife for almost everything.",
    description:
      "A high-carbon stainless blade with a comfortable full-tang handle. It glides through onions, herbs and squash, and holds its edge through daily prep.",
    features: [
      "High-carbon stainless blade",
      "Full-tang balance",
      "Ergonomic handle",
      "Hand-sharpened edge",
    ],
    art: "knife",
    tone: "noir",
    material: "High-carbon stainless steel",
    stock: 31,
  },
  {
    id: "serving-spoons",
    name: "Brass Serving Spoons — Set of 3",
    category: "Cutlery",
    price: 890,
    rating: 4.5,
    reviews: 74,
    blurb: "A little shine for the table, from dal to dessert.",
    description:
      "Three serving spoons in a warm brass finish, sized for curries, rice and sweets. The slender handles make them easy to store alongside your everyday cutlery.",
    features: [
      "Set of three sizes",
      "Warm brass finish",
      "Dishwasher safe",
      "Gift-friendly packaging",
    ],
    art: "cutlery",
    tone: "brass",
    material: "Brass-finished stainless steel",
    stock: 38,
  },
  {
    id: "chopping-board",
    name: "Acacia Chopping Board",
    category: "Cutlery",
    price: 1190,
    rating: 4.6,
    reviews: 66,
    blurb: "A sturdy board with a quiet, knife-friendly surface.",
    description:
      "Cut from solid acacia with a hanging hole and a deep juice groove. The dense grain is gentle on knife edges and easy on the eyes, whether you prep or serve on it.",
    features: ["Solid acacia wood", "Juice groove edge", "Hanging hole", "Food-safe oil finish"],
    art: "board",
    tone: "clay",
    material: "Solid acacia wood",
    stock: 44,
  },
  {
    id: "airtight-jars-4",
    name: "Airtight Storage Jars — Set of 4",
    category: "Storage",
    price: 1990,
    compareAt: 2440,
    rating: 4.7,
    reviews: 188,
    blurb: "Keep dals, grains and snacks crisp and organised.",
    description:
      "Four stackable jars with silicone-sealed lids that keep moisture out. The clear bodies let you see at a glance what is running low, and the square shape saves shelf space.",
    features: [
      "Four graduated sizes",
      "Silicone-sealed lids",
      "Stackable square design",
      "BPA-free",
    ],
    art: "jars",
    tone: "ceramic",
    material: "Borosilicate glass",
    stock: 29,
  },
  {
    id: "spice-box-7",
    name: "Seven-Spice Masala Box",
    category: "Storage",
    price: 1350,
    rating: 4.5,
    reviews: 97,
    blurb: "Your whole masala shelf, in one tidy round.",
    description:
      "Seven removable compartments and a spoon, all under a snug lid. The classic round masala dabba keeps everyday spices within reach and the countertop uncluttered.",
    features: [
      "Seven removable cups",
      "Includes spice spoon",
      "Snug-fitting lid",
      "Easy to wipe clean",
    ],
    art: "spicebox",
    tone: "brass",
    material: "Stainless steel",
    stock: 36,
  },
  {
    id: "copper-water-bottle",
    name: "Hammered Copper Water Bottle",
    category: "Storage",
    price: 1690,
    rating: 4.6,
    reviews: 152,
    blurb: "A hand-hammered bottle that looks as good as it pours.",
    description:
      "A 950 ml copper bottle with a leak-proof cap and a hammered finish that catches the light. Copper keeps water cool and gives it a clean, traditional character.",
    features: [
      "950 ml capacity",
      "Leak-proof screw cap",
      "Hand-hammered finish",
      "Naturally cool to the touch",
    ],
    art: "bottle",
    tone: "copper",
    material: "Pure copper",
    stock: 27,
    badge: "Bestseller",
  },
  {
    id: "steel-tiffin-3",
    name: "Three-Tier Steel Tiffin",
    category: "Storage",
    price: 1550,
    rating: 4.4,
    reviews: 61,
    blurb: "Home-cooked lunches that travel well.",
    description:
      "Three stackable containers clip into one sturdy carrier, keeping rice, curry and a snack neatly separated. The secure latch and compact handle make it easy to carry.",
    features: [
      "Three compartments",
      "Secure locking clip",
      "Leak-resistant lids",
      "Stainless steel body",
    ],
    art: "tiffin",
    tone: "steel",
    material: "Stainless steel",
    stock: 19,
  },
  {
    id: "ceramic-dinner-18",
    name: "Ceramic Dinner Set — 18 Pieces",
    category: "Serveware",
    price: 5450,
    compareAt: 6490,
    rating: 4.8,
    reviews: 76,
    blurb: "Six place settings in a warm, speckled glaze.",
    description:
      "Dinner plates, side plates and bowls for six, finished in a soft speckled glaze that hides small scratches. Each piece is chip-resistant and safe for the dishwasher and microwave.",
    features: [
      "Six place settings",
      "Reactive speckled glaze",
      "Microwave and dishwasher safe",
      "Chip-resistant stoneware",
    ],
    art: "dinner",
    tone: "ceramic",
    material: "Glazed stoneware",
    stock: 7,
    badge: "New",
  },
  {
    id: "serving-bowl",
    name: "Terracotta Serving Bowl",
    category: "Serveware",
    price: 950,
    rating: 4.5,
    reviews: 54,
    blurb: "Earthy terracotta for curries, salads and fruit.",
    description:
      "A generous, hand-thrown bowl with a soft matte finish. It moves easily from the kitchen to the table and looks just as good holding fruit when the meal is done.",
    features: [
      "Hand-thrown terracotta",
      "Generous serving size",
      "Matte food-safe glaze",
      "Easy to hand wash",
    ],
    art: "bowl",
    tone: "clay",
    material: "Glazed terracotta",
    stock: 25,
  },
  {
    id: "copper-tumblers-2",
    name: "Copper Tumblers — Set of 2",
    category: "Serveware",
    price: 1290,
    rating: 4.6,
    reviews: 83,
    blurb: "The traditional copper glass, for water or lassi.",
    description:
      "Two hand-finished copper tumblers with a gently rounded base. They keep drinks cool and bring a warm, festive note to everyday meals.",
    features: ["Set of two", "Pure copper body", "Comfortable rounded rim", "Hand wash only"],
    art: "tumblers",
    tone: "copper",
    material: "Pure copper",
    stock: 30,
  },
  {
    id: "stoneware-mug",
    name: "Stoneware Chai Mug",
    category: "Serveware",
    price: 690,
    rating: 4.7,
    reviews: 205,
    blurb: "A chunky, comforting mug for your morning chai.",
    description:
      "Thick stoneware walls keep chai hot for longer, while the wide handle fits a whole hand. The speckled glaze makes every mug subtly one of a kind.",
    features: [
      "350 ml capacity",
      "Speckled reactive glaze",
      "Microwave safe",
      "Comfortable wide handle",
    ],
    art: "mug",
    tone: "clay",
    material: "Glazed stoneware",
    stock: 52,
  },
];

export const getProduct = (id: string): Product | undefined =>
  products.find((product) => product.id === id);

export const getRelated = (product: Product, limit = 4): Product[] =>
  products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, limit);

export const formatNpr = (amount: number): string =>
  `Rs. ${Math.round(amount).toLocaleString("en-IN")}`;
