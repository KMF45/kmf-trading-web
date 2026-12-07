import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, StatsStrip
} from '../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function YearEndTradingReview() {
  return (
    <BlogArticleLayout
      slug="year-end-trading-review"
      title="The Year-End Trading Review: What 2026 Can Tell You Before You Risk Money in 2027"
      metaTitle="Year-End Trading Review: 7 Questions Before 2027 | K.M.F."
      metaDescription="Your balance went up this year. Did you actually make money? Seven questions, with worked examples, that show what your trading year really looked like."
      date="December 7, 2026"
      dateISO="2026-12-07"
      readTime="6 min read"
      category="Improvement"
      categoryColor="#FFB300"
      relatedArticles={[
        { slug: 'weekly-trading-review-template', title: "How to Do a Weekly Trading Review (With a Complete Template)", category: 'Improvement' },
        { slug: 'how-many-trades-to-know-strategy-works', title: "How Many Trades Before You Know Your Strategy Works?", category: 'Statistics' },
        { slug: 'when-to-withdraw-trading-profits', title: "When to Withdraw Trading Profits (And Why Never Withdrawing Quietly Ruins Your Discipline)", category: 'Discipline' },
      ]}
      faqItems={[
        { question: 'How do I calculate my real trading profit for the year?', answer: 'Take your closing balance, subtract your opening balance, subtract every deposit and add back every withdrawal. Use equity instead of balance if you have open positions on either date.' },
        { question: 'When should I do a year-end trading review?', answer: 'After your last trade of the year, or whenever you stop for the holidays. Set aside about two hours, with no charts open.' },
        { question: 'What if I only took a few trades this year?', answer: 'Do the review anyway, but treat the numbers as hints. With fewer than about a hundred trades, luck can easily hide or imitate skill. How often you followed your own rules is still worth knowing.' },
        { question: 'Should I close losing trades before the end of the year?', answer: 'Only if the reason for holding them is gone, or if a tax professional in your country tells you it makes sense. The date alone is not a reason to close a trade.' },
      ]}
      howToSteps={[
        { name: 'Find out what you really made', text: 'Closing balance minus opening balance, minus deposits, plus withdrawals.' },
        { name: 'Remove your three best trades', text: 'See how much of the year depended on them, and whether you could take them again.' },
        { name: 'Look at your three worst trades', text: 'Check how much each one lost compared with what you planned to risk.' },
        { name: 'Split trades by whether you followed your plan', text: 'Compare the average result of the two groups.' },
        { name: 'Add up what trading cost you', text: 'Spreads, commissions, swaps, subscriptions, data and challenge fees.' },
        { name: 'Study your worst drawdown', text: 'Write down how deep it was and how you behaved during it.' },
        { name: 'Choose one rule for January', text: 'One change, specific enough that you can answer yes or no to whether you kept it.' },
      ]}
    >
      <Intro>
        Let&apos;s say you started the year with $5,000 and you&apos;re ending it with $7,100. Feels like a good year. You&apos;re up 42%, you might even tell someone at Christmas dinner. Then you open your bank statement and remember the $3,000 you added in April and the $500 you took out in August. Do the math again: you lost $400.
      </Intro>

      <StatsStrip items={[
        { value: 145, suffix: '%', label: <>rise in goal commitments at the start<br />of a new year (Dai et al., 2014)</> },
        { value: 100, suffix: '%', label: <>gain needed to recover<br />from a 50% drawdown</> },
        { value: 1, label: <>rule to change in January.<br />Not ten</> },
      ]} />

      <P>
        It&apos;s an easy mistake, and an innocent one. Deposits are painless and losses are scattered over months, so the balance ends up telling a story nobody checked. A year-end review is where you check it. Set aside two hours, close your charts, and answer seven questions.
      </P>

      <H2>1. What did I really make?</H2>
      <P>Four numbers, all in your account history:</P>
      <Table
        headers={['', 'Amount']}
        rows={[
          ['Balance on December 31', '$7,100'],
          ['Minus balance on January 1', '−$5,000'],
          ['Minus everything you deposited', '−$3,000'],
          ['Plus everything you withdrew', '+$500'],
          ['What you really made', { value: '−$400', color: 'red' }],
        ]}
      />
      <P>
        If you have open trades on either date, use equity instead of balance. Got several accounts? Do it for each one and add them up, including the one you&apos;d rather not think about. That one counts too.
      </P>

      <H2>2. What happens if I take out my three best trades?</H2>
      <P>
        Imagine a year of 120 trades that made 18R, where 1R is what you risk on a trade. The three best were +6R, +5R and +4R. Together that&apos;s 15R. So the other 117 trades, all those mornings and all that stress, made 3R.
      </P>
      <P>
        That isn&apos;t always bad news. If you follow trends, a few big winners are supposed to pay for everything else. The question is whether you could take those three trades again. Were they your normal setup, held the way your plan says? Good, then protect whatever let you hold them. Or did you forget to place a target and get lucky? Then your year was thinner than it looks.
      </P>

      <H2>3. And my three worst?</H2>
      <P>
        Now the uncomfortable end of the list. In the same imaginary year, the three worst trades were −3R, −2.5R and −2R. With a stop that stays where you put it, each should have cost about 1R. That&apos;s 7.5R lost instead of 3R, so three trades cost an extra 4.5R. A quarter of the year&apos;s profit, gone in three bad afternoons.
      </P>
      <P>
        Sometimes it&apos;s a genuine gap over a weekend and there was little you could do. More often there&apos;s a moved stop behind it, or no stop at all. Read your notes from those days and write down what happened just before. If it was another loss, our piece on <A to="/blog/revenge-trading">revenge trading</A> might feel familiar.
      </P>

      <H2>4. How did I do when I followed my own rules?</H2>
      <P>
        Split the year into two groups: trades where you followed your plan and trades where you didn&apos;t. Compare the average result. This one comparison settles the question most traders argue about all January, which is whether they need a new strategy or just need to stick to the one they have.
      </P>
      <P>
        Be careful how you judge each trade. In 1988, Jonathan Baron and John Hershey showed that people rate the very same decision as smarter when it happens to turn out well. They called it outcome bias, and a 2023 replication found it again. So cover the profit column with your hand, decide whether the trade was by the book, and only then look at what it made.
      </P>
      <P>
        If you never wrote down whether you followed the plan, you&apos;ll have to guess this time. It&apos;s also the first thing to add to <A to="/blog/what-to-track-in-a-trading-journal">your journal</A> next year.
      </P>

      <H2>5. What did trading cost me?</H2>
      <P>
        Spreads, commissions and swaps first. Then the things that never show up on the statement: charting subscriptions, data, courses, signal groups, prop firm challenges. Add it all up and divide by your account size.
      </P>
      <P>
        For example, 120 trades at $4 each comes to $480. Add $30 a month for a charting platform, and it&apos;s $840. On a $7,000 account, that&apos;s a 12% hurdle before you&apos;ve made a cent. People change strategies over less than that.
      </P>

      <H2>6. What did I do in my worst stretch?</H2>
      <P>
        Find the deepest drop from a high point to the low that followed. How deep was it? The deeper you go, the harder the climb back, and it gets harder faster than most people expect.
      </P>
      <Table
        headers={['Drawdown', 'Gain needed to get back']}
        rows={[
          ['10%', { value: '11.1%', color: 'green' }],
          ['20%', { value: '25%', color: 'cyan' }],
          ['30%', { value: '42.9%', color: 'gold' }],
          ['50%', { value: '100%', color: 'red' }],
        ]}
      />
      <P>
        Then look at how you behaved on the way down. Did your size go up or down? Did you trade more often, or take setups you&apos;d normally ignore? Almost everyone has a version of themselves that shows up in a drawdown. It&apos;s better to meet that person now, in December, with no money on the line.
      </P>

      <H2>7. What&apos;s the one thing I&apos;ll change?</H2>
      <P>
        By now you&apos;ll have a list. Cross out everything except the line that cost you the most.
      </P>
      <P>
        There&apos;s a reason to be strict here. Hengchen Dai, Katherine Milkman and Jason Riis studied what they called the fresh start effect. On a website where people make formal commitments to their goals, new commitments were 145% more likely at the start of a year. Gym visits among students rose too, but only by about 12%. January makes us very good at promising and only somewhat better at doing. So promise something small.
      </P>
      <Ul items={[
        <><strong className="text-white">Too vague:</strong> &quot;I&apos;ll be more disciplined.&quot;</>,
        <><strong className="text-white">Too much:</strong> eleven new rules and a 5 a.m. alarm.</>,
        <><strong className="text-white">About right:</strong> &quot;After two losses in a day, I stop until tomorrow.&quot; You can check it every evening with a yes or a no.</>,
      ]} />

      <Callout title="A word about sample size" color="#4FC3F7">
        If you took fewer than about a hundred trades this year, treat the profit numbers as hints. Luck can hide a good strategy or flatter a bad one for longer than you&apos;d think. <A to="/blog/how-many-trades-to-know-strategy-works">Here&apos;s how many trades it takes</A>. Your behavior is another matter: if you moved your stop twelve times out of forty, you don&apos;t need more data.
      </Callout>

      <H2>Two December traps</H2>
      <H3>Trying to rescue the year</H3>
      <P>
        If you&apos;re down 6% with two weeks left, it&apos;s tempting to make it back before the calendar turns. The market has no idea that your year ends on the 31st. Trading also gets thin around the holidays, so spreads can widen and prices can jump around for no good reason. It&apos;s a poor time to push.
      </P>
      <H3>Closing trades because of the date</H3>
      <P>
        When Terrance Odean studied 10,000 brokerage accounts, December stood out. From January to November people held on to their losers and sold their winners. In December it flipped, and they sold losers more readily, largely for tax reasons. Depending on where you live, that can make sense, and a tax professional can tell you. If tax isn&apos;t the reason, the date shouldn&apos;t be either.
      </P>

      <H2>Put it on one page</H2>
      <P>When you&apos;re done, you should be able to fill this in:</P>
      <Ul items={[
        'In 2026 I really made or lost: ____',
        'Without my three best trades: ____',
        'My three worst trades cost me ____ more than planned',
        'Average when I followed my rules: ____R. When I didn\'t: ____R',
        'Total costs: ____, or ____% of my account',
        'Worst drawdown: ____%. What I did during it: ____',
        'My one rule for January: ____',
      ]} />
      <P>
        Keep the page somewhere you&apos;ll find it next December. Whatever the first line says, you&apos;ll go into the new year knowing something most traders never bother to find out. And if the number is worse than you hoped, at least it&apos;s the real one. You can work with that.
      </P>

      <Takeaways items={[
        'Your balance is not your result. Subtract deposits and add back withdrawals.',
        'Check what is left without your three best trades, and what your three worst cost beyond the plan.',
        'Judge each trade before you look at what it made.',
        'Count every cost, including subscriptions and challenge fees.',
        'Pick one rule for January that you can answer with yes or no.',
        'Don\'t try to rescue the year in its last two weeks.',
      ]} />
    </BlogArticleLayout>
  );
}
