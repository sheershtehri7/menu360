import {
  BarChart3,
  BellRing,
  Brush,
  Camera,
  ChefHat,
  CreditCard,
  LayoutDashboard,
  LucideIcon,
  QrCode,
  Rotate3D,
  ScanLine,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
  WandSparkles
} from "lucide-react";

export type SiteFeature = {
  icon: LucideIcon;
  title: string;
  copy: string;
  image: string;
  imageAlt: string;
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/product" },
  { label: "360 + AR", href: "/visuals" },
  { label: "Themes", href: "/themes" },
  { label: "Pricing", href: "/pricing" },
  { label: "Ordering", href: "/ordering" },
  { label: "Features", href: "/features" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Demo", href: "/demo" }
];

export const productPillars: SiteFeature[] = [
  {
    icon: ScanLine,
    title: "QR-first table menus",
    copy: "Guests scan a table QR and land on a mobile menu with table context, live availability, cart, and order tracking.",
    image: "/images/dining-table.jpg",
    imageAlt: "Restaurant table with shared dishes ready for QR menu ordering"
  },
  {
    icon: Rotate3D,
    title: "360° dish exploration",
    copy: "Dishes can render as a tilt preview, swipeable angle gallery, or true drag-to-rotate 360° viewer.",
    image: "/images/sushi-detail.jpg",
    imageAlt: "Detailed plated sushi dish for visual exploration"
  },
  {
    icon: Camera,
    title: "AR table preview",
    copy: "Premium menus let guests place a dish on their table using a browser-based AR-style preview.",
    image: "/images/organic-bowl.jpg",
    imageAlt: "Colorful bowl photographed from above for table preview"
  },
  {
    icon: LayoutDashboard,
    title: "Restaurant command center",
    copy: "Owners manage dishes, categories, orders, QR codes, themes, waiter calls, and revenue analytics from one dashboard.",
    image: "/images/restaurant-room.jpg",
    imageAlt: "Warm restaurant interior for the operations dashboard"
  }
];

export const featureGroups = [
  {
    title: "Customer menu",
    eyebrow: "Guest experience",
    items: [
      "Mobile-first QR menu",
      "Restaurant-branded hero and theme",
      "Dish search and category tabs",
      "Featured chef pick",
      "Veg/non-veg, tags, allergens, prices",
      "Cart, table context, and order notes",
      "Live order status tracking",
      "Call waiter button"
    ]
  },
  {
    title: "Visual commerce",
    eyebrow: "Menu360° wedge",
    items: [
      "Single-image tilt effect",
      "2-4 image swipe gallery",
      "8+ image 360° drag viewer",
      "Background removal for AR assets",
      "Three.js / model-viewer AR flow",
      "Dish-detail story pages",
      "Interaction analytics hooks",
      "Future capture guide for restaurants"
    ]
  },
  {
    title: "Restaurant ops",
    eyebrow: "Dashboard",
    items: [
      "Owner registration and onboarding",
      "Dish and category manager",
      "Open/closed and accepting-orders toggles",
      "Live order board with sound alerts",
      "Accept, reject, prepare, ready, complete",
      "Cash confirmation flow",
      "Waiter-call queue",
      "Revenue and top-dish analytics"
    ]
  },
  {
    title: "Growth layer",
    eyebrow: "Brand + scale",
    items: [
      "50 restaurant menu themes",
      "Theme gallery and preview",
      "Table QR generator",
      "Restaurant-specific menu links",
      "Admin approval flow",
      "PWA-ready shell",
      "Firebase-backed real-time data",
      "Razorpay-ready payment architecture"
    ]
  }
];

export const journey = [
  {
    title: "Scan",
    copy: "A guest scans the table QR. No app install, no PDF pinch-zoom, no waiting for staff."
  },
  {
    title: "See",
    copy: "The menu opens with the restaurant's visual identity, category tabs, search, and rich dish cards."
  },
  {
    title: "Spin",
    copy: "The dish detail page lets the guest tilt, swipe, rotate, or preview the food in AR."
  },
  {
    title: "Order",
    copy: "Guests add items to cart, leave kitchen notes, choose payment mode, and place the order."
  },
  {
    title: "Track",
    copy: "The restaurant dashboard receives the order live while the guest sees every status change."
  }
];

export const dashboardModules = [
  { icon: BarChart3, label: "Overview", value: "Orders, revenue, dishes, popular items" },
  { icon: ChefHat, label: "Menu Manager", value: "Dishes, categories, availability, pricing" },
  { icon: BellRing, label: "Live Orders", value: "Accept, reject, prepare, ready, complete" },
  { icon: Brush, label: "Theme Gallery", value: "50 themes across five visual categories" },
  { icon: QrCode, label: "QR Codes", value: "Main menu QR and table-specific QR cards" },
  { icon: Sparkles, label: "Waiter Calls", value: "Table requests with acknowledgement history" }
];

export const themeFamilies = [
  {
    name: "Minimal",
    count: "10 themes",
    tone: "Clean, editorial, premium cafe menus",
    gradient: "linear-gradient(135deg, #ffffff, #dff7ff)",
    image: "/images/organic-bowl.jpg"
  },
  {
    name: "Vintage",
    count: "10 themes",
    tone: "Retro diners, tea rooms, saloons, print nostalgia",
    gradient: "linear-gradient(135deg, #fff1cf, #ffc1a4)",
    image: "/images/burger-card.jpg"
  },
  {
    name: "Organic",
    count: "10 themes",
    tone: "Matcha gardens, ocean breezes, clay, botanicals",
    gradient: "linear-gradient(135deg, #ecfff2, #baf5cb)",
    image: "/images/dining-table.jpg"
  },
  {
    name: "Dark",
    count: "10 themes",
    tone: "Cyberpunk, neon, gothic, space, arcade",
    gradient: "linear-gradient(135deg, #16111f, #9f8cff)",
    image: "/images/sushi-detail.jpg"
  },
  {
    name: "Playful",
    count: "10 themes",
    tone: "Pastel, pop-art, candy, tropical, carnival",
    gradient: "linear-gradient(135deg, #ffe1ef, #fff2a8)",
    image: "/images/dessert-plate.jpg"
  }
];

export const plans = [
  {
    name: "Starter",
    price: "₹999",
    tint: "mint",
    note: "For a first QR menu launch",
    perks: ["Digital QR menu", "Dish/category manager", "Main QR + 25 table QRs", "10 starter themes", "Cash-order flow"]
  },
  {
    name: "Professional",
    price: "₹1999",
    tint: "rose",
    featured: true,
    note: "For restaurants selling visually",
    perks: ["Everything in Starter", "360° dish viewer", "50 theme gallery", "Live order board", "Waiter calls", "Revenue analytics"]
  },
  {
    name: "Premium",
    price: "₹2999",
    tint: "sky",
    note: "For signature branded menus",
    perks: ["Everything in Professional", "AR preview setup", "Priority onboarding", "Custom QR print pack", "Advanced visual guidance", "Payment setup support"]
  }
];

export const proofPoints = [
  { label: "Theme families", value: "5" },
  { label: "Ready-made themes", value: "50" },
  { label: "Visualization tiers", value: "3" },
  { label: "Core panels", value: "3" }
];

export const demoAssets = [
  {
    title: "Customer menu",
    copy: "Hero, category tabs, search, featured dish, cart bar.",
    image: "/images/hero-feast.jpg",
    imageAlt: "Bright table spread for the customer menu hero"
  },
  {
    title: "Dish detail",
    copy: "360° viewer, AR action, price, allergens, notes, sticky CTA.",
    image: "/images/sushi-detail.jpg",
    imageAlt: "Close-up dish image used in the 360 detail screen"
  },
  {
    title: "Live orders",
    copy: "Restaurant receives orders instantly and moves them through the kitchen flow.",
    image: "/images/restaurant-room.jpg",
    imageAlt: "Restaurant dining room behind the live order dashboard"
  },
  {
    title: "Theme gallery",
    copy: "Restaurant picks a style and the menu updates for the next QR scan.",
    image: "/images/dessert-plate.jpg",
    imageAlt: "Dessert plate for playful menu themes"
  },
  {
    title: "QR generator",
    copy: "Main QR plus table-specific cards for dine-in context.",
    image: "/images/dining-table.jpg",
    imageAlt: "Dining table image paired with table QR cards"
  },
  {
    title: "Analytics",
    copy: "Revenue, top dishes, peak hours, rejected orders, and operational trends.",
    image: "/images/pizza-board.jpg",
    imageAlt: "Pizza board image used for menu analytics context"
  }
];

export const roadmap = [
  {
    icon: CreditCard,
    title: "Online payments",
    copy: "Razorpay-ready checkout can be enabled as restaurants move beyond cash and counter payment workflows."
  },
  {
    icon: ShieldCheck,
    title: "Restaurant controls",
    copy: "Role-based access, restaurant approval, and safer order operations help the product grow from pilot to production."
  },
  {
    icon: WandSparkles,
    title: "Capture guide",
    copy: "A guided turntable photo flow helps restaurants capture consistent frames for premium 360° dishes."
  },
  {
    icon: Smartphone,
    title: "PWA operations",
    copy: "An installable dashboard, offline-friendly flows, and stronger alerts make the kitchen experience more dependable."
  }
];

export const pageIntro = {
  product: {
    eyebrow: "Platform",
    title: "One product, three polished experiences.",
    copy: "Menu360° connects the diner menu, restaurant dashboard, and platform controls into a single real-time restaurant operating layer."
  },
  features: {
    eyebrow: "Feature map",
    title: "Everything a modern QR menu needs, with the visual layer restaurants remember.",
    copy: "Menu360° brings the customer experience and restaurant workflow together: visual browsing, table ordering, live tickets, themes, QR codes, and analytics."
  },
  visuals: {
    eyebrow: "360° + AR",
    title: "The dish becomes the interface.",
    copy: "Static PDF menus show food. Menu360° lets guests inspect it, rotate it, and preview it with a richer sense of portion and presentation."
  },
  dashboard: {
    eyebrow: "Restaurant dashboard",
    title: "Soft on the outside, operationally sharp inside.",
    copy: "The dashboard is where restaurant teams keep menus updated, react to live orders, and understand what guests want."
  },
  themes: {
    eyebrow: "Themes",
    title: "Every restaurant gets its own little world.",
    copy: "The theme engine turns one product into many branded experiences: minimal cafes, vintage diners, organic bistros, neon bars, playful dessert shops."
  },
  ordering: {
    eyebrow: "QR ordering",
    title: "From table QR to kitchen action in one clean flow.",
    copy: "Guests get a clear mobile ordering flow while restaurants keep table context, cart details, payment mode, and order status under control."
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Simple plans for restaurants at different visual ambition levels.",
    copy: "Keep prices easy to understand while separating basic QR utility from the premium 360°/AR differentiation."
  },
  demo: {
    eyebrow: "Demo assets",
    title: "See how Menu360° feels from the guest side and the restaurant side.",
    copy: "Walk through the customer menu, dish detail, AR preview, live orders, QR generator, theme gallery, and analytics experience."
  }
};
