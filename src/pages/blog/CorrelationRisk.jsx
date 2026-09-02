import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, Divider, StatsStrip
} from '../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

export default function CorrelationRisk() {
  return (
    <BlogArticleLayout
      slug="correlation-risk-trading"
      title="Correlation Risk: Why Three 1% Trades Are Often One 3% Trade"
      metaTitle="Correlation Risk in Trading: The Hidden 3% Position | K.M.F."
      metaDescription="You opened three positions risking 1% each. If they are 0.85 correlated, they behave like a single 2.85% position and all three stop out together 47% of the time. The math, the clusters most traders miss, and how to size a correlated basket."
      date="September 2, 2026"
      dateISO="2026-09-02"
      readTime="11 min read"
      category="Risk Management"
      categoryColor="#00C853"
      relatedArticles={[
        { slug: '1-percent-risk-rule', title: 'The 1% Risk Rule: The Trading Rule That Keeps Professional Traders Alive', category: 'Risk Management' },
        { slug: 'position-sizing-guide', title: 'Position Sizing Guide: How Much Should You Trade?', category: 'Risk Management' },
        { slug: 'prop-firm-daily-drawdown-guide', title: 'How to Never Break the Daily Drawdown Rule Again: A Prop Firm Survival Guide', category: 'Risk Management' },
      ]}
      faqItems={[
        { question: 'What is correlation risk in trading?', answer: 'Correlation risk is the gap between the risk you think you are taking and the risk you are actually taking when several open positions are driven by the same underlying factor. Three positions risking 1% each look like three separate 1% bets. If all three are driven by the US dollar, they are closer to one position risking 3%, because a single dollar move resolves all three the same way.' },
        { question: 'How much does correlation increase my real risk?', answer: 'For three equal positions, combined volatility is 1% times the square root of (3 + 6 x correlation). At zero correlation that is 1.73%. At 0.5 correlation it is 2.45%. At 0.85 it is 2.85%, and at perfect correlation it is exactly 3%. The worst case never changes — all stops hit is always 3% — but correlation determines how often the worst case actually happens.' },
        { question: 'Which trades are correlated without looking correlated?', answer: 'Any positions sharing a driver. Pairs sharing a currency leg, indices from the same economy, altcoins against bitcoin, stocks in the same sector, and anything grouped as risk-on or risk-off. Also less obviously: trades taken from the same setup, in the same session, or in the same emotional state. If one news release can resolve all of them at once, they are one trade.' },
        { question: 'Does correlation stay the same over time?', answer: 'No, and this is the dangerous part. Correlations drift with market regime and tend to rise sharply during stress — the exact moment diversification is supposed to protect you. Assets that behaved independently for months can move as one during a major release or a liquidity shock. Size for the correlation you get on the bad day, not the average one.' },
      ]}
      howToSteps={[
        { name: 'Tag every position with its primary driver', text: 'Before entry, write down what actually decides this trade: a currency leg, an index, bitcoin, a sector, or a macro theme. Positions sharing a driver belong to the same cluster regardless of the ticker.' },
        { name: 'Set a risk budget per cluster, not per trade', text: 'Decide the maximum total risk for one driver — commonly the same 1% to 2% you would allow a single trade. The budget is split across the positions in that cluster, not granted to each of them.' },
        { name: 'Check the current correlation before adding a second position', text: 'Correlation is not a fixed property. Look at recent behaviour rather than a remembered number, and treat anything above roughly 0.7 as effectively the same instrument for sizing purposes.' },
        { name: 'Cap the number of simultaneous directional themes', text: 'Two or three uncorrelated themes at a time is plenty for a retail account. Beyond that, the additional positions add exposure without adding meaningful diversification.' },
        { name: 'Review clustered losses in your journal monthly', text: 'Filter your losing trades by date and hour. If losses arrive in groups on the same day, you have a correlation problem, not a strategy problem, and the fix is sizing rather than a new setup.' },
      ]}
    >
      <Intro>
        You are long EURUSD, long GBPUSD and long AUDUSD, each risking 1% of your account. Three setups, three instruments, three separate decisions, three stop losses. Your risk is 1% per trade — that is what your position size calculator said, and it is what your journal will record. Then the dollar catches a bid on a Fed headline and all three stops fill inside four minutes. You are down 3% on a day where you never risked more than 1%. Nothing malfunctioned. You simply took one trade three times and paid a commission for the privilege of thinking it was three.
      </Intro>

      <StatsStrip items={[
        { value: 2.85, decimals: 2, suffix: '%', label: <>effective risk of three "1%" positions<br />at 0.85 correlation</> },
        { value: 47, decimals: 0, suffix: '%', label: <>chance all three stop out together<br />(22% if truly independent)</> },
        { value: 1.1, decimals: 1, label: <>effective independent positions<br />you actually hold out of three</> },
      ]} />

      <H2>The Arithmetic You Think You Are Doing</H2>
      <P>
        The <Link to="/blog/1-percent-risk-rule" className="text-kmf-accent hover:underline">1% risk rule</Link> is sound, and every position sizing calculator implements it correctly. The problem is not the rule. The problem is that the rule governs a single position, and traders apply it position by position while quietly assuming the results will spread out.
      </P>
      <P>
        That assumption is doing enormous work. Three genuinely independent 1% bets are a reasonable portfolio: sometimes one loses, occasionally two, rarely all three. Three copies of the same bet at 1% each is a 3% bet with extra steps. The account cannot tell the difference between "one 3% trade" and "three correlated 1% trades" — only your journal can, and only if you record what drives each position.
      </P>
      <P>
        The uncomfortable part is that the illusion is strongest exactly where retail traders concentrate: major FX pairs (which share a dollar leg by construction), index CFDs (which track overlapping baskets of the same companies), and altcoins (which mostly express a view on bitcoin with extra volatility).
      </P>

      <H2>What Correlation Actually Does to Your Risk</H2>
      <P>
        For equally sized positions, combined risk is not the sum and it is not the average. It scales with the square root of the correlation-adjusted total:
      </P>
      <Callout title="The formula" color="#00C853">
        <strong>Combined risk = R × √(n + n(n−1)ρ)</strong> &nbsp;— where R is the risk per position, n is the number of positions and ρ is the average pairwise correlation. With three 1% positions: √3 = 1.73% if they are independent, 3.00% if they move as one.
      </Callout>
      <P>
        The second column below is the more revealing one. "Effective independent positions" answers the question you actually care about — how many genuinely separate bets you are holding, as opposed to how many tickets you bought.
      </P>

      <Table
        headers={['Average correlation', 'Combined risk of three 1% trades', 'Effective independent positions', 'What you really hold']}
        rows={[
          ['0.00 — unrelated', { value: '1.73%', color: 'green' }, { value: '3.00', color: 'green' }, { value: 'Genuine diversification', color: 'green' }],
          ['0.30 — loosely linked', { value: '2.19%', color: 'green' }, { value: '1.88', color: 'gold' }, { value: 'Roughly two trades', color: 'gold' }],
          ['0.50 — same theme', { value: '2.45%', color: 'gold' }, { value: '1.50', color: 'gold' }, { value: 'One and a half trades', color: 'gold' }],
          ['0.70 — shared driver', { value: '2.68%', color: 'red' }, { value: '1.25', color: 'red' }, { value: 'Barely more than one trade', color: 'red' }],
          ['0.85 — same trade, 3 tickers', { value: '2.85%', color: 'red' }, { value: '1.11', color: 'red' }, { value: 'One trade at triple size', color: 'red' }],
        ]}
      />

      <P>
        Read the bottom row against the top row. Both are described in your journal as "three trades at 1% risk." One of them is a diversified book. The other is a 3% directional bet that you have disguised from yourself using three ticker symbols. Your position sizing was never the problem — your <Link to="/blog/position-sizing-guide" className="text-kmf-accent hover:underline">position sizing</Link> was correct for every individual trade and wrong for the account.
      </P>
      <P>
        One precision worth stating plainly: the combined figure is a volatility measure, not a promise. The literal worst case is always 3% — every stop hit — regardless of correlation. What correlation changes is not the size of the disaster but how frequently it arrives.
      </P>

      <H2>How Often They All Lose Together</H2>
      <P>
        This is where the abstraction becomes an account balance. The table below simulates three positions, each with a 60% chance of hitting its stop (a 40% win rate system), linked by a shared driver — 500,000 runs per row.
      </P>

      <Table
        headers={['Average correlation', 'All three stop out together', 'vs independent', 'Practical reading']}
        rows={[
          ['0.00', { value: '21.5%', color: 'green' }, '—', { value: 'The odds you assumed', color: 'green' }],
          ['0.30', { value: '29.4%', color: 'gold' }, { value: '1.4×', color: 'gold' }, { value: 'Noticeably worse days', color: 'gold' }],
          ['0.50', { value: '35.0%', color: 'gold' }, { value: '1.6×', color: 'gold' }, { value: 'A third of days are −3%', color: 'gold' }],
          ['0.70', { value: '41.2%', color: 'red' }, { value: '1.9×', color: 'red' }, { value: 'Drawdowns arrive in blocks', color: 'red' }],
          ['0.85', { value: '46.9%', color: 'red' }, { value: '2.2×', color: 'red' }, { value: 'Coin flip on a −3% day', color: 'red' }],
        ]}
      />

      <P>
        At 0.85, close to half of your trading days that carry three correlated positions end at the full −3%. You planned for that to be a rare event and priced your emotional tolerance accordingly. It is not rare. It is a coin flip, and it will arrive in clusters that feel exactly like a broken strategy — which is how correlation risk gets misdiagnosed as a strategy problem and "fixed" by replacing a system that was working.
      </P>

      <Callout title="The misdiagnosis" color="#FF5252">
        Correlated losses do not arrive spread out. They arrive on the same afternoon, three at a time, and the equity curve develops sharp cliffs instead of a gentle slope. Traders read those cliffs as evidence that the edge broke — see <Link to="/blog/how-many-trades-to-know-strategy-works" className="text-kmf-accent hover:underline">how many trades it takes to actually know</Link> — and change the setup. The setup was fine. The book was one position.
      </Callout>

      <Divider />

      <H2>The Clusters Most Traders Miss</H2>
      <P>
        Everyone knows EURUSD and GBPUSD move together. The expensive correlations are the ones that do not announce themselves in the ticker.
      </P>

      <H3>The shared currency leg</H3>
      <P>
        Every major pair is a bet on two currencies, and traders reliably notice only one of them. Long EURUSD, short USDCHF and long AUDUSD look like three different views. They are one view: short dollar, expressed three times. The tell is simple — if a single dollar-driven release can resolve all three, they are one position.
      </P>

      <H3>The risk-on / risk-off bloc</H3>
      <P>
        Equity indices, AUD and NZD, high-beta crypto and commodity currencies frequently move as a single sentiment complex. Long S&amp;P, long AUDJPY and long bitcoin is not a diversified book — it is one leveraged bet that this week is calm.
      </P>

      <H3>The bitcoin beta</H3>
      <P>
        Most altcoins are a bitcoin position with amplified volatility. Holding four of them is holding one bitcoin position at four times the size, with worse liquidity and wider spreads on the way out. Our comparison of <Link to="/blog/crypto-vs-forex-journaling" className="text-kmf-accent hover:underline">crypto vs forex journaling</Link> covers why this is easy to miss in a crypto journal specifically.
      </P>

      <H3>The setup correlation</H3>
      <P>
        This one is invisible in any correlation matrix, because it does not live in the instruments. If all three positions came from the same pattern, read from the same session, or entered within twenty minutes of each other, they share your judgment as a driver. When the read is wrong, it is wrong three times. Instrument correlation might be 0.3; decision correlation is 1.0.
      </P>

      <H3>The state correlation</H3>
      <P>
        The most expensive version. Positions opened in the same emotional state — after a loss, late in a frustrating session, chasing a move you missed — fail together because they were produced by the same compromised process. The market did not cluster them. You did. This is the mechanism behind most <Link to="/blog/overtrading-checklist" className="text-kmf-accent hover:underline">overtrading</Link> damage: it is rarely one catastrophic trade, it is five correlated mediocre ones.
      </P>

      <H2>Correlation Rises Exactly When It Matters</H2>
      <P>
        If correlation were a stable property, this would be a solved problem: measure once, size accordingly, move on. It is not stable. Correlation drifts with market regime, and it has a strong tendency to increase during stress — the well-documented pattern where relationships that held for months converge as everything reprices against a single factor at once.
      </P>
      <P>
        For a trader this has a precise and unwelcome meaning. The diversification in your book is measured on ordinary days and consumed on extraordinary ones. On the quiet Tuesday when you do not need protection, your three positions behave semi-independently. On the release that produces your worst day of the quarter, they behave as one. Diversification evaporates on exactly the day it was supposed to pay for itself.
      </P>
      <P>
        The practical consequence is that sizing to average correlation systematically understates the risk of your worst outcomes. Size for the correlation you get on the bad day. The same reasoning applies to <Link to="/blog/weekend-gap-risk" className="text-kmf-accent hover:underline">weekend gap risk</Link>, where every open position is resolved by the same news vacuum simultaneously.
      </P>

      <H2>What This Does to a Prop Firm Account</H2>
      <P>
        On a personal account, correlation risk costs money. On a funded account, it ends the account.
      </P>
      <P>
        A typical evaluation permits roughly 5% daily loss and 10% total. A trader risking 1% per position with three correlated positions open is one adverse headline away from −3% before lunch, with most of the session still ahead. Add the near-universal reflex to trade back a bad morning and the daily limit is not a distant boundary — it is one decision away.
      </P>
      <P>
        Firms design those limits knowing this. The daily drawdown rule fails traders far more often than the profit target does, and correlated baskets are the most common mechanism. The full breakdown is in our guide to the <Link to="/blog/prop-firm-daily-drawdown-guide" className="text-kmf-accent hover:underline">prop firm daily drawdown</Link>, but the correlation-specific rule is short: on a funded account, the risk budget belongs to the driver, never to the ticker.
      </P>

      <Divider />

      <H2>How to Size a Correlated Basket</H2>
      <P>
        The fix is not "never take related trades." Related trades are often where the strongest signals live — a genuine dollar view should be expressible. The fix is to stop letting the number of tickets determine the size of the bet.
      </P>
      <Ul items={[
        'Budget by driver, not by trade. Decide that the dollar gets 1% today. If you want three dollar-driven positions, they risk about 0.33% each. Same conviction, same exposure, three chances for one of them to be the good expression of it.',
        'Treat anything above roughly 0.7 correlation as the same instrument. Not as a similar instrument — the same one. At that level you are choosing which ticker to use, not how many positions to hold.',
        'Cap simultaneous themes at two or three. Beyond that you are adding exposure without adding independence, and you cannot monitor the book properly anyway.',
        'Size the basket so the all-stops-hit case is survivable and boring. If every position in the cluster hitting its stop produces a number that would change how you trade tomorrow, the basket is too large regardless of what the correlation coefficient says today.',
        'Check correlation before adding, not after. The second position in a cluster is where the decision is made. By the third, you are managing a mistake rather than making a choice.',
      ]} />

      <Callout title="Find your own clusters" color="#4FC3F7">
        Filter your losing trades by date and hour. If your losses arrive in groups of two and three on the same afternoon while your winners are scattered, you have a correlation problem — and no change of strategy will fix it. K.M.F. Trading Journal lets you tag trades by instrument and setup and review results by day, so clustered losses become visible instead of averaging into a monthly number that hides them.
      </Callout>

      <H2>The One Question That Replaces All of This</H2>
      <P>
        You do not need a correlation matrix at the moment of entry. You need one question, asked before the second position of any group: <em>is there a single event that resolves all of these the same way?</em>
      </P>
      <P>
        If a Fed decision, a bitcoin move, a risk-off session or one earnings release settles every open position at once, you are holding one trade. Size it as one trade. If no single event connects them, you have genuine diversification and can size each one on its own merits.
      </P>
      <P>
        That question takes five seconds and catches the overwhelming majority of correlation damage in a retail account. The traders who blow evaluations rarely do it by risking 5% on one position — they almost never take a position that size. They do it by risking 1% five times on what was, in every way that mattered, the same idea.
      </P>

      <Takeaways items={[
        'Three positions risking 1% each are three separate bets only if they have separate drivers. At 0.85 correlation their combined risk is 2.85% and they represent about 1.1 independent positions, not three.',
        'Combined risk = R × √(n + n(n−1)ρ). Correlation does not change the worst case — all stops hit is always 3% — it changes how often the worst case arrives.',
        'At 0.85 correlation, all three positions stop out together 47% of the time versus 22% if independent. Nearly half of such days end at full loss.',
        'Correlated losses arrive in clusters on the same afternoon, producing equity-curve cliffs that get misread as a broken strategy and "fixed" by replacing a system that was working.',
        'The costly clusters are the invisible ones: a shared currency leg, the risk-on bloc, bitcoin beta, the same setup read three times, and positions opened in the same emotional state.',
        'Correlation rises during stress, so diversification is weakest on your worst day. Size for the correlation you get on the bad day, not the average one.',
        'Budget risk by driver rather than by ticker, and ask one question before the second position of any group: is there a single event that resolves all of these the same way?',
      ]} />
    </BlogArticleLayout>
  );
}
