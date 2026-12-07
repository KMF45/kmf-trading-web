import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, StatsStrip, Figure
} from '../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function WhatToTrackInTradingJournal() {
  return (
    <BlogArticleLayout
      slug="what-to-track-in-a-trading-journal"
      title="What to Write in a Trading Journal: 9 Things That Matter and 5 to Skip"
      metaTitle="What to Track in a Trading Journal: 9 Things That Matter | K.M.F."
      metaDescription="Most trading journals die because they ask for too much. Here are the 9 things worth writing down for every trade, 5 you can safely skip, and a full example entry."
      date="December 7, 2026"
      dateISO="2026-12-07"
      readTime="6 min read"
      category="Improvement"
      categoryColor="#FFB300"
      relatedArticles={[
        { slug: 'why-traders-fail-at-journaling', title: "Why 90% of Traders Fail at Journaling (And How to Be in the 10%)", category: 'Psychology' },
        { slug: 'weekly-trading-review-template', title: "How to Do a Weekly Trading Review (With a Complete Template)", category: 'Improvement' },
        { slug: 'r-multiple-explained', title: "R-Multiple Explained: How to Measure Trade Quality (Not Just Profit)", category: 'Statistics' },
      ]}
      faqItems={[
        { question: 'What should I write in a trading journal?', answer: 'For every trade, write the reason you entered, the name of the setup, your entry, stop and target, how you felt, any change you made while the trade was open, why you got out, the result in R after costs, whether you followed your plan, and save one chart screenshot.' },
        { question: 'How long should a journal entry take?', answer: 'About two minutes: one before you enter and one after you close. If it regularly takes longer than five, you are probably writing things you will never read again.' },
        { question: 'Should I journal losing trades only?', answer: 'No. If you only write down losses, you have nothing to compare them with. You also miss the winners where you broke your own rules and got lucky.' },
        { question: 'How many trades do I need before my journal tells me something?', answer: 'You can spot repeated behavior, such as moving your stop, after a few dozen trades. Judging whether a strategy makes money takes far more, often a few hundred, depending on the size of its edge.' },
      ]}
    >
      <Intro>
        Picture a trading journal with 24 columns. Entry, exit, session, moon phase, RSI on three timeframes, mood from 1 to 10. It gets filled in carefully for eleven days. On the twelfth day there's a bad loss, the spreadsheet stays closed, and that's the end of it. If you've been there, discipline probably wasn't the problem. The journal was asking for too much.
      </Intro>

      <StatsStrip items={[
        { value: 138, label: <>experiments on tracking progress,<br />reviewed by Harkin et al. (2016)</> },
        { value: 1.5, decimals: 1, suffix: '×', label: <>the rate at which investors sold<br />winners vs. losers (Odean, 1998)</> },
        { value: 2, suffix: ' min', label: <>is enough for a good entry.<br />Our rule of thumb</> },
      ]} />

      <H2>Does writing it down actually help?</H2>
      <P>
        In 2016 a team led by Benjamin Harkin went through 138 experiments, with almost 20,000 people, on what happens when you keep track of your progress toward a goal. People who were pushed to track did better, and the effect was larger when they physically recorded what they saw. Most of those goals had nothing to do with trading, so nobody can promise you the same result on a chart. But the principle holds up well: what you write down is harder to fool yourself about.
      </P>
      <P>
        And traders do fool themselves. Terrance Odean looked at 10,000 accounts at a US discount broker and found that people cashed in their winners at about one and a half times the rate at which they closed their losers. That's the opposite of &quot;cut your losses and let your profits run&quot;, which every trader has heard. If you do it too, your memory probably won't tell you. Your records will.
      </P>

      <H2>Before you enter: four things</H2>

      <H3>1. Why you&apos;re taking the trade</H3>
      <P>
        One sentence, written before you click. &quot;Price came back to yesterday&apos;s high and held it twice.&quot; If you can&apos;t finish the sentence, you&apos;ve just learned something cheaply. Writing it afterwards doesn&apos;t count, because by then you know how it ended and your memory will quietly tidy up the story.
      </P>

      <H3>2. The name of the setup</H3>
      <P>
        Pick from a short list, three to five names, and don&apos;t invent new ones on the spot. This is what lets you ask later which setup pays your bills. If every trade has its own label, you have nothing to compare. Add one more name to the list: <em>no setup</em>. You&apos;ll need it on some days, and it&apos;s good to see how often.
      </P>

      <H3>3. Entry, stop, target and size</H3>
      <P>
        These four numbers tell you how much you planned to lose if you were wrong. That amount is your <A to="/blog/r-multiple-explained">1R</A>, and every result gets measured against it. Write down the first stop you set. If you move it later, the original number stays.
      </P>

      <H3>4. How you feel</H3>
      <P>
        One word will do: calm, bored, rushed, angry, euphoric. It feels silly for the first two weeks. Around trade forty you may notice that the trades marked <em>bored</em> have something in common, and it isn&apos;t profit.
      </P>

      <Figure
        src="/images/app/en/cal-emo-714.webp"
        alt="A month of trading days in K.M.F. Trading Journal, each marked with the emotion the trader recorded"
        caption="A month seen through emotions instead of money. K.M.F. Trading Journal, sample data."
        phone
        width={714}
        height={1004}
      />

      <H2>While it&apos;s open: one thing</H2>

      <H3>5. Anything you changed</H3>
      <P>
        Moved the stop. Took half off early. Added to it. A few words, and why. Most traders skip this one, and it may be the most useful line on the page, because it shows the gap between the trade you planned and the trade you actually made. If you often find <A to="/blog/breakeven-stop-too-early">&quot;moved to breakeven&quot;</A> here, you have your first thing to fix.
      </P>

      <H2>After you close: four things</H2>

      <H3>6. Why you got out</H3>
      <P>
        Hit the target, hit the stop, the reason for the trade disappeared, or you got scared. Be honest about the last one. Nobody else is reading.
      </P>

      <H3>7. The result in R, after costs</H3>
      <P>
        A $200 win means nothing until you know whether you risked $50 or $800 to get it. Divide the result, after spread, commission and swap, by what you planned to risk. Now a trade from March and a trade from November can sit side by side, even if your account has doubled in between.
      </P>

      <H3>8. Did you follow your plan?</H3>
      <P>
        Yes or no. &quot;Mostly&quot; means no. Leave profit out of it: a losing trade can be a yes, and a winning trade can be a no. We wrote a whole article about <A to="/blog/good-loss-vs-bad-win">good losses and bad wins</A>, because mixing them up is how bad habits get rewarded.
      </P>

      <H3>9. One screenshot</H3>
      <P>
        Take it at the exit, with your entry and stop drawn on it. Three months from now you won&apos;t remember the chart. A picture also settles arguments with yourself about how clean that setup really was.
      </P>

      <H2>What a full entry looks like</H2>
      <P>
        Here&apos;s a made-up trade on a $5,000 account, written the way we&apos;d write it.
      </P>
      <Table
        headers={['What', 'Entry']}
        rows={[
          ['Why', 'Pulled back to the breakout level and held it twice on the 1-hour chart'],
          ['Setup', 'Pullback'],
          ['Numbers', 'EUR/USD long at 1.0850, stop 1.0825, target 1.0900, 0.20 lots. Risk: $50 (1R)'],
          ['Feeling', { value: 'Nervous. Lost the last two', color: 'gold' }],
          ['Changed', { value: 'Nothing while it was open', color: 'green' }],
          ['Why out', { value: 'Got scared and closed at 1.0870. It reached the target later', color: 'red' }],
          ['Result', { value: '+$40, minus $2 in costs = +0.76R', color: 'cyan' }],
          ['Followed plan?', { value: 'No', color: 'red' }],
          ['Screenshot', 'Saved'],
        ]}
      />
      <P>
        Your account statement would show this as a $38 win and move on. The journal shows a trader who was nervous after two losses and gave away more than half of a good trade. Once, that&apos;s nothing. If it turns up in nine entries out of thirty, it&apos;s the most expensive habit you have.
      </P>

      <H2>Five things you can skip</H2>
      <Ul items={[
        <><strong className="text-white">Everything your broker already records.</strong> Ticket numbers, exact seconds, swap per night. You can export those whenever you need them.</>,
        <><strong className="text-white">Every indicator on the chart.</strong> If the RSI wasn&apos;t the reason you entered, it doesn&apos;t belong in the entry. The screenshot has it anyway.</>,
        <><strong className="text-white">Mood scores out of ten.</strong> Nobody can tell a 6 from a 7 two months later. One word is easier to write and easier to count.</>,
        <><strong className="text-white">What you should have done.</strong> Once you know how it ended, the right answer always looks obvious. Keep that for the weekly review, when you can look at many trades at once.</>,
        <><strong className="text-white">Essays about the market.</strong> Two pages on central banks won&apos;t tell you why you moved your stop. If you enjoy writing them, keep a separate notebook.</>,
      ]} />

      <H2>The question that makes it all worth it</H2>
      <P>
        After a month or two, sort your trades into two piles: the ones where you followed the plan and the ones where you didn&apos;t. Here&apos;s how that could look for someone who ended the quarter flat. The numbers are invented, but the arithmetic is worth following.
      </P>
      <Table
        headers={['Pile', 'Trades', 'Average', 'Total']}
        rows={[
          ['Followed the plan', '25', { value: '+0.30R', color: 'green' }, { value: '+7.5R', color: 'green' }],
          ["Didn't", '15', { value: '−0.50R', color: 'red' }, { value: '−7.5R', color: 'red' }],
          ['All trades', '40', '0.00R', '0.0R'],
        ]}
      />
      <P>
        Looking only at the balance, this person would go shopping for a new strategy. Looking at the two piles, they&apos;d keep the strategy and work on those fifteen trades. Same account, opposite conclusion. Forty trades won&apos;t <A to="/blog/how-many-trades-to-know-strategy-works">prove that the strategy works</A>, but they can show you where the money is leaking.
      </P>

      <Callout title="If nine is still too many" color="#FFB300">
        Start with three: why you entered, the result in R, and whether you followed your plan. Do that for twenty trades, then add the rest. A short journal you keep beats a perfect one you abandon.
      </Callout>

      <H2>Paper, spreadsheet or app?</H2>
      <P>
        Whichever one you&apos;ll still be using in March. Paper is fine for the first twenty trades. A spreadsheet does the math if you don&apos;t mind looking after it. An app is quicker on a phone, right after you close the trade, which is when the memory is still fresh.
      </P>
      <P>
        We make one, so take this with a pinch of salt: K.M.F. Trading Journal keeps the numbers, the emotions, the checklist and the weekly review in one place and works out the statistics for you. The first 7 days are free. If a notebook suits you better, use the notebook. The nine lines are the same.
      </P>

      <Takeaways items={[
        'Before: why you are entering, which setup it is, the numbers, and how you feel.',
        'During: anything you changed, and why.',
        'After: why you got out, the result in R after costs, whether you followed the plan, and one screenshot.',
        'Skip whatever your broker already records, and anything you will never read again.',
        'Sort your trades by "followed the plan" before you blame the strategy.',
        'If it takes more than a few minutes per trade, make it shorter.',
      ]} />
    </BlogArticleLayout>
  );
}
