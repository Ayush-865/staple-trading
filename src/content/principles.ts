export interface Principle {
  number: number;
  title: string;
  description: string;
}

export const principles: Principle[] = [
  {
    number: 1,
    title: 'Teach to understand, not to impress',
    description:
      'Plain language, real examples, no jargon walls. If a concept does not click, we reframe it until it does.',
  },
  {
    number: 2,
    title: 'Fundamentals tell you what, charts tell you when',
    description:
      'We teach both disciplines side by side so decisions are grounded in business value and timed by market structure.',
  },
  {
    number: 3,
    title: 'Calm is a skill',
    description:
      'Markets reward composure. We train students to manage fear, greed and FOMO before they ever place a trade.',
  },
  {
    number: 4,
    title: 'Practice before capital',
    description:
      'Every student practises with virtual capital on a live platform. Skill first, real money later.',
  },
  {
    number: 5,
    title: 'Act decisively, with a plan',
    description:
      'Confidence in the market comes from preparation: a written strategy, defined risk, and the discipline to follow both.',
  },
];

export const mission =
  'Make market literacy ordinary — and dismantle the myth that the stock market is gambling.';

export const vision =
  'A new generation of Indians who participate in the markets with discipline, skill and informed confidence.';
