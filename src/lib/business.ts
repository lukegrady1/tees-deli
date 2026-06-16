/**
 * Single source of truth for TEE's Deli & Catering business facts.
 * All facts here are from the project handoff (DESIGN.md §2). Do NOT invent
 * menu items, prices, hours or testimonials — mark unknowns as "priced on call".
 */

export const BIZ = {
  name: "TEE's Deli & Catering",
  shortName: "TEE's Deli",
  url: "https://teesdeli.com",
  tagline: "Catering that makes you look good.",
  phone: "(978) 729-2337",
  phoneHref: "tel:+19787292337",
  email: "teesdelimart@msn.com",
  emailHref: "mailto:teesdelimart@msn.com",
  address: {
    street: "26 West Boylston Street, Unit #5",
    city: "West Boylston",
    state: "MA",
    zip: "01583",
    full: "26 West Boylston Street, Unit #5, West Boylston, MA 01583",
  },
  // Approx geo for West Boylston, MA storefront (used for JSON-LD + map).
  geo: { lat: 42.366, lng: -71.785 },
  serviceArea: "Greater Worcester / West Boylston, MA",
  movedNote:
    "We moved from Worcester about two years ago — find us now in West Boylston. (Google Maps may still show our old, permanently closed Southbridge Street address.)",
  toastUrl:
    "https://www.toasttab.com/tees-deli-catering-26-west-boylston-street",
  facebookUrl: "https://www.facebook.com/teesdeli",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=TEE%27s+Deli+%26+Catering+26+West+Boylston+Street+West+Boylston+MA+01583",
  mapEmbedUrl:
    "https://www.google.com/maps?q=26+West+Boylston+Street,+West+Boylston,+MA+01583&output=embed",
} as const;

/** Hours are presented as current/managed — never a frozen single date. */
export const HOURS = {
  walkIn: {
    label: "Walk-in storefront",
    summary: "Roughly 6:30am – 2pm",
    note: "Hours flex as catering jobs come in — call ahead and we'll tell you what's open today.",
  },
  catering: {
    label: "Pre-scheduled catering",
    summary: "5am – 10pm, 7 days a week",
    note: "Booked in advance, any day of the week.",
  },
  consults: {
    label: "Catering consults",
    summary: "Call anytime 6am – 10pm",
    note: "Any day — talk to a real person about your event.",
  },
} as const;

/** Approximate walk-in window used only to compute an "open now"-style chip. */
export const WALK_IN_WINDOW = { openHour: 6.5, closeHour: 14 } as const;

export const STATS = {
  recommend: "96%",
  recommendLabel: "of Facebook reviewers recommend us",
} as const;

/** Paraphrased review sentiments (never paste long verbatim reviews). */
export const REVIEW_SENTIMENTS = [
  {
    quote:
      "Quick, friendly service and food that shows up fresh — exactly what you want when you're feeding a crowd.",
    attribution: "Paraphrased from recent reviews",
  },
  {
    quote:
      "The go-to for visiting teams — quality, fair price, and they're always on time.",
    attribution: "Paraphrased from recent reviews",
  },
] as const;
