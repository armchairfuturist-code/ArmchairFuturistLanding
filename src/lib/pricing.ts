/**
 * Shared pricing, single source of truth across UI components and structured data.
 * Update here and both UI and SEO schema stay in sync.
 *
 * Previously split across constants.ts (COACHING_PACKAGES for UI) and
 * pricing.ts (PRICING for SEO), now consolidated.
 */

export type CurrencyCode = 'EUR' | 'USD';

/**
 * Prices are set in EUR, and every USD figure on the site is a conversion at
 * EUR_USD_RATE. So the EUR numbers are stable and the USD numbers move when
 * the euro does: re-derive them here and the labels, the structured data and
 * llms.txt all follow. Update EUR_USD_RATE before quoting a USD price to a
 * client whose invoice is in dollars.
 */

// ── Service pricing (used by StructuredData + ServicesSection) ──

export const SERVICES_PRICING = {
  roadmapAudit: {
    name: "Agent Permission Audit",
    priceUSD: 497,
    priceEUR: 417,
    currency: "USD" as const,
    description:
      "A 90-minute working session that maps what to automate, buy, or build, scored against current-generation agents and tooling. Written report and video walkthrough, yours to keep.",
  },
  roadmapFirstFix: {
    name: "Agent Permission Audit + First Fix",
    priceUSD: 999,
    priceEUR: 849,
    currency: "USD" as const,
    description:
      "Everything in the Agent Permission Audit, plus the first ranked workflow fixed live within 14 days. Full $999 credited toward the first month of Done-With-You Monthly or a Agent Department Provisioning build started within 30 days.",
  },
  selfSufficiency: {
    name: "AI Self-Sufficiency Program",
    // 2497 / 1.17 = 2134 → charm-rounded to 2147 (keeps the 7-ending brand).
    priceUSD: 2497,
    priceEUR: 2147,
    currency: "USD" as const,
    description:
      "An 8-week build sprint where you ship a launched AI-powered service or brand, with 10–15 coaching sessions and async support throughout.",
  },
  digitalIdentity: {
    // Key name kept for the intake pipeline; offer redefined 2026-12-17.
    name: "Landing Page + Visibility Package",
    price: 600,
    priceUSD: 600,
    priceEUR: 510,
    minPrice: 600,
    maxPrice: 1200,
    minPriceUSD: 600,
    maxPriceUSD: 1200,
    minPriceEUR: 510,
    maxPriceEUR: 1020,
    currency: "USD" as const,
    description:
      "Anyone can AI-build a website now. Almost nobody gets found. Landing page and visibility layer built together: the page buyers land on, and the signals search engines and AI assistants use to cite you. Estimate by complexity via WhatsApp.",
  },
  customAiProvisioning: {
    name: "Agent Department Provisioning",
    price: 1000,
    priceUSD: 1000,
    minPrice: 1000,
    maxPrice: 5000,
    minPriceUSD: 1000,
    maxPriceUSD: 5000,
    minPriceEUR: 850,
    maxPriceEUR: 4250,
    currency: "USD" as const,
    description:
      "Done-for-you private AI command center with API integrations, workflow automation, and secure infrastructure, owned by the client.",
  },
  doneWithYouCore: {
    name: "Done-With-You AI Implementation, Monthly (Core)",
    priceUSD: 1000,
    priceEUR: 850,
    currency: "USD" as const,
    description:
      "Monthly done-with-you AI consulting for established, owner-led businesses. Two 60-minute working sessions, WhatsApp async, one agent department, supervised by exception, workflow log and runbook. Month to month, cancel anytime.",
  },
  doneWithYouPlus: {
    name: "Done-With-You AI Implementation, Monthly (Plus)",
    priceUSD: 1500,
    priceEUR: 1275,
    currency: "USD" as const,
    description:
      "Everything in Core, plus a build block between sessions where Alex builds the agreed piece on temporary keys, and priority async. Month to month, cancel anytime.",
  },
  speedToLead: { name: "Speed-to-Lead Reply System", priceUSD: 1000, maxPriceUSD: 1500, minPriceUSD: 1000, minPriceEUR: 850, maxPriceEUR: 1275, priceEUR: 850, currency: "USD" as const, description: "Enquiry replies drafted in your voice with a human approval step, one channel wired, runbook and training at handoff." },
  intakeTriage: { name: "Intake Triage", priceUSD: 1000, maxPriceUSD: 2000, minPriceUSD: 1000, minPriceEUR: 850, maxPriceEUR: 1700, priceEUR: 850, currency: "USD" as const, description: "Intake classified, routed, and drafted where a draft helps, with checkpoints where a person decides." },
  knowledgeSystem: { name: "Knowledge System From Your Documents", priceUSD: 1500, maxPriceUSD: 3000, minPriceUSD: 1500, minPriceEUR: 1275, maxPriceEUR: 2550, priceEUR: 1275, currency: "USD" as const, description: "Answers from the business's own documents, with sources shown and gaps named instead of invented." },
  customSkill: { name: "Custom Skill", priceUSD: 1500, maxPriceUSD: 3000, minPriceUSD: 1500, minPriceEUR: 1275, maxPriceEUR: 2550, priceEUR: 1275, currency: "USD" as const, description: "One repeat routine turned into a skill file the team owns: inputs, checks, examples, and what done means." },
  processRedesign: { name: "Process Redesign, Then Automation", priceUSD: 2000, maxPriceUSD: 4000, minPriceUSD: 2000, minPriceEUR: 1700, maxPriceEUR: 3400, priceEUR: 1700, currency: "USD" as const, description: "Map how work actually moves, cut steps that should not exist, and automate what survived until the first automation is live." },
  websiteThatGetsSeen: { name: "Website That Gets Seen", priceUSD: 1000, priceEUR: 850, currency: "USD" as const, description: "A website that says what you do, in your voice, built to be found by people and cited by AI answers. Fixed quote after a fit call." },
  fullProvisioning: { name: "Full Agent Department Provisioning", priceUSD: 3000, maxPriceUSD: 5000, minPriceUSD: 3000, minPriceEUR: 2550, maxPriceEUR: 4250, priceEUR: 2550, currency: "USD" as const, description: "Multiple systems and integrations, with agent installation when the process earns it. Larger builds are phased above $5,000." },
  speakingFacilitation: {
    name: "Executive Roundtables & Workshops",
    currency: "USD" as const,
    description:
      "Facilitated AI strategy sessions for leadership teams. Executive roundtables, team workshops, and strategy facilitation to move from AI discussions to AI decisions.",
  },

} as const;

// ── Coaching / mentoring packages (used by MentoringSection) ──

export interface CoachingPackage {
  id: string;
  name: string;
  sessions: number;
  totalPrice: number;
  totalPriceUSD: number;
  pricePerSession: number;
  pricePerSessionUSD: number;
  discountPercent: number;
  savings: number;
  savingsUSD: number;
  description: string;
  features: string[];
  popular: boolean;
  /** Optional upsell note rendered under the pack features. */
  upgradeNote?: string;
}

export const COACHING_PACKAGES: CoachingPackage[] = [
  {
    id: 'single',
    name: 'Single Session',
    sessions: 1,
    totalPrice: 100,
    totalPriceUSD: 120,
    pricePerSession: 100,
    pricePerSessionUSD: 120,
    discountPercent: 0,
    savings: 0,
    savingsUSD: 0,
    description:
      "Bring the stuck task. Leave with it running and a summary you can repeat without me.",
    features: [
      'One 60-minute video session',
      'Focused on your specific challenge or question',
      'No commitment or package to manage',
      'Session summary with key insights',
    ],
    popular: false,
  },
  {
    id: 'pack-5',
    name: '5-Session Pack',
    sessions: 5,
    totalPrice: 475,
    totalPriceUSD: 570,
    pricePerSession: 95,
    pricePerSessionUSD: 114,
    discountPercent: 5,
    savings: 25,
    savingsUSD: 30,
    description:
      'A month of live work, one bottleneck at a time, until the tools stop feeling like weather.',
    features: [
      'Judgment coaching on your live work',
      'Priority scheduling',
      'Progress tracking between sessions',
      'Personalized learning roadmap',
    ],
    popular: false,
  },
  {
    id: 'pack-10',
    name: '10-Session Pack',
    sessions: 10,
    totalPrice: 900,
    totalPriceUSD: 1100,
    pricePerSession: 90,
    pricePerSessionUSD: 110,
    discountPercent: 10,
    savings: 100,
    savingsUSD: 100,
    description:
      'Deeper work with async support between sessions. This is where owners stop asking what AI can do and start deciding what it should own.',
    features: [
      'Everything in 5-Session Pack',
      'Custom AI literacy curriculum',
      'Between-session async support',
      'Quarterly progress review',
    ],
    popular: false,
  },
  {
    id: 'pack-20',
    name: '20-Session Pack',
    sessions: 20,
    totalPrice: 1700,
    totalPriceUSD: 2000,
    pricePerSession: 85,
    pricePerSessionUSD: 100,
    discountPercent: 15,
    savings: 300,
    savingsUSD: 400,
    description:
      'A quarter of judgment transfer, as low as $100 a session. Supervise agent teams, set permissions, handle exceptions. Run it without me.',
    features: [
      'Everything in 10-Session Pack',
      'Between-session follow-up on session-related topics (WhatsApp)',
      'Custom session planning',
      'Priority scheduling & rescheduling',
    ],
    upgradeNote:
      'If you want hands-on co-building, the 8-Week Build Sprint adds a structured playbook, async support, and a fixed deliverable by week 8. Amounts paid here credit toward the Program.',
    popular: true,
  },
];

// ── Derived values ──

/** Coaching packages keyed by id for O(1) lookup */
export const COACHING_PACKAGES_BY_ID: Record<string, CoachingPackage> = Object.fromEntries(
  COACHING_PACKAGES.map((p) => [p.id, p]),
);

// ── Backward-compat aliases (for StructuredData) ──

export const PRICING = SERVICES_PRICING;
export type PricingKey = keyof typeof SERVICES_PRICING;

/** Coaching entries in the old flat format used by StructuredData */
export const COACHING_PRICING: Record<string, { name: string; price: number; currency: string; description: string }> = Object.fromEntries(
  COACHING_PACKAGES.map((pkg) => [
    pkg.id,
    { name: pkg.name, price: pkg.totalPrice, currency: 'EUR', description: pkg.description },
  ]),
);

export const EUR_USD_RATE = 1.17;

// ── Currency selection (the deep selector over the dual-currency fields) ──

/** ISO-3166 region codes whose default currency is the euro. */
export const EURO_COUNTRIES = new Set([
  'DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'PT', 'IE', 'FI',
  'GR', 'SK', 'LT', 'SI', 'LV', 'EE', 'CY', 'LU', 'MT', 'HR',
]);

/** Currency-correct price fields for one coaching package. */
export interface PricingView {
  total: number;
  perSession: number;
  savings: number;
}

/** Select the currency-correct price fields for a coaching package. */
export function resolvePricing(
  pkg: CoachingPackage,
  currency: CurrencyCode,
): PricingView {
  return currency === 'USD'
    ? { total: pkg.totalPriceUSD, perSession: pkg.pricePerSessionUSD, savings: pkg.savingsUSD }
    : { total: pkg.totalPrice, perSession: pkg.pricePerSession, savings: pkg.savings };
}

function money(amount: number, currency: CurrencyCode): string {
  const symbol = currency === 'EUR' ? '€' : '$';
  return `${symbol}${amount.toLocaleString('en-US')}`;
}

/** Format a scoped service's price range in the active currency. */
export function formatServicePrice(
  service: typeof SERVICES_PRICING.digitalIdentity | typeof SERVICES_PRICING.customAiProvisioning,
  currency: CurrencyCode,
): string {
  const min = currency === 'EUR' ? service.minPriceEUR : service.minPriceUSD;
  const max = currency === 'EUR' ? service.maxPriceEUR : service.maxPriceUSD;
  return `${money(min, currency)} – ${money(max, currency)}`;
}

/**
 * Canonical dual-label price strings. Policy (2026-08-31 critique): every
 * price on every surface shows both currencies, "$497 (€417)", so no
 * surface depends on a toggle and no visitor sees a currency they didn't
 * choose. Format helpers here are the single source of truth for UI,
 * emails, FAQs, and schema.
 */
export function formatDualPrice(amountUSD: number, amountEUR: number): string {
  return `$${amountUSD.toLocaleString('en-US')} (€${amountEUR.toLocaleString('en-US')})`;
}

/** Dual-label range: "$1,000–$5,000 (€850–€4,250)". */
export function formatDualRange(
  minUSD: number, maxUSD: number, minEUR: number, maxEUR: number,
): string {
  return `$${minUSD.toLocaleString('en-US')}–$${maxUSD.toLocaleString('en-US')} (€${minEUR.toLocaleString('en-US')}–€${maxEUR.toLocaleString('en-US')})`;
}

/** Agent Permission Audit price, dual label. */
export const AUDIT_PRICE_LABEL = formatDualPrice(
  SERVICES_PRICING.roadmapAudit.priceUSD,
  SERVICES_PRICING.roadmapAudit.priceEUR,
);

/** Roadmap + First Fix price, dual label. */
export const AUDIT_FIRST_FIX_LABEL = formatDualPrice(
  SERVICES_PRICING.roadmapFirstFix.priceUSD,
  SERVICES_PRICING.roadmapFirstFix.priceEUR,
);

/** Self-Sufficiency Program price, dual label. */
export const PROGRAM_PRICE_LABEL = formatDualPrice(
  SERVICES_PRICING.selfSufficiency.priceUSD,
  SERVICES_PRICING.selfSufficiency.priceEUR,
);

/** Landing Page + Visibility Package range, dual label. */
export const DIGITAL_IDENTITY_LABEL = formatDualRange(
  SERVICES_PRICING.digitalIdentity.minPriceUSD,
  SERVICES_PRICING.digitalIdentity.maxPriceUSD,
  SERVICES_PRICING.digitalIdentity.minPriceEUR,
  SERVICES_PRICING.digitalIdentity.maxPriceEUR,
);

/** Done-With-You Monthly Core price, dual label. */
export const DONE_WITH_YOU_CORE_LABEL = formatDualPrice(
  SERVICES_PRICING.doneWithYouCore.priceUSD,
  SERVICES_PRICING.doneWithYouCore.priceEUR,
);

/** Done-With-You Monthly Plus price, dual label. */
export const DONE_WITH_YOU_PLUS_LABEL = formatDualPrice(
  SERVICES_PRICING.doneWithYouPlus.priceUSD,
  SERVICES_PRICING.doneWithYouPlus.priceEUR,
);

/** Agent Department Provisioning range, dual label. */
export const CUSTOM_PROVISIONING_RANGE_LABEL = formatDualRange(
  SERVICES_PRICING.customAiProvisioning.minPriceUSD,
  SERVICES_PRICING.customAiProvisioning.maxPriceUSD,
  SERVICES_PRICING.customAiProvisioning.minPriceEUR,
  SERVICES_PRICING.customAiProvisioning.maxPriceEUR,
);

/** 1-on-1 Guidance range, dual label, derived from the coaching packs so it cannot diverge. */
export const GUIDANCE_RANGE_LABEL = (() => {
  const low = COACHING_PACKAGES_BY_ID['pack-5'];
  const high = COACHING_PACKAGES_BY_ID['pack-20'];
  return formatDualRange(low.totalPriceUSD, high.totalPriceUSD, low.totalPrice, high.totalPrice);
})();

/**
 * Per-pack dual label derived from COACHING_PACKAGES so single sessions
 * cannot diverge. Locality: the lookup lives in this pricing module next
 * to the pack records; callers leverage this seam instead of hardcoding
 * numbers, and each section adapter renders the returned interface string.
 */
export function packLabel(id: string): string {
  const pack = COACHING_PACKAGES_BY_ID[id];
  if (!pack) throw new Error(`Unknown coaching pack: ${id}`);
  return formatDualPrice(pack.totalPriceUSD, pack.totalPrice);
}

/** Single Session price, dual label, reads from COACHING_PACKAGES. */
export const SINGLE_SESSION_LABEL = packLabel('single');

/** Cheapest mentoring per-session price (20-pack volume pricing), dual label. */
export const MENTORING_AS_LOW_AS_LABEL = (() => {
  const pack = COACHING_PACKAGES_BY_ID['pack-20'];
  return formatDualPrice(pack.pricePerSessionUSD, pack.pricePerSession);
})();

/** 5-Session Pack price, dual label, reads from COACHING_PACKAGES. */
export const PACK_5_LABEL = packLabel('pack-5');

/** 10-Session Pack price, dual label, reads from COACHING_PACKAGES. */
export const PACK_10_LABEL = packLabel('pack-10');

/** 20-Session Pack price, dual label, reads from COACHING_PACKAGES. */
export const PACK_20_LABEL = packLabel('pack-20');

/**
 * Price range for structured data. USD-only: mixing EUR-base coaching
 * numbers with USD service numbers produced a bogus "$100 - $2000" range.
 */
export function formatSchemaPriceRange(): string {
  const usdPrices = [
    ...Object.values(SERVICES_PRICING)
      .filter((svc) => 'priceUSD' in svc)
      .map((svc) => (svc as { priceUSD: number }).priceUSD),
    ...COACHING_PACKAGES.map((p) => p.pricePerSessionUSD),
    SERVICES_PRICING.customAiProvisioning.maxPriceUSD,
  ];
  return `$${Math.min(...usdPrices).toLocaleString('en-US')} - $${Math.max(...usdPrices).toLocaleString('en-US')}`;
}

/**
 * Pick the default display currency for a visitor. A stored preference
 * wins; otherwise the locale's region is matched against the eurozone;
 * otherwise USD. Pure, no DOM access.
 */
export function resolveDefaultCurrency(
  locale: string | undefined,
  stored: string | null | undefined,
): CurrencyCode {
  if (stored === 'EUR' || stored === 'USD') return stored;
  if (locale) {
    const region = locale.trim().toUpperCase().split(/[-_]/).pop();
    if (region && EURO_COUNTRIES.has(region)) return 'EUR';
  }
  return 'USD';
}