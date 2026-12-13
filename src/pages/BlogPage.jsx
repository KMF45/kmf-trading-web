import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/landing/Navbar';
import Footer from '../components/Footer';
import Cover from '../components/blog/Cover';
import PageHero from '../components/common/PageHero';
import { CategoryTabs, PostList } from '../components/blog/PostList';
import { useBlogTitles, categoryName, postTime } from '../i18n/blogMeta';
import { useLanguage } from '../i18n/LanguageContext';
import blogTranslations from '../i18n/blogTranslations';

export const posts = [
  {
    slug: 'best-time-to-trade-forex',
    title: 'The Best Time to Trade Forex: Why the Busiest Hours May Be Your Worst',
    excerpt: 'Everyone says to trade when London and New York are both open. 24 million real trades suggest those hours may be the worst ones for you. Session times, the data, and how to find your own best hours.',
    category: 'Statistics',
    date: 'December 13, 2026',
    readTime: '6 min read',
    categoryColor: '#4FC3F7',
  },
  {
    slug: 'year-end-trading-review',
    title: "The Year-End Trading Review: What 2026 Can Tell You Before You Risk Money in 2027",
    excerpt: "Your balance went up this year. Did you actually make money? Seven questions, with worked examples, that show what your trading year really looked like.",
    category: 'Improvement',
    date: 'December 7, 2026',
    readTime: '6 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'what-to-track-in-a-trading-journal',
    title: "What to Write in a Trading Journal: 9 Things That Matter and 5 to Skip",
    excerpt: "Most trading journals die because they ask for too much. Here are the 9 things worth writing down for every trade, 5 you can safely skip, and a full example entry.",
    category: 'Improvement',
    date: 'December 7, 2026',
    readTime: '6 min read',
    categoryColor: '#FFB300',
  },
  {
    slug: 'leverage-vs-margin',
    title: "Leverage vs Margin: What's the Difference, and Which One Empties Accounts?",
    excerpt: "Leverage and margin are two sides of the same thing, and neither decides how much you lose per pip. A plain explanation with worked examples, margin calls, and EU and US limits.",
    category: 'Risk Management',
    date: 'December 7, 2026',
    readTime: '6 min read',
    categoryColor: '#00C853',
  },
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
    h1: 'Learn to trade smarter every day',
    subtitle: 'Honest, no-fluff articles on psychology, risk management, statistics, and the daily discipline that separates pros from amateurs.',
    searchPlaceholder: 'Search articles — e.g. profit factor, stop loss, tilt…',
    searchAria: 'Search articles',
    clearAria: 'Clear search',
    moreBelow: (n) => `${n} more result${n === 1 ? '' : 's'} below`,
    noMatchA: 'No articles match ', noMatchB: '. Try a different term.',
    showingA: 'Showing ', showingB: (n) => ` result${n === 1 ? '' : 's'} for `, showingC: '.',
    emptyTitle: 'No matching articles',
    emptyBody: 'Try searching for a broader term, or browse by category above.',
    clearSearch: 'Clear search',
  },
  ro: {
    metaTitle: 'Blog | K.M.F. Trading Journal',
    metaDesc: 'Idei de trading, ghiduri pentru aplicație și sfaturi pentru traderi serioși. Blogul K.M.F. Trading Journal.',
    h1: 'Învață să tranzacționezi mai inteligent în fiecare zi',
    subtitle: 'Articole oneste, fără umplutură, despre psihologie, risk management, statistici și disciplina zilnică ce desparte profesioniștii de amatori.',
    searchPlaceholder: 'Caută articole — ex. profit factor, stop loss, tilt…',
    searchAria: 'Caută articole',
    clearAria: 'Șterge căutarea',
    moreBelow: (n) => `încă ${n} ${n === 1 ? 'rezultat' : 'rezultate'} mai jos`,
    noMatchA: 'Niciun articol nu se potrivește cu ', noMatchB: '. Încearcă alt termen.',
    showingA: 'Se afișează ', showingB: (n) => ` ${n === 1 ? 'rezultat' : 'rezultate'} pentru `, showingC: '.',
    emptyTitle: 'Niciun articol potrivit',
    emptyBody: 'Încearcă un termen mai general sau răsfoiește pe categorii mai sus.',
    clearSearch: 'Șterge căutarea',
  },
  de: {
    h1: 'Trade jeden Tag ein bisschen besser',
    subtitle: 'Ehrliche Artikel ohne Füllmaterial: Psychologie, Risikomanagement, Statistik und die Disziplin, die Profis von Amateuren trennt.',
    searchPlaceholder: 'Artikel suchen, z. B. Profit Factor, Tilt…', searchAria: 'Artikel suchen', clearAria: 'Suche löschen',
    moreBelow: (n) => `${n} weitere unten`,
    noMatchA: 'Kein Artikel passt zu ', noMatchB: '. Versuch einen anderen Begriff.',
    showingA: '', showingB: () => ' Treffer für ', showingC: '',
    emptyTitle: 'Keine passenden Artikel', emptyBody: 'Versuch einen allgemeineren Begriff oder stöbere in den Kategorien oben.', clearSearch: 'Suche löschen',
  },
  fr: {
    h1: 'Tradez un peu mieux chaque jour',
    subtitle: 'Des articles honnêtes, sans remplissage : psychologie, gestion du risque, statistiques et la discipline qui distingue les pros des amateurs.',
    searchPlaceholder: 'Chercher : profit factor, stop loss, tilt…', searchAria: 'Chercher un article', clearAria: 'Effacer la recherche',
    moreBelow: (n) => `${n} de plus ci-dessous`,
    noMatchA: 'Aucun article pour ', noMatchB: '. Essayez un autre mot.',
    showingA: '', showingB: (n) => ` résultat${n === 1 ? '' : 's'} pour `, showingC: '',
    emptyTitle: 'Aucun article trouvé', emptyBody: 'Essayez un terme plus général ou parcourez les catégories ci-dessus.', clearSearch: 'Effacer la recherche',
  },
  ru: {
    h1: 'Торгуйте лучше с каждым днём',
    subtitle: 'Честные статьи без воды: психология, риски, статистика и дисциплина, которая отличает профессионалов от любителей. На английском языке.',
    searchPlaceholder: 'Поиск на английском: stop loss, tilt…', searchAria: 'Поиск статей', clearAria: 'Очистить поиск',
    moreBelow: (n) => `Ещё ниже: ${n}`,
    noMatchA: 'Ничего не найдено: ', noMatchB: '. Попробуйте другое слово.',
    showingA: 'Найдено: ', showingB: () => ' по запросу ', showingC: '',
    emptyTitle: 'Ничего не найдено', emptyBody: 'Попробуйте более общий запрос или выберите раздел выше.', clearSearch: 'Очистить поиск',
  },
  ja: {
    h1: '毎日少しずつ、うまくなる',
    subtitle: '心理、リスク管理、統計、そしてプロとアマを分ける規律について、率直に書いた記事です（英語）。',
    searchPlaceholder: '英語で検索：stop loss、tilt…', searchAria: '記事を検索', clearAria: '検索をクリア',
    moreBelow: (n) => `ほか${n}件`,
    noMatchA: '該当する記事がありません：', noMatchB: '',
    showingA: '', showingB: () => '件見つかりました：', showingC: '',
    emptyTitle: '記事が見つかりません', emptyBody: '別の言葉で検索するか、上のカテゴリーからお探しください。', clearSearch: '検索をクリア',
  },
  zh: {
    h1: '每天进步一点点',
    subtitle: '关于交易心理、风险管理、统计，以及区分职业与业余的纪律。文章实在，不说空话（英文）。',
    searchPlaceholder: '用英文搜索：stop loss、tilt…', searchAria: '搜索文章', clearAria: '清除搜索',
    moreBelow: (n) => `下方还有 ${n} 篇`,
    noMatchA: '没有找到与此相关的文章：', noMatchB: '',
    showingA: '找到 ', showingB: () => ' 篇：', showingC: '',
    emptyTitle: '没有找到文章', emptyBody: '换个更宽泛的词，或浏览上方的分类。', clearSearch: '清除搜索',
  },
};

export default function BlogPage() {
  const { lang } = useLanguage();
  const ui = useMemo(() => ({ ...BLOG_UI.en, ...BLOG_UI[lang] }), [lang]);
  // Link each post to its localized version when one exists, else fall back to EN.
  // Keeps EN untouched (lang === 'en' always returns /blog/<slug>).
  const localizedHref = (slug) =>
    (lang !== 'en' && blogTranslations[slug] && blogTranslations[slug][lang])
      ? blogTranslations[slug][lang]
      : `/blog/${slug}`;
  const titles = useBlogTitles(lang);
  // Same posts, with title and summary in the reader's language where the article exists.
  const shown = useMemo(() => posts.map((p) => {
    const x = titles[p.slug];
    return x ? { ...p, title: x.t, excerpt: x.d || p.excerpt } : p;
  }), [titles]);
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
    if (!q) return shown;
    return shown
      .map((p) => ({ post: p, score: matchScore(p, q) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.post);
  }, [searchQuery, shown]);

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

  const newest = filteredPosts[0];

  return (
    <>
      <Navbar />
      <main id="main-content" className="px">
        <PageHero
          title={ui.h1}
          sub={ui.subtitle}
          art={(
            <Link to={localizedHref(shown[0].slug)} className="bl-feature" style={{ '--c': shown[0].categoryColor }}>
              <Cover slug={shown[0].slug} className="cv-live" />
              <h2>{shown[0].title}</h2>
              <p className="bl-meta" style={{ marginTop: 10 }}><b>{categoryName(shown[0].category, lang)}</b><span>{postTime(shown[0].readTime)}</span></p>
            </Link>
          )}
        >
          <div ref={searchRef} className="bl-search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" /></svg>
            <input
              ref={inputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setActiveIdx(0); setShowDropdown(true); }}
              onFocus={() => setShowDropdown(true)}
              onKeyDown={handleKeyDown}
              placeholder={ui.searchPlaceholder}
              aria-label={ui.searchAria}
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={showDropdown && searchQuery !== '' && autocomplete.length > 0}
            />
            {searchQuery && (
              <button type="button" onClick={() => { setSearchQuery(''); setActiveIdx(0); inputRef.current?.focus(); }} aria-label={ui.clearAria}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>
            )}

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
                      {categoryName(p.category, lang)}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-kmf-text-primary leading-snug">
                        {highlight(p.title, searchQuery)}
                      </p>
                      <p className="text-xs text-kmf-text-tertiary mt-0.5">{postTime(p.readTime)}</p>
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
        </PageHero>
        <CategoryTabs posts={posts} lang={lang} />

        <div className="px-wrap" style={{ padding: '56px 0 96px' }}>
          {searchQuery && newest && (
            <p className="tl-cap" style={{ marginBottom: 24 }}>
              {ui.showingA}<strong style={{ color: '#4FC3F7' }}>{filteredPosts.length}</strong>{ui.showingB(filteredPosts.length)}<strong style={{ color: '#fff' }}>&quot;{searchQuery}&quot;</strong>{ui.showingC}
            </p>
          )}
          {searchQuery && !newest && (
            <div style={{ padding: '24px 0 40px' }}>
              <p style={{ fontSize: 22, fontWeight: 600 }}>{ui.emptyTitle}</p>
              <p className="px-sub" style={{ margin: '8px 0 24px' }}>{ui.emptyBody}</p>
              <button type="button" onClick={() => setSearchQuery('')} className="px-link">{ui.clearSearch}</button>
            </div>
          )}
          <PostList
            posts={searchQuery ? filteredPosts : shown.slice(1)}
            cards={searchQuery ? 0 : 6}
            lang={lang}
            href={localizedHref}
            mark={searchQuery ? (text) => highlight(text, searchQuery) : undefined}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
