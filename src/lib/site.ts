export const SITE = {
  name: "A&O Kreative",
  tagline: "Crafting brands that command",
  promise: "We build the software, and we bring you the customers.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aokreative.com",
  email: "info@aokreative.com",
  phone: "0182297245",
  whatsapp: "https://wa.me/254182297245",
  socials: {
    instagram: "https://www.instagram.com/a.o_kreative/",
    tiktok: "https://www.tiktok.com/@aokreative",
    linkedin: "https://www.linkedin.com/company/a-o-kreative/",
  },
  /** Google Business Profile on Maps. */
  maps: "https://maps.app.goo.gl/DgL3CeZpcfbM7Rw9A",
} as const;

export type NavItem = { label: string; href: string; note?: string };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/* ---------------------------------------------------------------
   Products. Status drives every CTA — see spec §1.1.
   The CRM is deliberately absent: internal tool, not for sale.
--------------------------------------------------------------- */
export type ProductStatus = "live" | "building";

export type Product = {
  slug: string;
  name: string;
  status: ProductStatus;
  statusLabel: string;
  summary: string;
  audience: string;
  href: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: "duka-pos",
    name: "Duka POS",
    status: "live",
    statusLabel: "Live now",
    summary:
      "Retail point of sale built for how shops here actually run — offline when the network drops, M-PESA when it doesn't, and debt reminders that go out on their own.",
    audience: "Kiosks, dukas, retail chains and wholesalers",
    href: "/products/duka-pos",
  },
  {
    slug: "ams",
    name: "Agency Management System",
    status: "live",
    statusLabel: "Live now",
    summary:
      "Policy administration, renewals and commission tracking for insurance agencies and brokerages, in one system instead of five spreadsheets.",
    audience: "Insurance agencies and brokerages",
    href: "/products/ams",
  },
];

/* ---------------------------------------------------------------
   Duka POS pricing — confirmed from the live app, 24 Aug 2026.
   Signup happens in the app, not on this site.
--------------------------------------------------------------- */
export type Tier = {
  name: string;
  swahili: string;
  price: number | null;
  priceLabel: string;
  blurb: string;
  features: string[];
  cta: { label: string; kind: "demo" | "sales" };
  featured?: boolean;
};

export const DUKA_TIERS: Tier[] = [
  {
    name: "Starter",
    swahili: "Duka Ndogo",
    price: 2999,
    priceLabel: "KES 2,999",
    blurb: "A single small kiosk or duka just getting started.",
    features: [
      "1 shop",
      "Up to 2 staff",
      "Up to 500 products",
      "Offline selling",
      "One-tap WhatsApp/SMS debt reminders",
      "Receipts & daily sales",
    ],
    cta: { label: "Book a demo", kind: "demo" },
  },
  {
    name: "Standard",
    swahili: "Duka",
    price: 5999,
    priceLabel: "KES 5,999",
    blurb: "A busy single shop that wants to get paid on time.",
    features: [
      "Everything in Starter",
      "Up to 6 staff",
      "Up to 3,000 products",
      "Automated debt reminders",
      "Full sales & profit reports",
      "M-PESA payments & split tender",
    ],
    cta: { label: "Book a demo", kind: "demo" },
    featured: true,
  },
  {
    name: "Advanced",
    swahili: "Duka Biashara",
    price: 12999,
    priceLabel: "KES 12,999",
    blurb: "A growing business with more than one branch.",
    features: [
      "Everything in Standard",
      "Up to 3 shops",
      "Up to 20 staff",
      "Up to 12,000 products",
      "Loyalty & customer points",
      "Priority support",
    ],
    cta: { label: "Book a demo", kind: "demo" },
  },
  {
    name: "Enterprise",
    swahili: "Duka Mtandao",
    price: null,
    priceLabel: "Custom pricing",
    blurb: "A chain or wholesaler running many shops and a warehouse.",
    features: [
      "Everything in Advanced",
      "Unlimited shops & staff",
      "Unlimited products",
      "Warehouse & stock transfers",
      "API access",
      "Dedicated account manager",
    ],
    cta: { label: "Contact sales", kind: "sales" },
  },
];

/* Signup lives in the app. UTMs attached so trial starts are attributable
   to this site — without them we cannot tell if the site produces customers. */
export const DUKA_APP_URL =
  process.env.NEXT_PUBLIC_DUKA_APP_URL ?? "https://dukapos.shop";

export function dukaTrialLink(tier?: string) {
  const u = new URL("/signup", DUKA_APP_URL);
  u.searchParams.set("utm_source", "aokreative");
  u.searchParams.set("utm_medium", "website");
  u.searchParams.set("utm_campaign", "duka_pos_trial");
  if (tier) u.searchParams.set("utm_content", tier.toLowerCase());
  return u.toString();
}

/* ---------------------------------------------------------------
   Cal.com booking.

   Five event types exist, but only three belong on a public page — a
   stranger should never be able to book "Client Onboarding". The other
   two are unlisted and shared directly with people who already work
   with us.
--------------------------------------------------------------- */
export const CAL_USERNAME =
  process.env.NEXT_PUBLIC_CAL_USERNAME ?? "a-o-kreative-rblh1w";

export type CalEvent = {
  slug: string;
  name: string;
  minutes: number;
  purpose: string;
  who: string;
  featured?: boolean;
};

export const CAL_EVENTS_PUBLIC: CalEvent[] = [
  {
    slug: "discovery-call",
    name: "Discovery call",
    minutes: 30,
    purpose:
      "We learn what your business does, what's not working, and whether we're the right people to fix it.",
    who: "Start here if we haven't spoken before.",
    featured: true,
  },
  {
    slug: "marketing-strategy-session",
    name: "Marketing strategy session",
    minutes: 60,
    purpose:
      "A proper dig into your funnel — what you're spending, what it's returning, and where the leaks are.",
    who: "For businesses already marketing and unsure it's working.",
  },
  {
    slug: "ai-automation-consultation",
    name: "AI automation consultation",
    minutes: 45,
    purpose:
      "Where AI agents and automation genuinely save time in your business, and where they'd just add moving parts.",
    who: "For teams drowning in manual, repeatable work.",
  },
];

/* Existing clients only — deliberately not linked from the public site. */
export const CAL_EVENTS_PRIVATE: CalEvent[] = [
  {
    slug: "client-onboarding",
    name: "Client onboarding",
    minutes: 60,
    purpose: "Kick-off for new clients.",
    who: "Sent directly once an engagement is agreed.",
  },
  {
    slug: "follow-up-call",
    name: "Follow-up call",
    minutes: 30,
    purpose: "Continuing an existing conversation.",
    who: "Shared by your contact.",
  },
];

export function calLink(slug: string) {
  return `${CAL_USERNAME}/${slug}`;
}

/* ---------------------------------------------------------------
   Agency Management System: live since 3 December 2026.
   Demos are booked through the Cal.com popup on this site (CalButton). There is no AMS-specific event type
   yet, so this points at the discovery call; create an "ams-demo"
   event in Cal.com and change the slug here to switch every button.
--------------------------------------------------------------- */
export const AMS_LAUNCH_LABEL = "3 December 2026";
export const AMS_DEMO_EVENT = "discovery-call";


/* Duka POS demos: same setup as AMS. Swap the slug for a "duka-demo"
   event once one exists in Cal.com. */
export const DUKA_DEMO_EVENT = "discovery-call";

/** Duka POS's own YouTube channel and the setup guide shown on the product page. */
export const DUKA_YOUTUBE = {
  channel: "https://www.youtube.com/@DukaPOS-Global",
  setupVideo: {
    id: "t0KOJOcK5tA",
    title: "Duka POS set up guide",
    description:
      "A short walkthrough of setting up Duka POS, the point of sale for shops in Kenya, from the Duka POS team.",
    uploadDate: "2026-12-07T10:03:37Z",
    duration: "PT1M59S",
  },
} as const;


/* ---------------------------------------------------------------
   AMS pricing, from the plan picker in the AMS app (3 Dec 2026).
   Billed monthly in KES through Paystack (M-Pesa or card).
--------------------------------------------------------------- */
export type AmsTier = {
  name: string;
  price: number;
  priceLabel: string;
  bestFor: string;
  limits: string[];
  featured?: boolean;
};

export const AMS_TIERS: AmsTier[] = [
  {
    name: "Starter",
    price: 3500,
    priceLabel: "KES 3,500",
    bestFor: "A solo agent or a small office getting started.",
    limits: ["Up to 3 team members", "1 owner", "300 active policies"],
  },
  {
    name: "Growth",
    price: 7000,
    priceLabel: "KES 7,000",
    bestFor: "A growing agency with a team of agents.",
    limits: ["Up to 10 team members", "Up to 2 owners", "Unlimited policies"],
  },
  {
    name: "Enterprise",
    price: 15000,
    priceLabel: "KES 15,000",
    bestFor: "An established agency with several branches or teams.",
    limits: ["Up to 25 team members", "Up to 3 owners", "Unlimited policies"],
  },
  {
    name: "Enterprise Plus",
    price: 30000,
    priceLabel: "KES 30,000",
    bestFor: "A large agency or broker that needs no limits.",
    limits: ["Unlimited team members", "Unlimited owners", "Unlimited policies"],
  },
];

export const AMS_INCLUDED = [
  "Clients and policies in one place",
  "Commission tracking and insurer statement matching",
  "Receipts by M-Pesa, bank or cheque",
  "Agent commission rates, earnings and payouts",
  "Renewal pipeline: contacted, quoted, renewed or lost",
  "Monthly reports and CSV exports",
  "Owner, Manager and Agent roles with invites",
  "6 languages and 4 currencies (KES, TZS, UGX, USD)",
];

/* ---------------------------------------------------------------
   Services and case studies live in src/content — they are content,
   not configuration, and they are long enough to deserve their own
   files. Re-exported here so existing imports keep working.
--------------------------------------------------------------- */
export { SERVICES, serviceBySlug, PROCESS, TESTIMONIALS, FAQS } from "@/content/services";
export type { Service, ServiceItem } from "@/content/services";
export { CASE_STUDIES, caseStudyBySlug, HEADLINE_STATS } from "@/content/case-studies";
export type { CaseStudy, Metric } from "@/content/case-studies";
export { ARTICLES, ARTICLE_CATEGORIES, articleBySlug } from "@/content/articles";
export type { Article } from "@/content/articles";

export const INTERESTS = [
  { value: "brand-strategy", label: "Brand strategy" },
  { value: "web-design", label: "Website design & development" },
  { value: "content-social", label: "Content & social" },
  { value: "campaigns", label: "Campaigns" },
  { value: "ads-growth", label: "Ads & growth" },
  { value: "ai-automation", label: "AI & automation" },
  { value: "pos-erp", label: "POS & ERP systems" },
  { value: "duka-pos", label: "Duka POS" },
  { value: "ams", label: "Agency Management System" },
  { value: "other", label: "Something else" },
] as const;

export const INTEREST_VALUES = INTERESTS.map((i) => i.value);
