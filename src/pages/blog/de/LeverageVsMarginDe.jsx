import BlogArticleLayout, {
  Intro, H2, P, Ul, Callout, Takeaways, Table, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function LeverageVsMarginDe() {
  return (
    <BlogArticleLayout
      slug="leverage-vs-margin"
      lang="de"
      title="Hebel oder Margin: Was ist der Unterschied, und was leert Konten wirklich?"
      metaTitle="Hebel und Margin einfach erklärt, mit echten Zahlen | K.M.F."
      metaDescription="Hebel und Margin sind zwei Seiten derselben Sache, und keine davon bestimmt, wie viel du pro Pip verlierst. Einfach erklärt, mit Rechenbeispielen, Margin Call und den Limits in EU und USA."
      date="7. Dezember 2026"
      dateISO="2026-12-07"
      readTime="6 Min. Lesezeit"
      category="Risikomanagement"
      categoryColor="#00C853"
      relatedArticles={[
        { slug: 'position-sizing-guide', title: 'Positionsgrößen-Leitfaden: Wie viel solltest du traden?', category: 'Risk Management' },
        { slug: '1-percent-risk-rule', title: 'Die 1-%-Risikoregel: Die Trading-Regel, die professionelle Trader am Leben hält', category: 'Risk Management' },
        { slug: 'is-100-enough-to-start-forex', title: 'Reichen 100 $, um Forex zu traden? Die brutale Wahrheit', category: 'Risk Management' },
      ]}
      faqItems={[
        { question: 'Was ist der Unterschied zwischen Hebel und Margin?', answer: 'Die Margin ist das Geld, das dein Broker blockiert, um eine Position offen zu halten. Der Hebel gibt an, wie viel größer die Position im Vergleich dazu ist. Bei einem Hebel von 30:1 beträgt die Margin ein Dreißigstel der Position, also rund 3,33 %.' },
        { question: 'Bedeutet ein höherer Hebel mehr Risiko?', answer: 'Nicht von allein. Bei gleicher Positionsgröße sind Gewinn und Verlust pro Pip bei 30:1 und 500:1 identisch. Gefährlich wird ein hoher Hebel, weil er viel größere Positionen erlaubt und viele das auch ausnutzen.' },
        { question: 'Was ist ein Margin Call?', answer: 'Eine Warnung, dass deine Equity auf eine vom Broker festgelegte Schwelle gefallen ist, oft 100 % der genutzten Margin. Fällt sie weiter bis zum Stop-out-Level, beginnt der Broker, deine Positionen zu schließen. Die genauen Schwellen sind von Broker zu Broker verschieden.' },
        { question: 'Wie hoch ist der maximale Hebel in der EU und den USA?', answer: 'Für Privatanleger in der EU 30:1 bei Hauptwährungspaaren und weniger bei allem anderen, bis hinunter zu 2:1 bei Krypto-CFDs. In den USA ist Forex für Privatanleger auf 50:1 bei Hauptpaaren und 20:1 bei anderen Paaren begrenzt.' },
        { question: 'Kann ich mehr verlieren, als ich eingezahlt habe?', answer: 'Das hängt davon ab, wo dein Konto reguliert ist. Privatkunden mit CFDs haben in der EU einen Negativsaldoschutz und können nicht mehr verlieren, als auf ihrem CFD-Konto liegt. Anderswo fehlt dieser Schutz womöglich, und eine plötzliche Kurslücke kann zu Schulden führen.' },
      ]}
    >
      <Intro>
        Zwei Freunde kaufen in derselben Sekunde gleich viel EUR/USD. Der eine hat einen Hebel von 30:1, der andere von 500:1. Der Kurs fällt um 50 Pips. Wer verliert mehr? Falls du auf den zweiten tippst: Das denken viele, und es stimmt nicht. Beide verlieren genau gleich viel. Wenn du verstehst, warum, hast du Hebel und Margin verstanden, und auch, was Konten wirklich leert.
      </Intro>

      <StatsStrip items={[
        { value: 30, suffix: ':1', label: <>maximaler Hebel auf Hauptpaare<br />für Privatanleger in der EU</> },
        { value: 40, suffix: ' %', label: <>weniger Verluste bei Tradern mit hohem<br />Hebel nach dem US-Limit (Heimer & Simsek)</> },
        { value: 74, suffix: '–89 %', label: <>der privaten CFD-Konten<br />verloren Geld (ESMA, 2018)</> },
      ]} />

      <H2>Die kurze Antwort</H2>
      <P>
        <strong className="text-white">Margin</strong> ist das Geld, das dein Broker auf deinem Konto blockiert, um einen Trade offen zu halten. Sie ist keine Gebühr. Beim Schließen bekommst du sie zurück, abzüglich dessen, was du verloren hast.
      </P>
      <P>
        <strong className="text-white">Der Hebel</strong> sagt, wie groß der Trade im Vergleich zu diesem Geld ist. Wenn du mit 1.000 $ Margin eine Position von 30.000 $ halten kannst, ist das ein Hebel von 30:1.
      </P>
      <P>
        Es ist also dasselbe, von zwei Seiten betrachtet. 30:1 bedeutet 3,33 % Margin, 50:1 bedeutet 2 %, 100:1 bedeutet 1 %. Teil 1 durch den Hebel, und du hast die Margin.
      </P>

      <H2>Derselbe Trade bei vier Brokern</H2>
      <P>
        Nehmen wir ein Standardlot EUR/USD bei 1,1000. Das sind 100.000 Euro, die Position ist also 110.000 $ wert. Wir eröffnen sie bei vier Brokern mit unterschiedlichem Hebel.
      </P>
      <Table
        headers={['Hebel', 'Nötige Margin', 'Verlust pro Pip', 'Verlust nach 50 Pips']}
        rows={[
          ['30:1', { value: '3.667 $', color: 'cyan' }, '10 $', { value: '−500 $', color: 'red' }],
          ['50:1', { value: '2.200 $', color: 'cyan' }, '10 $', { value: '−500 $', color: 'red' }],
          ['100:1', { value: '1.100 $', color: 'cyan' }, '10 $', { value: '−500 $', color: 'red' }],
          ['500:1', { value: '220 $', color: 'cyan' }, '10 $', { value: '−500 $', color: 'red' }],
        ]}
      />
      <P>
        Schau dir die letzten beiden Spalten an: Da ändert sich nichts. Der Hebel hat nur beeinflusst, wie viel Geld blockiert wird. Was du pro Pip verlierst, hängt von der Positionsgröße ab.
      </P>

      <H2>Warum hat der Hebel dann so einen schlechten Ruf?</H2>
      <P>
        Wegen dem, was Leute damit machen. Sieh dir die Tabelle noch mal an. Bei 30:1 brauchst du 3.667 $ für diesen Trade, mit 1.000 $ geht es schlicht nicht. Bei 500:1 reichen 220 $, und die Plattform lässt es zu. Ein Standardlot auf einem 1.000-$-Konto verliert mit jedem Pip 1 %. EUR/USD kann bis zum Mittag locker 50 Pips laufen, und das wäre das halbe Konto.
      </P>
      <P>
        Dazu gibt es gute Belege. 2010 begrenzten die US-Behörden den Hebel im privaten Forexhandel. Die Ökonomen Rawley Heimer und Alp Simsek verglichen, was davor und danach geschah. Das Handelsvolumen sank um 23 %, und die Verluste der Trader, die mit hohem Hebel gehandelt hatten, gingen um 40 % zurück.
      </P>
      <P>
        Es wäre also zu einfach zu sagen, der Hebel sei harmlos und nur die Größe zähle. Auf dem Papier stimmt das. In der Praxis bestimmt der Hebel, wie groß ein Fehler sein darf, und viele von uns schöpfen das voll aus.
      </P>

      <H2>Die Zahl, auf die es ankommt: dein tatsächlicher Hebel</H2>
      <P>
        Vergiss, womit dein Broker wirbt. Entscheidend ist, wie viel du gerade nutzt:
      </P>
      <Callout title="Tatsächlicher Hebel" color="#00C853">
        Der Gesamtwert deiner offenen Positionen, geteilt durch die Equity auf deinem Konto.
      </Callout>
      <P>So sieht das bei einem Konto mit 5.000 $ und EUR/USD bei 1,1000 aus:</P>
      <Table
        headers={['Position', 'Wert', 'Tatsächlicher Hebel', 'Wenn der Kurs 1 % gegen dich läuft']}
        rows={[
          ['0,10 Lots', '11.000 $', { value: '2,2×', color: 'green' }, { value: '−2,2 % des Kontos', color: 'green' }],
          ['0,20 Lots', '22.000 $', { value: '4,4×', color: 'green' }, { value: '−4,4 %', color: 'cyan' }],
          ['0,50 Lots', '55.000 $', { value: '11×', color: 'gold' }, { value: '−11 %', color: 'gold' }],
          ['1 Lot', '110.000 $', { value: '22×', color: 'red' }, { value: '−22 %', color: 'red' }],
        ]}
      />
      <P>
        Auf einem Konto mit 30:1 ist jede dieser Zeilen erlaubt. Die erste ist ein ganz normaler Trade. Bei der letzten genügt eine Bewegung von 1 %, wie sie Hauptpaare in ein, zwei Tagen schaffen, und mehr als ein Fünftel deines Geldes ist weg. Für deinen Broker ist beides in Ordnung.
      </P>

      <H2>Was ein Margin Call eigentlich ist</H2>
      <P>
        Dein Broker behält ein Verhältnis im Auge, das <strong className="text-white">Margin-Level</strong>: deine Equity geteilt durch die genutzte Margin. Bei 1.000 $ Equity und 550 $ blockierter Margin liegt es bei 182 %.
      </P>
      <P>
        Läuft ein Trade gegen dich, sinkt die Equity und damit auch das Margin-Level. Viele Broker warnen dich bei 100 %. Das ist der Margin Call. Fällt es weiter bis zum <strong className="text-white">Stop-out-Level</strong>, schließen sie deine Trades, ohne zu fragen. Bei privaten CFD-Konten in der EU muss das bei 50 % passieren. Anderswo hängt es vom Broker ab, also schau nach, bevor du es wissen musst.
      </P>
      <P>
        Begleiten wir das 1.000-$-Konto. Es kauft ein halbes Lot EUR/USD bei 100:1, verliert also 5 $ pro Pip und hat 550 $ blockiert. Der Stop-out kommt bei 50 % dieser Margin, wenn die Equity auf 275 $ gefallen ist. Das sind 725 $ Verlust oder 145 Pips. Einmal die falsche Richtung erwischt, und 73 % des Kontos sind weg.
      </P>
      <P>
        Der Stop-out schützt den Broker weit mehr als dich. Wenn er es ist, der deinen Trade schließt, war deine Position zu groß, oder der Stop hat gefehlt, oder beides.
      </P>

      <H2>Was leert Konten dann wirklich?</H2>
      <P>
        Eine Positionsgröße, die nichts mit deinem Stop zu tun hat. Die Lösung: Rechne rückwärts und lass den Verlust, den du verkraftest, über die Größe entscheiden.
      </P>
      <Ul items={[
        <><strong className="text-white">Leg fest, was du verlieren darfst.</strong> Bei 5.000 $ sind <A to="/blog/de/1-percent-risk-rule">1 %</A> genau 50 $.</>,
        <><strong className="text-white">Such auf dem Chart den Platz für deinen Stop.</strong> Sagen wir, er gehört 25 Pips entfernt.</>,
        <><strong className="text-white">Teile.</strong> 50 $ durch 25 Pips sind 2 $ pro Pip, bei EUR/USD also 0,20 Lots.</>,
        <><strong className="text-white">Erst jetzt kommt die Margin.</strong> Bei 30:1 braucht der Trade rund 733 $, bei 100:1 sind es 220 $. Leisten kannst du ihn dir so oder so, und du riskierst so oder so 50 $.</>,
      ]} />
      <P>
        Hast du gemerkt, wann der Hebel ins Spiel kam? Ganz am Schluss, als kurze Prüfung, ob der Trade ins Konto passt. Unser <A to="/tools/lot-size-calculator">Lotgrößen-Rechner</A> nimmt dir diese Schritte ab, kostenlos.
      </P>

      <H2>Wenn der Stop dich nicht rettet</H2>
      <P>
        Eine ehrliche Warnung: Ein Stop-Loss ist ein Auftrag zum Aussteigen, aber der Markt garantiert dir keinen Preis. Springt er über deinen Stop hinweg, bekommst du den nächsten verfügbaren Kurs.
      </P>
      <P>
        Am 15. Januar 2015 hörte die Schweizerische Nationalbank ohne Vorwarnung auf, den Franken bei 1,20 pro Euro zu halten. Der Kurs stürzte so schnell ab, dass viele Stops weit entfernt von ihrem Niveau ausgeführt wurden. Die Kunden eines großen Brokers, FXCM, schuldeten ihm plötzlich zusammen rund 225 Millionen Dollar. In einigen Ländern erließ der Broker später etwa 90 % dieser Kunden die Schulden, aber an dem Tag wusste das niemand.
      </P>
      <P>
        Solche Tage sind selten. Sie sind aber der Grund, den tatsächlichen Hebel auch bei einem engen Stop niedrig zu halten. Mit 10 Pips Stop wirkt eine riesige Position sicher, bis es 10 Pips weiter plötzlich keinen Kurs mehr gibt. Dasselbe gilt, wenn du <A to="/blog/de/weekend-gap-risk">Trades übers Wochenende hältst</A>.
      </P>

      <H2>Wie viel Hebel erlaubt ist</H2>
      <P>Das sind die Obergrenzen für Privatanleger in der EU und den USA.</P>
      <Table
        headers={['Markt', 'EU, privat', 'USA, Forex privat']}
        rows={[
          ['Hauptwährungspaare', { value: '30:1', color: 'cyan' }, { value: '50:1', color: 'cyan' }],
          ['Andere Währungspaare', '20:1', '20:1'],
          ['Gold und große Indizes', '20:1', 'Andere Regeln'],
          ['Andere Rohstoffe und Indizes', '10:1', 'Andere Regeln'],
          ['Einzelaktien', '5:1', 'Andere Regeln'],
          ['Krypto', { value: '2:1', color: 'gold' }, 'Andere Regeln'],
        ]}
      />
      <P>
        Die EU-Werte gelten für CFDs. Privatkunden in der EU haben außerdem einen Negativsaldoschutz, können also nicht mehr verlieren, als auf ihrem CFD-Konto liegt. Wenn dir ein Broker 500:1 oder 1000:1 anbietet, frag nach, in welchem Land er reguliert ist und ob dieser Schutz auch dort gilt.
      </P>

      <H2>Also hoch oder niedrig?</H2>
      <P>
        Wenn du jede Position nach deinem Stop berechnest und nie schummelst, ist es fast egal. Ein höherer Hebel lässt dir nur mehr Geld frei. Wenn du neu bist oder weißt, dass du an schlechten Tagen größer klickst, nimm den niedrigsten, den dein Broker anbietet. Bei normalen Trades verlierst du dadurch nichts, und an deinem schlimmsten Tag sagt die Plattform für dich Nein.
      </P>
      <P>
        Klingt nach einer Anfängerregel. Ist es aber nicht. Erfahrung schützt nicht vor schlechten Tagen, und eine Grenze, die du in Ruhe gesetzt hast, hält auch dann, wenn du nicht mehr ruhig bist.
      </P>

      <Takeaways title="Das Wichtigste" items={[
        'Margin ist das blockierte Geld. Der Hebel sagt, wie groß die Position im Vergleich dazu ist.',
        'Bei gleicher Positionsgröße verlierst du pro Pip gleich viel, egal mit welchem Hebel.',
        'Ein hoher Hebel schadet, weil er zu große Positionen erlaubt. Nach dem US-Limit von 2010 sanken die Verluste der Trader mit hohem Hebel um 40 %.',
        'Achte auf deinen tatsächlichen Hebel: Gesamtwert der Positionen geteilt durch Equity.',
        'Wähl die Größe nach deinem Stop und dem Verlust, den du akzeptierst. Die Margin prüfst du zuletzt.',
        'Stops können schlechter ausgeführt werden, also halte den tatsächlichen Hebel auch bei engem Stop niedrig.',
      ]} />
    </BlogArticleLayout>
  );
}
