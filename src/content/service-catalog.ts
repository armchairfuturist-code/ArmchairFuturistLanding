import { CALENDAR_URL, buildWhatsAppHref } from "@/lib/constants";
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
      "We work on the live work already on your desk. You learn the current tools, yes, but what you keep is the judgment to evaluate the next ones: what to automate, what to approve, what to never hand over. Session packs build that judgment. Done-with-you turns it into a business that runs without me in the room.",
    tiers: [
      {
        name: SERVICES_PRICING.roadmapAudit.name,
        priceKey: "roadmapAudit",
        tag: "90-Minute Working Session",
        description:
          "Not a tool review. An audit of where agents help, where they create risk, and what to do first, ranked by payback. An AI assessment for established, owner-led businesses: 90 minutes on your actual workflows. What to automate, what to buy, what to build, what to leave alone. Add the first fix and workflow number one goes live with me, credited toward going monthly.",
        features: [
          "90-minute deep discovery call",
          "Scored roadmap mapped to your actual workflows",
          "Ranked by time saved and revenue impact",
          "Written report + video walkthrough, yours to keep",
          "Includes current-generation agent and tooling review",
        ],
        cta: "Get the Roadmap Audit",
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
          "Fluency in today's tools, judgment for tomorrow's. Most clients are working without me in eight to ten weeks. Three packs: five sessions, ten, or twenty. They carry you from a first understanding of the tools to working without me in the room. Most people start with five and scale up once they know what the work asks.",
        features: [
          "60-minute 1-on-1 video sessions",
          "From first steps to working on your own",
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
        name: SERVICES_PRICING.selfSufficiency.name,
        priceKey: "selfSufficiency",
        tag: "8-Week Build Sprint",
        description:
          "The 8-week Build Sprint. You launch an AI-powered service or brand by week eight, from a proven playbook, with 10 to 15 coaching sessions and async support between them. You finish with something you can sell.",
        features: [
          "Your own AI-powered service, designed & launched by week 8",
          "Structured build playbook (not open coaching)",
          "Coaching that guides each phase of your build",
          "Async support between sessions, never stuck waiting a week",
          "Personal brand & service framework",
          "Lifetime alumni access",
        ],
        cta: "Book Free Strategy Call",
        ctaLink: CALENDAR_URL,
        highlighted: true,
        icon: "Target",
        note: "No lock-in. You leave with a launched service, the playbook, and the skills, and they stay yours.",
      },
      {
        name: "Done-With-You, Monthly",
        priceKey: "doneWithYou",
        tag: "One workflow a month",
        description:
          "One workflow a month, until the judgment is yours. Two working sessions, WhatsApp async, workflow log. For established, owner-led businesses that finished a pack, or finished guessing.",
        features: [
          "Two 60-minute working sessions a month, on your live work",
          "WhatsApp async between sessions",
          "One workflow fixed at a time, mapped, cut, then automated",
          "Workflow log and runbook entries for everything that ships",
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
      "When you need a working system, I design what your agents can access, what needs your approval, and what stays human. Then I build it, connect it, and hand over a system you own. Temporary keys, permanent ownership.",
    tiers: [
      {
        name: SERVICES_PRICING.digitalIdentity.name,
        priceKey: "digitalIdentity",
        tag: "Estimate via WhatsApp",
        description:
          "Findable in an agent-mediated market: the page buyers land on, and the signals search engines and AI assistants use to cite you. Anyone can AI-build a website now. Almost nobody gets found. I build the landing page and the visibility layer together.",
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
          "One system live in 1 to 2 weeks, starting where established businesses actually leak: enquiries answered while they are still warm (speed to lead), the same customer questions answered from your own documents (knowledge system), intake sorted before it eats your morning. Agent last, not first: the agent is only as good as the process and data under it. Open standard, so nothing locks you in.",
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
      "Sheets, inbox threads, and SOPs join into one queryable system. AI answers from that system, not from memory. Audits pass faster.",
    schemaName: "Data Foundation",
    schemaDescription:
      "Context Layer, consolidation pipelines, and SOP knowledge base in one queryable system. You keep repo, configs, store, keys, and runbook.",
    blocks: [
      {
        title: "Context Layer",
        content:
          "One place for data, SOPs, and workflows, replacing 20 disconnected tools as the reference point. Staff check here first. When a question arises, the team searches the knowledge base before asking a person or guessing from memory, so one system becomes the record for every process decision.",
      },
      {
        title: "Data Consolidation",
        content:
          "Pipelines pull scattered sheets and inbox threads into one system you can query. Nightly sync. Dedupe rules you can read. We map your existing Drive folders and Sheets so nothing is migrated, only connected.",
      },
      {
        title: "Company Rollout",
        content:
          "Once the foundation is live, we connect it to your CRM, shared drives, and internal SOPs so every team member works from the same source. Staff stop putting client data into personal accounts because the company account has what they need and the guardrails to keep it safe. This is where most companies stall: they build a great pilot but can't get their team to adopt it consistently. We handle both the technology and the change management.",
      },
      {
        title: "Internal Knowledge Base",
        content:
          "AI reads your SOPs directly and attaches a source link to every answer. Your team stops asking the same question twice because the answer is always available, up-to-date, and verified against the latest version of your procedures. New hires ramp three times faster than with scattered drive folders.",
      },
    ],
    keep:
      "Repo, pipeline configs, vector store, access keys, 2-page runbook. Running cost runs $20–80 per month plus model use. One named owner and one hour per week keeps it clean.",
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
      "One place for data, SOPs, and workflows. Pipelines pull scattered sheets and inbox threads into one system you can query. AI answers from your SOPs and cites the source.",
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
      "Five flows that leak cash when run by hand. We wire them to your CRM and books, then hand you the keys.",
    schemaName: "Revenue Operations Automation",
    schemaDescription:
      "Onboarding, pipeline, document, reporting, and billing automation wired to CRM and books. Owner approves before anything sends.",
    blocks: [
      {
        title: "Client Onboarding Automation",
        content:
          "Account setup, kickoff routing, and intake run without a hand on the keyboard. New client in, welcome out, tasks assigned.",
      },
      {
        title: "Pipeline Automation",
        content:
          "New deals enter, get enriched, and flag when they sit too long. Nothing goes untouched.",
      },
      {
        title: "Document Generation",
        content:
          "Proposals, quotes, contracts, and memos draft from structured data and past projects. Pricing knowledge gets extracted from the owner's head so drawings and specs turn into accurate quotes the same day. You approve before anything sends.",
      },
      {
        title: "Client Portal",
        content:
          "One login where clients see project status, files, invoices, and reports instead of emailing the team for updates. They get what they need without interrupting your staff. The portal pulls from your CRM, project tools, and accounting system, no manual updates required.",
      },
      {
        title: "Automated Reporting",
        content:
          "Dashboards and client reports pull from CRM, ad platforms, and books. No copy-paste at month end.",
      },
      {
        title: "Billing Reconciliation",
        content:
          "The system matches actual work delivered against contracted scope before invoices go out. You see exactly what to bill and why, line by line. This catches scope creep and duplicate charges before they leak revenue, and produces a reconciliation report clients can check against their own records.",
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
      "Onboarding, pipeline, documents, reporting, and billing that run without copy-paste. Deals get touched. Reports build themselves. Invoices match the work.",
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
      "Reports and capacity pull from live sources. No month-end scramble. No silent overload.",
    schemaName: "Reporting and Capacity Visibility",
    schemaDescription:
      "Automated reporting and capacity tracking from CRM, ad platforms, and financials. Client-ready reports with zero manual input.",
    blocks: [
      {
        title: "Automated Reporting",
        content:
          "Dashboards and client-ready reports pull from CRM, ad platforms, and financials. Sources listed on each page. Refresh times stamped.",
      },
      {
        title: "Capacity Tracking",
        content:
          "Live view of who holds too much and who has room. Assignments move before burnout. History stays for planning.",
      },
      {
        title: "ROI Observability",
        content:
          "We measure baselines before the build and give you a live dashboard after. Leadership sees what each AI dollar returns, with source-traced numbers from CRM, ERP, and accounting.",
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
      "Dashboards and capacity views pull from CRM, ad platforms, and books. You see who holds too much and what pays before month end.",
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
      "Intake, scheduling, and Tier-1 support run on rails. Scope stays tight. Handoff to humans stays one tap away.",
    schemaName: "Front-Line AI Help",
    schemaDescription:
      "Tier-1 agents, SaaS consolidation, and model routing. Scoped pilots with human handoff. Client owns the stack.",
    blocks: [
      {
        title: "Inbound Voice & Chat Agents",
        content:
          "Tier-1 agents take inbound calls, texts, forms, and repeat customer questions around the clock. They handle about 60–70% of inbound volume using your knowledge base so humans only touch exceptions. Every response links back to its source document. When an agent hits its limit it hands the full conversation to a human with one click and zero context loss.",
      },
      {
        title: "Ops Agents",
        content:
          "Agents working inside email, Slack, and your CRM triage requests, chase updates, and keep records current without waiting for a person. Outbound follow-ups, status checks, and data entry happen on rails while your team focuses on decisions that need judgment.",
      },
      {
        title: "SaaS Consolidation",
        content:
          "We replace overlapping subscriptions with one app on your data layer. Fewer seats. One bill you control. Exports stay open.",
      },
      {
        title: "AI Cost Reduction",
        content:
          "Every query is routed to the cheapest language model that still meets your quality threshold. Complex tasks go to strong models; simple ones use fast, cheap ones. Monthly reports show cost-per-query and output volume side by side so you can verify spend without sacrificing accuracy.",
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
      "Agents take scheduling, intake, and repeat support questions. Overlapping seats go. Model spend drops while output holds.",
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
    "description": "Enquiries answered while they are still warm. Replies drafted in your voice from your own offers and answers, with a human approval step before anything sends. You stay the person replying. You just stop replying three hours late.",
    "ships": "Ships: one enquiry channel wired, reply drafts in your voice, approval from your phone, runbook entry, training at handoff.",
    "keys": "Keys: temporary, named, least-privilege, revocable by you.",
    "fromLabel": "from $1,000",
    "pricingKey": "speedToLead"
  },
  {
    "name": "Intake Triage",
    "priceLabel": "$1,000 to $2,000 (\u20ac850 to \u20ac1,700). One system live in 1 to 2 weeks.",
    "description": "Intake sorted before it eats your morning. New enquiries, forms, and inbox land classified, routed, and drafted where a draft helps, with checkpoints where a person decides. The exceptions reach you. The routine stops reaching you first.",
    "ships": "Ships: triage rules on your live intake, routing and draft steps, exception checkpoint, runbook entry, training at handoff.",
    "keys": "Keys: temporary, named, least-privilege, revocable by you.",
    "fromLabel": "from $1,000",
    "pricingKey": "intakeTriage"
  },
  {
    "name": "Knowledge System From Your Documents",
    "priceLabel": "$1,500 to $3,000 (\u20ac1,275 to \u20ac2,550). Scoped by document mess, scored in the audit first if the mess is large.",
    "description": "The same customer and team questions, answered from your own documents, with the source shown. Where the documents do not answer, the system says so instead of inventing. That is the difference between a knowledge system and a confident liar with your logo on it.",
    "ships": "Ships: your documents structured as one source of truth, answer system with citations, gap list of questions your documents cannot answer yet, runbook, training at handoff.",
    "keys": "Keys: temporary, named, least-privilege, revocable by you. Your documents stay yours. No copy retained after handover.",
    "fromLabel": "from $1,500",
    "pricingKey": "knowledgeSystem"
  },
  {
    "name": "Custom Skill",
    "priceLabel": "$1,500 to $3,000 (\u20ac1,275 to \u20ac2,550). One routine, done properly.",
    "description": "The copy-paste routine your team repeats weekly, turned into a skill your team owns: inputs, checks, examples, and what done actually means. A prompt is a sentence you rent. A skill is a procedure your business keeps, runs, and improves without me.",
    "ships": "Ships: one skill file built on your live routine, tested on real work, team training, runbook entry. More skills scope one at a time, or monthly through Done-With-You.",
    "keys": "Keys: only if the routine touches a system. Same protocol.",
    "fromLabel": "from $1,500",
    "pricingKey": "customSkill"
  },
  {
    "name": "Process Redesign, Then Automation",
    "priceLabel": "$2,000 to $4,000 (\u20ac1,700 to \u20ac3,400).",
    "description": "Most AI consultants start with the tool. That is the mistake. We map how the work actually moves, cut the steps that should not exist, and automate only what survived. The first automation ships live inside this item, because a redesign that ships nothing is a strategy deck with better manners.",
    "ships": "Ships: current-state and future-state map in writing, cut list, first automation live, ranked list of what to build next, runbook, training at handoff.",
    "keys": "Keys: temporary, named, least-privilege, revocable by you.",
    "fromLabel": "from $2,000",
    "pricingKey": "processRedesign"
  },
  {
    "name": "Website That Gets Seen",
    "priceLabel": "From $1,000 (\u20ac850), fixed quote after a fit call. A single landing page plus visibility layer is $600 to $1,200 (\u20ac510 to \u20ac1,020) by complexity, estimate via WhatsApp.",
    "description": "A website that says what you do, in your voice, built to be found by people and cited by AI answers. You own the code, the content, and the keys. No platform rent, no hostage negotiations when you want a change.",
    "ships": "Ships: scoped in the fit call, fixed price before work starts, handover with repo and runbook, training so you can change it without me. Stephan Kerby called the redesign process effortless. Full reviews at /testimonials.",
    "keys": "Keys: temporary, named, least-privilege, revocable by you.",
    "fromLabel": "from $1,000",
    "pricingKey": "websiteThatGetsSeen"
  },
  {
    "name": "Full Custom AI Provisioning",
    "priceLabel": "$3,000 to $5,000 (\u20ac2,550 to \u20ac4,250). Multiple systems, 1 to 2 weeks per phase.",
    "description": "The whole command center: custom workflows, agent installation when the process earns it, calendar, email, and tool integrations on infrastructure you own. Scoped from the audit roadmap or the redesign map, never from a tool list. Bigger than $5,000? We phase it. Phase one fixed inside the band, phase two scoped from what phase one proved on live work.",
    "ships": "Ships: systems live in phases, open-standard stack, repo, configs, keys, and runbook transferred, training closes every handoff.",
    "keys": "Keys: temporary, named, least-privilege, time-boxed, revocable by you at any moment, without breaking anything built. Temporary keys, permanent ownership.",
    "fromLabel": "$3,000 to $5,000",
    "pricingKey": "fullProvisioning"
  }
];

export const SERVICE_HUB_FAQS: readonly ServiceFaq[] = [
  {
    question: "Where does a build start?",
    answer:
      "With the ROI Blueprint. We map your workflows, rank each fix by hours back and cash protected, and hand you the plan in writing.",
  },
  {
    question: "Who owns the system after?",
    answer: "You do. Repo, configs, keys, and a 2-page runbook transfer at handoff. No lock-in.",
  },
  {
    question: "What does it cost to run?",
    answer: "Expect $20–80 per month in infra plus model use. Builds reuse your data layer to cut seat spend.",
  },
  { question: "How much does AI implementation cost for a small business?", answer: "Here, one named system runs $1,000 to $3,000 depending on the leak: speed to lead and intake triage from $1,000, a knowledge system or custom skill from $1,500. Process redesign with the first automation live is $2,000 to $4,000. Full provisioning across multiple systems is $3,000 to $5,000, phased if it grows past that. Every number is fixed after a fit call, before the build starts. The number you approve is the number you pay." },
  { question: "Which menu item should an established business buy first?", answer: "The boring leak that pays first. Usually that is enquiries answered late, intake eating the morning, or the same questions answered from memory. If you do not know, do not guess with a build. The Roadmap Audit ranks the leaks by payback for $497, or $999 with the first fix live. Agent last, not first." },
  { question: "Can I buy one menu item without the audit or monthly?", answer: "Yes. If you already know the workflow that hurts, the fit call scopes it at fixed price and we build. The audit is for owners who want the whole business ranked first. Monthly is for owners who want the menu worked one workflow at a time. Neither is a toll booth in front of a build you can already name." },
  { question: "Do I have to give you the keys to my business for a build?", answer: "Only the keys the build needs, temporarily. You invite a named account, never a shared password. Least privilege, time-boxed, revocable by you at any moment without breaking anything built. At handover we remove my access and rotate keys together, on a checklist you keep. Temporary keys, permanent ownership." },
  { question: "What does it cost to keep a system running after handover?", answer: "Your own tool and model bills, named in the runbook before anything connects, so there are no surprise subscriptions. There is no percentage-of-build maintenance retainer here. If you want me back, Done-With-You Monthly covers upkeep plus the next workflow, month to month, cancel anytime. Your team owns the system either way." },
  { question: "What if the build needs more than the menu range?", answer: "Then we phase it, in writing, before money moves. Phase one ships live inside the band at fixed price. Phase two scopes from what phase one proved on your live work, not from a sales estimate. If the honest answer is do not build this yet, the fit call or the audit says so first." },
  { question: "Is a custom skill the same as a prompt pack?", answer: "No. A prompt is a sentence you rent. A skill is a procedure your team owns: inputs, checks, examples, and what done means, tested on your real routine and stored in your repo. When the model changes next quarter, the procedure survives." },
  { question: "Will my non-technical team actually use this?", answer: "That is the design constraint, not an afterthought. We build on the live work already on their desks, in plain language, with checkpoints where a person decides. They watch it go in, run it with me, then run it without me. Training closes every handoff. Nobody gets a login and a shrug." },
];

export const SERVICE_HUB_HERO = {
  title: "Work I build with you. Systems you own.",
  lead:
    "I install the system with you. You run it after. Every build starts with the ROI Blueprint. You keep the code, the docs, and the keys.",
  support:
    "Four build groups. One starting audit. Team training closes every handoff, so logins turn into daily use.",
  assessmentCta: "Take the Free Assessment",
} as const;

export const SERVICE_HUB_STATS = {
  proof: "40+ AI systems deployed.",
  result: "Shannon Myers reports 10–20 hours a week handed back.",
} as const;

export const SERVICE_HUB_TRAINING = {
  title: "Team Adoption Training",
  description:
    "Staff learn the system on live work, not in a slide deck. A login counts for nothing until the work moves to the new system, so training runs inside every build.",
  href: "/how-i-work",
  linkLabel: "How I work",
} as const;

export const SERVICE_HUB_STEPS = [
  {
    title: "ROI Blueprint",
    description: "We map your workflows and rank each fix by hours back and cash protected.",
  },
  {
    title: "One system live",
    description: "One group ships in 1–2 weeks. You watch each connection go in.",
  },
  {
    title: "Handoff",
    description: "Runbook, keys, and training. You run it without me.",
  },
] as const;

export const SERVICE_HUB_CTA = {
  title: "Map it before you build it",
  description: "The Roadmap Audit costs {price}, or $999 (€849) with your first workflow fixed live and credited. If it names fewer than three ranked actions, you do not pay.",
} as const;

export const SERVICE_HUB_DESCRIPTION =
  "Work built with you, systems you own. Four build groups plus ROI Blueprint and adoption training.";

export const SERVICE_HUB_COLLECTION_DESCRIPTION =
  "The Armchair Futurist builds AI systems with clients who keep full ownership. Groups: data groundwork, revenue operations, visibility, front-line help. Every build starts with the ROI Blueprint audit. Team adoption training closes each handoff.";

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
  price: string;
  priceCurrency: string;
  priceSpecification?: {
    minPrice: string;
    maxPrice: string;
    priceCurrency: string;
  };
}

const PRICE_BY_KEY: Partial<Record<ServicePriceKey, {
  name: string;
  description: string;
  priceUSD: number;
  currency: string;
  minPriceUSD?: number;
  maxPriceUSD?: number;
}>> = {
  roadmapAudit: SERVICES_PRICING.roadmapAudit,
  selfSufficiency: SERVICES_PRICING.selfSufficiency,
  digitalIdentity: SERVICES_PRICING.digitalIdentity,
  customAiProvisioning: SERVICES_PRICING.customAiProvisioning,
  doneWithYou: SERVICES_PRICING.doneWithYouCore,
};

/** Canonical paid-offer projection shared by the UI catalog and JSON-LD. */
export function getServiceOfferSchemaItems(): ServiceOfferProjection[] {
  return SERVICE_PATHS.flatMap((path) =>
    path.tiers.flatMap((tier) => {
      const pricing = PRICE_BY_KEY[tier.priceKey];
      if (!pricing) return [];
      const item: ServiceOfferProjection = {
        name: pricing.name,
        description: pricing.description,
        price: String(pricing.priceUSD),
        priceCurrency: pricing.currency,
      };
      if (pricing.minPriceUSD && pricing.maxPriceUSD) {
        item.priceSpecification = {
          minPrice: String(pricing.minPriceUSD),
          maxPrice: String(pricing.maxPriceUSD),
          priceCurrency: pricing.currency,
        };
      }
      return [item];
    }),
  ).concat([
    {
      name: SERVICES_PRICING.roadmapFirstFix.name,
      description: SERVICES_PRICING.roadmapFirstFix.description,
      price: String(SERVICES_PRICING.roadmapFirstFix.priceUSD),
      priceCurrency: SERVICES_PRICING.roadmapFirstFix.currency,
    },
    ...[SERVICES_PRICING.speedToLead, SERVICES_PRICING.intakeTriage, SERVICES_PRICING.knowledgeSystem, SERVICES_PRICING.customSkill, SERVICES_PRICING.processRedesign, SERVICES_PRICING.websiteThatGetsSeen, SERVICES_PRICING.fullProvisioning].map((p) => { const offer: ServiceOfferProjection = { name: p.name, description: p.description, price: String(p.priceUSD), priceCurrency: p.currency }; if ("minPriceUSD" in p && "maxPriceUSD" in p) offer.priceSpecification = { minPrice: String(p.minPriceUSD), maxPrice: String(p.maxPriceUSD), priceCurrency: p.currency }; return offer; }),
  ]);
}

