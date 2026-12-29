import { buildWhatsAppHref, SITE_URL } from "@/lib/constants";
import { AUDIT_FIRST_FIX_LABEL, SERVICES_PRICING } from "@/lib/pricing";

/** Service path content and the icon-key seam consumed by the homepage adapter. */
export type ServicePriceKey =
  | "roadmapAudit"
  | "selfSufficiency"
  | "guidanceRange"
  | "digitalIdentity"
  | "customAiProvisioning"
  | "doneWithYou";

export interface ServiceTier {
  name: string;
  tag: string;
  description: string;
  features: string[];
  cta: string;
  ctaLink: string;
  highlighted: boolean;
  icon: string;
  note?: string;
  priceKey: ServicePriceKey;
}

export interface ServicePath {
  id: string;
  label: string;
  title: string;
  kicker: string;
  description: string;
  tiers: ServiceTier[];
}

export const SERVICE_PATHS: ServicePath[] = [
  {
    id: "together",
    label: "Guidance & Education",
    title: "We Do It Together",
    kicker: "Judgment you keep, not tool tricks that expire",
    description:
      "We work on what's already on your desk. Tools change monthly. What you keep is judgment: what to automate, what to approve, what never to hand over. Packs build that judgment. Done-with-you turns it into a department your team runs without me.",
    tiers: [
      {
        name: SERVICES_PRICING.roadmapAudit.name,
        priceKey: "roadmapAudit",
        tag: "Agent Permission Audit",
        description:
          "See what your agents can touch, what's revocable and logged, and where a literal-minded agent does damage. Then get the ranked roadmap: automate, buy, build, or leave alone. 90 minutes on your actual workflows. Add the first fix and workflow #1 goes live with me, credited toward monthly.",
        features: [
          "90-minute deep discovery call",
          "Permission map: access, revocability, logging, damage points",
          "Ranked by time saved and revenue impact",
          "Written report + video walkthrough, yours to keep",
          "Includes current-generation agent and tooling review",
        ],
        cta: "Get the Agent Permission Audit",
        ctaLink: "/audit",
        highlighted: false,
        icon: "Compass",
        note: `Or ${AUDIT_FIRST_FIX_LABEL} with first fix credited. Three ranked actions or you do not pay.`,
      },
      {
        name: "1-on-1 AI Guidance",
        priceKey: "guidanceRange",
        tag: "5, 10 and 20 packs",
        description:
          "Learn to supervise agent teams: evals, permissions, exception-handling, on your live work. Tool fluency expires monthly. Judgment doesn't. Five, ten, or twenty sessions, until you run agents without me in the room.",
        features: [
          "60-minute 1-on-1 video sessions",
          "Evals, permissions, and exception-handling on live work",
          "Custom to your role and goals",
          "Recording + follow-up notes",
          "Flexible scheduling",
        ],
        cta: "Browse Session Packs",
        ctaLink: "#ai-guidance",
        highlighted: false,
        icon: "BookOpen",
        note: "5, 10, and 20-session packs save up to 15%",
      },
      {
        name: "Done-With-You, Monthly",
        priceKey: "doneWithYou",
        tag: "One agent department",
        description:
          "One agent department in Core. Two in Plus, or one plus the eval suite. Permission list, verifier, supervision by exception. Two sessions a month, WhatsApp between them, department log throughout.",
        features: [
          "Two 60-minute working sessions a month, on your live work",
          "WhatsApp async between sessions",
          "Permission list, verifier, and evals included from day one",
          "Department log and runbook entries for everything that ships",
          "Plus tier adds a build block between sessions",
        ],
        cta: "See how a month works",
        ctaLink: "/done-with-you",
        highlighted: false,
        icon: "Zap",
        note: "Month to month, cancel anytime. Temporary keys, permanent ownership.",
      },
    ],
  },
  {
    id: "foryou",
    label: "Done-For-You Implementation",
    title: "I Do It For You",
    kicker: "Agent systems with guardrails, built and shipped",
    description:
      "Need a working system? I design what agents can access, what needs your approval, and what stays human. Then I build it and hand it over. Temporary keys, permanent ownership.",
    tiers: [
      {
        name: SERVICES_PRICING.digitalIdentity.name,
        priceKey: "digitalIdentity",
        tag: "Estimate via WhatsApp",
        description:
          "Get found, and get transacted with. Booking, intake, and docs your customers' agents can use, plus the visibility layer AI assistants cite. Anyone can AI-build a website now. Almost nobody is operable by an agent.",
        features: [
          "First-screen promise-match and answer-first copy",
          "Entity, schema, and sameAs consistency checks",
          "Crawler and raw-HTML readability checks",
          "Buyer-query map and internal links at higher complexity",
          "You own the code, content, and keys",
        ],
        cta: "See the package",
        ctaLink: "/intake/digital-identity",
        highlighted: false,
        icon: "Globe",
      },
      {
        name: SERVICES_PRICING.customAiProvisioning.name,
        priceKey: "customAiProvisioning",
        tag: "1–2 Weeks",
        description:
          "One agent department, live in phases, starting where you leak: speed to lead, answers from your own documents, intake triage. Named permissions, a verifier, evals. Open standard, so you're never locked in. Custom skills and process redesign go in where they earn their place.",
        features: [
          "Speed-to-lead replies, in your voice, human approved",
          "Knowledge system from your own documents",
          "Intake and inbox triage, with checkpoints where a person decides",
          "Custom workflows and agent installation when the process earns it",
          "Calendar, email, and tool integrations",
          "You own the repo, configs, keys, and runbook",
        ],
        cta: "Request a Build",
        // A request is a message, not an appointment. This used to send the
        // reader to the calendar, which asked them to commit to a time before
        // anyone had established scope.
        ctaLink: buildWhatsAppHref(
          "Hi Alex, I want to request a build. Here is what I need it to do:",
        ),
        highlighted: false,
        icon: "Wrench",
        note: "Scope and final price set before the build starts. Temporary keys, permanent ownership.",
      },
    ],
  },
];


/** Shared content for the Services hub, its four system pages, and SEO. */
export interface ServiceSystemBlock {
  title: string;
  content: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceSystemSeo {
  title: string;
  description: string;
  openGraphDescription: string;
}

export interface ServiceSystem {
  slug: string;
  label: string;
  href: string;
  seo: ServiceSystemSeo;
  heroTitle: string;
  heroDescription: string;
  schemaName: string;
  schemaDescription: string;
  blocks: ServiceSystemBlock[];
  keep: string;
  notFor: string[];
  faqs: ServiceFaq[];
  ctaTitle: string;
  ctaDescription: string;
  hubSummary: string;
  hubDescription: string;
  covers: string;
}

/**
 * One record per build system. The page, hub, and structured-data adapters
 * read this catalog instead of maintaining parallel copies of the facts.
 */
export const SERVICE_SYSTEMS: readonly ServiceSystem[] = [
  {
    slug: "data-foundation",
    label: "Data Foundation",
    href: "/services/data-foundation",
    seo: {
      title: "Data Foundation: Context Layer, Pipelines, Knowledge Base",
      description:
        "One queryable system for SOPs, sheets, and inbox notes. AI answers from your source documents instead of from memory. Built with your team and owned by you.",
      openGraphDescription: "One place your AI tells the truth from.",
    },
    heroTitle: "One place your AI tells the truth from.",
    heroDescription:
      "Sheets, inbox threads, and SOPs in one queryable system. AI answers from that, with sources, instead of guessing from memory.",
    schemaName: "Data Foundation",
    schemaDescription:
      "Context Layer, consolidation pipelines, and SOP knowledge base in one queryable system. You keep repo, configs, store, keys, and runbook.",
    blocks: [
      {
        title: "Context Layer",
        content:
          "Data, SOPs, and workflows in one place, replacing 20 disconnected tools as the reference point. Staff check here first, before asking a person or guessing.",
      },
      {
        title: "Data Consolidation",
        content:
          "Pipelines pull scattered sheets and inbox threads into one queryable system. Nightly sync, dedupe rules you can read. We connect your Drive and Sheets. Nothing migrates.",
      },
      {
        title: "Company Rollout",
        content:
          "We connect the foundation to your CRM, shared drives, and SOPs, so everyone works from the same source and client data stops landing in personal accounts. Pilots stall on adoption, not technology. We handle both.",
      },
      {
        title: "Internal Knowledge Base",
        content:
          "AI reads your SOPs and attaches a source link to every answer. Your team stops asking the same question twice. New hires find verified answers instead of hunting through drive folders.",
      },
    ],
    keep:
      "Repo, pipeline configs, vector store, keys, 2-page runbook. Running cost: $20–80 a month plus model use. One named owner, one hour a week, keeps it clean.",
    notFor: [
      "No one can own it. The system needs one named owner and one hour a week.",
      "You want a migration project. This wires the tools you already have.",
    ],
    faqs: [
      {
        question: "How long does a Data Foundation take?",
        answer: "One to two weeks after the audit. Top 20 SOPs first, then the rest.",
      },
      {
        question: "What do you need from us?",
        answer: "Access to Sheets, Drive, and inbox, plus one operator interview. No migration project.",
      },
      {
        question: "What if our SOPs are messy?",
        answer: "We structure the top 20 first. The rest follows the same template.",
      },
    ],
    ctaTitle: "Start with the Blueprint",
    ctaDescription: "We pick the top 20 SOPs first, then wire the rest.",
    hubSummary: "One source of truth for the workflows your team and AI share.",
    hubDescription:
      "Data, SOPs, and workflows in one queryable system. AI answers from your SOPs and cites the source.",
    covers: "Context Layer, Data Consolidation, Company Rollout, Internal Knowledge Base",
  },
  {
    slug: "revenue-operations",
    label: "Revenue Operations",
    href: "/services/revenue-operations",
    seo: {
      title: "Revenue Operations: Onboarding, Pipeline, Docs, Billing",
      description:
        "Onboarding, pipeline, documents, reporting, and billing that run without copy-paste. Built with your team, documented, and owned by you after handover.",
      openGraphDescription: "Deals get touched. Reports build themselves.",
    },
    heroTitle: "Money in, money out, nothing stuck.",
    heroDescription:
      "Five flows leak cash when you run them by hand. We wire them to your CRM and books, then hand you the keys.",
    schemaName: "Revenue Operations Automation",
    schemaDescription:
      "Onboarding, pipeline, document, reporting, and billing automation wired to CRM and books. Owner approves before anything sends.",
    blocks: [
      {
        title: "Client Onboarding Automation",
        content:
          "Account setup, kickoff routing, and intake run themselves. New client in, welcome out, tasks assigned.",
      },
      {
        title: "Pipeline Automation",
        content:
          "New deals get enriched on entry and flag when they sit too long. Nothing goes untouched.",
      },
      {
        title: "Document Generation",
        content:
          "Proposals, quotes, contracts, and memos draft from your data and past projects. Pricing knowledge comes out of the owner's head, so drawings and specs turn into quotes the same day. You approve before anything sends.",
      },
      {
        title: "Client Portal",
        content:
          "Clients check status, files, invoices, and reports in one login instead of emailing your team. It pulls from your CRM, project tools, and accounting. Nobody updates it by hand.",
      },
      {
        title: "Automated Reporting",
        content:
          "Dashboards and client reports pull straight from CRM, ad platforms, and books. Month end stops meaning copy-paste.",
      },
      {
        title: "Billing Reconciliation",
        content:
          "Work delivered gets matched against contracted scope before invoices go out. You see what to bill and why, line by line. Scope creep and duplicate charges surface before they leak revenue.",
      },
    ],
    keep:
      "Repo, workflow configs, field map, keys, 2-page runbook. Running cost mapped in the Blueprint. No seat trap.",
    notFor: [
      "You want messages sent without review. Drafts build, you approve.",
      "You want a new CRM. This wires the one you have.",
    ],
    faqs: [
      {
        question: "Does automation send to clients without approval?",
        answer: "No. Drafts build automatically. You approve before anything sends.",
      },
      {
        question: "Which system does it connect to?",
        answer:
          "Your CRM, ad platforms, and books. We map fields in the audit, then wire once.",
      },
    ],
    ctaTitle: "Stop the leak first",
    ctaDescription: "The Blueprint ranks which flow pays back fastest.",
    hubSummary: "The handoffs, documents, and reporting between sale and renewal.",
    hubDescription:
      "Onboarding, pipeline, documents, reporting, and billing without copy-paste. Deals get touched, reports build themselves, invoices match the work.",
    covers: "Onboarding, Pipeline, Quoting, Client Portal, Reporting, Billing",
  },
  {
    slug: "visibility",
    label: "Visibility",
    href: "/services/visibility",
    seo: {
      title: "Visibility: Reporting and Capacity Tracking",
      description:
        "Dashboards and capacity views pulled from your CRM, ad accounts, and books. See overload and margin before month end, not weeks after it closes.",
      openGraphDescription: "See overload and margin before month end.",
    },
    heroTitle: "See the week as it is.",
    heroDescription:
      "Reports and capacity pull from live sources, so overload shows up before month end does.",
    schemaName: "Reporting and Capacity Visibility",
    schemaDescription:
      "Automated reporting and capacity tracking from CRM, ad platforms, and financials. Client-ready reports with zero manual input.",
    blocks: [
      {
        title: "Automated Reporting",
        content:
          "Dashboards and client-ready reports pull from CRM, ad platforms, and financials. Every page lists its sources and refresh time.",
      },
      {
        title: "Capacity Tracking",
        content:
          "See who holds too much and who has room, live. Assignments move before burnout. History stays for planning.",
      },
      {
        title: "ROI Observability",
        content:
          "We baseline before the build, then show you a live dashboard. You see what each AI dollar returns, traced to CRM, ERP, and accounting sources.",
      },
    ],
    keep:
      "Sources, refresh times, and field map, plus keys and a 2-page runbook. You see where every number comes from.",
    notFor: [
      "You want a warehouse rebuild. Sources stay where they are.",
      "You want vanity charts. Every number lists its source.",
    ],
    faqs: [
      {
        question: "Where does the data come from?",
        answer:
          "Your CRM, ad platforms, and books. Each report lists its sources and refresh time.",
      },
      {
        question: "How fresh is the data?",
        answer:
          "Each report stamps its refresh time next to its sources. Stale numbers show their age.",
      },
    ],
    ctaTitle: "One true page",
    ctaDescription: "We wire your three sources first. The rest follows.",
    hubSummary: "The source-traceable view of performance, workload, and margin.",
    hubDescription:
      "Dashboards and capacity views from CRM, ad platforms, and books. You see who holds too much, and what pays, before month end.",
    covers: "Automated Reporting, Capacity Tracking, ROI Observability",
  },
  {
    slug: "frontline-help",
    label: "Front-Line Help",
    href: "/services/frontline-help",
    seo: {
      title: "Front-Line Help: Agents, SaaS Cuts, Model Costs",
      description:
        "Tier-1 agents for intake and support, fewer SaaS seats, lower model spend. Scoped pilots with a human handoff, built so you own the stack at the end.",
      openGraphDescription: "Agents take the repeat work. Humans take the rest.",
    },
    heroTitle: "Agents take the repeat work.",
    heroDescription:
      "Intake, scheduling, and Tier-1 support run on rails. Handoff to a human stays one tap away.",
    schemaName: "Front-Line AI Help",
    schemaDescription:
      "Tier-1 agents, SaaS consolidation, and model routing. Scoped pilots with human handoff. Client owns the stack.",
    blocks: [
      {
        title: "Inbound Voice & Chat Agents",
        content:
          "Tier-1 agents take calls, texts, forms, and repeat questions around the clock, answering from your knowledge base. Humans touch only exceptions. Every response links its source, and at its limit the agent hands the full conversation to a human. No context lost.",
      },
      {
        title: "Ops Agents",
        content:
          "Agents inside email, Slack, and your CRM triage requests, chase updates, and keep records current. Follow-ups, status checks, and data entry run on rails. Your team handles decisions that need judgment.",
      },
      {
        title: "SaaS Consolidation",
        content:
          "We replace overlapping subscriptions with one app on your data layer. Fewer seats. One bill you control. Exports stay open.",
      },
      {
        title: "AI Cost Reduction",
        content:
          "Simple queries go to fast, cheap models. Complex work goes to strong ones. Monthly reports put cost per query next to output volume, so you check spend against quality.",
      },
    ],
    keep:
      "Agent configs, handoff rules, keys, 2-page runbook. Monthly spend report shows cost and output side by side.",
    notFor: [
      "You want humans out. Agents take the repeat work, humans take the rest.",
      "You want a black box. Every answer links its source.",
    ],
    faqs: [
      {
        question: "What happens when the agent cannot help?",
        answer: "It hands to a human with full transcript and source links. No dead ends.",
      },
      {
        question: "Do we lose our data if we cancel a tool?",
        answer:
          "No. Exports stay open and the data layer is yours. That is the point of consolidation.",
      },
    ],
    ctaTitle: "Pilot one flow",
    ctaDescription: "One intake or support flow. Measured for two weeks. Then decide.",
    hubSummary: "Repeat intake and support with a clean human handoff.",
    hubDescription:
      "Agents take scheduling, intake, and repeat questions. Overlapping seats go, model spend drops, output holds.",
    covers: "Inbound Voice & Chat Agents, Ops Agents, SaaS Consolidation, Cost Reduction",
  },
] as const;

export const SERVICE_SYSTEM_SLUGS = SERVICE_SYSTEMS.map(({ slug }) => slug);

export function getServiceSystem(slug: string): ServiceSystem {
  const system = SERVICE_SYSTEMS.find((candidate) => candidate.slug === slug);
  if (!system) throw new Error(`Unknown Service System: ${slug}`);
  return system;
}


export interface ExpansionMenuItem { name:string; priceLabel:string; description:string; ships:string; keys:string; fromLabel:string; pricingKey:string; }
export const EXPANSION_MENU: readonly ExpansionMenuItem[] = [
  {
    "name": "Speed-to-Lead Reply System",
    "priceLabel": "$1,000 to $1,500 (\u20ac850 to \u20ac1,275). One system live in 1 to 2 weeks.",
    "description": "Enquiries get answered while they're still warm. Replies draft in your voice from your offers and answers. You approve before anything sends. Same person replying, just not three hours late.",
    "ships": "Ships: one enquiry channel wired, drafts in your voice, approval from your phone, runbook entry, handoff training.",
    "keys": "Keys: temporary, named, least-privilege, revocable by you.",
    "fromLabel": "from $1,000",
    "pricingKey": "speedToLead"
  },
  {
    "name": "Intake Triage",
    "priceLabel": "$1,000 to $2,000 (\u20ac850 to \u20ac1,700). One system live in 1 to 2 weeks.",
    "description": "Intake gets sorted before it eats your morning. Enquiries, forms, and inbox arrive classified and routed, drafted where a draft helps. Exceptions reach you. Routine doesn't reach you first.",
    "ships": "Ships: triage rules on your live intake, routing and draft steps, an exception checkpoint, runbook entry, handoff training.",
    "keys": "Keys: temporary, named, least-privilege, revocable by you.",
    "fromLabel": "from $1,000",
    "pricingKey": "intakeTriage"
  },
  {
    "name": "Knowledge System From Your Documents",
    "priceLabel": "$1,500 to $3,000 (\u20ac1,275 to \u20ac2,550). Scoped by document mess, scored in the audit first if the mess is large.",
    "description": "Customer and team questions get answered from your own documents, source shown. No answer in the documents? The system says so. It doesn't invent one.",
    "ships": "Ships: documents structured as one source of truth, answers with citations, a gap list of questions your documents can't answer yet, runbook, handoff training.",
    "keys": "Keys: temporary, named, least-privilege, revocable by you. Your documents stay yours. No copy retained after handover.",
    "fromLabel": "from $1,500",
    "pricingKey": "knowledgeSystem"
  },
  {
    "name": "Full Agent Department Provisioning",
    "priceLabel": "$3,000 to $5,000 (\u20ac2,550 to \u20ac4,250). Multiple systems, 1 to 2 weeks per phase.",
    "description": "The whole department: workers on named permissions, a verifier, evals, and calendar, email, and tool integrations on infrastructure you own. Scoped from your audit roadmap, never from a tool list. Past $5,000, we phase it. Phase one ships fixed inside the band. Phase two scopes from what phase one proved live.",
    "ships": "Ships: systems live in phases, open-standard stack, repo, configs, keys, and runbook transferred. Training closes every handoff.",
    "keys": "Keys: temporary, named, least-privilege, time-boxed, revocable by you at any moment, without breaking anything built. Temporary keys, permanent ownership.",
    "fromLabel": "$3,000 to $5,000",
    "pricingKey": "fullProvisioning"
  }
];

export const SERVICE_HUB_FAQS: readonly ServiceFaq[] = [
  {
    question: "Where does a build start?",
    answer:
      "With the Agent Permission Audit. We map your workflows, rank each fix by payback, and hand you the plan in writing.",
  },
  {
    question: "Who owns the system after?",
    answer: "You do. Repo, configs, keys, and a 2-page runbook transfer at handoff. No lock-in.",
  },
  {
    question: "What does it cost to run?",
    answer: "Expect $20–80 per month in infra plus model use. Builds reuse your data layer to cut seat spend.",
  },
  { question: "How much does AI implementation cost for a small business?", answer: "Speed-to-Lead $1,000 to $1,500. Intake Triage $1,000 to $2,000. Knowledge System $1,500 to $3,000. Full Agent Department Provisioning $3,000 to $5,000, phased past that. Your number locks after a fit call, before the build starts. The number you approve is the number you pay." },
  { question: "Which menu item should an established business buy first?", answer: "The boring leak that pays first: enquiries answered late, intake eating the morning, the same questions answered from memory. Don't know which? Don't guess with a build. The Agent Permission Audit ranks them by payback for $497, or $999 with the first fix live." },
  { question: "Can I buy one menu item without the audit or monthly?", answer: "Yes. Know which workflow hurts? The fit call scopes it at a fixed price and we build. The audit is for owners who want the whole business ranked first. Monthly works the menu one department at a time. Neither blocks a build you can already name." },
  { question: "Do I have to give you the keys to my business for a build?", answer: "Only what the build needs, temporarily. You invite a named account, never a shared password. Least privilege, time-boxed, revocable anytime without breaking anything built. At handover we remove my access and rotate keys together. Temporary keys, permanent ownership." },
  { question: "What does it cost to keep a system running after handover?", answer: "Your own tool and model bills, named in the runbook before anything connects. No surprise subscriptions, no percentage-of-build retainer. Want me back? Done-With-You Monthly covers upkeep plus the next workflow, month to month. Your team owns the system either way." },
  { question: "What if the build needs more than the menu range?", answer: "We phase it, in writing, before money moves. Phase one ships live inside the band at a fixed price. Phase two scopes from what phase one proved on your live work. And if the honest answer is don't build this yet, the fit call or audit says so first." },
  { question: "Is a custom skill the same as a prompt pack?", answer: "No. A prompt is a sentence you rent. A skill is a procedure your team owns: inputs, checks, examples, what done means, tested on your real routine and stored in your repo. Models change next quarter. The procedure survives." },
  { question: "Will my non-technical team actually use this?", answer: "That's the design constraint. We build on the work already on their desks, in plain language, with checkpoints where a person decides. They watch it go in, run it with me, then run it without me. Training closes every handoff." },
];

export const SERVICE_HUB_HERO = {
  title: "Work I build with you. Systems you own.",
  lead:
    "Bring one stuck workflow. Know which leak it is? We scope it on a fit call. Don't? The $497 audit ranks them first. You keep the code, docs, and keys.",
  support: "",
  assessmentCta: "Take the Free Assessment",
} as const;

export const SERVICE_HUB_STATS = {
  proof: "AI systems clients own and run themselves.",
  result: "Shannon Myers reports 10–20 hours a week handed back.",
} as const;

export const SERVICE_HUB_TRAINING = {
  title: "Team Adoption Training",
  description:
    "Staff learn on live work, not slides. A login means nothing until the work moves, so training runs inside every build.",
  href: "/how-i-work",
  linkLabel: "How I work",
} as const;

export const SERVICE_HUB_STEPS = [
  {
    title: "Agent Permission Audit",
    description: "We map your workflows and rank each fix by payback.",
  },
  {
    title: "One system live",
    description: "One system ships in 1–2 weeks. You watch each connection go in.",
  },
  {
    title: "Handoff",
    description: "Runbook, keys, and training. You run it without me.",
  },
] as const;

export const SERVICE_HUB_CTA = {
  title: "Map it before you build it",
  description: "The Agent Permission Audit is {price}, or $999 (€849) with your first workflow fixed live and credited. Fewer than three ranked actions? You do not pay.",
} as const;

export const SERVICE_HUB_DESCRIPTION =
  "Work built with you, systems you own. Four build groups plus Agent Permission Audit and adoption training.";

export const SERVICE_HUB_COLLECTION_DESCRIPTION =
  "AI systems built with clients who keep full ownership: data groundwork, revenue operations, visibility, front-line help. Know the leak? We scope it on a fit call. Don't? The Agent Permission Audit ranks them first. Training closes each handoff.";

/** Compact discovery projection for crawler-facing files and tests. */
export function getServiceSystemDiscoveryLines(): string[] {
  return SERVICE_SYSTEMS.flatMap((system) => [
    `- ${system.label}: ${system.href}`,
    `  ${system.hubSummary}`,
  ]);
}

/** Path records and system records form one catalog seam. */
export const SERVICE_CATALOG = {
  paths: SERVICE_PATHS,
  systems: SERVICE_SYSTEMS,
} as const;

export interface ServiceOfferProjection {
  name: string;
  description: string;
  /** Present only for fixed-price offers; range offers use priceSpecification alone. */
  price?: string;
  priceCurrency: string;
  priceSpecification?: {
    minPrice: string;
    maxPrice: string;
    priceCurrency: string;
  };
  url: string;
}

interface PricedOfferSource {
  name: string;
  description: string;
  priceUSD: number;
  currency: string;
  minPriceUSD?: number;
  maxPriceUSD?: number;
}

function toOfferProjection(source: PricedOfferSource, pagePath: string, descriptionOverride?: string): ServiceOfferProjection {
  const url = `${SITE_URL}${pagePath}`;
  const base = {
    name: source.name,
    description: descriptionOverride ?? source.description,
    priceCurrency: source.currency,
    url,
  };
  if (typeof source.minPriceUSD === 'number' && typeof source.maxPriceUSD === 'number') {
    // Range offers emit only PriceSpecification — a scalar price alongside a range
    // states the range floor as a fixed price and contradicts visible price labels.
    return {
      ...base,
      priceSpecification: {
        minPrice: String(source.minPriceUSD),
        maxPrice: String(source.maxPriceUSD),
        priceCurrency: source.currency,
      },
    };
  }
  return { ...base, price: String(source.priceUSD) };
}

/** Canonical paid-offer projection shared by the UI catalog and JSON-LD. */
export function getServiceOfferSchemaItems(): ServiceOfferProjection[] {
  const expansionByKey = new Map<string, ExpansionMenuItem>(
    EXPANSION_MENU.map((item) => [item.pricingKey, item]),
  );
  const expansionOffer = (key: keyof typeof SERVICES_PRICING & string): ServiceOfferProjection => {
    const entry = expansionByKey.get(key);
    const source = SERVICES_PRICING[key] as PricedOfferSource;
    if (!entry) throw new Error(`Missing EXPANSION_MENU item for ${key}`);
    return toOfferProjection(source, "/services", entry.description);
  };

  return [
    toOfferProjection(SERVICES_PRICING.roadmapAudit, "/audit"),
    toOfferProjection(SERVICES_PRICING.doneWithYouCore, "/done-with-you"),
    toOfferProjection(SERVICES_PRICING.doneWithYouPlus, "/done-with-you"),
    toOfferProjection(SERVICES_PRICING.digitalIdentity, "/intake/digital-identity"),
    toOfferProjection(SERVICES_PRICING.customAiProvisioning, "/custom-ai-provisioning"),
    toOfferProjection(SERVICES_PRICING.roadmapFirstFix, "/audit"),
    // 8-Week Build Sprint (AI Self-Sufficiency Program): visibly priced on /services
    // and /ai-mentoring; previously missing from OfferCatalog.
    toOfferProjection(SERVICES_PRICING.selfSufficiency, "/services"),
    expansionOffer("speedToLead"),
    expansionOffer("intakeTriage"),
    expansionOffer("knowledgeSystem"),
    expansionOffer("fullProvisioning"),
  ];
}

