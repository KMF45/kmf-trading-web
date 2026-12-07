import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, StatsStrip
} from '../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function LeverageVsMargin() {
  return (
    <BlogArticleLayout
      slug="leverage-vs-margin"
      title="Leverage vs Margin: What's the Difference, and Which One Empties Accounts?"
      metaTitle="Leverage vs Margin Explained With Real Numbers | K.M.F."
      metaDescription="Leverage and margin are two sides of the same thing, and neither decides how much you lose per pip. A plain explanation with worked examples, margin calls, and EU and US limits."
      date="December 7, 2026"
      dateISO="2026-12-07"
      readTime="6 min read"
      category="Risk Management"
      categoryColor="#00C853"
      relatedArticles={[
        { slug: 'position-sizing-guide', title: "Position Sizing Guide: How Much Should You Trade?", category: 'Risk Management' },
        { slug: '1-percent-risk-rule', title: "The 1% Risk Rule: The Trading Rule That Keeps Professional Traders Alive", category: 'Risk Management' },
        { slug: 'is-100-enough-to-start-forex', title: "Is $100 Enough to Trade Forex? The Brutal Truth", category: 'Risk Management' },
      ]}
      faqItems={[
        { question: 'What is the difference between leverage and margin?', answer: 'Margin is the money your broker sets aside to keep a position open. Leverage is the size of the position compared with that money. At 30:1 leverage, the margin is one thirtieth of the position, or about 3.33%.' },
        { question: 'Does higher leverage mean more risk?', answer: 'Not by itself. If the position size stays the same, profit and loss per pip are identical at 30:1 and 500:1. Higher leverage becomes dangerous because it lets you open much larger positions, and many people do.' },
        { question: 'What is a margin call?', answer: 'A warning that your equity has dropped to a level set by your broker, often 100% of the margin in use. If it keeps falling to the stop-out level, the broker starts closing your positions. The exact levels differ from broker to broker.' },
        { question: 'What is the maximum leverage in the EU and the US?', answer: 'For retail traders in the EU, 30:1 on major currency pairs and lower on everything else, down to 2:1 on crypto CFDs. In the US, retail forex is limited to 50:1 on major pairs and 20:1 on other pairs.' },
        { question: 'Can I lose more than I deposit?', answer: 'It depends on where your account is regulated. Retail CFD clients in the EU have negative balance protection, so they cannot lose more than the money in their CFD account. Elsewhere that protection may not exist, and a sharp gap can leave you owing money.' },
      ]}
    >
      <Intro>
        Two friends buy the same amount of EUR/USD at the same second. One has an account with 30:1 leverage, the other has 500:1. The price drops 50 pips. Who loses more? If you said the second one, you&apos;re in good company, and you&apos;re wrong. They lose exactly the same. Working out why is the quickest way to understand leverage, margin, and what really empties accounts.
      </Intro>

      <StatsStrip items={[
        { value: 30, suffix: ':1', label: <>maximum leverage on major pairs<br />for EU retail traders</> },
        { value: 40, suffix: '%', label: <>drop in losses for high-leverage traders<br />after the 2010 US cap (Heimer & Simsek)</> },
        { value: 74, suffix: '–89%', label: <>of retail CFD accounts<br />lost money (ESMA, 2018)</> },
      ]} />

      <H2>The short answer</H2>
      <P>
        <strong className="text-white">Margin</strong> is the money your broker sets aside from your account to keep a trade open. It isn&apos;t a fee. You get it back when you close, minus whatever you lost.
      </P>
      <P>
        <strong className="text-white">Leverage</strong> is how big the trade is compared with that money. If $1,000 of margin lets you hold a $30,000 position, that&apos;s 30:1.
      </P>
      <P>
        So they&apos;re the same thing seen from two ends. 30:1 leverage means 3.33% margin, 50:1 means 2%, 100:1 means 1%. Divide 1 by the leverage and you have the margin.
      </P>

      <H2>Same trade, four brokers</H2>
      <P>
        Let&apos;s take one standard lot of EUR/USD at 1.1000. That&apos;s 100,000 euros, so the position is worth $110,000. We&apos;ll open it at four brokers with different leverage.
      </P>
      <Table
        headers={['Leverage', 'Margin needed', 'Loss per pip', 'Loss after 50 pips']}
        rows={[
          ['30:1', { value: '$3,667', color: 'cyan' }, '$10', { value: '−$500', color: 'red' }],
          ['50:1', { value: '$2,200', color: 'cyan' }, '$10', { value: '−$500', color: 'red' }],
          ['100:1', { value: '$1,100', color: 'cyan' }, '$10', { value: '−$500', color: 'red' }],
          ['500:1', { value: '$220', color: 'cyan' }, '$10', { value: '−$500', color: 'red' }],
        ]}
      />
      <P>
        Look at the last two columns. They don&apos;t move. Leverage changed how much money was set aside, and that&apos;s all. What you lose on each pip comes from the size of the position.
      </P>

      <H2>So why does leverage have such a bad name?</H2>
      <P>
        Because of what people do with it. Look at the table again. At 30:1 you need $3,667 to open that trade, so someone with $1,000 simply can&apos;t. At 500:1 they need $220, and the platform lets them. One standard lot on a $1,000 account loses 1% on every pip. EUR/USD can easily travel 50 pips before lunch, and that would be half the account.
      </P>
      <P>
        There&apos;s good evidence on this. In 2010, US regulators capped leverage on retail forex. Economists Rawley Heimer and Alp Simsek compared what happened before and after. Trading volume fell by 23%, and the losses of traders who had been using high leverage fell by 40%.
      </P>
      <P>
        So it would be too easy to say that leverage is harmless and only size matters. On paper that&apos;s true. In practice, leverage decides how big a mistake you&apos;re allowed to make, and plenty of us use the whole allowance.
      </P>

      <H2>The number to watch: your real leverage</H2>
      <P>
        Forget what your broker advertises. What matters is how much you&apos;re using right now:
      </P>
      <Callout title="Real leverage" color="#00C853">
        The total value of your open positions, divided by the equity in your account.
      </Callout>
      <P>Here it is for a $5,000 account trading EUR/USD at 1.1000:</P>
      <Table
        headers={['Position', 'Worth', 'Real leverage', 'If price moves 1% against you']}
        rows={[
          ['0.10 lots', '$11,000', { value: '2.2×', color: 'green' }, { value: '−2.2% of the account', color: 'green' }],
          ['0.20 lots', '$22,000', { value: '4.4×', color: 'green' }, { value: '−4.4%', color: 'cyan' }],
          ['0.50 lots', '$55,000', { value: '11×', color: 'gold' }, { value: '−11%', color: 'gold' }],
          ['1.00 lot', '$110,000', { value: '22×', color: 'red' }, { value: '−22%', color: 'red' }],
        ]}
      />
      <P>
        Every row is allowed on a 30:1 account. The first is a normal trade. The last needs a 1% move, which major pairs can make in a day or two, to take more than a fifth of your money. Your broker sees nothing wrong with either.
      </P>

      <H2>What a margin call really is</H2>
      <P>
        Your broker keeps an eye on one ratio, the <strong className="text-white">margin level</strong>: your equity divided by the margin in use. With $1,000 of equity and $550 tied up as margin, it&apos;s at 182%.
      </P>
      <P>
        As a trade goes against you, equity falls and so does the margin level. Many brokers warn you at 100%. That&apos;s the margin call. If it keeps dropping to the <strong className="text-white">stop-out level</strong>, they start closing your trades without asking. For retail CFD accounts in the EU, that has to happen at 50%. Elsewhere it depends on the broker, so look it up before you need it.
      </P>
      <P>
        Let&apos;s follow the $1,000 account. It buys half a lot of EUR/USD at 100:1, so it loses $5 a pip and has $550 tied up. The stop-out comes at 50% of that margin, when equity reaches $275. That&apos;s $725 lost, or 145 pips. The trader had the direction wrong once, and 73% of the account is gone.
      </P>
      <P>
        The stop-out protects the broker far more than it protects you. If it&apos;s ever the thing that closes your trade, your position was too big, or your stop was missing, or both.
      </P>

      <H2>What empties accounts, then?</H2>
      <P>
        Position size that has nothing to do with your stop. The fix is to work backwards and let the loss you can live with decide the size:
      </P>
      <Ul items={[
        <><strong className="text-white">Decide what you can lose.</strong> On a $5,000 account, <A to="/blog/1-percent-risk-rule">1%</A> is $50.</>,
        <><strong className="text-white">Find your stop on the chart.</strong> Say it belongs 25 pips away.</>,
        <><strong className="text-white">Divide.</strong> $50 over 25 pips is $2 a pip, which on EUR/USD is 0.20 lots.</>,
        <><strong className="text-white">Only now look at margin.</strong> At 30:1 the trade needs about $733. At 100:1 it needs $220. Either way you can afford it, and either way you&apos;re risking $50.</>,
      ]} />
      <P>
        Notice where leverage came in: at the very end, as a quick check that the trade fits. Our <A to="/tools/lot-size-calculator">lot size calculator</A> does these steps for you, and it&apos;s free.
      </P>

      <H2>When the stop doesn&apos;t save you</H2>
      <P>
        One honest warning. A stop loss is an instruction to get out, and the market doesn&apos;t owe you a price. If it jumps past your stop, you get the next price available.
      </P>
      <P>
        On January 15, 2015, the Swiss National Bank stopped holding the franc at 1.20 per euro, with no warning. The price fell so fast that many stops were filled far from where they were set. Clients of one large broker, FXCM, ended up owing it about $225 million in negative balances. It later forgave about 90% of those clients in some countries, but nobody knew that on the day.
      </P>
      <P>
        Days like that are rare. They&apos;re also the reason for keeping real leverage modest even when your stop is tight. A 10-pip stop makes a huge position look safe, right up until there&apos;s no price 10 pips away. The same goes for <A to="/blog/weekend-gap-risk">holding trades over the weekend</A>.
      </P>

      <H2>How much leverage you&apos;re allowed</H2>
      <P>These are the caps for retail traders in the EU and the US.</P>
      <Table
        headers={['Market', 'EU retail', 'US retail forex']}
        rows={[
          ['Major currency pairs', { value: '30:1', color: 'cyan' }, { value: '50:1', color: 'cyan' }],
          ['Other currency pairs', '20:1', '20:1'],
          ['Gold and major indices', '20:1', 'Different rules'],
          ['Other commodities and indices', '10:1', 'Different rules'],
          ['Individual stocks', '5:1', 'Different rules'],
          ['Crypto', { value: '2:1', color: 'gold' }, 'Different rules'],
        ]}
      />
      <P>
        The EU figures are for CFDs. EU retail clients also get negative balance protection, which means you can&apos;t lose more than what&apos;s in your CFD account. If a broker offers you 500:1 or 1000:1, it&apos;s worth asking which country regulates it, and whether that protection comes with it.
      </P>

      <H2>So, high or low?</H2>
      <P>
        If you size every trade from your stop and never cheat, it hardly matters. Higher leverage just leaves more of your money free. If you&apos;re new, or you know that a bad day makes you click bigger, choose the lowest setting your broker offers. You lose nothing on your normal trades, and on your worst day the platform will say no for you.
      </P>
      <P>
        That may sound like a rule for beginners. It isn&apos;t. Experience doesn&apos;t cancel bad days, and a limit you set while you&apos;re calm still works when you&apos;re not.
      </P>

      <Takeaways items={[
        'Margin is the money set aside. Leverage is how big the position is compared with it.',
        'For the same position size, you lose the same per pip at any leverage.',
        'High leverage hurts because it lets you open positions that are too big. After the US cap in 2010, high-leverage traders lost 40% less.',
        'Watch your real leverage: total position value divided by equity.',
        'Choose your size from your stop and the loss you can accept. Check the margin last.',
        'Stops can slip, so keep real leverage modest even when the stop is tight.',
      ]} />
    </BlogArticleLayout>
  );
}
