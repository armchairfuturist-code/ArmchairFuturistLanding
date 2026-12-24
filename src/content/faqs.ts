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
      "I work with founders and small teams who want to build AI-powered services they own. Creators too. However you start, you finish independent of me.",
  },
  {
    question: "What is the Accountability Gap in AI adoption?",
    answer:
      "It's the space between what an AI system produces and what your business actually needs. Most companies bolt AI onto existing processes and never rethink who decides what, so nobody owns the outcome when it goes sideways. I teach you to design the workflow and own the result yourself, which is what closes it.",
    hasLink: true,
    linkText: "Learn more about the Accountability Gap →",
    linkHref: "/concepts/accountability-gap",
  },
  {
    question: "What qualifications do you have?",
    answer:
      "I hold six certifications: Certified Futurist and Long-Term Analyst (FLTA), Certified Change Management Professional (CCMP), GenAI Academy Expert, Certified Enterprise Blockchain Professional (CEBP), Professional Scrum Master (PSM), and Professional Agile Leadership (PAL). I build AI systems clients own and run without me. My organizational work uses data-driven team profiling; my change management is certified CCMP.",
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
      `We meet one-on-one over video for 60 minutes and work on your real stuff. Usually we pick the bottleneck that's costing you most, work it live, and you leave with something running. A single session is ${SINGLE_SESSION_LABEL}. Most clients start with a 5 or 10-session pack.`,
  },
  {
    question: "Why the program over a session pack?",
    answer:
      "A session pack builds your AI judgment at whatever pace suits you. The Program is for shipping an offering: we co-build a system, write the playbook as we go, and there's a fixed deliverable waiting at week 8. If you want to get good with AI, buy a pack. If you want something launched, apply to the Program.",
  },
  {
    question: "What happens between sessions?",
    answer:
      "With a session pack, you can message me on WhatsApp about what we covered between calls. Build work is different. Configuration, integrations, and the debugging that always follows live in the 8-week program, where async support means you're not stuck waiting a week for an answer.",
  },
  {
    question: "Can you work with organizations outside the US?",
    answer:
      "Yes. I'm based in Portugal and work with clients worldwide, all of it remote. Pricing is available in USD and EUR.",
  },
  {
    question: "What results can clients expect?",
    answer:
      "It depends on the workflow, honestly. One named client, Shannon Myers, reports 10–20 hours a week returned. What I notice with session clients is a shift in the questions: less 'is this tool safe?' and more 'what should this own?' By the end of the Program, most people have launched an AI-powered service, or at least built a brand around the work.",
  },
  {
    question: "How are you different from other AI consultants?",
    answer:
      "Most consultants will happily sell you a tool. I'd rather build the judgment that outlasts whichever tool is fashionable this quarter, because procedural skill keeps deflating as AI absorbs it. Adoption usually fails on the human side anyway, so the strategy starts there. And the stack is open standard, which means your data and infrastructure stay yours.",
  },
  {
    question: "What is Agent Department Provisioning?",
    answer:
      `A done-for-you service where I build you a private AI command center: custom business workflows, agent installation (OpenClaw, Hermes), API integrations, calendar/email sync, and secure infrastructure. Pricing ranges ${CUSTOM_PROVISIONING_RANGE_LABEL} depending on scope, delivered in 1–2 weeks. You own everything: code, data, infrastructure.`,
  },
  {
    question: "Who do you work best with, and who isn't a fit?",
    answer:
      "Founders and independents who want AI skills they own, and who'll actually touch the tools themselves. Small teams count too, if they're ready to build their own services. Enterprises shopping for presentation theatre should look elsewhere, and so should anyone hoping AI will fix a culture problem. If your team won't touch the tools, I'm not your consultant.",
  },
  {
    question: "Do you install AI agents?",
    answer:
      "Yes, though installation is the easy part. Hermes, Grok, and OpenClaw have made it a weekend task. The real work is deciding what the agent owns and structuring its workflow so a human still checks the important bits. Then we measure it over eight weeks to see if it returns time worth having. Skip that and you've automated a guess.",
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
      "The tools are real. What's missing is usually the base: how the model reads your instructions, what it can see, where it quietly stops. Without that picture, every attempt looks random, and people blame themselves. I teach the base on your own work, so you're testing it on something you actually need.",
  },
  {
    question: "Why am I paying twice for AI?",
    answer:
      "Most people end up with two tools that do the same job, because each new app asked for a card before it would work. I list every AI bill you have, mark what each one does, cancel the overlap, and move the work to the cheaper tool that still does it. You keep the list.",
  },
  {
    question: "Why do I run out of AI usage so fast?",
    answer:
      "Usually it's long chats that never get restarted. Or the biggest model answering small questions it could do in its sleep, or the same document pasted in for the fifth time. I check those, move small jobs to a smaller model, and store your documents once. Most people cut their usage a lot without losing work they care about.",
  },
  {
    question: "Why does my AI make things up?",
    answer:
      "It invents when it doesn't have the facts and still has to answer. Give it your real documents and one rule: quote the source, or say you don't know. Then test it on ten questions where you already know the answer, because that's where you'll catch it.",
  },
  {
    question: "Why does my AI forget what I told it?",
    answer:
      "A chat only remembers the text still inside it. When the window fills, the oldest lines drop out and it carries on like nothing happened. Long projects need a file or a saved memory. I set that up once, so each session starts with the facts already loaded.",
  },
  {
    question: "Why is my AI so slow?",
    answer:
      "It's thinking at length, or searching the web, or queued behind other users. For simple questions you can switch the long thinking off. Stop it searching when you didn't ask for fresh facts, too. Each of those is a setting you already have, so no new subscription required.",
  },
  {
    question: "Which thinking mode should I set?",
    answer:
      "The smallest one that gets the job done. Rewording an email doesn't need deep thought, and neither does a quick draft. Planning and code do. When you're unsure, try the small mode first and switch up only if the answer misses.",
  },
  {
    question: "What is the difference between web chat and AI installed on my computer?",
    answer:
      "Web chat lives in a browser tab. Nothing to install, and it forgets when you close the tab, which is sometimes a feature. Installed AI runs on your machine and can read your files, so the work stays where your work is. Start with web chat. Move over when a job needs your own files, or needs to run without you watching.",
  },
  {
    question: "How do I get AI to do more of my work?",
    answer:
      "Write down the jobs you repeat each week, then pick the boring one with the same steps every time. Automate that first and keep a person on the exceptions. Measure the hours saved before you touch the next job. Most people start with the biggest job instead, hit a wall of exceptions, and quit.",
  },
  {
    question: "What does it cost to fix these?",
    answer:
      `A 20-minute call or a WhatsApp message costs nothing. Mentoring is as low as ${MENTORING_AS_LOW_AS_LABEL} a session in a 20-pack; a single session is ${SINGLE_SESSION_LABEL}. The roadmap audit is ${AUDIT_PRICE_LABEL}, with a written plan you keep. A full build runs ${CUSTOM_PROVISIONING_RANGE_LABEL} over one to two weeks.`,
  },
  {
    question: "I broke something in my AI. Can it be fixed?",
    answer:
      "Usually, yes. Most damage is reversible: settings go back, deleted files come back from cloud storage, bad instructions get removed. The hard part is knowing what changed. Send me the screen and I'll trace it back. If it can't be undone, I'll tell you before we start.",
  },
  {
    question: "Which AI model should I be using?",
    answer:
      "The cheapest one that finishes the job. Small, fast models handle rewording and sorting fine. Long reasoning pays off for planning and code, and the big models earn their price when the work is hard and you're checking the output. I map your weekly jobs to models so you stop guessing.",
  },
  {
    question: "Will I be locked in, or dependent on you afterwards?",
    answer:
      "No, and that's the failure mode this whole practice is built against. The stack is open standard and the repo is yours, keys included. Your team keeps the runbook, and I train you at handoff so you can run and change the system yourselves. Maria, a client in Braga, put it plainly: \"taught us to run the tools ourselves. He is helping us not to depend on him in the future.\" If you still need me monthly, that is a choice you renew, not a trap you fell into.",
  },
  {
    question: "Where does my business data go when AI touches it?",
    answer:
      "Only where you approve, tool by tool, before anything connects. The runbook names each system and what data it sees. I don't retain your data after handover, and nothing gets wired to a service you haven't seen and agreed to. If a tool can't explain where your data goes, it doesn't go in.",
  },
];
