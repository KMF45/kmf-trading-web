import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, Divider, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

export default function HowManyTradesToKnowDe() {
  return (
    <BlogArticleLayout
      slug="how-many-trades-to-know-strategy-works"
      lang="de"
      title="Wie viele Trades brauchst du, um zu wissen, ob deine Strategie funktioniert?"
      metaTitle="Wie viele Trades, bis du weißt, ob eine Strategie funktioniert? | K.M.F."
      metaDescription="Die Antwort ist nicht 30. Sie hängt von der Größe deines Edge und dem Rauschen drumherum ab — und eine wirklich profitable Strategie liegt nach 30 Trades in etwa 18 % der Fälle noch im Minus. Die Mathematik und was du lange vor einem aussagekräftigen P/L beurteilen kannst."
      date="1. September 2026"
      dateISO="2026-09-01"
      readTime="11 Min. Lesezeit"
      category="Statistik"
      categoryColor="#4FC3F7"
      relatedArticles={[
        { slug: 'trading-expectancy-explained', title: 'Trading Expectancy Explained: The Formula That Tells If Your Strategy Works', category: 'Statistics' },
        { slug: 'profit-factor-vs-win-rate', title: 'Profit Factor vs Win Rate: Which Metric Actually Predicts Trading Success?', category: 'Statistics' },
        { slug: 'how-to-recover-from-losing-streak', title: 'How to Recover from a Losing Streak Without Blowing Your Account', category: 'Psychology' },
      ]}
      faqItems={[
        { question: 'Wie viele Trades brauche ich, um zu wissen, ob meine Strategie funktioniert?', answer: 'Es gibt keine einzelne Zahl, weil die Antwort davon abhängt, wie groß dein Edge ist und wie stark deine Ergebnisse streuen. Eine nützliche Näherung ist n = (2 × Standardabweichung / Expectancy) zum Quadrat, beides in R gemessen. Für ein typisches System mit 40 % Win Rate, 1:2 Chance-Risiko-Verhältnis und einem Edge von +0,20R pro Trade ergibt das rund 216 Trades, bis der P/L allein aussagekräftig ist. Ein kleinerer Edge braucht deutlich mehr: Bei +0,10R pro Trade sind es fast 400.' },
        { question: 'Kann ich eine Strategie nach 20 oder 30 Trades beurteilen?', answer: 'Du kannst deine Ausführung beurteilen, nicht deinen Edge. Zwanzig Trades reichen, um die Planeinhaltung zu messen, zu prüfen, ob deine Einstiege deinen schriftlichen Kriterien entsprechen, ob deine Verluste bei etwa −1R gedeckelt sind und ob Spread und Kommission einen großen Teil deines erwarteten Gewinns auffressen. Für Schlüsse aus dem Gewinn oder Verlust selbst reichen sie bei Weitem nicht.' },
        { question: 'Warum liegt meine profitable Strategie nach 30 Trades noch im Minus?', answer: 'Weil das normal ist. In der Simulation liegt eine Strategie mit echtem Edge von +0,20R pro Trade nach 30 Trades in etwa 18 % der Durchläufe noch im Minus, nach 100 Trades in etwa 9 %. Bei Trade 30 im Minus zu sein, beweist fast nichts. Die meisten Trader geben Systeme genau in diesem Fenster auf.' },
        { question: 'Zählen Backtest-Trades zur Stichprobe?', answer: 'Sie zählen zur Validierung der Idee, nicht zur Validierung deines Tradings dieser Idee. Ein Backtest misst die Strategie bei perfekter Ausführung, ohne Zögern, ohne ausgelassene Signale und oft mit optimistischen Fills. Deine Live-Stichprobe misst die Strategie plus dich. Beides ist nützlich, aber nur die Live-Stichprobe sagt dir, was dein Konto tatsächlich tun wird.' },
      ]}
      howToSteps={[
        { name: 'Friere die Regeln ein und versioniere sie', text: 'Schreib Einstiegs-, Ausstiegs- und Risikoregeln vollständig auf, bevor der Test beginnt. Gib ihnen eine Versionsnummer. Jede Änderung an irgendeiner Regel erzeugt Version 2 und setzt den Trade-Zähler auf null zurück.' },
        { name: 'Berechne deine Zielstichprobe, bevor du anfängst', text: 'Nimm Expectancy und Standardabweichung in R aus deinem Backtest und berechne n = (2 × SD / Expectancy) zum Quadrat. Ohne Backtest nimm 150 bis 250 Trades als Arbeitsziel für ein System um 1:2.' },
        { name: 'Dimensioniere den Test so, dass er dich nicht ruinieren kann', text: 'Riskiere während der Evaluation die Hälfte deiner normalen Größe. Ein Test, der das Konto sprengen kann, bevor die Stichprobe vollständig ist, ist kein Test — er ist eine Wette mit Formularen.' },
        { name: 'Mach bei 20 bis 30 Trades einen Prozess-Checkpoint', text: 'Beurteile an diesem Punkt Planeinhaltung, Übereinstimmung mit den Einstiegskriterien, durchschnittliche Verlustgröße und gesamte Handelskosten. Beurteile nicht den P/L. Dieser Checkpoint fängt die Fehler ab, die keine größere Stichprobe beheben kann.' },
        { name: 'Bewerte den Edge erst bei deiner Zielstichprobe', text: 'Wenn die Stichprobe vollständig ist, berechne Expectancy und Profit Factor über den gesamten Satz und entscheide: behalten, eine Variable anpassen oder verwerfen. Eine Variable anzupassen setzt den Zähler zurück, also ändere bewusst.' },
      ]}
    >
      <Intro>
        Du bist 23 Trades in eine neue Strategie hinein und liegst im Minus. Zwei Dinge können wahr sein. Die Strategie hat keinen Edge, und du siehst ihr dabei zu, wie sie das beweist. Oder die Strategie ist eines der besten Systeme, die du je traden wirst, und du steckst in einer ganz gewöhnlichen schwachen Phase. Bei 23 Trades sehen diese beiden Möglichkeiten identisch aus — nicht ähnlich, identisch —, und kein noch so langes Chartstudium wird sie trennen. Das ist kein Motivationsappell zur Geduld. Das ist Arithmetik, und die Arithmetik liefert eine konkrete Zahl. Diese Zahl ist fast nie 30, sie ist für jede Strategie anders, und für die meisten Retail-Systeme ist sie deutlich größer als die gesamte Zeit, die die meisten Trader einer Methode geben, bevor sie sie ersetzen.
      </Intro>

      <StatsStrip items={[
        { value: 216, decimals: 0, label: <>Trades, bis der P/L allein einen<br />echten Edge von +0,20R bestätigt</> },
        { value: 18, decimals: 0, suffix: ' %', label: <>der Fälle, in denen eine profitable Strategie<br />nach 30 Trades noch verliert</> },
        { value: 9, decimals: 0, suffix: ' %', label: <>der Fälle, in denen sie<br />nach 100 Trades noch verliert</> },
      ]} />

      <H2>Woher die „30 Trades“ kommen — und warum sie diese Frage nicht beantworten</H2>
      <P>
        Die 30-Trades-Regel gibt es wirklich, aber sie beantwortet eine andere Frage. Sie stammt aus einer Lehrbuchkonvention rund um den zentralen Grenzwertsatz: Ab etwa 30 Beobachtungen verhält sich die Verteilung des Stichprobenmittels annähernd wie eine Normalverteilung, was dir erlaubt, bestimmte statistische Werkzeuge zu verwenden. Es ist eine Schwelle dafür, <em>welche Mathematik du verwenden darfst</em>. Es war nie eine Schwelle dafür, <em>wann ein kleiner Edge durch das Rauschen sichtbar wird</em>.
      </P>
      <P>
        Das sind grundverschiedene Probleme. Einen großen Effekt in einem ruhigen Datensatz zu erkennen, braucht sehr wenige Beobachtungen. Einen kleinen Effekt in einem extrem verrauschten zu erkennen, kann Tausende brauchen. Trading ist der zweite Fall. Dein durchschnittlicher Trade ist vielleicht ein Fünftel deiner Risikoeinheit wert, während einzelne Ergebnisse zwischen −1R und +3R schwanken. Das Signal ist klein, das Rauschen drumherum etwa siebenmal größer. Dreißig Beobachtungen davon sind keine Stichprobe. Sie sind eine Anekdote mit Tabellenkalkulation.
      </P>

      <H2>Wovon die echte Antwort abhängt</H2>
      <P>
        Zwei Zahlen bestimmen, wie lange der Test laufen muss — und keine davon ist deine Win Rate.
      </P>
      <Ul items={[
        'Dein Edge: Expectancy pro Trade, gemessen in R. Wie viel der durchschnittliche Trade als Vielfaches deines riskierten Betrags wert ist. Das ist das Signal.',
        'Deine Streuung: die Standardabweichung deiner Ergebnisse in R. Wie weit einzelne Trades um diesen Durchschnitt streuen. Das ist das Rauschen.',
      ]} />
      <P>
        Die ungefähr benötigte Stichprobengröße ist das Quadrat des Verhältnisses zwischen beiden, verdoppelt:
      </P>
      <Callout title="Die Formel" color="#4FC3F7">
        <strong>n ≈ (2 × SD ÷ E)²</strong> &nbsp;— wobei E deine Expectancy pro Trade in R ist und SD die Standardabweichung deiner Trade-Ergebnisse in R. Zwei Standardfehler sind die übliche grobe Näherung für „wahrscheinlich kein Glück“. Halbiere deinen Edge, und die nötige Stichprobe vervierfacht sich.
      </Callout>
      <P>
        Beim letzten Satz lohnt es sich, kurz innezuhalten. Der Zusammenhang ist quadratisch, nicht linear. Ein Trader mit dünnem Edge braucht nicht etwas mehr Belege als einer mit starkem Edge — er braucht dramatisch mehr. Und dünne Edges haben genau die meisten Retail-Strategien, nachdem Spread, Kommission und Slippage abgezogen sind. Wenn du deine <Link to="/blog/de/trading-expectancy-explained" className="text-kmf-accent hover:underline">Expectancy</Link> nie berechnet hast, kannst du nicht wissen, in welcher Kategorie du bist — und damit auch nicht, wie lange du warten musst.
      </P>
      <P>
        Ein Vorbehalt, klar ausgesprochen: Diese Formel setzt voraus, dass deine Trades unabhängig sind und die Marktbedingungen über die Stichprobe vergleichbar bleiben. Beides stimmt nicht perfekt. Beide Annahmen sind großzügig zu dir — die tatsächliche Anforderung ist also meist höher, nicht niedriger.
      </P>

      <H2>Drei Strategien, drei sehr unterschiedliche Antworten</H2>
      <P>
        Hier sind drei Systeme, alle wirklich profitabel, alle plausibel. Die einzigen Unterschiede sind die Form des Edge und wie stark die Ergebnisse streuen.
      </P>

      <Table
        headers={['Strategieprofil', 'Edge pro Trade', 'Streuung (SD)', 'Benötigte Trades', 'Urteil']}
        rows={[
          ['33 % Win Rate, 1:3 CRV', { value: '+0,32R', color: 'green' }, '1,88R', { value: '139', color: 'cyan' }, { value: 'In Monaten belegbar', color: 'green' }],
          ['40 % Win Rate, 1:2 CRV', { value: '+0,20R', color: 'green' }, '1,47R', { value: '216', color: 'gold' }, { value: 'In etwa einem Jahr belegbar', color: 'gold' }],
          ['55 % Win Rate, 1:1 CRV', { value: '+0,10R', color: 'green' }, '0,99R', { value: '396', color: 'red' }, { value: 'Die meisten geben vorher auf', color: 'red' }],
        ]}
      />

      <P>
        Alle drei verdienen Geld. Alle drei sind es wert, getradet zu werden. Aber das dritte — das System mit hoher Win Rate, das sich im Alltag am beruhigendsten anfühlt, weil du öfter gewinnst als verlierst — braucht fast dreimal so viele Belege wie das erste, bevor sein P/L irgendetwas beweist. Trader bevorzugen systematisch die Strategie, die am schwersten zu validieren ist, weil sich eine Win Rate von 55 % jede Woche wie eine Bestätigung anfühlt und eine von 33 % jede Woche wie ein Scheitern. Siehe <Link to="/blog/de/profit-factor-vs-win-rate" className="text-kmf-accent hover:underline">Profit Factor vs. Win Rate</Link>, um zu verstehen, warum die bequeme Kennzahl die irreführende ist.
      </P>

      <Divider />

      <H2>Eine Gewinnerstrategie, die kaputt aussieht</H2>
      <P>
        Die Formel sagt dir, wann der P/L aussagekräftig wird. Sie sagt dir nicht, wie der P/L auf dem Weg dorthin aussieht. Genau dieser Teil zerstört tatsächlich Konten, also lohnt es sich, ihn zu simulieren statt anzunehmen.
      </P>
      <P>
        Die Tabelle unten stammt aus einer Monte-Carlo-Simulation: 300.000 Durchläufe pro Zelle, jeder zieht Ergebnisse aus der eigenen Verteilung der Strategie. Sie beantwortet eine einzige Frage — wie oft zeigt ein wirklich profitables System nach n Trades noch einen Verlust?
      </P>

      <Table
        headers={['Abgeschlossene Trades', 'Edge +0,32R', 'Edge +0,20R', 'Edge +0,10R']}
        rows={[
          ['20 Trades', { value: '16 % noch im Minus', color: 'red' }, { value: '25 % noch im Minus', color: 'red' }, { value: '25 % noch im Minus', color: 'red' }],
          ['50 Trades', { value: '11 % noch im Minus', color: 'gold' }, { value: '16 % noch im Minus', color: 'red' }, { value: '20 % noch im Minus', color: 'red' }],
          ['100 Trades', { value: '3 % noch im Minus', color: 'green' }, { value: '9 % noch im Minus', color: 'gold' }, { value: '14 % noch im Minus', color: 'red' }],
          ['200 Trades', { value: '0,6 % noch im Minus', color: 'green' }, { value: '2,5 % noch im Minus', color: 'green' }, { value: '7 % noch im Minus', color: 'gold' }],
          ['300 Trades', { value: '0,1 % noch im Minus', color: 'green' }, { value: '0,7 % noch im Minus', color: 'green' }, { value: '4 % noch im Minus', color: 'green' }],
        ]}
      />

      <P>
        Lies die erste Zeile. Jeder vierte Trader mit einem wirklich profitablen System liegt bei Trade 20 im Minus. Diese Trader haben kein Pech in irgendeinem exotischen Sinn — sie sind der gewöhnliche Rand eines normalen Ergebnisses. Sie werden schließen, dass die Strategie nicht funktioniert. Sie werden sich irren, und es gab zu diesem Zeitpunkt keine Information, die ihnen das hätte sagen können.
      </P>
      <P>
        Jetzt dieselbe Logik rückwärts, denn sie ist symmetrisch, und diese Hälfte mag niemand. Ein System, das im selben Tempo <em>verliert</em> — Expectancy von −0,19R pro Trade —, beendet seine ersten 20 Trades in etwa 28 % der Fälle im Plus. So finanzieren Trader am Ende eine Methode ohne jeden Edge: Sie haben kurz getestet, es war grün, und das Grün war Rauschen. Kleine Stichproben bestätigen gute Strategien nicht nur nicht. Sie befördern aktiv schlechte.
      </P>

      <Callout title="Das Fenster, in dem Trader aufgeben" color="#FF5252">
        Zwischen Trade 15 und Trade 40 liegt eine Zone, in der eine profitable Strategie eine sehr reale Chance hat, wie ein Misserfolg auszusehen, und eine verlierende Strategie eine sehr reale Chance, wie ein Gewinner auszusehen. Fast jeder Strategiewechsel im Retail-Trading passiert in diesem Fenster — die Entscheidung fällt also genau dort, wo die Daten sie am wenigsten tragen können.
      </Callout>

      <H2>Was dir 20 Trades tatsächlich sagen können</H2>
      <P>
        Nichts davon heißt, dass die ersten 20 Trades verschwendet sind. Es heißt, dass sie eine andere Frage beantworten. Dein P/L braucht 200 Trades. Deine <em>Ausführung</em> braucht etwa 20 — und an der Ausführung sterben die meisten Strategien tatsächlich.
      </P>
      <Ul items={[
        'Planeinhaltung. Welcher Anteil der 20 folgte exakt deinen schriftlichen Regeln? Liegt er unter 80 %, hast du nicht deine Strategie getestet, sondern eine improvisierte Variante davon — und das Ergebnis ist bedeutungslos, egal wie groß die Stichprobe ist.',
        'Abdrift der Einstiegskriterien. Entsprechen deine protokollierten Einstiege noch den Kriterien, die du aufgeschrieben hast, oder nimmst du inzwischen Setups, die „nah genug“ sind? Das zeigt sich in 20 Trades völlig klar.',
        'Verlustdisziplin. Sind deine Verluste bei etwa −1R gedeckelt, oder liegen einige bei −1,6R, weil du einen Stop erweitert hast? Ein einziger ungeplanter Verlust kann den Edge von fünfzehn gut ausgeführten Trades auslöschen.',
        'Kostenlast. Addiere Spread, Kommission und Slippage über die 20 Trades und drücke sie in R aus. Wenn dein erwarteter Edge +0,15R beträgt und deine Kosten 0,10R pro Trade, hat die Version, die du tradest, fast keinen Edge — auch wenn die Backtest-Version einen hat.',
        'Alltagstauglichkeit. Hast du die Signale tatsächlich genommen, oder hast du ein Drittel verpasst, weil sie kamen, während du arbeitest? Keine Stichprobengröße repariert eine Strategie, bei der du nicht anwesend sein kannst.',
      ]} />
      <P>
        Jeder Punkt dieser Liste lässt sich nach zwei oder drei Wochen aus einem Journal messen. Keiner verlangt, dass du schon weißt, ob die Strategie profitabel ist. Und deshalb ist die Lücke zwischen Backtest und Live-Ergebnissen — ausführlich behandelt in unserem Artikel über den <Link to="/blog/de/execution-gap-backtest-vs-live-trading" className="text-kmf-accent hover:underline">Execution Gap</Link> — meist lange vor dem Edge sichtbar.
      </P>

      <H2>Drei legitime Gründe, eine Strategie früh zu beenden</H2>
      <P>
        Auf die volle Stichprobe zu warten ist der Standard, keine Religion. Es gibt genau drei Bedingungen, die einen Abbruch vor dem Ende der Stichprobe rechtfertigen — und keine davon lautet „sie hat Geld verloren“.
      </P>
      <H3>1. Du kannst sie in deinem echten Leben nicht ausführen</H3>
      <P>
        Die Signale kommen während deiner Arbeitszeit. Das System braucht vier Bildschirme, und du hast ein Handy. Positionen über Nacht halten dich wach, und du schließt sie früh, um schlafen zu können. Das ist kein Versagen der Strategie und auch nicht mit Disziplin zu beheben — es ist ein Missverhältnis zwischen der Methode und dem Leben, das du tatsächlich hast. Beende sie bei Trade 10 und verliere nichts.
      </P>
      <H3>2. Die Kosten fressen den Edge</H3>
      <P>
        Wenn deine gemessenen Handelskosten einen großen Teil deines erwarteten Edge pro Trade ausmachen, ist die Live-Version des Systems ein anderes System als die getestete. Das ist Arithmetik und wird mit mehr Trades nicht besser. Wechsle entweder auf ein günstigeres Instrument, nimm weniger und größere Setups oder lass die Methode fallen. Unsere Analyse <Link to="/blog/de/market-order-vs-limit-order" className="text-kmf-accent hover:underline">Market Order vs. Limit Order</Link> behandelt den größten rückholbaren Teil dieser Kosten.
      </P>
      <H3>3. Deine Planeinhaltung ist zu niedrig, um überhaupt etwas zu messen</H3>
      <P>
        Unter etwa 80 % Planeinhaltung ist die Stichprobe kein Test deiner Strategie. Sie ist ein Test einer Mischung aus deiner Strategie und deinen Impulsen, und du kannst über keines von beiden Schlüsse daraus ziehen. Die Lösung ist keine neue Strategie — eine neue Strategie wird genauso schlecht ausgeführt. Die Lösung steht in <Link to="/blog/de/why-traders-break-their-rules" className="text-kmf-accent hover:underline">warum du deine eigenen Regeln brichst</Link>.
      </P>

      <Divider />

      <H2>Du hast keine 500 Trades. Du hast 25 Stichproben von 20 Strategien.</H2>
      <P>
        Hier ist der Grund, warum die meisten Trader diese Frage nie lösen — und er hat nichts mit Statistik zu tun.
      </P>
      <P>
        Ein Trader mit drei Jahren und 800 protokollierten Trades klingt nach jemandem mit reichlich Daten. Dann schaust du ins Journal: sechs Wochen ein Breakout-System, zwei Monate eine ICT-angehauchte Variante, eine Pullback-Methode an gleitenden Durchschnitten bis zu zwei schlechten Wochen, dann ein Supply-and-Demand-Ansatz, dann zurück zum Breakout mit neuem Filter. Achthundert Trades, fünfundzwanzig verschiedene Systeme, keine Stichprobe länger als 40. In diesem Journal gibt es nichts, woraus sich ein Schluss ziehen ließe — kein einziges System darin hat je genug Trades bekommen, um irgendetwas zu beweisen oder zu widerlegen.
      </P>
      <P>
        Unterdessen weiß ein Trader, der ein einziges unverändertes System über 400 Trades laufen ließ, mit vernünftiger Sicherheit, ob es funktioniert. Vielleicht hat er herausgefunden, dass es nicht funktioniert — was selbst eine endgültige, wertvolle Antwort ist, die der erste Trader über nichts je bekommen wird.
      </P>
      <P>
        Schlimmer noch: Der Zeitpunkt der Wechsel ist nicht zufällig. Trader geben eine Methode während ihres Drawdowns auf, der per Definition ihre schlechteste Phase ist. Das heißt, du steigst systematisch an jedem System an dessen Tiefpunkt aus und übernimmst das nächste, nachdem du dessen gute Phase gesehen hast. Wiederholt verwandelt das eine Reihe tragfähiger Edges in einen garantierten Verlust. Wenn dir dieses Muster bekannt vorkommt, findest du die Schritte zum Durchbrechen in <Link to="/blog/de/how-to-recover-from-losing-streak" className="text-kmf-accent hover:underline">Erholung nach einer Verlustserie</Link>.
      </P>

      <Callout title="Versioniere deine Strategie, nicht nur deine Trades" color="#4FC3F7">
        Ein Journal sammelt nur dann Belege, wenn das Strategie-Label konstant bleibt. Versieh jeden Trade mit Strategiename und Versionsnummer, und behandle jede Regeländerung als neue Version mit frischem Zähler. K.M.F. Trading Journal erfasst R-Vielfache, Planeinhaltung und Statistiken pro Strategie, sodass sich die Stichprobe beim Traden von selbst aufbaut, statt hinterher aus dem Gedächtnis rekonstruiert zu werden.
      </Callout>

      <H2>Wie du den Test richtig durchführst</H2>
      <P>
        Das Ganze reduziert sich auf fünf Entscheidungen, von denen vier vor dem ersten Trade fallen.
      </P>
      <Ul items={[
        'Friere die Regeln schriftlich ein und gib ihnen eine Versionsnummer. Jede Änderung an irgendeiner Regel erzeugt Version 2 und setzt den Zähler auf null. Das ist die Regel, die die meiste Arbeit leistet.',
        'Berechne deine Zielstichprobe vorab aus Backtest-Expectancy und Standardabweichung. Kein Backtest? Nimm 150 bis 250 Trades für ein System um 1:2 und akzeptiere, dass die Zahl eine Schätzung ist.',
        'Halbiere deine Positionsgröße für die Dauer des Tests. Eine Stichprobe, die du dir nicht leisten kannst zu Ende zu bringen, ist keine Stichprobe — und die reduzierte Größe nimmt auch den größten Teil des emotionalen Drucks, der die Planeinhaltung mitten im Test einbrechen lässt.',
        'Setze bei Trade 20 bis 30 einen Prozess-Checkpoint — Planeinhaltung, Kriterienübereinstimmung, durchschnittlicher Verlust, Kostenlast. Hier eliminierst du die drei Gründe für einen frühen Abbruch. Hier beurteilst du nicht die Profitabilität.',
        'Bewerte den Edge erst, wenn die Stichprobe vollständig ist, und wähle dann eines von drei Ergebnissen: unverändert behalten, genau eine Variable ändern und den Zähler neu starten, oder verwerfen und mit einer echten Antwort weitermachen.',
      ]} />
      <P>
        Eine nützliche Gewohnheit dazu: Werte nach fester Stichprobe aus, nicht nach festem Kalender. Wer jeden Sonntag auswertet, reagiert garantiert irgendwann auf eine rote Woche, die nichts bedeutet. Unsere <Link to="/blog/de/weekly-trading-review-template" className="text-kmf-accent hover:underline">Vorlage für den Wochenrückblick</Link> ist genau deshalb auf Prozesskennzahlen aufgebaut — der Wochenrhythmus dient dazu, die Ausführungsqualität zu halten, nicht dazu, Edges zu beurteilen.
      </P>

      <H2>Das unbequeme Fazit</H2>
      <P>
        Die ehrliche Zusammenfassung lautet: Die meisten Retail-Trader werden nie genug Trades auf einer einzigen Methode sammeln, um zu wissen, ob sie funktioniert hat. Nicht weil die Zahl unerreichbar wäre — 200 Trades sind für einen Daytrader ein paar Monate und für einen Swingtrader etwa ein Jahr —, sondern weil es genau das Unbehagen auszuhalten verlangt, das Strategiewechsel lindern sollen, mit einem einzigen unveränderten System durch die Phase zu gehen, in der es kaputt aussieht.
      </P>
      <P>
        Es gibt allerdings einen Ausgleich, und er ist groß. Sobald du akzeptierst, dass der P/L die Frage weitere 200 Trades lang nicht beantworten kann, fällt der Druck vom P/L komplett ab. Es gibt darin nichts zu lesen, also hörst du auf, darin zu lesen. Was zu bearbeiten bleibt, ist der Teil, den du jetzt messen und jetzt steuern kannst: Planeinhaltung, Ausführungsqualität, Kosten, Konstanz. Diese verbessern sich innerhalb von Wochen. Und ein Trader, der die Wartezeit nutzt, um sie zu verbessern, hat bei Trade 200 eine deutlich bessere Strategie als die, mit der er bei Trade 1 gestartet ist — egal, in welche Richtung die Stichprobe am Ende ausschlägt.
      </P>

      <Takeaways items={[
        'Die 30-Trades-Regel beantwortet eine andere Frage. Sie ist eine Schwelle dafür, welche statistischen Werkzeuge gelten, nicht dafür, wann ein kleiner Edge durch großes Rauschen sichtbar wird.',
        'Die echte Anforderung ist n ≈ (2 × SD ÷ E)², beides in R. Ein Edge von +0,32R braucht etwa 139 Trades; +0,20R etwa 216; +0,10R fast 400. Halbiere den Edge, und die nötige Stichprobe vervierfacht sich.',
        'Eine wirklich profitable Strategie liegt nach 30 Trades in etwa 18 % der Fälle noch im Minus, nach 100 Trades in etwa 9 %. Bei Trade 30 im Minus zu sein, beweist fast nichts.',
        'Die Symmetrie schneidet in beide Richtungen: Ein verlierendes System beendet seine ersten 20 Trades in etwa 28 % der Fälle im Plus. Kleine Stichproben bestätigen gute Strategien nicht nur nicht — sie befördern aktiv schlechte.',
        'Zwanzig Trades können deinen Edge nicht bewerten, aber deine Ausführung vollständig: Planeinhaltung, Abdrift der Einstiege, Verlustdisziplin, Kostenlast und ob die Methode zu deinem echten Leben passt.',
        'Nur drei Dinge rechtfertigen ein frühes Ende — du kannst sie in deinem Leben nicht ausführen, die Kosten fressen den Edge, oder die Planeinhaltung ist zu niedrig, um etwas zu testen. „Sie hat Geld verloren“ steht nicht auf der Liste.',
        'Jede Regeländerung startet den Zähler neu. Achthundert Trades über fünfundzwanzig Systeme enthalten keine Schlüsse; vierhundert Trades auf einem System enthalten eine endgültige Antwort — selbst wenn die Antwort Nein lautet.',
      ]} />
    </BlogArticleLayout>
  );
}
