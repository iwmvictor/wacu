import { Product, CategoryItem } from "@/types";

export const products: Product[] = [
  {
    id: "monthly-planner",
    slug: "monthly-habit-planner",
    name: "Monthly Habit Planner",
    collection: "productivity",
    category: "Stationery",
    creator: "Wacu Originals",
    featured: true,
    price: 12000,
    currency: "RWF",
    images: [
      "/images/products/month.webp",
      "/images/products/month1.webp",
      "/images/products/month2.webp",
      "/images/products/month3.webp",
      "/images/products/month4.webp",
    ],
    description:
      "A clean monthly planner designed to help you build habits, stay organized, and track your progress one day at a time. Featuring a visual habit tracker, space for observations, and monthly goals.",
    tags: ["planner", "habit tracker", "productivity", "stationery"],
    inStock: 0,
    discounted: 0,
    customizable: true,
    handmade: false,
    productType: "physical",
  },
  {
    id: "weekly-planner",
    slug: "weekly-planner",
    name: "Weekly Planner",
    collection: "productivity",
    category: "Stationery",
    creator: "Wacu Originals",
    featured: true,
    price: 8000,
    currency: "RWF",
    images: [
      "/images/products/week1.webp",
      "/images/products/week2.webp",
    ],
    description:
      "Plan your week with clarity. A minimalist weekly planner with dedicated sections for priorities, tasks, notes, and goals.",
    tags: ["planner", "weekly", "workspace", "stationery"],
    inStock: 6,
    discounted: 10,
    customizable: true,
    handmade: false,
    productType: "physical",
    coupon: { code: "ABC123", discount: 10 },
  },
  {
    id: "daily-planner",
    slug: "daily-planner",
    name: "Daily Planner",
    collection: "productivity",
    category: "Stationery",
    creator: "Wacu Originals",
    featured: true,
    price: 5000,
    currency: "RWF",
    images: [
      "/images/products/daily1.jpg",
      "/images/products/daily2.webp",
      "/images/products/daily3.jpg",
      "/images/products/daily4.jpg",
    ],
    description:
      "Designed for focused days. Organize priorities, schedule your time, and keep track of what matters most.",
    tags: ["daily planner", "focus", "productivity"],
    inStock: 6,
    discounted: 0,
    customizable: true,
    handmade: false,
    productType: "physical",
  },
  {
    id: "linen-journal",
    slug: "linen-journal",
    name: "Linen Journal",
    collection: "productivity",
    category: "Journal",
    creator: "Wacu Originals",
    featured: true,
    price: 18000,
    currency: "RWF",
    images: [
      "/images/products/journal1.webp",
      "/images/products/journal2.webp",
      "/images/products/journal3.webp",
    ],
    description:
      "A beautifully bound journal for writing, sketching, planning, or reflection. Made for creators who enjoy putting ideas onto paper.",
    tags: ["journal", "notebook", "writing", "creative"],
    inStock: 13,
    discounted: 0,
    customizable: false,
    handmade: false,
    productType: "physical",
  },
  {
    id: "solid-black-walnut-desk",
    slug: "solid-black-walnut-desk",
    name: "Solid Black Walnut Desk",
    collection: "workspace",
    category: "Furniture",
    creator: "Local Maker",
    featured: true,
    price: 850000,
    currency: "RWF",
    images: [
      "/images/products/solid_table1.webp",
      "/images/products/solid_table2.webp",
      "/images/products/solid_table3.webp",
    ],
    description:
      "A workspace begins with a desk you'll enjoy returning to every day. Handcrafted from solid black walnut, this desk is built to order with dimensions tailored to your space and workflow. No veneers, no MDF—just carefully selected hardwood, clean joinery, and a finish that highlights the natural character of the wood.",
    tags: ["handcrafted", "solid wood", "black walnut", "workspace", "furniture"],
    handmade: true,
    customizable: true,
    madeToOrder: true,
    inStock: 2,
    discounted: 0,
    productType: "physical",
  },
  {
    id: "ergonomic-office-chair",
    slug: "ergonomic-office-chair",
    name: "Ergonomic Office Chair",
    collection: "workspace",
    category: "Furniture",
    creator: "Workspace Collection",
    featured: true,
    price: 320000,
    currency: "RWF",
    images: [
      "/images/products/office_chair1.webp",
      "/images/products/office_chair2.webp",
      "/images/products/office_chair3.webp",
      "/images/products/office_chair4.jpg",
    ],
    description:
      "Designed for long hours of comfortable work with supportive ergonomics, breathable materials, and a clean modern aesthetic.",
    tags: ["chair", "office", "workspace", "comfort"],
    handmade: false,
    customizable: false,
    inStock: 0,
    discounted: 0,
    productType: "physical",
  },
  {
    id: "minimal-led-desk-light",
    slug: "minimal-led-desk-light",
    name: "Minimal LED Desk Light",
    collection: "workspace",
    category: "Lighting",
    creator: "Workspace Collection",
    featured: false,
    price: 55000,
    currency: "RWF",
    images: [
      "/images/products/led_light1.webp",
      "/images/products/led_light2.webp",
      "/images/products/led_light3.webp",
      "/images/products/led_light4.webp",
    ],
    description:
      "A modern LED desk lamp that provides soft, focused lighting for reading, planning, and creative work without cluttering your workspace.",
    tags: ["lamp", "lighting", "workspace", "desk"],
    handmade: false,
    customizable: false,
    inStock: 0,
    discounted: 0,
    productType: "physical",
  },
  {
    id: "sutai-electric-kettle",
    slug: "sutai-electric-kettle",
    name: "Sutai Electric Kettle",
    collection: "home",
    category: "Kitchen",
    creator: "Sutai",
    featured: false,
    price: 42000,
    currency: "RWF",
    images: [
      "/images/products/sutai_kettle1.webp",
      "/images/products/sutai_kettle2.webp",
      "/images/products/sutai_kettle3.webp",
    ],
    description:
      "A compact electric kettle with a minimalist design that's equally at home in a kitchen, studio, or workspace.",
    tags: ["kettle", "coffee", "tea", "home"],
    handmade: false,
    customizable: false,
    inStock: 3,
    discounted: 0,
    productType: "physical",
  },
  {
    id: "titanic-playing-cards",
    slug: "titanic-playing-cards",
    name: "Titanic Playing Cards",
    collection: "gifts",
    category: "Games",
    creator: "Creator Collection",
    featured: true,
    price: 15000,
    currency: "RWF",
    images: [
      "/images/products/titanic_cards1.png",
      "/images/products/titanic_cards2.png",
    ],
    description:
      "A beautifully illustrated deck of playing cards inspired by the timeless story of the Titanic. Designed for collectors, gifting, and evenings shared with friends.",
    tags: ["cards", "gift", "illustration", "games", "titanic cards", "playing cards"],
    handmade: false,
    customizable: false,
    inStock: 10,
    discounted: 0,
    productType: "physical",
  },
];

export const categoryList: CategoryItem[] = [
  { icon: "/icons/home.png", title: "Home & Living", slug: "home" },
  { icon: "/icons/notebook.png", title: "Productivity", slug: "productivity" },
  { icon: "/icons/fountain.png", title: "Stationery", slug: "stationery" },
  { icon: "/icons/light.png", title: "Lighting", slug: "lighting" },
  { icon: "/icons/workspace.png", title: "Workspace", slug: "workspace" },
  { icon: "/icons/gift.png", title: "Gifts", slug: "gifts" },
];

export const COUPONS: Record<string, number> = {
  WACU10: 10,
  CREATOR20: 20,
  WELCOME15: 15,
};

export function getProductBySlug(collection: string, slug: string): Product | undefined {
  return products.find(
    (p) => p.collection.toLowerCase() === collection.toLowerCase() && p.slug === slug
  );
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsByCollection(collection: string): Product[] {
  return products.filter((p) => p.collection.toLowerCase() === collection.toLowerCase());
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)) ||
      p.category.toLowerCase().includes(q) ||
      p.collection.toLowerCase().includes(q)
  );
}
