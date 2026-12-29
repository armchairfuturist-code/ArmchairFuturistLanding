/** Mentoring pillar content, icon keys mapped in section adapter. */
export interface MentoringPillar {
  icon: string;
  title: string;
  description: string;
}

export const MENTORING_PILLARS: MentoringPillar[] = [
  {
    icon: "Lightbulb",
    title: "Build the mental model",
    description:
      "Nobody hands you a frame for AI. We start with how models behave, in plain terms, mapped to your role. You leave able to judge new tools yourself.",
  },
  {
    icon: "FlaskConical",
    title: "Test it live",
    description:
      "Then we run it on live work: your bottleneck, the workflow eating your week. It holds or it breaks. The next move follows from that.",
  },
  {
    icon: "TrendingUp",
    title: "Own the judgment",
    description:
      "By the end of a pack, you decide where AI fits. You build from your own judgment.",
  },
];
