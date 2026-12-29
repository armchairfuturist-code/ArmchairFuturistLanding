/** Case Study content, presentation-free. */
export interface CaseStudy {
  title: string;
  client: string;
  problem: string;
  solution: string;
  patterns: string[];
  timeline: string;
  index: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: "Automated Client Response System",
    client: "Professional Services Firm",
    problem:
      "The team spent four to six hours a day answering the same questions on email and WhatsApp. Responses took over eight hours. Clients complained. Nobody had time to ask why the queue kept filling, so priority work slid a week.",
    solution:
      "We built an n8n workflow that routes each query, drafts a reply with AI, and sends it on approved channels. People read only what the rules cannot classify.",
    patterns: [
      "Mapped 14 repetitive query categories across email and WhatsApp",
      "Drafted 6 reusable response templates with human-review escalation rules",
      "Handed off a runbook plus a 2-person training session for the ops team",
    ],
    timeline: "Built in 5 days",
    index: "01",
  },
  {
    title: "Two-Step Service Purchase Flow",
    client: "Consulting & Advisory Practice",
    problem:
      "Buyers gave up during booking. Payment took several steps, there was no live chat, and complex questions waited until the next day. People left without buying.",
    solution:
      "We cut purchase to two steps, added a chatbot for pricing, comparisons, and booking, and connected payment so buyers finish in one click.",
    patterns: [
      "Redesigned checkout to a 2-step flow with one-click payment",
      "Built a pricing-comparison chatbot covering the top service questions",
      "Wrote a short sales-script guide for the team to handle chatbot handoffs",
    ],
    timeline: "Delivered in 2 weeks",
    index: "02",
  },
  {
    title: "Automated Meeting-to-Action Pipeline",
    client: "Remote Operations Team",
    problem:
      "The team met weekly and wrote good notes. Action items never became anyone's job. Decisions fell between tools they already paid for. Nothing stuck.",
    solution:
      "We built a pipeline that transcribes each meeting, extracts action items, assigns owners, sets reminders, and sends a weekly digest. Slack, Calendar, and the project tool read one record.",
    patterns: [
      "Transcribed and tagged action items from every recurring meeting",
      "Wired owner-assignment, calendar reminders, and a weekly digest to Slack",
      "Ran a 30-minute team walkthrough plus a written handoff doc",
    ],
    timeline: "Built in 10 days",
    index: "03",
  },
];
