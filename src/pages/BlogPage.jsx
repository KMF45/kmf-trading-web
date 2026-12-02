import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/landing/Navbar';
import Footer from '../components/Footer';
import BlogCoverArt from '../components/blog/BlogCoverArt';
import { useLanguage } from '../i18n/LanguageContext';
import blogTranslations from '../i18n/blogTranslations';

export const posts = [
  {
    slug: 'trading-scams-fake-gurus',
    title: "The Lambo in the Thumbnail: How to Spot Trading Scams and Fake Gurus Before They Spot You",
    excerpt: "Americans reported $5.7 billion lost to investment scams in 2024 — more than any other fraud type. How fake gurus, signal groups and \"account managers\" really work, the red flags they all share, and a 60-second test that protects your money.",
    category: 'Psychology',
    date: 'December 2, 2026',
    readTime: '12 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'prop-firm-vs-own-money',
    title: "Prop Firm vs Your Own Money: Which Path Actually Makes You a Trader?",
    excerpt: "A $100,000 funded account for a few hundred dollars, or a small account that is truly yours? Pass rates, payout data, hidden costs and the psychology of both paths — and how to choose the one that fits who you are right now.",
    category: 'Risk Management',
    date: 'December 2, 2026',
    readTime: '12 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'copy-trading-pros-and-cons',
    title: "Copy Trading: What It Is, What You Gain, and What You Quietly Give Away",
    excerpt: "Copy trading lets you mirror another trader's positions automatically. It sounds like the shortcut every beginner dreams of. How it really works, what the research says about copying, the hidden costs, and how to do it without handing over your judgement.",
    category: 'Improvement',
    date: 'December 2, 2026',
    readTime: '12 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'correlation-risk-trading',
    title: 'Correlation Risk: Why Three 1% Trades Are Often One 3% Trade',
    excerpt: "You opened three positions risking 1% each. If they share a driver, they behave like a single 2.85% position — and all three stop out together 47% of the time instead of 22%. The math, the clusters nobody sees, and how to size a correlated basket.",
    category: 'Risk Management',
    date: 'September 2, 2026',
    readTime: '11 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'how-many-trades-to-know-strategy-works',
    title: 'How Many Trades Before You Know Your Strategy Works?',
    excerpt: "The answer is not 30. It depends on the size of your edge and the noise around it — and a genuinely profitable strategy is still losing money after 30 trades about 18% of the time. The math behind the real number, and what you can judge long before the P/L is conclusive.",
    category: 'Statistics',
    date: 'September 1, 2026',
    readTime: '11 min read',
    categoryColor: '#4FC3F7',
  },
  {
    slug: 'position-size-psychological-ceiling',
    title: 'The Size Ceiling: Why You Trade 1% Perfectly at $10k and Fall Apart at $100k',
    excerpt: "Same strategy, same 1% risk — but $100 a trade became $500, and your execution collapsed. Your risk percentage is scale-invariant; your nervous system is not. Where your personal size ceiling is, how to find it in your journal, and how to raise it without blowing up.",
    category: 'Psychology',
    date: 'August 17, 2026',
    readTime: '11 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'when-to-withdraw-trading-profits',
    title: 'When to Withdraw Trading Profits (And Why Never Withdrawing Quietly Ruins Your Discipline)',
    excerpt: "Money you never touch stops feeling like money. It becomes a score — and people take risks with scores they would never take with cash. The house money effect, three withdrawal models, and why withdrawing makes you a better trader, not just a richer one.",
    category: 'Discipline',
    date: 'August 17, 2026',
    readTime: '10 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'drawdown-after-profitability',
    title: "The Profitable Trader's Drawdown: Why Losing Hurts More After You've Won",
    excerpt: "Two traders are down 8%. One is a beginner, one has had eleven green months. The beginner shrugs; the profitable trader rewrites a system that took years to build. Why a drawdown after success is an identity problem, not a money problem — and how to tell normal variance from a broken edge.",
    category: 'Psychology',
    date: 'August 17, 2026',
    readTime: '11 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'swing-trading-vs-day-trading',
    title: 'Swing Trading vs Day Trading: Why the Slower Style Usually Wins',
    excerpt: 'Day trading has the better marketing — fast money, no overnight risk. But the 15-year data, the cost math, and the psychology all point the other way. An honest comparison, and how to pick the style your life can actually sustain.',
    category: 'Improvement',
    date: 'July 7, 2026',
    readTime: '9 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'analysis-paralysis-trading',
    title: "Analysis Paralysis: Why You Can't Pull the Trigger (And How to Break Free)",
    excerpt: "You see the setup. It's textbook. Your hand is on the mouse — and you freeze, then watch it run without you. Why you can't pull the trigger, what it really costs, and the system that gets you clicking again.",
    category: 'Psychology',
    date: 'June 8, 2026',
    readTime: '9 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'market-order-vs-limit-order',
    title: 'Market Order vs Limit Order: The Hidden Cost That Quietly Drains Your Account',
    excerpt: 'A market order pays the spread and slippage on every single trade — a permanent drag on your edge that never shows up on your commission statement. The real cost of each order type, and exactly when to use which.',
    category: 'Risk Management',
    date: 'June 7, 2026',
    readTime: '8 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'profit-factor-vs-win-rate',
    title: 'Profit Factor vs Win Rate: Which Metric Actually Predicts Trading Success?',
    excerpt: 'Most traders obsess over win rate, but profit factor is a far better predictor of long-term success. See the math that reveals why a 70% win rate trader can be losing money while a 40% win rate trader thrives.',
    category: 'Statistics',
    date: 'January 6, 2026',
    readTime: '7 min read',
    categoryColor: '#4FC3F7',
  },
  {
    slug: '1-percent-risk-rule',
    title: 'The 1% Risk Rule: The Trading Rule That Keeps Professional Traders Alive',
    excerpt: 'Learn why professional traders never risk more than 1% per trade, how to calculate exact position sizes using the rule, and how it protects your account during the losing streaks that are mathematically inevitable.',
    category: 'Risk Management',
    date: 'January 9, 2026',
    readTime: '6 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'revenge-trading',
    title: 'Revenge Trading: What It Is, Why It Happens, and How to Break the Cycle',
    excerpt: 'Revenge trading is one of the fastest ways to blow a trading account. Understand the psychology of loss aversion and ego that drives it, and learn five practical techniques to stop the cycle before it starts.',
    category: 'Psychology',
    date: 'January 13, 2026',
    readTime: '7 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'weekly-trading-review-template',
    title: 'How to Do a Weekly Trading Review (With a Complete Template)',
    excerpt: 'The difference between traders who improve and those who repeat the same mistakes is a systematic weekly review. A step-by-step guide across five areas, with a complete 15-question template you can use immediately.',
    category: 'Improvement',
    date: 'January 16, 2026',
    readTime: '8 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'r-multiple-explained',
    title: 'R-Multiple Explained: How to Measure Trade Quality (Not Just Profit)',
    excerpt: 'Dollar P/L is one of the least informative metrics in trading. R-multiple — actual P/L divided by your initial risk — is the honest way to evaluate every trade. Learn how to calculate it and use it to find your real edge.',
    category: 'Statistics',
    date: 'January 20, 2026',
    readTime: '6 min read',
    categoryColor: '#4FC3F7',
  },
  {
    slug: 'why-traders-break-their-rules',
    title: 'Why You Break Your Own Trading Rules — And How to Stop',
    excerpt: 'You wrote the rules yourself. You know they work. So why do you keep breaking them? The science of System 1 vs System 2 thinking explains almost every instance of rule-breaking — and the solutions are practical, not motivational.',
    category: 'Psychology',
    date: 'January 23, 2026',
    readTime: '7 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'how-to-recover-from-losing-streak',
    title: 'How to Recover from a Losing Streak Without Blowing Your Account',
    excerpt: 'Losing streaks are mathematically inevitable even in profitable strategies. A step-by-step recovery framework: how to assess whether it is variance or a broken edge, reduce size correctly, and return to full trading gradually.',
    category: 'Psychology',
    date: 'January 27, 2026',
    readTime: '7 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: '10-questions-after-every-trade',
    title: '10 Questions Every Trader Should Ask After Every Trade',
    excerpt: 'Most traders check their P/L and move on. The traders who accelerate their development ask deeper questions after every trade. These 10 post-trade review questions separate process quality from random outcomes.',
    category: 'Improvement',
    date: 'January 30, 2026',
    readTime: '5 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'trading-expectancy-explained',
    title: 'Trading Expectancy Explained: The Formula That Tells If Your Strategy Works',
    excerpt: 'Expectancy is the one number that reveals whether your strategy is profitable long-term. Learn the formula, see it applied to different win rate and R:R combinations, and calculate your own expectancy from trade history.',
    category: 'Statistics',
    date: 'February 3, 2026',
    readTime: '6 min read',
    categoryColor: '#4FC3F7',
  },
  {
    slug: 'how-to-set-stop-loss',
    title: 'How to Set a Stop Loss Properly (Not Just Randomly)',
    excerpt: 'Most traders place stop losses based on arbitrary pip counts or dollar amounts. Learn the three professional methods — structure-based, ATR-based, and candle-based — that place stops where the market actually invalidates your trade.',
    category: 'Risk Management',
    date: 'February 6, 2026',
    readTime: '7 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'position-sizing-guide',
    title: 'Position Sizing Guide: How Much Should You Trade?',
    excerpt: 'Two traders, identical strategies, one blows up and one grows consistently. The difference is almost always position sizing. The exact formula for forex, stocks, and crypto — with worked examples for each market.',
    category: 'Risk Management',
    date: 'February 10, 2026',
    readTime: '7 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'pre-trade-checklist',
    title: 'The Pre-Trade Checklist: 10 Things to Verify Before Every Trade Entry',
    excerpt: 'Pilots and surgeons use checklists before every consequential action. Traders should too. A 10-point pre-trade checklist covering technical, risk, and psychological criteria — and why the discipline of skipping trades matters as much as taking them.',
    category: 'Discipline',
    date: 'February 14, 2026',
    readTime: '6 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'best-free-trading-journal-app-android-2026',
    title: 'Best Trading Journal App for Android in 2026',
    excerpt: 'An honest comparison of K.M.F., TraderSync, Tradervue and Edgewonk — features, pricing, and which is actually best for forex, stock and crypto traders on mobile.',
    category: 'App Reviews',
    date: 'February 20, 2026',
    readTime: '6 min read',
    categoryColor: '#4FC3F7',
  },
  {
    slug: 'execution-gap-backtest-vs-live-trading',
    title: 'The Execution Gap: Why Your Strategy Works in Backtesting But Fails Live',
    excerpt: 'Your backtested strategy has a 70% win rate. Live, you\'re at 40%. The problem isn\'t the strategy — it\'s the gap between knowing and doing. Here\'s how to close it.',
    category: 'Psychology',
    date: 'February 22, 2026',
    readTime: '8 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'prop-firm-trading-journal',
    title: 'Prop Firm Killers: How a Trading Journal Saves Your Funded Account',
    excerpt: 'Most prop firm failures aren\'t bad trades — they\'re broken rules. Learn how a trading journal with risk calculator and checklists prevents daily drawdown breaches and keeps your funded account alive.',
    category: 'Risk Management',
    date: 'February 23, 2026',
    readTime: '9 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'good-loss-vs-bad-win',
    title: 'Good Losses, Bad Wins: Why the Trade You\'re Proud of Might Be Your Worst',
    excerpt: 'A disciplined stop loss can be your best trade of the week. A lucky take profit with no plan can be your worst. Learn how to evaluate trade quality beyond P/L.',
    category: 'Improvement',
    date: 'February 24, 2026',
    readTime: '7 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'ghost-trades-journaling-missed-opportunities',
    title: 'Ghost Trades: Why the Trades You Don\'t Take Are Costing You More Than the Ones You Lose',
    excerpt: 'The trades you skip out of fear or hesitation often outperform the ones you take. Learn how to journal missed opportunities and turn ghost trades into your biggest edge.',
    category: 'Psychology',
    date: 'February 25, 2026',
    readTime: '8 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'crypto-vs-forex-journaling',
    title: 'Crypto vs Forex: Why Your Trading Journal Needs Different Rules for Each Market',
    excerpt: 'Forex and crypto look similar on a chart but behave completely differently. Your journal, position sizing, and risk rules need to adapt — or you\'ll blow an account learning why.',
    category: 'Risk Management',
    date: 'February 26, 2026',
    readTime: '8 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'tradingview-kmf-workflow',
    title: 'TradingView + K.M.F. Journal: The Perfect Workflow for a Modern Trader',
    excerpt: 'Analyze on TradingView, execute on your broker, journal in K.M.F. — the step-by-step workflow that turns random trades into a compounding feedback loop.',
    category: 'Improvement',
    date: 'March 14, 2026',
    readTime: '7 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'excel-vs-trading-journal-app',
    title: 'Why Excel Is Slowly Killing Your Trading Performance',
    excerpt: 'Your spreadsheet has errors you don\'t know about, columns you stopped filling in, and formulas that break every time you add a row. Here\'s why a dedicated journal app wins.',
    category: 'Improvement',
    date: 'March 14, 2026',
    readTime: '7 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'strategy-is-not-enough',
    title: 'The Perfect Strategy Myth: Why the Same Setup Makes One Trader Rich and Another Broke',
    excerpt: 'Two traders, same strategy, opposite results. Strategy is only 20% of the game — the other 80% is psychology, habits, and the ability to execute under pressure. Here\'s what actually makes traders profitable.',
    category: 'Psychology',
    date: 'March 14, 2026',
    readTime: '9 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'prop-firm-daily-drawdown-guide',
    title: 'How to Never Break the Daily Drawdown Rule Again: A Prop Firm Survival Guide',
    excerpt: 'The daily drawdown rule kills more funded accounts than bad strategies. A 5-rule system with checklists and journaling that makes violations nearly impossible.',
    category: 'Risk Management',
    date: 'March 14, 2026',
    readTime: '9 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'why-traders-fail-at-journaling',
    title: 'Why 90% of Traders Fail at Journaling (And How to Be in the 10%)',
    excerpt: 'Most traders know journaling works but quit within weeks. The 5 psychological barriers that kill the habit — and practical solutions that make journaling take 60 seconds, not 15 minutes.',
    category: 'Psychology',
    date: 'March 15, 2026',
    readTime: '8 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'overtrading-checklist',
    title: 'Overtrading Checklist: 8 Signs You\'re Tilting Without Realizing It',
    excerpt: 'Tilt doesn\'t announce itself. It creeps in through skipped checklists, smaller timeframes, and "just one more trade." Here are 8 concrete warning signs and what to do when you spot them.',
    category: 'Discipline',
    date: 'March 15, 2026',
    readTime: '7 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'tilt-recovery-protocol',
    title: 'Tilt Recovery Protocol: What Top Traders Do in the First 60 Minutes After a Big Loss',
    excerpt: 'The 60 minutes after a big loss are the most dangerous in your trading day. A step-by-step protocol: close the platform, name the emotion, review objectively, and decide whether to continue.',
    category: 'Psychology',
    date: 'March 15, 2026',
    readTime: '8 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'worst-trading-excuses',
    title: 'The 7 Worst Excuses Traders Tell Themselves (And How Your Journal Exposes Them)',
    excerpt: '"The market was manipulated." "I was right, just wrong on timing." Every losing trader has a favorite excuse. Here\'s why they\'re all nonsense — and what the data actually shows.',
    category: 'Psychology',
    date: 'March 15, 2026',
    readTime: '7 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'ai-trade-review',
    title: 'How to Use AI for Trade Review (Without Losing Control of Your Process)',
    excerpt: 'ChatGPT and Claude can find patterns in your trading data that you never could alone. Practical prompts, workflows, and the line between AI-augmented analysis and AI dependency.',
    category: 'Improvement',
    date: 'March 15, 2026',
    readTime: '8 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'monday-effect-trading',
    title: 'The Monday Effect: Why Monday Is the Worst Day to Trade Aggressively',
    excerpt: 'Lower volume, wider spreads, weekend FOMO, and pressure to start strong — Monday combines the worst market conditions with the worst psychological state. Here\'s what to do instead.',
    category: 'Psychology',
    date: 'March 15, 2026',
    readTime: '7 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'confidence-vs-overconfidence',
    title: 'Confidence vs Overconfidence: The Invisible Line That Separates Winners from Blowups',
    excerpt: 'Confidence built on data makes you profitable. Overconfidence built on win streaks blows your account. The Dunning-Kruger effect in trading and how to track where you stand.',
    category: 'Psychology',
    date: 'March 15, 2026',
    readTime: '7 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'weekend-gap-risk',
    title: 'Weekend Gap Risk: How to Protect Your Account From Monday\'s Opening Surprise',
    excerpt: 'Your stop loss cannot save you from a weekend gap. Learn why gaps happen, which instruments gap most, and the Friday exit rules that prevent Monday morning disasters.',
    category: 'Risk Management',
    date: 'March 15, 2026',
    readTime: '7 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'what-is-kmf-trading-journal',
    title: 'What Is K.M.F. Trading Journal? The App Built by Traders Who Got Tired of Spreadsheets',
    excerpt: 'A complete guide to K.M.F. — what it is, what it contains, how it helps you grow as a trader, and an honest look at pricing. Built by traders, for traders.',
    category: 'App Reviews',
    date: 'March 15, 2026',
    readTime: '10 min read',
    categoryColor: '#4FC3F7',
  },
  {
    slug: 'scaling-in-vs-scaling-out',
    title: 'Scaling In vs Scaling Out: Which Method Destroys Fewer Accounts?',
    excerpt: 'Adding to positions and taking partial profits both change your risk in ways most traders don\'t understand. The math of cumulative risk, the averaging down trap, and when each method actually works.',
    category: 'Risk Management',
    date: 'March 15, 2026',
    readTime: '8 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'static-vs-trailing-drawdown',
    title: 'Static vs Trailing Drawdown: The Prop Firm Rule That Silently Kills Funded Accounts',
    excerpt: 'Most prop firm failures happen because traders don\'t understand the difference between static and trailing drawdown. The math, the trap, and how to survive both.',
    category: 'Risk Management',
    date: 'March 22, 2026',
    readTime: '9 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'revenge-trading-kill-switch',
    title: 'The Revenge Trading Kill Switch: A Protocol Your Future Self Will Thank You For',
    excerpt: 'Knowing about revenge trading doesn\'t stop it. Cortisol and dopamine override knowledge. A 5-rule pre-programmed protocol that works when willpower doesn\'t.',
    category: 'Psychology',
    date: 'March 22, 2026',
    readTime: '10 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'metatrader-pre-trade-checklist',
    title: 'How to Build a Pre-Trade Checklist for MetaTrader and cTrader (5 Rules That Actually Stick)',
    excerpt: 'Five checks, 60 seconds, specific to MT4/MT5/cTrader. Platform-specific instructions, lot size calculations, and the practical workflow most checklists miss.',
    category: 'Discipline',
    date: 'March 22, 2026',
    readTime: '8 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'breakeven-stop-too-early',
    title: 'The $0.01 Gap: Why You Move Your Stop Loss to Breakeven Too Early',
    excerpt: 'You move your stop to breakeven to "protect profits." But the math says you are destroying your expectancy. The psychology behind premature breakeven stops and how to fix it.',
    category: 'Psychology',
    date: 'March 22, 2026',
    readTime: '9 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'scared-money-prop-firm',
    title: "Trading with 'Scared Money': Why Your 100k Prop Account Feels Like a Burden",
    excerpt: 'If you check your balance every 30 seconds, you have already lost the trade. The neuroscience of fear-based trading and how to detach from the money on prop firm accounts.',
    category: 'Psychology',
    date: 'March 22, 2026',
    readTime: '9 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'lotto-ticket-syndrome',
    title: "The 'Lotto Ticket' Syndrome: Why You Increase Risk After a Big Win",
    excerpt: 'After a big win, your brain floods with dopamine and you feel invincible. Then you double your risk and lose a week\'s profit in one trade. The neuroscience of post-win euphoria.',
    category: 'Psychology',
    date: 'March 22, 2026',
    readTime: '9 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'prospect-theory-trading',
    title: 'Why You Close Your Winners Too Early and Let Your Losers Run',
    excerpt: 'Your brain values avoiding a $100 loss 2.25x more than gaining $100. This biological asymmetry is why you cut winners and hold losers. Prospect theory explained for traders.',
    category: 'Psychology',
    date: 'March 22, 2026',
    readTime: '10 min read',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'is-100-enough-to-start-forex',
    title: 'Is $100 Enough to Trade Forex? The Brutal Truth',
    excerpt: 'Can you really trade forex with $100? The math is brutal: at 1% risk you can only risk $1 per trade, and even at 5% monthly compound you end the year at $179. What $100 is actually good for.',
    category: 'Risk Management',
    date: 'May 13, 2026',
    readTime: '9 min read',
    categoryColor: '#00C853',
  },
  {
    slug: 'trading-vs-gambling',
    title: 'When Trading Becomes Gambling (And How to Avoid It)',
    excerpt: 'Where does trading end and gambling begin? The line is sharper than you think — and it runs straight through your journal. Without measured expectancy, you are not trading. You are betting.',
    category: 'Psychology',
    date: 'May 13, 2026',
    readTime: '9 min read',
    categoryColor: '#CE93D8',
  },
];

// Fuzzy-ish match: higher score = better match
function matchScore(post, query) {
  const q = query.toLowerCase().trim();
  if (!q) return 0;
  const title = post.title.toLowerCase();
  const cat = post.category.toLowerCase();
  const excerpt = post.excerpt.toLowerCase();

  let score = 0;
  if (title.startsWith(q)) score += 10;
  if (title.includes(q)) score += 6;
  if (cat.includes(q)) score += 3;
  if (excerpt.includes(q)) score += 1;

  const words = q.split(/\s+/).filter((w) => w.length > 1);
  words.forEach((w) => {
    if (title.includes(w)) score += 2;
    else if (cat.includes(w)) score += 1;
    else if (excerpt.includes(w)) score += 0.3;
  });
  return score;
}

function highlight(text, query) {
  const q = query.trim();
  if (!q) return text;
  try {
    const esc = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = text.split(new RegExp(`(${esc})`, 'ig'));
    return parts.map((p, i) =>
      p.toLowerCase() === q.toLowerCase() ? (
        <mark key={i} style={{ background: 'rgba(79,195,247,0.22)', color: '#F0F4FF', padding: '0 2px', borderRadius: 3 }}>{p}</mark>
      ) : (
        <span key={i}>{p}</span>
      )
    );
  } catch {
    return text;
  }
}

const BLOG_UI = {
  en: {
    metaTitle: 'Blog | K.M.F. Trading Journal',
    metaDesc: 'Trading insights, app guides, and tips for serious traders. The K.M.F. Trading Journal blog.',
    backHome: '← Back to home',
    badge: '✦ Trading Education',
    h1: 'Learn to trade smarter every day',
    subtitle: 'Honest, no-fluff articles on psychology, risk management, statistics, and the daily discipline that separates pros from amateurs.',
    searchPlaceholder: 'Search articles — e.g. profit factor, stop loss, tilt…',
    searchAria: 'Search articles',
    clearAria: 'Clear search',
    moreBelow: (n) => `${n} more result${n === 1 ? '' : 's'} below`,
    noMatchA: 'No articles match ', noMatchB: '. Try a different term.',
    linkFeatures: 'Features', linkPricing: 'Pricing', linkDownload: 'Download', linkFaq: 'FAQ',
    noMatchShort: 'No articles match ',
    showingA: 'Showing ', showingB: (n) => ` result${n === 1 ? '' : 's'} for `, showingC: '.',
    emptyTitle: 'No matching articles',
    emptyBody: 'Try searching for a broader term, or browse by category above.',
    clearSearch: 'Clear search',
    readArticle: 'Read article →',
  },
  ro: {
    metaTitle: 'Blog | K.M.F. Trading Journal',
    metaDesc: 'Idei de trading, ghiduri pentru aplicație și sfaturi pentru traderi serioși. Blogul K.M.F. Trading Journal.',
    backHome: '← Înapoi acasă',
    badge: '✦ Educație de Trading',
    h1: 'Învață să tranzacționezi mai inteligent în fiecare zi',
    subtitle: 'Articole oneste, fără umplutură, despre psihologie, risk management, statistici și disciplina zilnică ce desparte profesioniștii de amatori.',
    searchPlaceholder: 'Caută articole — ex. profit factor, stop loss, tilt…',
    searchAria: 'Caută articole',
    clearAria: 'Șterge căutarea',
    moreBelow: (n) => `încă ${n} ${n === 1 ? 'rezultat' : 'rezultate'} mai jos`,
    noMatchA: 'Niciun articol nu se potrivește cu ', noMatchB: '. Încearcă alt termen.',
    linkFeatures: 'Funcții', linkPricing: 'Prețuri', linkDownload: 'Descarcă', linkFaq: 'FAQ',
    noMatchShort: 'Niciun articol nu se potrivește cu ',
    showingA: 'Se afișează ', showingB: (n) => ` ${n === 1 ? 'rezultat' : 'rezultate'} pentru `, showingC: '.',
    emptyTitle: 'Niciun articol potrivit',
    emptyBody: 'Încearcă un termen mai general sau răsfoiește pe categorii mai sus.',
    clearSearch: 'Șterge căutarea',
    readArticle: 'Citește articolul →',
  },
};

export default function BlogPage() {
  const { lang } = useLanguage();
  const ui = BLOG_UI[lang] || BLOG_UI.en;
  // Link each post to its localized version when one exists, else fall back to EN.
  // Keeps EN untouched (lang === 'en' always returns /blog/<slug>).
  const localizedHref = (slug) =>
    (lang !== 'en' && blogTranslations[slug] && blogTranslations[slug][lang])
      ? blogTranslations[slug][lang]
      : `/blog/${slug}`;
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const searchRef = useRef(null);
  const inputRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function onClick(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim();
    if (!q) return posts;
    return posts
      .map((p) => ({ post: p, score: matchScore(p, q) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.post);
  }, [searchQuery]);

  const autocomplete = filteredPosts.slice(0, 5);

  function handleKeyDown(e) {
    if (!showDropdown || autocomplete.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % autocomplete.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + autocomplete.length) % autocomplete.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = autocomplete[activeIdx];
      if (target) window.location.href = localizedHref(target.slug);
    } else if (e.key === 'Escape') {
      setShowDropdown(false);
      inputRef.current?.blur();
    }
  }

  useEffect(() => {
    document.title = ui.metaTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', ui.metaDesc);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://kmfjournal.com/blog');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', 'https://kmfjournal.com/blog');

    // JSON-LD helper: skip if already present (avoids duplicates after prerender)
    const addLd = (id, data) => {
      if (document.getElementById(id)) return;
      const el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = id;
      el.textContent = JSON.stringify(data);
      document.head.appendChild(el);
    };

    addLd('ld-collection', {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'K.M.F. Trading Journal Blog',
      description: 'Trading insights, app guides, and tips for serious traders.',
      url: 'https://kmfjournal.com/blog',
      publisher: { '@type': 'Organization', name: 'K.M.F. Trading Journal', url: 'https://kmfjournal.com', logo: { '@type': 'ImageObject', url: 'https://kmfjournal.com/logo.png' } },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: posts.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `https://kmfjournal.com/blog/${p.slug}`,
          name: p.title,
        })),
      },
    });

    addLd('ld-blog-breadcrumb', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://kmfjournal.com/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://kmfjournal.com/blog' },
      ],
    });

    return () => {
      document.title = 'K.M.F. Trading Journal – Track Trades, Analyze Performance & Improve Your Strategy';
      if (canonical) canonical.setAttribute('href', 'https://kmfjournal.com/');
      if (ogUrl) ogUrl.setAttribute('content', 'https://kmfjournal.com/');
      document.getElementById('ld-collection')?.remove();
      document.getElementById('ld-blog-breadcrumb')?.remove();
    };
  }, [ui]);

  // Category counts for filter pills
  const categoryCounts = useMemo(() => {
    const counts = {};
    posts.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
    return counts;
  }, []);

  const CATEGORY_FILTERS = [
    { label: 'Psychology', slug: 'psychology', color: '#CE93D8' },
    { label: 'Risk Management', slug: 'risk-management', color: '#00C853' },
    { label: 'Statistics', slug: 'statistics', color: '#4FC3F7' },
    { label: 'Improvement', slug: 'improvement', color: '#FFB300' },
    { label: 'Discipline', slug: 'discipline', color: '#FFB300' },
    { label: 'App Reviews', slug: 'app-reviews', color: '#4FC3F7' },
  ];

  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-kmf-bg min-h-screen pt-24 pb-20 px-4 sm:px-6">
        <div className="mx-auto" style={{ maxWidth: 1200 }}>

          {/* Back link */}
          <Link to="/" className="text-sm text-kmf-text-tertiary hover:text-kmf-accent transition-colors">
            {ui.backHome}
          </Link>

          {/* Hero Header */}
          <div className="text-center mt-8 mb-10">
            <span
              className="inline-block text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-5"
              style={{
                color: '#4FC3F7',
                background: 'rgba(79,195,247,0.08)',
                border: '1px solid rgba(79,195,247,0.22)',
              }}
            >
              {ui.badge}
            </span>
            <h1
              className="font-bold mb-4 mx-auto"
              style={{
                fontSize: 'clamp(2rem, 5vw, 3rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.025em',
                maxWidth: 760,
                background: 'linear-gradient(135deg, #F0F4FF 0%, #4FC3F7 60%, #81D4FA 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {ui.h1}
            </h1>
            <p
              className="text-kmf-text-tertiary mx-auto"
              style={{ maxWidth: 580, fontSize: 16, lineHeight: 1.6 }}
            >
              {ui.subtitle}
            </p>
          </div>

          {/* Search */}
          <div ref={searchRef} className="relative mb-6 mx-auto" style={{ maxWidth: 520 }}>
            <div className="relative">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                style={{ color: searchQuery ? '#4FC3F7' : 'rgba(240,244,255,0.35)' }}
              >
                <circle cx="11" cy="11" r="7"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                ref={inputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setActiveIdx(0); setShowDropdown(true); }}
                onFocus={() => setShowDropdown(true)}
                onKeyDown={handleKeyDown}
                placeholder={ui.searchPlaceholder}
                className="w-full pl-11 pr-10 py-3 rounded-xl text-sm text-kmf-text-primary placeholder:text-kmf-text-tertiary/60 outline-none transition-all"
                style={{
                  background: 'rgba(26,29,36,0.85)',
                  border: `1px solid ${searchQuery || showDropdown ? 'rgba(79,195,247,0.35)' : 'rgba(255,255,255,0.07)'}`,
                  boxShadow: searchQuery || showDropdown ? '0 0 0 3px rgba(79,195,247,0.08)' : 'none',
                }}
                aria-label={ui.searchAria}
                aria-autocomplete="list"
                aria-expanded={showDropdown && autocomplete.length > 0}
              />
              {searchQuery && (
                <button
                  onClick={() => { setSearchQuery(''); setActiveIdx(0); inputRef.current?.focus(); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-kmf-text-tertiary hover:text-kmf-text-primary hover:bg-white/5 transition-colors"
                  aria-label={ui.clearAria}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              )}
            </div>

            {/* Autocomplete dropdown */}
            {showDropdown && searchQuery && autocomplete.length > 0 && (
              <div
                className="absolute left-0 right-0 mt-2 rounded-xl overflow-hidden z-20"
                style={{
                  background: 'rgba(15,17,21,0.98)',
                  border: '1px solid rgba(79,195,247,0.2)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.55)',
                  backdropFilter: 'blur(10px)',
                }}
                role="listbox"
              >
                {autocomplete.map((p, i) => (
                  <Link
                    key={p.slug}
                    to={localizedHref(p.slug)}
                    onClick={() => setShowDropdown(false)}
                    onMouseEnter={() => setActiveIdx(i)}
                    className="flex items-start gap-3 px-4 py-3 transition-colors"
                    style={{
                      background: activeIdx === i ? 'rgba(79,195,247,0.08)' : 'transparent',
                      borderBottom: i < autocomplete.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                    }}
                    role="option"
                    aria-selected={activeIdx === i}
                  >
                    <span
                      className="flex-shrink-0 mt-0.5 text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        background: `${p.categoryColor}14`,
                        color: p.categoryColor,
                        border: `1px solid ${p.categoryColor}25`,
                      }}
                    >
                      {p.category}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-kmf-text-primary leading-snug">
                        {highlight(p.title, searchQuery)}
                      </p>
                      <p className="text-xs text-kmf-text-tertiary mt-0.5">{p.readTime} · {p.date}</p>
                    </div>
                  </Link>
                ))}
                {filteredPosts.length > autocomplete.length && (
                  <div
                    className="px-4 py-2 text-[11px] text-kmf-text-tertiary uppercase tracking-widest"
                    style={{ background: 'rgba(79,195,247,0.04)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
                  >
                    {ui.moreBelow(filteredPosts.length - autocomplete.length)}
                  </div>
                )}
              </div>
            )}

            {showDropdown && searchQuery && autocomplete.length === 0 && (
              <div
                className="absolute left-0 right-0 mt-2 rounded-xl px-4 py-5 text-center text-sm text-kmf-text-tertiary z-20"
                style={{
                  background: 'rgba(15,17,21,0.98)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                {ui.noMatchA}<strong style={{ color: '#F0F4FF' }}>"{searchQuery}"</strong>{ui.noMatchB}
              </div>
            )}
          </div>

          {/* Category filters with counts */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 text-xs">
            {CATEGORY_FILTERS.map((c) => {
              const count = categoryCounts[c.label] || 0;
              return (
                <Link
                  key={c.slug}
                  to={`/blog/category/${c.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all hover:-translate-y-0.5"
                  style={{
                    background: `${c.color}10`,
                    color: c.color,
                    border: `1px solid ${c.color}28`,
                  }}
                >
                  <span className="font-semibold">{c.label}</span>
                  <span
                    className="text-[10px] font-bold px-1.5 rounded-full"
                    style={{ background: `${c.color}1F`, color: c.color }}
                  >
                    {count}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Internal links for SEO */}
          <div className="flex flex-wrap gap-3 mb-10 text-xs">
            <Link to="/#features" className="px-3 py-1.5 rounded-full bg-kmf-accent/8 text-kmf-text-tertiary hover:text-kmf-accent border border-kmf-accent/15 transition-colors">{ui.linkFeatures}</Link>
            <Link to="/#pricing" className="px-3 py-1.5 rounded-full bg-kmf-accent/8 text-kmf-text-tertiary hover:text-kmf-accent border border-kmf-accent/15 transition-colors">{ui.linkPricing}</Link>
            <Link to="/#download" className="px-3 py-1.5 rounded-full bg-kmf-accent/8 text-kmf-text-tertiary hover:text-kmf-accent border border-kmf-accent/15 transition-colors">{ui.linkDownload}</Link>
            <Link to="/#faq" className="px-3 py-1.5 rounded-full bg-kmf-accent/8 text-kmf-text-tertiary hover:text-kmf-accent border border-kmf-accent/15 transition-colors">{ui.linkFaq}</Link>
          </div>

          {/* Results count */}
          {searchQuery && (
            <p className="text-xs text-kmf-text-tertiary mb-4">
              {filteredPosts.length === 0
                ? <>{ui.noMatchShort}<strong style={{ color: '#F0F4FF' }}>"{searchQuery}"</strong>.</>
                : <>{ui.showingA}<strong style={{ color: '#4FC3F7' }}>{filteredPosts.length}</strong>{ui.showingB(filteredPosts.length)}<strong style={{ color: '#F0F4FF' }}>"{searchQuery}"</strong>{ui.showingC}</>
              }
            </p>
          )}

          {/* Empty state */}
          {searchQuery && filteredPosts.length === 0 && (
            <div
              className="rounded-2xl p-8 text-center"
              style={{ background: 'rgba(26,29,36,0.85)', border: '1px dashed rgba(255,255,255,0.1)' }}
            >
              <p className="text-kmf-text-primary font-semibold mb-2">{ui.emptyTitle}</p>
              <p className="text-sm text-kmf-text-tertiary mb-4">
                {ui.emptyBody}
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold px-4 py-2 rounded-full transition-colors"
                style={{ background: 'rgba(79,195,247,0.1)', color: '#4FC3F7', border: '1px solid rgba(79,195,247,0.25)' }}
              >
                {ui.clearSearch}
              </button>
            </div>
          )}

          {/* Posts — card grid (Layout A) */}
          <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post, idx) => {
              const featured = idx === 0 && !searchQuery;
              return (
                <Link
                  key={post.slug}
                  to={localizedHref(post.slug)}
                  className={`group rounded-2xl border overflow-hidden transition-all duration-200 hover:-translate-y-0.5 ${
                    featured ? 'lg:col-span-2 lg:flex lg:flex-row' : 'flex flex-col'
                  }`}
                  style={{
                    background: 'rgba(26,29,36,0.85)',
                    borderColor: 'rgba(255,255,255,0.07)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(79,195,247,0.28)';
                    e.currentTarget.style.boxShadow = '0 12px 32px rgba(79,195,247,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Cover */}
                  <div
                    className={`overflow-hidden relative flex-shrink-0 ${
                      featured ? 'lg:w-[55%]' : 'w-full'
                    }`}
                    style={{
                      aspectRatio: featured ? 'auto' : '16 / 9',
                      minHeight: featured ? 280 : undefined,
                      background: 'rgba(15,17,21,0.6)',
                    }}
                  >
                    <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                      <BlogCoverArt category={post.category} />
                    </div>
                  </div>

                  {/* Body */}
                  <div className={`p-6 flex flex-col flex-1 min-w-0 ${featured ? 'lg:p-8 lg:justify-center' : ''}`}>
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <span
                        className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                        style={{
                          background: `${post.categoryColor}14`,
                          color: post.categoryColor,
                          border: `1px solid ${post.categoryColor}25`,
                        }}
                      >
                        {post.category}
                      </span>
                      <span className="text-[11px] text-kmf-text-tertiary">{post.date}</span>
                      <span className="text-[11px] text-kmf-text-tertiary">· {post.readTime}</span>
                    </div>
                    <h2
                      className={`font-bold text-kmf-text-primary mb-2 group-hover:text-kmf-accent transition-colors ${
                        featured ? 'text-2xl' : 'text-base'
                      }`}
                      style={{ letterSpacing: '-0.01em', lineHeight: 1.25 }}
                    >
                      {searchQuery ? highlight(post.title, searchQuery) : post.title}
                    </h2>
                    <p
                      className={`text-kmf-text-tertiary leading-relaxed ${
                        featured ? 'text-sm' : 'text-[13px]'
                      }`}
                      style={{
                        display: '-webkit-box',
                        WebkitLineClamp: featured ? 4 : 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {searchQuery ? highlight(post.excerpt, searchQuery) : post.excerpt}
                    </p>
                    <p className="text-xs text-kmf-accent mt-4 font-semibold">{ui.readArticle}</p>
                  </div>
                </Link>
              );
            })}
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
