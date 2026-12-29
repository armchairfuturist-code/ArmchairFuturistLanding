import { CALENDAR_URL, SUBSTACK_URL } from '@/lib/constants';
import {
  DIGITAL_IDENTITY_LABEL,
  CUSTOM_PROVISIONING_RANGE_LABEL,
} from '@/lib/pricing';

export interface Archetype {
  slug: string;
  name: string;
  headline: string;
  diagnosis: string[];
  primaryCta: {
    label: string;
    href: string;
    external?: boolean;
  };
  secondaryCta: {
    label: string;
    href: string;
    external?: boolean;
  };
  faq: Array<{ question: string; answer: string }>;
  metaTitle: string;
  metaDescription: string;
}

export const archetypes: Archetype[] = [
  {
    slug: 'stalled-executive',
    name: 'The Stalled Executive',
    headline: 'You know AI matters. Your organization doesn\'t move.',
    diagnosis: [
      'You see the wave. You have talked about it for a year. Push for action and committees form, pilots launch, reports get written. Nothing changes. Your organization treats AI as a risk to manage, not a direction to commit to.',
      'The obstacle is inertia dressed as due diligence. Pilots fail not on tools but on authority: nobody can say "this is how we work now" and make it stick.',
      'You need both languages, organizational design and AI logic, and a session that ends in decisions, not another deck.',
    ],
    primaryCta: {
      label: 'Book Free Strategy Call',
      href: CALENDAR_URL,
      external: true,
    },
    secondaryCta: {
      label: 'See how I work with executive teams',
      href: '/#services',
    },
    faq: [
      {
        question: 'What does it mean if my AI readiness score shows "Stalled Executive"?',
        answer: 'High urgency, low organizational readiness. The bottleneck is organizational, not technical. You see the stakes. Your teams stall at pilots and committees.',
      },
      {
        question: 'How can a stalled executive improve their AI strategy?',
        answer: 'Organizational design before tools. The usual problems: authority gaps, unclear ownership, pilot fatigue. A strategy call with Alex Myers names your blockers and frames committed action over endless exploration.',
      },
      {
        question: 'What services help executives whose AI initiatives keep stalling?',
        answer: 'The AI Self-Sufficiency Program: an 8-week build sprint. Ship a launched AI service or brand by week 8. Faster start: a strategy call diagnoses blockers and sets an action plan in one session.',
      },

    ],
    metaTitle: 'AI Readiness: The Stalled Executive',
    metaDescription: 'High urgency, low readiness. Alex Myers helps executives break AI adoption paralysis, human-first.',
  },
  {
    slug: 'curious-professional',
    name: 'The Curious Professional',
    headline: 'Interested. Not yet committed.',
    diagnosis: [
      'Newsletters, demos, a tool here and there. AI matters, but nothing connects "interesting technology" to your actual work.',
      'Overwhelm is consumption without a filter. New model, new app, new job-loss prediction, weekly. Without a mental model for signal vs noise, all of it feels urgent. All of it confuses.',
      'You need no more information. You need a filter of your own: stop reacting to the news cycle, start choosing where AI fits.',
    ],
    primaryCta: {
      label: 'Start with AI Guidance',
      href: '/#ai-guidance',
    },
    secondaryCta: {
      label: 'Get the weekly newsletter',
      href: SUBSTACK_URL,
      external: true,
    },
    faq: [
      {
        question: 'What does it mean if my AI readiness score shows "Curious Professional"?',
        answer: 'Interested, uncommitted, consuming without a filter. The most common profile. The easiest to fix with guidance.',
      },
      {
        question: 'How can a curious professional build AI readiness?',
        answer: 'Stop tracking every tool. Build a mental model for which ones matter. AI Guidance with Alex Myers moves you from overwhelmed consumer to decider.',
      },
      {
        question: 'What services help professionals who feel overwhelmed by AI?',
        answer: 'AI Guidance and Mindset Coaching sessions are as low as $100 (€85) a session in a 20-pack, $120 (€100) for a single session, with customized packages beyond that, and focus on building your personal framework for making sense of AI. The weekly Substack newsletter provides ongoing high-signal insights without the noise.',
      },
    ],
    metaTitle: 'AI Readiness: The Curious Professional',
    metaDescription: 'Curiosity without direction. Alex Myers helps professionals build a framework for AI.',
  },
  {
    slug: 'ready-builder',
    name: 'The Ready Builder',
    headline: 'You know what you need. You need someone to build it.',
    diagnosis: [
      'You have done the thinking. You know where AI fits. What is missing is execution: vision into a working deliverable.',
      'A professional identity that matches your direction. A workflow that automates what does not need you. Either way, exploration is over. You know what you want. You need a builder.',
      'You are the easiest to help. The hard part, the decision, is done. Now execution.',
    ],
    primaryCta: {
      label: `Landing Page + Visibility (${DIGITAL_IDENTITY_LABEL})`,
      href: '/intake/digital-identity',
    },
    secondaryCta: {
      label: 'Explore custom AI solutions',
      href: '/#services',
    },
    faq: [
      {
        question: 'What does it mean if my AI readiness score shows "Ready Builder"?',
        answer: 'High clarity, high readiness. You know what you need and will invest to build it. Not more strategy. Execution.',
      },
      {
        question: 'How can a ready builder take the next step with AI?',
        answer: `Start with a specific deliverable. The Landing Page + Visibility Package (${DIGITAL_IDENTITY_LABEL} by complexity) is the fastest tangible result: a page buyers land on, with the signals search engines and AI assistants use to cite you. For larger projects, Custom AI Provisioning builds private AI workflows for your business.`,
      },
      {
        question: 'What services are available for people ready to build with AI?',
        answer: `The Landing Page + Visibility Package (${DIGITAL_IDENTITY_LABEL} by complexity, estimate via WhatsApp) builds the page and the visibility layer together. Custom AI Provisioning (${CUSTOM_PROVISIONING_RANGE_LABEL}) builds private AI command centers with API integrations and workflow automation.`,
      },
    ],
    metaTitle: 'AI Readiness: The Ready Builder',
    metaDescription: 'High clarity, high readiness. Alex Myers helps builders ship: landing pages that get found, custom AI builds.',
  },
  {
    slug: 'overwhelmed-leader',
    name: 'The Overwhelmed Leader',
    headline: 'You see it clearly. Your organization is frozen.',
    diagnosis: [
      'The hardest place. You understand AI and what must happen. Your organization cannot absorb it. Consensus waters down every initiative. "Stakeholder alignment" stretches every timeline. The gap exhausts.',
      'Not technical. Not strategic. Cultural. The organization is built for stability; AI adoption needs instability. Better tools and better business cases will not fix it. Change how the organization meets change.',
      'Transformation work, not tool selection. Group dynamics, inertia, and the conditions where committed action happens.',
    ],
    primaryCta: {
      label: 'Book Free Strategy Call',
      href: CALENDAR_URL,
      external: true,
    },
    secondaryCta: {
      label: 'Learn about the AI Self-Sufficiency Program',
      href: '/#services',
    },


    faq: [

      {
        question: 'What does it mean if my AI readiness score shows "Overwhelmed Leader"?',
        answer: 'High clarity and urgency, low organizational readiness. You see what must happen; the organization resists. Cultural, not technical.',
      },
      {
        question: 'How can an overwhelmed leader unfreeze their organization for AI?',
        answer: 'Stop convincing. Create conditions. Psychology-Led Adoption profiles the organization, names cultural and structural barriers, and surfaces Results Thinkers who pull peers along.',
      },

      {
        question: 'What services help leaders dealing with organizational AI resistance?',
        answer: 'A strategy call diagnoses fastest. For sustained change, the AI Self-Sufficiency Program: 8-week build sprint, awareness to action. You finish with a launched AI offering, not session notes.',
      },
    ],
    metaTitle: 'AI Readiness: The Overwhelmed Leader',
    metaDescription: 'High clarity, frozen organization. Alex Myers helps leaders break cultural resistance to AI.',
  },
];

export const ARCHETYPE_SLUGS = archetypes.map((a) => a.slug);

export function getArchetypeBySlug(slug: string): Archetype | undefined {
  return archetypes.find((a) => a.slug === slug);
}
