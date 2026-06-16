/**
 * Content data from DESIGN.md §2. Facts only — no invented items or prices.
 * "priced on call" is used wherever a price isn't given in the handoff.
 */

export type Tile = {
  slug: string;
  title: string;
  blurb: string;
  /** Tailwind grid-span classes for the bento layout (lg and up). */
  span: string;
  featured?: boolean;
  href: string;
};

/** Homepage bento — catering use-cases. The heart of the page. */
export const USE_CASE_TILES: Tile[] = [
  {
    slug: "corporate",
    title: "Corporate Breakfast & Lunch",
    blurb:
      "Hot or cold spreads for meetings, all-hands and office mornings. Delivered and set up, on time.",
    span: "lg:col-span-3 lg:row-span-2",
    href: "/catering#corporate",
  },
  {
    slug: "boxed-lunches",
    title: "College Team Boxed Lunches",
    blurb:
      "The top choice for home & visiting teams at Holy Cross, WPI and beyond.",
    span: "lg:col-span-3",
    href: "/catering#boxed-lunches",
  },
  {
    slug: "breakfast-pizza",
    title: "Breakfast Pizza",
    blurb: "Our signature half-sheet focaccia pizza. Feeds 8–12.",
    span: "lg:col-span-3",
    featured: true,
    href: "/breakfast-pizza",
  },
  {
    slug: "bbq",
    title: "Company & Family BBQs",
    blurb: "Cookouts, tailgates and concessions, fired up for your crew.",
    span: "lg:col-span-2",
    href: "/catering#bbq",
  },
  {
    slug: "celebrations",
    title: "Graduations & Reunions",
    blurb: "Grad parties and class reunions, handled end to end.",
    span: "lg:col-span-2",
    href: "/catering#celebrations",
  },
  {
    slug: "bereavement",
    title: "Bereavement Meals",
    blurb: "Thoughtful, on-time meals for families during hard days.",
    span: "lg:col-span-2",
    href: "/catering#bereavement",
  },
];

/** Full catering offering list (catering page + grid). */
export const CATERING_OFFERINGS = [
  {
    title: "Continental & Full Breakfasts",
    desc: "From light continental spreads to full hot breakfasts for the whole office.",
  },
  {
    title: "Corporate Luncheons",
    desc: "Hot or cold luncheons built around your headcount and schedule.",
  },
  {
    title: "Boxed Lunches",
    desc: "Grab-and-go boxes for teams, meetings and travel days. Menu picks or build your own.",
  },
  {
    title: "Concessions",
    desc: "Concession service for games, events and gatherings.",
  },
  {
    title: "Company & Family Barbecues",
    desc: "Full-service cookouts for staff appreciation days and family events.",
  },
  {
    title: "Tailgates",
    desc: "Game-day tailgate spreads, set up and ready to go.",
  },
  {
    title: "Graduation Parties",
    desc: "Celebrate the grad without spending the day in the kitchen.",
  },
  {
    title: "Bereavement Meals",
    desc: "Comforting meals delivered with care when families need it most.",
  },
  {
    title: "Class Reunions",
    desc: "Catering that lets you reconnect instead of cook.",
  },
] as const;

/** How catering works — 3 steps. */
export const CATERING_STEPS = [
  {
    n: "01",
    title: "Call or request a quote",
    desc: "Tell us your date, headcount and the vibe. Call anytime 6am–10pm or send the form.",
  },
  {
    n: "02",
    title: "We build your custom menu",
    desc: "We shape a menu to your budget and crowd — hot or cold, dietary needs included.",
  },
  {
    n: "03",
    title: "We deliver & set up",
    desc: "Fresh, on time, set up and ready to serve. You get the credit.",
  },
] as const;

/**
 * Breakfast Pizza — signature product.
 * Known prices shown; everything else "priced on call". Do not fabricate.
 */
export const PIZZA = {
  feeds: "Feeds 8–12 people",
  base: "Focaccia-base, half-sheet-pan, thick-crust",
  startingPrice: "from $29.99",
  pitch:
    "Not the same old bagels, danish, muffins & doughnuts. A warm, hearty upgrade for office meetings — available ready-to-bake or delivered ready-to-serve.",
  marketedFor: [
    "Office meetings",
    "Kids' sleepovers",
    "Bereavement gifts",
    "Vacations (freeze & bring)",
    "Holiday brunch & mornings",
    "Church socials",
  ],
  varieties: [
    {
      name: "House Special",
      desc: "Eggs, American cheese, peppers, onions, sausage, ham & bacon.",
      price: "$32.99",
      note: "Half $17.99",
    },
    { name: "Double Breakfast Pizza", desc: "Double up. New.", price: "$47.99" },
    { name: "Egg-less", desc: "All the flavor, no eggs.", price: "Priced on call" },
    { name: "Sausage", desc: "Classic sausage.", price: "Priced on call" },
    { name: "Western", desc: "Ham, peppers & onions.", price: "Priced on call" },
    { name: "Corned Beef Hash", desc: "Diner-style hash.", price: "Priced on call" },
    { name: "Vegetarian", desc: "Veggie-forward.", price: "Priced on call" },
    { name: "Cheeseburger", desc: "Cheeseburger-style.", price: "Priced on call" },
    { name: "Gluten-Free", desc: "Gluten-free base.", price: "Priced on call" },
  ],
} as const;

/**
 * Deli menu — REAL TEXT, grouped (fixing the old image-only menus).
 * The handoff does not provide a full priced menu, so items are described
 * generically with "priced in-store / on call" rather than invented prices.
 */
export type MenuItem = { name: string; desc?: string; price?: string };
export type MenuGroup = { id: string; title: string; note?: string; items: MenuItem[] };

export const MENU: MenuGroup[] = [
  {
    id: "breakfast",
    title: "Breakfast",
    note: "Made to order, served roughly 6:30am–2pm. Call ahead or order on Toast.",
    items: [
      { name: "Breakfast Sandwiches", desc: "Egg, cheese & your choice of meat on a roll, bagel or wrap." },
      { name: "Breakfast Pizza (single serving)", desc: "A slice of the signature focaccia breakfast pizza." },
      { name: "Western Omelet Sandwich", desc: "Ham, peppers, onions & egg." },
      { name: "Corned Beef Hash & Eggs", desc: "Diner classic, made fresh." },
      { name: "Bagels & Pastries", desc: "Toasted bagels with spreads and morning pastries." },
    ],
  },
  {
    id: "lunch",
    title: "Lunch — Sandwiches & Subs",
    note: "Deli sandwiches and subs made to order. Build yours your way.",
    items: [
      { name: "Italian Sub", desc: "Ham, salami, capicola, provolone & the works." },
      { name: "Turkey Club", desc: "Roast turkey, bacon, lettuce, tomato & mayo." },
      { name: "Roast Beef", desc: "Sliced roast beef, your choice of cheese & toppings." },
      { name: "Chicken Salad Sandwich", desc: "House chicken salad on your choice of bread." },
      { name: "Veggie Sandwich", desc: "Fresh vegetables, cheese & spreads." },
      { name: "Build Your Own", desc: "Pick your bread, protein, cheese & toppings." },
    ],
  },
  {
    id: "boxed",
    title: "Boxed Lunches",
    note: "Great for teams, meetings and travel days. Order from the menu or build a custom box for a quote.",
    items: [
      { name: "Classic Boxed Lunch", desc: "Sandwich or sub, side & a cookie, boxed and labeled." },
      { name: "Team Boxed Lunch", desc: "Built for home & visiting sports teams — bulk orders welcome." },
      { name: "Custom Box", desc: "Tell us your headcount and preferences; we'll quote it." },
    ],
  },
  {
    id: "sides",
    title: "Sides & Extras",
    items: [
      { name: "Chips & Snacks" },
      { name: "Fresh-baked Cookies" },
      { name: "Cold Drinks" },
    ],
  },
];

/** A few hero deli items for the homepage "Deli" strip. */
export const DELI_HIGHLIGHTS = [
  { name: "Breakfast Sandwiches", desc: "Egg & cheese, your way — made to order." },
  { name: "Italian Sub", desc: "Stacked deli meats, provolone & the works." },
  { name: "Turkey Club", desc: "Roast turkey, bacon, lettuce & tomato." },
] as const;
