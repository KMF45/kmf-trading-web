import BlogArticleLayout, {
  Intro, H2, P, Ul, Callout, Takeaways, Table, StatsStrip
} from '../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function BestTimeToTradeForex() {
  return (
    <BlogArticleLayout
      slug="best-time-to-trade-forex"
      title="The Best Time to Trade Forex: Why the Busiest Hours May Be Your Worst"
      metaTitle="Best Time to Trade Forex: Session Hours and Real Data | K.M.F."
      metaDescription="Forex session hours in New York time and UTC, when they overlap, and what 24 million retail trades say about the busiest hours. Plus how to find your own best time."
      date="December 13, 2026"
      dateISO="2026-12-13"
      readTime="6 min read"
      category="Statistics"
      categoryColor="#4FC3F7"
      relatedArticles={[
        { slug: 'how-many-trades-to-know-strategy-works', title: 'How Many Trades Before You Know Your Strategy Works?', category: 'Statistics' },
        { slug: 'monday-effect-trading', title: 'The Monday Effect: Why Monday Is the Worst Day to Trade Aggressively', category: 'Psychology' },
        { slug: 'swing-trading-vs-day-trading', title: 'Swing Trading vs Day Trading: Why the Slower Style Usually Wins', category: 'Improvement' },
      ]}
      faqItems={[
        { question: 'What is the best time to trade forex?', answer: 'The London and New York overlap, usually 8 AM to 12 PM New York time, is normally the most active period for major pairs. That suits strategies that need movement. Strategies that buy low and sell high inside a range often do better in quieter hours, so the best time depends on how you trade.' },
        { question: 'What time do the forex sessions open?', answer: 'Using local business hours, Sydney opens at 8 AM, Tokyo at 9 AM, London at 8 AM and New York at 8 AM, each in its own time zone. In New York time, London opens at 3 AM for most of the year.' },
        { question: 'When does the London and New York overlap happen?', answer: 'From 8 AM to 12 PM New York time for most of the year. For a few weeks in March and about one week around the start of November, it lasts until 1 PM, because the US and the UK change their clocks on different dates.' },
        { question: 'Is forex open 24 hours a day?', answer: 'Yes, from Sunday 5 PM to Friday 5 PM New York time. It closes for the weekend, and trading is very thin on major holidays such as Christmas Day and New Year\'s Day.' },
        { question: 'Can I trade forex if I have a day job?', answer: 'Yes. Either pick a session that falls outside your working hours, or trade higher timeframes, where the exact hour of entry matters much less.' },
      ]}
    >
      <Intro>
        Ask when to trade forex and you&apos;ll hear the same answer everywhere: when London and New York are both open, because that&apos;s when the market moves. It does move. But when a large broker looked at 24 million real trades, its clients did worst in the hours when prices moved most. So before you set an alarm for the London open, it helps to know what those hours are good for, and whether that fits how you trade.
      </Intro>

      <StatsStrip items={[
        { value: 38, suffix: '%', label: <>of global forex trading<br />goes through the UK (BIS, 2025)</> },
        { value: 22, suffix: ' pips', label: <>average GBP/USD move from 4 to 5 AM<br />in New York (FXCM, 2005–2015)</> },
        { value: 47, suffix: '%', label: <>of traders came out ahead<br />on GBP/USD in that same hour (FXCM)</> },
      ]} />

      <H2>The four sessions, in hours you can use</H2>
      <P>
        Forex has no opening bell. It runs from Sunday 5 PM to Friday 5 PM in New York, and a &quot;session&quot; just means that people in one financial centre are at their desks. These are the usual business hours, from November to March:
      </P>
      <Table
        headers={['Session', 'New York time', 'UTC', 'Pairs that wake up']}
        rows={[
          ['Sydney', '4 PM – 1 AM', '21:00 – 06:00', 'AUD, NZD'],
          ['Tokyo', '7 PM – 4 AM', '00:00 – 09:00', 'JPY, AUD'],
          ['London', { value: '3 AM – 12 PM', color: 'cyan' }, '08:00 – 17:00', 'EUR, GBP, CHF'],
          ['New York', { value: '8 AM – 5 PM', color: 'cyan' }, '13:00 – 22:00', 'USD, CAD'],
        ]}
      />
      <P>
        When the US and Europe are on summer time, London and New York keep the same New York hours. Tokyo starts at 8 PM instead, because Japan doesn&apos;t change its clocks. Sydney starts at 6 PM, because Australia changes in the opposite direction.
      </P>
      <Callout title="A trap in the calendar">
        The US and the UK don&apos;t change clocks on the same day. In 2027 the US moves on March 14 and the UK on March 28. In between, London opens at 4 AM New York time instead of 3 AM. It happens again for a week in autumn. If your &quot;London open&quot; setup suddenly stops working in March, check the clock before you blame the strategy.
      </Callout>

      <H2>Why the overlap gets all the attention</H2>
      <P>
        Every three years the Bank for International Settlements counts who trades what, and where. In April 2025, about 38% of all forex trading went through the UK and 19% through the US. That&apos;s more than half the market in two countries, and from 8 AM to 12 PM New York time they&apos;re both at work.
      </P>
      <P>
        Many of the big US reports, such as jobs and inflation, also come out at 8:30 AM New York time, right inside that window. So you get plenty of buyers and sellers, usually tight spreads, and a reason for prices to go somewhere.
      </P>

      <H2>What 24 million trades showed</H2>
      <P>
        In 2015 the broker FXCM published a look at its own clients: 24 million trades on the five most popular pairs, over twelve months. It asked a simple question. If you open trades at a given hour, how likely are you to come out ahead? This is what it found for GBP/USD, in New York time:
      </P>
      <Table
        headers={['Trades opened', 'Traders who came out ahead', 'What the market is doing']}
        rows={[
          ['4 – 5 AM', { value: '47%', color: 'red' }, 'London morning, about 22 pips an hour'],
          ['8 – 9 PM', { value: '55%', color: 'green' }, 'Tokyo, much quieter'],
        ]}
      />
      <P>
        The pattern held across the study: clients did worst when the market was most active. FXCM&apos;s explanation is that most retail traders buy what looks cheap and sell what looks expensive. In a quiet market, price often comes back and they get paid. In a fast one, it keeps going.
      </P>
      <P>
        Don&apos;t take this as an order to trade at night. It&apos;s one broker, the data is over ten years old, and 55% of traders finishing ahead says nothing about how much they made. What it does show is that the &quot;best&quot; hours for the market and the best hours for you can be different.
      </P>

      <H2>Match the hour to how you trade</H2>
      <Table
        headers={['If you...', 'You need', 'Try first', 'Be careful']}
        rows={[
          ['Trade breakouts or trends', 'Movement that continues', { value: 'London morning, the overlap', color: 'green' }, { value: 'Late New York', color: 'gold' }],
          ['Buy support, sell resistance', 'Prices that stay in a range', { value: 'Tokyo hours', color: 'green' }, { value: 'London open, US news', color: 'red' }],
          ['Scalp', 'Very tight spreads', { value: 'The overlap', color: 'green' }, { value: 'Around 5 PM New York', color: 'red' }],
          ['Swing trade on daily charts', 'A calm moment to decide', { value: 'Any hour that suits your life', color: 'green' }, { value: 'Friday close', color: 'gold' }],
        ]}
      />
      <P>
        These are starting points, not rules. And if you hold trades for days, you can mostly stop worrying about the hour. Just know what you&apos;re carrying into <A to="/blog/weekend-gap-risk">the weekend</A>.
      </P>

      <H2>The same stop isn&apos;t the same stop</H2>
      <P>
        Here&apos;s where the hour costs money without you noticing. Say you always use a 10-pip stop on GBP/USD.
      </P>
      <Ul items={[
        <><strong className="text-white">In the London morning</strong>, that study measured an average move of 22 pips in one hour. Your stop is less than half of an ordinary hour. You can be right about the direction and still get knocked out.</>,
        <><strong className="text-white">Late in the New York evening</strong>, between 11 PM and midnight, the average was under 4 pips. Now 10 pips is plenty of room, but a 20-pip target could take all night.</>,
        <><strong className="text-white">When spreads widen</strong>, the cost jumps too. A 1-pip spread is 10% of a 10-pip stop. A 3-pip spread is 30%, gone before the trade starts.</>,
      ]} />
      <P>
        So let the hour change your stop, and let the stop change your size. If you need 25 pips of room in the London morning, take them and <A to="/tools/lot-size-calculator">trade a smaller lot</A>. The money at risk stays the same.
      </P>

      <H2>Find your own best hours</H2>
      <P>
        Your own trades can answer this better than any study. It takes about twenty minutes:
      </P>
      <Ul items={[
        <><strong className="text-white">Sort your closed trades by the hour you opened them.</strong> Group them by session. Single hours will have too few trades to mean anything.</>,
        <><strong className="text-white">Work out the average result per trade</strong> for each group, in R or in money. <A to="/blog/profit-factor-vs-win-rate">Win rate alone</A> can fool you.</>,
        <><strong className="text-white">Ignore any group with fewer than 30 trades.</strong> Even 30 is only <A to="/blog/how-many-trades-to-know-strategy-works">a first hint</A>.</>,
        <><strong className="text-white">Cut your worst group for a month</strong> and change nothing else. Then compare.</>,
      ]} />
      <P>Here&apos;s an invented example of what can turn up:</P>
      <Table
        headers={['Session', 'Trades', 'Average per trade', 'Total']}
        rows={[
          ['London morning', '48', { value: '+0.30R', color: 'green' }, { value: '+14.4R', color: 'green' }],
          ['Overlap', '41', { value: '+0.05R', color: 'cyan' }, { value: '+2.1R', color: 'cyan' }],
          ['New York afternoon', '37', { value: '−0.35R', color: 'red' }, { value: '−13.0R', color: 'red' }],
        ]}
      />
      <P>
        This trader made 3.5R in total and probably feels stuck. Without the afternoons it would have been 16.5R. Maybe the market is worse after lunch. Maybe the trader is, after six hours at the screen. Either way, the fix is to close the laptop.
      </P>
      <P>
        K.M.F. Trading Journal splits your results by session for you. If you keep a spreadsheet, one extra column with the opening time does the job.
      </P>

      <H2>What if you have a job?</H2>
      <P>
        Then your best session is one you can trade awake and without hiding your phone under a desk. On the US East Coast, the Tokyo session starts in the evening. In Europe, the second half of the New York session does. If neither fits, trade the four-hour or daily chart and check it once or twice a day.
      </P>
      <P>
        Getting up at 3 AM for London sounds dedicated. For most people it lasts two weeks, and tired decisions are expensive ones.
      </P>

      <Callout title="See the sessions in your own time">
        We also make <a href="/liquidhours" className="text-kmf-accent hover:underline">LiquidHours</a>, a paid Android app that shows which sessions are open and alerts you before they start. Its page has a live clock you can use for free, and it handles the clock changes for you.
      </Callout>

      <Takeaways items={[
        'London and New York overlap from 8 AM to 12 PM New York time for most of the year. It\'s usually the most active part of the day.',
        'Active doesn\'t mean profitable. In FXCM\'s study of 24 million trades, clients did worst in the busiest hours.',
        'Breakouts and trends need movement. Range trading needs quiet.',
        'Adjust your stop to the hour, then adjust your size to the stop.',
        'Group your own trades by session and drop the worst group for a month.',
        'Watch the clock changes in March and around the start of November.',
      ]} />
    </BlogArticleLayout>
  );
}
