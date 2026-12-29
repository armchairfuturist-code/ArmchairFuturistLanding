import { AUDIT_PRICE_LABEL, CUSTOM_PROVISIONING_RANGE_LABEL, DIGITAL_IDENTITY_LABEL, MENTORING_AS_LOW_AS_LABEL, PACK_5_LABEL, SINGLE_SESSION_LABEL } from "@/lib/pricing";

/** FAQ Item content, presentation-free. */
export interface FaqItem {
  question: string;
  answer: string;
  hasLink?: boolean;
  linkText?: string;
  linkHref?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is the Armchair Futurist?",
    answer:
      "Founders, small teams, and creators who want AI services they own. However you start, you finish independent of me.",
  },
  {
    question: "What is the Accountability Gap in AI adoption?",
    answer:
      "The space between what AI produces and what your business needs. Most companies bolt AI onto old processes and never rethink who decides. Nobody owns the outcome. I teach you to design the workflow and own the result. That closes it.",
    hasLink: true,
    linkText: "Learn more about the Accountability Gap →",
    linkHref: "/concepts/accountability-gap",
  },
  {
    question: "What qualifications do you have?",
    answer:
      "I hold six certifications: Certified Futurist and Long-Term Analyst (FLTA), Certified Change Management Professional (CCMP), GenAI Academy Expert, Certified Enterprise Blockchain Professional (CEBP), Professional Scrum Master (PSM), and Professional Agile Leadership (PAL). I build AI systems clients own and run without me. My organizational work uses team profiling; my change management is CCMP-certified.",
    hasLink: true,
    linkText: "Full bio & certifications →",
    linkHref: "/about",
  },
  {
    question: "How much do services cost?",
    answer:
      `Guidance starts at the 5-session pack (${PACK_5_LABEL}) and scales to 20, where you save up to 15%. If you'd rather I just build it, the Landing Page + Visibility Package (${DIGITAL_IDENTITY_LABEL} by complexity, estimate via WhatsApp) is the easiest way in. Agent Department Provisioning runs ${CUSTOM_PROVISIONING_RANGE_LABEL} depending on scope.`,
  },
  {
    question: "How does AI guidance work?",
    answer:
      `We meet one-on-one by video for 60 minutes and work on real work. We pick your costliest bottleneck, work it live, and you leave with it running. A single session is ${SINGLE_SESSION_LABEL}. Most clients start with a 5 or 10-session pack.`,
  },
  {
    question: "Why the program over a session pack?",
    answer:
      "A pack builds judgment at your pace. The Program ships an offering: we co-build a system, write the playbook as we go, and a fixed deliverable lands at week 8. Want to get good with AI? Buy a pack. Want something launched? Apply to the Program.",
  },
  {
    question: "What happens between sessions?",
    answer:
      "With a pack, message me on WhatsApp between calls about what we covered. Build work is different. Configuration, integrations, and debugging live in the 8-week program, with async support so you never wait a week for an answer.",
  },
  {
    question: "Can you work with organizations outside the US?",
    answer:
      "Yes. I'm in Portugal. Clients are worldwide, all remote. Pricing in USD and EUR.",
  },
  {
    question: "What results can clients expect?",
    answer:
      "It depends on the workflow. Shannon Myers reports 10–20 hours a week returned. Session clients start asking different questions: less 'is this tool safe?', more 'what should this own?' By the end of the Program, most have launched an AI service, or built a brand around the work.",
  },
  {
    question: "How are you different from other AI consultants?",
    answer:
      "Most consultants sell you a tool. I build judgment that outlasts this quarter's tool. Procedural skill deflates as AI absorbs it. Adoption fails on the human side, so strategy starts there. The stack is open standard. Your data and infrastructure stay yours.",
  },
  {
    question: "What is Agent Department Provisioning?",
    answer:
      `I build you a private AI command center: custom workflows, agent installation (OpenClaw, Hermes), API integrations, calendar/email sync, secure infrastructure. Pricing ranges ${CUSTOM_PROVISIONING_RANGE_LABEL} by scope, delivered in 1–2 weeks. You own everything: code, data, infrastructure.`,
  },
  {
    question: "Who do you work best with, and who isn't a fit?",
    answer:
      "Founders and independents who want AI skills they own and will touch the tools. Small teams ready to build their own services. Enterprises shopping for presentation theatre: look elsewhere. So should anyone hoping AI fixes a culture problem. If your team won't touch the tools, I'm not your consultant.",
  },
  {
    question: "Do you install AI agents?",
    answer:
      "Yes. Installation is the easy part; Hermes, Grok, and OpenClaw made it a weekend task. The work is deciding what the agent owns and keeping a human on the checks that matter. Then we measure eight weeks of returned time. Skip that and you've automated a guess.",
    hasLink: true,
    linkText: "Read about the Install Trap →",
    linkHref: "/concepts/the-install-trap",
  },
  {
    question: "How do I get started?",
    answer:
      `Depends where you are. Want a landing page plus visibility layer (${DIGITAL_IDENTITY_LABEL} by complexity)? Message me on WhatsApp with what you sell, who buys it, and whatever proof exists, and I'll estimate it. For guidance, session packs run as low as ${MENTORING_AS_LOW_AS_LABEL} a session in a 20-pack, or you can apply for the AI Self-Sufficiency Program. Done-for-you builds start with a 30-minute fit call where I scope the work.`,
  },
  /* Novice questions. Researched from what first-time AI users actually ask
     (plans/research/novice-faq-candidates.json), not invented: each one is a
     question type that recurred across forums before the visitor ever reaches
     a consultant. Answers avoid prices on purpose, because the labels live in
     src/lib/pricing.ts. */
  {
    question: "I hear what AI can do. Why can't I make it work?",
    answer:
      "The tools are real. The base is missing: how the model reads instructions, what it can see, where it stops. Without that picture, attempts look random and people blame themselves. I teach the base on your work, on something you need.",
  },
  {
    question: "Why am I paying twice for AI?",
    answer:
      "Most people hold two tools that do one job. Each app asked for a card before it would work. I list your AI bills, mark what each does, cancel the overlap, and move work to the cheaper tool that still does it. You keep the list.",
  },
  {
    question: "Why do I run out of AI usage so fast?",
    answer:
      "Long chats never restarted. The biggest model on small questions. The same document pasted a fifth time. I check those, move small jobs to a smaller model, and store documents once. Usage drops. Work stays.",
  },
  {
    question: "Why does my AI make things up?",
    answer:
      "It invents when it lacks facts and must answer. Give it your documents and one rule: quote the source, or say you don't know. Test it on ten questions you can already answer. That's where you catch it.",
  },
  {
    question: "Why does my AI forget what I told it?",
    answer:
      "A chat remembers only the text inside it. When the window fills, the oldest lines drop and it carries on. Long projects need a file or saved memory. I set that up once. Each session starts with the facts loaded.",
  },
  {
    question: "Why is my AI so slow?",
    answer:
      "Long thinking, web search, or a queue. For simple questions, switch long thinking off. Stop searches you didn't ask for. Both are settings you have. No new subscription.",
  },
  {
    question: "Which thinking mode should I set?",
    answer:
      "The smallest that does the job. Rewording and quick drafts need no deep thought. Planning and code do. Unsure? Start small. Switch up if the answer misses.",
  },
  {
    question: "What is the difference between web chat and AI installed on my computer?",
    answer:
      "Web chat lives in a tab. Nothing to install. It forgets when you close it; sometimes that's a feature. Installed AI runs on your machine and reads your files. Start with web chat. Move when a job needs your files, or must run unwatched.",
  },
  {
    question: "How do I get AI to do more of my work?",
    answer:
      "List your weekly jobs. Pick the boring one with fixed steps. Automate it first; keep a person on exceptions. Measure hours saved before the next job. Most people start with the biggest job, hit exceptions, and quit.",
  },
  {
    question: "What does it cost to fix these?",
    answer:
      `A 20-minute call or a WhatsApp message costs nothing. Mentoring is as low as ${MENTORING_AS_LOW_AS_LABEL} a session in a 20-pack; a single session is ${SINGLE_SESSION_LABEL}. The roadmap audit is ${AUDIT_PRICE_LABEL}, with a written plan you keep. A full build runs ${CUSTOM_PROVISIONING_RANGE_LABEL} over one to two weeks.`,
  },
  {
    question: "I broke something in my AI. Can it be fixed?",
    answer:
      "Usually. Most damage reverses: settings reset, deleted files return from cloud storage, bad instructions come out. The hard part is knowing what changed. Send me the screen. I'll trace it. If it can't be undone, I'll say so before we start.",
  },
  {
    question: "Which AI model should I be using?",
    answer:
      "The cheapest that finishes the job. Small, fast models reword and sort. Long reasoning pays for planning and code. Big models earn their price on hard work you check. I map your weekly jobs to models. No more guessing.",
  },
  {
    question: "Will I be locked in, or dependent on you afterwards?",
    answer:
      "No, and that's the failure mode this whole practice is built against. The stack is open standard and the repo is yours, keys included. Your team keeps the runbook, and I train you at handoff so you can run and change the system yourselves. Maria, a client in Braga, put it plainly: \"taught us to run the tools ourselves. He is helping us not to depend on him in the future.\" If you still need me monthly, that is a choice you renew, not a trap you fell into.",
  },
  {
    question: "Where does my business data go when AI touches it?",
    answer:
      "Only where you approve, tool by tool, before anything connects. The runbook names each system and the data it sees. I retain nothing after handover. Nothing connects to a service you haven't seen and approved. If a tool can't explain where data goes, it doesn't go in.",
  },
];
