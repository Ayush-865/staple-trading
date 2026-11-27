export interface CourseModule {
  number: number;
  title: string;
  bullets: string[];
}

export const courseModules: CourseModule[] = [
  {
    number: 1,
    title: 'Stock Market Basics & Terminology',
    bullets: [
      'How stock exchanges work and why companies list',
      'Key terms: equity, demat, broker, bid-ask, lots',
      'Types of orders and how trades settle',
      'Reading a stock quote and market hours',
    ],
  },
  {
    number: 2,
    title: 'Index, Segments & Trading Platforms',
    bullets: [
      'Nifty 50, Sensex and sectoral indices explained',
      'Cash, futures and options segments',
      'Hands-on walkthrough of Zerodha Kite',
      'Placing your first paper trade on a live platform',
    ],
  },
  {
    number: 3,
    title: 'Chart Reading & Candlestick Patterns',
    bullets: [
      'Line, bar and candlestick chart types',
      'Single-candle patterns: doji, hammer, engulfing',
      'Multi-candle formations and what they signal',
      'Support, resistance and trendlines',
    ],
  },
  {
    number: 4,
    title: 'Moving Averages, MACD & RSI',
    bullets: [
      'Simple vs. exponential moving averages',
      'Using MACD for trend and momentum',
      'RSI: identifying overbought and oversold zones',
      'Combining indicators for confirmation',
    ],
  },
  {
    number: 5,
    title: 'Fibonacci Retracement',
    bullets: [
      'The logic behind Fibonacci levels',
      'Drawing retracements on real charts',
      'Using levels to plan entries and exits',
      'Combining Fibonacci with other tools',
    ],
  },
  {
    number: 6,
    title: 'Fundamental Analysis of Companies',
    bullets: [
      'Reading financial statements: P&L, balance sheet, cash flow',
      'Key ratios: PE, PB, ROE, debt-to-equity',
      'Spotting value vs. hype in a stock',
      'Deciding what to buy — fundamentals tell you what',
    ],
  },
  {
    number: 7,
    title: 'Strategy Building & Risk Management',
    bullets: [
      'Building a personal trading plan',
      'Position sizing and stop-loss discipline',
      'Risk-to-reward ratios and expectancy',
      'Managing emotions: fear, greed and FOMO',
    ],
  },
  {
    number: 8,
    title: 'Introduction to Futures & Options',
    bullets: [
      'What are derivatives and why they exist',
      'Futures contracts: mechanics and margin',
      'Options basics: calls, puts, strike prices',
      'Simple strategies for hedging (introductory level)',
    ],
  },
];

export const courseHighlights = [
  { label: 'Duration', value: '8 weeks' },
  { label: 'Modules', value: '8 modules' },
  { label: 'Practice capital', value: '₹50,000 virtual' },
  { label: 'Platform', value: 'Zerodha Kite' },
  { label: 'Format', value: 'Live + recorded' },
  { label: 'Batch size', value: 'Small, hands-on' },
];

export const courseWhoFor = [
  'Complete beginners with zero market knowledge',
  'Curious investors who want to move beyond tips and guesswork',
  'Working professionals exploring an additional skill',
  'Anyone who tried trading and lost money without a system',
];

export const courseNotFor = [
  'People looking for stock tips or "calls"',
  'Anyone expecting guaranteed returns',
  'Experienced traders seeking advanced derivative strategies',
];
