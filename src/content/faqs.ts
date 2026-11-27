export interface FAQ {
  question: string;
  answer: string;
}

export const homeFaqs: FAQ[] = [
  {
    question: 'Who is this course for?',
    answer:
      'Anyone starting from scratch. If you have never opened a trading app or have tried trading without a system, this course is built for you. No prior market knowledge is needed.',
  },
  {
    question: 'Do I need any prior knowledge of the stock market?',
    answer:
      'No. The curriculum begins with the absolute basics — what a stock is, how exchanges work — and builds up to chart reading, indicators and strategy over 8 weeks.',
  },
  {
    question: 'Are the sessions live or recorded?',
    answer:
      'Both. You attend structured live sessions where you can ask questions in real time. Every session is also recorded so you can revise at your own pace.',
  },
  {
    question: 'Will I be trading with real money?',
    answer:
      'During the course, you practise with ₹50,000 in virtual capital on a real trading platform (Zerodha Kite). This lets you build skills without financial risk.',
  },
  {
    question: 'Do you give stock tips or trading calls?',
    answer:
      'No. Staple Trading Academy is an education provider. We are not SEBI-registered and do not offer investment advice, tips or recommendations to buy or sell any security. We teach you the skills to make your own informed decisions.',
  },
  {
    question: 'What does the course cost?',
    answer:
      'The 2-month program is ₹30,500, which includes live sessions, recorded access and practice with virtual capital. Reach out to confirm the fee for the current batch.',
  },
  {
    question: 'When does the next batch start?',
    answer:
      'Batch dates vary and seats are limited. Contact us to check the upcoming batch schedule.',
  },
];

export const courseFaqs: FAQ[] = [
  ...homeFaqs,
];
