import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, Divider, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

export default function CorrelationRiskDe() {
  return (
    <BlogArticleLayout
      slug="correlation-risk-trading"
      lang="de"
      title="Korrelationsrisiko: Warum drei 1-%-Trades oft ein einziger 3-%-Trade sind"
      metaTitle="Korrelationsrisiko im Trading: Die versteckte 3-%-Position | K.M.F."
      metaDescription="Du hast drei Positionen mit je 1 % Risiko eröffnet. Bei einer Korrelation von 0,85 verhalten sie sich wie eine einzige 2,85-%-Position und stoppen in 47 % der Fälle alle drei gemeinsam aus. Die Mathematik, die Cluster, die die meisten Trader übersehen, und wie du einen korrelierten Korb richtig dimensionierst."
      date="2. September 2026"
      dateISO="2026-09-02"
      readTime="11 Min. Lesezeit"
      category="Risikomanagement"
      categoryColor="#00C853"
      relatedArticles={[
        { slug: '1-percent-risk-rule', title: 'The 1% Risk Rule: The Trading Rule That Keeps Professional Traders Alive', category: 'Risk Management' },
        { slug: 'position-sizing-guide', title: 'Position Sizing Guide: How Much Should You Trade?', category: 'Risk Management' },
        { slug: 'prop-firm-daily-drawdown-guide', title: 'How to Never Break the Daily Drawdown Rule Again: A Prop Firm Survival Guide', category: 'Risk Management' },
      ]}
      faqItems={[
        { question: 'Was ist Korrelationsrisiko im Trading?', answer: 'Korrelationsrisiko ist die Lücke zwischen dem Risiko, das du zu tragen glaubst, und dem Risiko, das du tatsächlich trägst, wenn mehrere offene Positionen vom selben Faktor bewegt werden. Drei Positionen mit je 1 % Risiko sehen aus wie drei getrennte 1-%-Wetten. Hängen alle drei am US-Dollar, sind sie eher eine einzige Position mit 3 % Risiko, weil eine einzige Dollarbewegung alle drei in dieselbe Richtung entscheidet.' },
        { question: 'Wie stark erhöht Korrelation mein echtes Risiko?', answer: 'Bei drei gleich großen Positionen ist die kombinierte Volatilität 1 % mal die Quadratwurzel aus (3 + 6 × Korrelation). Bei null Korrelation sind das 1,73 %. Bei 0,5 sind es 2,45 %. Bei 0,85 sind es 2,85 %, und bei perfekter Korrelation genau 3 %. Der schlimmste Fall ändert sich nie — alle Stops getroffen sind immer 3 % —, aber die Korrelation bestimmt, wie oft dieser schlimmste Fall tatsächlich eintritt.' },
        { question: 'Welche Trades sind korreliert, ohne korreliert auszusehen?', answer: 'Alle Positionen mit demselben Treiber. Paare mit gemeinsamer Währung, Indizes derselben Volkswirtschaft, Altcoins gegenüber Bitcoin, Aktien aus demselben Sektor und alles, was zum Risk-on- oder Risk-off-Block gehört. Weniger offensichtlich: Trades aus demselben Setup, aus derselben Session oder aus demselben emotionalen Zustand. Wenn eine einzige Nachricht alle auf einmal entscheiden kann, sind sie ein einziger Trade.' },
        { question: 'Bleibt die Korrelation über die Zeit gleich?', answer: 'Nein, und genau das ist der gefährliche Teil. Korrelationen verschieben sich mit dem Marktregime und steigen in Stressphasen oft sprunghaft an — genau dann, wenn Diversifikation dich schützen soll. Werte, die sich monatelang unabhängig bewegt haben, können bei einer großen Nachricht oder einem Liquiditätsschock wie einer laufen. Dimensioniere für die Korrelation am schlechten Tag, nicht für den Durchschnitt.' },
      ]}
      howToSteps={[
        { name: 'Versieh jede Position mit ihrem Haupttreiber', text: 'Notiere vor dem Einstieg, was diesen Trade tatsächlich entscheidet: eine Währung, einen Index, Bitcoin, einen Sektor oder ein Makrothema. Positionen mit demselben Treiber gehören zum selben Cluster, unabhängig vom Ticker.' },
        { name: 'Lege ein Risikobudget pro Cluster fest, nicht pro Trade', text: 'Bestimme das maximale Gesamtrisiko für einen Treiber — meist dieselben 1–2 %, die du einem einzelnen Trade erlauben würdest. Das Budget wird auf die Positionen im Cluster verteilt, nicht jeder einzeln gewährt.' },
        { name: 'Prüfe die aktuelle Korrelation vor der zweiten Position', text: 'Korrelation ist keine feste Eigenschaft. Schau dir das jüngste Verhalten an statt einer Zahl aus dem Gedächtnis, und behandle alles über etwa 0,7 bei der Positionsgröße praktisch als dasselbe Instrument.' },
        { name: 'Begrenze die Zahl gleichzeitiger Richtungsthemen', text: 'Zwei oder drei unkorrelierte Themen gleichzeitig reichen für ein Retail-Konto völlig. Darüber hinaus bringen zusätzliche Positionen mehr Exposure, aber keine echte Diversifikation.' },
        { name: 'Prüfe gehäufte Verluste monatlich im Journal', text: 'Filtere deine Verlusttrades nach Tag und Uhrzeit. Kommen Verluste gebündelt am selben Tag, hast du ein Korrelationsproblem, kein Strategieproblem — und die Lösung ist die Positionsgröße, nicht ein neues Setup.' },
      ]}
    >
      <Intro>
        Du bist long EURUSD, long GBPUSD und long AUDUSD, jeweils mit 1 % Risiko. Drei Setups, drei Instrumente, drei getrennte Entscheidungen, drei Stop Losses. Dein Risiko liegt bei 1 % pro Trade — das hat dein Positionsgrößenrechner gesagt, und das steht später in deinem Journal. Dann zieht der Dollar nach einer Fed-Schlagzeile an, und alle drei Stops werden innerhalb von vier Minuten ausgelöst. Du liegst 3 % im Minus an einem Tag, an dem du nie mehr als 1 % riskiert hast. Nichts hat versagt. Du hast einfach denselben Trade dreimal genommen und Kommission für das Privileg bezahlt, zu glauben, es wären drei.
      </Intro>

      <StatsStrip items={[
        { value: 2.85, decimals: 2, suffix: ' %', label: <>effektives Risiko dreier „1-%“-Positionen<br />bei Korrelation 0,85</> },
        { value: 47, decimals: 0, suffix: ' %', label: <>Chance, dass alle drei gemeinsam<br />ausstoppen (22 % bei echter Unabhängigkeit)</> },
        { value: 1.1, decimals: 1, label: <>effektiv unabhängige Positionen,<br />die du von dreien wirklich hältst</> },
      ]} />

      <H2>Die Rechnung, die du zu machen glaubst</H2>
      <P>
        Die <Link to="/blog/de/1-percent-risk-rule" className="text-kmf-accent hover:underline">1-%-Regel</Link> ist richtig, und jeder Positionsgrößenrechner setzt sie korrekt um. Das Problem ist nicht die Regel. Das Problem ist, dass die Regel eine einzelne Position betrifft — und Trader sie Position für Position anwenden, während sie stillschweigend annehmen, dass sich die Ergebnisse schon verteilen werden.
      </P>
      <P>
        Diese Annahme trägt enorm viel Gewicht. Drei wirklich unabhängige 1-%-Wetten sind ein vernünftiges Portfolio: Manchmal verliert eine, gelegentlich zwei, selten alle drei. Drei Kopien derselben Wette zu je 1 % sind eine 3-%-Wette mit Umwegen. Das Konto kennt keinen Unterschied zwischen „ein 3-%-Trade“ und „drei korrelierte 1-%-Trades“ — nur dein Journal kann ihn sichtbar machen, und nur, wenn du festhältst, was jede Position antreibt.
      </P>
      <P>
        Unangenehm ist, dass die Illusion genau dort am stärksten ist, wo sich Retail-Trader konzentrieren: bei den Major-Währungspaaren (die konstruktionsbedingt den Dollar teilen), bei Index-CFDs (die überlappende Körbe derselben Unternehmen abbilden) und bei Altcoins (die meist eine Meinung zu Bitcoin mit zusätzlicher Volatilität ausdrücken).
      </P>

      <H2>Was Korrelation wirklich mit deinem Risiko macht</H2>
      <P>
        Bei gleich großen Positionen ist das kombinierte Risiko weder die Summe noch der Durchschnitt. Es wächst mit der Quadratwurzel der korrelationsbereinigten Summe:
      </P>
      <Callout title="Die Formel" color="#00C853">
        <strong>Kombiniertes Risiko = R × √(n + n(n−1)ρ)</strong> &nbsp;— wobei R das Risiko pro Position ist, n die Anzahl der Positionen und ρ die durchschnittliche paarweise Korrelation. Mit drei 1-%-Positionen: √3 = 1,73 %, wenn sie unabhängig sind, 3,00 %, wenn sie sich wie eine bewegen.
      </Callout>
      <P>
        Die zweite Spalte unten ist die aufschlussreichere. „Effektiv unabhängige Positionen“ beantwortet die Frage, die dich wirklich interessiert — wie viele tatsächlich getrennte Wetten du hältst, nicht wie viele Tickets du gekauft hast.
      </P>

      <Table
        headers={['Durchschnittliche Korrelation', 'Kombiniertes Risiko dreier 1-%-Trades', 'Effektiv unabhängige Positionen', 'Was du wirklich hältst']}
        rows={[
          ['0,00 — ohne Bezug', { value: '1,73 %', color: 'green' }, { value: '3,00', color: 'green' }, { value: 'Echte Diversifikation', color: 'green' }],
          ['0,30 — lose verbunden', { value: '2,19 %', color: 'green' }, { value: '1,88', color: 'gold' }, { value: 'Ungefähr zwei Trades', color: 'gold' }],
          ['0,50 — gleiches Thema', { value: '2,45 %', color: 'gold' }, { value: '1,50', color: 'gold' }, { value: 'Anderthalb Trades', color: 'gold' }],
          ['0,70 — gemeinsamer Treiber', { value: '2,68 %', color: 'red' }, { value: '1,25', color: 'red' }, { value: 'Kaum mehr als ein Trade', color: 'red' }],
          ['0,85 — ein Trade, 3 Ticker', { value: '2,85 %', color: 'red' }, { value: '1,11', color: 'red' }, { value: 'Ein Trade in dreifacher Größe', color: 'red' }],
        ]}
      />

      <P>
        Lies die letzte Zeile gegen die erste. Beide stehen in deinem Journal als „drei Trades mit 1 % Risiko“. Die eine ist ein diversifiziertes Buch. Die andere ist eine direktionale 3-%-Wette, die du vor dir selbst hinter drei Tickersymbolen versteckt hast. Deine <Link to="/blog/de/position-sizing-guide" className="text-kmf-accent hover:underline">Positionsgröße</Link> war nie das Problem — sie war für jeden einzelnen Trade richtig und für das Konto falsch.
      </P>
      <P>
        Eine Präzisierung, die man klar sagen sollte: Die kombinierte Zahl ist ein Volatilitätsmaß, kein Versprechen. Der buchstäblich schlimmste Fall sind immer 3 % — alle Stops getroffen —, egal wie hoch die Korrelation ist. Die Korrelation ändert nicht die Größe des Desasters, sondern wie oft es kommt.
      </P>

      <H2>Wie oft alle gemeinsam verlieren</H2>
      <P>
        Hier wird die Abstraktion zum Kontostand. Die Tabelle unten simuliert drei Positionen, jede mit 60 % Wahrscheinlichkeit, ihren Stop zu treffen (ein System mit 40 % Win Rate), verbunden durch einen gemeinsamen Treiber — 500.000 Durchläufe pro Zeile.
      </P>

      <Table
        headers={['Durchschnittliche Korrelation', 'Alle drei stoppen gemeinsam aus', 'vs. unabhängig', 'Praktische Bedeutung']}
        rows={[
          ['0,00', { value: '21,5 %', color: 'green' }, '—', { value: 'Die Wahrscheinlichkeit, die du angenommen hast', color: 'green' }],
          ['0,30', { value: '29,4 %', color: 'gold' }, { value: '1,4×', color: 'gold' }, { value: 'Spürbar schlechtere Tage', color: 'gold' }],
          ['0,50', { value: '35,0 %', color: 'gold' }, { value: '1,6×', color: 'gold' }, { value: 'Ein Drittel der Tage endet bei −3 %', color: 'gold' }],
          ['0,70', { value: '41,2 %', color: 'red' }, { value: '1,9×', color: 'red' }, { value: 'Drawdowns kommen in Blöcken', color: 'red' }],
          ['0,85', { value: '46,9 %', color: 'red' }, { value: '2,2×', color: 'red' }, { value: 'Münzwurf auf einen −3-%-Tag', color: 'red' }],
        ]}
      />

      <P>
        Bei 0,85 endet fast die Hälfte deiner Handelstage mit drei korrelierten Positionen bei vollen −3 %. Du hast das als seltenes Ereignis eingeplant und deine emotionale Toleranz entsprechend kalibriert. Es ist nicht selten. Es ist ein Münzwurf, und es kommt gehäuft — genau so, wie sich eine kaputte Strategie anfühlt. So wird Korrelationsrisiko als Strategieproblem fehldiagnostiziert und „repariert“, indem man ein System ersetzt, das funktioniert hat.
      </P>

      <Callout title="Die Fehldiagnose" color="#FF5252">
        Korrelierte Verluste kommen nicht verteilt. Sie kommen am selben Nachmittag, drei auf einmal, und die Equity-Kurve bekommt Steilabfälle statt eines sanften Gefälles. Trader lesen diese Abfälle als Beweis, dass der Edge kaputt ist — siehe <Link to="/blog/de/how-many-trades-to-know-strategy-works" className="text-kmf-accent hover:underline">wie viele Trades du brauchst, um es wirklich zu wissen</Link> — und wechseln das Setup. Das Setup war in Ordnung. Das Buch war eine einzige Position.
      </Callout>

      <Divider />

      <H2>Die Cluster, die die meisten Trader übersehen</H2>
      <P>
        Jeder weiß, dass EURUSD und GBPUSD zusammenlaufen. Die teuren Korrelationen sind die, die man dem Ticker nicht ansieht.
      </P>

      <H3>Die gemeinsame Währung</H3>
      <P>
        Jedes Major-Paar ist eine Wette auf zwei Währungen, und Trader bemerken zuverlässig nur eine davon. Long EURUSD, short USDCHF und long AUDUSD sehen aus wie drei verschiedene Meinungen. Es ist eine einzige: short Dollar, dreimal ausgedrückt. Der Test ist einfach — wenn eine einzige Dollar-Nachricht alle drei entscheiden kann, sind sie eine Position.
      </P>

      <H3>Der Risk-on-/Risk-off-Block</H3>
      <P>
        Aktienindizes, AUD und NZD, Krypto mit hohem Beta und Rohstoffwährungen bewegen sich oft als ein einziger Stimmungskomplex. Long S&amp;P, long AUDJPY und long Bitcoin ist kein diversifiziertes Buch — es ist eine einzige gehebelte Wette darauf, dass diese Woche ruhig bleibt.
      </P>

      <H3>Das Bitcoin-Beta</H3>
      <P>
        Die meisten Altcoins sind eine Bitcoin-Position mit verstärkter Volatilität. Vier davon zu halten heißt, eine Bitcoin-Position in vierfacher Größe zu halten — mit schlechterer Liquidität und breiteren Spreads beim Ausstieg. Unser Vergleich <Link to="/blog/de/crypto-vs-forex-journaling" className="text-kmf-accent hover:underline">Krypto- vs. Forex-Journaling</Link> erklärt, warum das gerade in einem Krypto-Journal leicht untergeht.
      </P>

      <H3>Die Setup-Korrelation</H3>
      <P>
        Diese taucht in keiner Korrelationsmatrix auf, weil sie nicht in den Instrumenten steckt. Stammen alle drei Positionen aus demselben Pattern, in derselben Session gelesen oder innerhalb von zwanzig Minuten eröffnet, teilen sie einen Treiber: dein Urteil. Liegt die Einschätzung falsch, liegt sie dreimal falsch. Die Korrelation der Instrumente mag 0,3 sein; die Korrelation der Entscheidungen ist 1,0.
      </P>

      <H3>Die Zustandskorrelation</H3>
      <P>
        Die teuerste Variante. Positionen, die im selben emotionalen Zustand eröffnet wurden — nach einem Verlust, spät in einer frustrierenden Session, auf der Jagd nach einer verpassten Bewegung —, scheitern gemeinsam, weil sie aus demselben kompromittierten Prozess stammen. Nicht der Markt hat sie gebündelt. Du warst es. Das ist der Mechanismus hinter dem meisten Schaden durch <Link to="/blog/de/overtrading-checklist" className="text-kmf-accent hover:underline">Overtrading</Link>: Es ist selten ein katastrophaler Trade, es sind fünf korrelierte mittelmäßige.
      </P>

      <H2>Die Korrelation steigt genau dann, wenn es zählt</H2>
      <P>
        Wäre Korrelation stabil, wäre das Problem gelöst: einmal messen, passend dimensionieren, weitermachen. Sie ist nicht stabil. Korrelation verschiebt sich mit dem Marktregime und neigt stark dazu, in Stressphasen zu steigen — das gut dokumentierte Muster, bei dem Beziehungen, die monatelang hielten, zusammenlaufen, weil alles gleichzeitig gegen einen einzigen Faktor neu bewertet wird.
      </P>
      <P>
        Für einen Trader hat das eine präzise und unwillkommene Bedeutung. Die Diversifikation in deinem Buch wird an normalen Tagen gemessen und an außergewöhnlichen verbraucht. An einem ruhigen Dienstag, an dem du keinen Schutz brauchst, verhalten sich deine drei Positionen halbwegs unabhängig. Bei der Nachricht, die dir den schlechtesten Tag des Quartals beschert, verhalten sie sich wie eine. Die Diversifikation verschwindet genau an dem Tag, an dem sie sich bezahlt machen sollte.
      </P>
      <P>
        Die praktische Folge: Wer nach der durchschnittlichen Korrelation dimensioniert, unterschätzt systematisch das Risiko seiner schlechtesten Ergebnisse. Dimensioniere für die Korrelation am schlechten Tag. Dieselbe Logik gilt für das <Link to="/blog/de/weekend-gap-risk" className="text-kmf-accent hover:underline">Weekend-Gap-Risiko</Link>, bei dem jede offene Position gleichzeitig durch dasselbe Nachrichtenvakuum entschieden wird.
      </P>

      <H2>Was das mit einem Prop-Firm-Konto macht</H2>
      <P>
        Auf einem privaten Konto kostet Korrelationsrisiko Geld. Auf einem Funded Account beendet es das Konto.
      </P>
      <P>
        Eine typische Evaluation erlaubt etwa 5 % Tagesverlust und 10 % insgesamt. Ein Trader mit 1 % Risiko pro Position und drei offenen korrelierten Positionen ist eine ungünstige Schlagzeile von −3 % vor der Mittagspause entfernt — mit dem Großteil der Session noch vor sich. Dazu der fast universelle Reflex, einen schlechten Morgen zurückzuholen, und das Tageslimit ist keine ferne Grenze mehr — es ist eine Entscheidung entfernt.
      </P>
      <P>
        Die Firmen legen ihre Limits in genau diesem Wissen fest. Die Daily-Drawdown-Regel lässt Trader weit häufiger scheitern als das Gewinnziel, und korrelierte Körbe sind der häufigste Mechanismus. Die vollständige Analyse steht in unserem Leitfaden zum <Link to="/blog/de/prop-firm-daily-drawdown-guide" className="text-kmf-accent hover:underline">Daily Drawdown bei Prop Firms</Link>, aber die korrelationsspezifische Regel ist kurz: Auf einem Funded Account gehört das Risikobudget dem Treiber, niemals dem Ticker.
      </P>

      <Divider />

      <H2>Wie du einen korrelierten Korb dimensionierst</H2>
      <P>
        Die Lösung ist nicht „nimm nie zusammenhängende Trades“. Zusammenhängende Trades sind oft genau dort, wo die stärksten Signale liegen — eine echte Dollar-Meinung muss sich ausdrücken lassen. Die Lösung ist, die Anzahl der Tickets nicht mehr über die Größe der Wette entscheiden zu lassen.
      </P>
      <Ul items={[
        'Budgetiere nach Treiber, nicht nach Trade. Lege fest, dass der Dollar heute 1 % bekommt. Willst du drei dollargetriebene Positionen, riskiert jede etwa 0,33 %. Gleiche Überzeugung, gleiches Exposure, drei Chancen, dass eine davon der gute Ausdruck der Idee ist.',
        'Behandle alles über etwa 0,7 Korrelation als dasselbe Instrument. Nicht als ähnliches Instrument — als dasselbe. Auf diesem Niveau wählst du, welchen Ticker du nutzt, nicht wie viele Positionen du hältst.',
        'Begrenze gleichzeitige Themen auf zwei oder drei. Darüber hinaus fügst du Exposure hinzu, ohne Unabhängigkeit hinzuzufügen — und das Buch richtig überwachen kannst du dann ohnehin nicht mehr.',
        'Dimensioniere den Korb so, dass der Fall „alle Stops getroffen“ verkraftbar und langweilig ist. Wenn das Auslösen aller Stops im Cluster eine Zahl ergibt, die dein Trading morgen verändern würde, ist der Korb zu groß — egal, was der Korrelationskoeffizient heute sagt.',
        'Prüfe die Korrelation vor dem Hinzufügen, nicht danach. Die zweite Position in einem Cluster ist der Moment der Entscheidung. Bei der dritten verwaltest du bereits einen Fehler, statt eine Wahl zu treffen.',
      ]} />

      <Callout title="Finde deine eigenen Cluster" color="#4FC3F7">
        Filtere deine Verlusttrades nach Tag und Uhrzeit. Kommen deine Verluste in Gruppen von zwei oder drei am selben Nachmittag, während deine Gewinner verstreut sind, hast du ein Korrelationsproblem — und kein Strategiewechsel wird es lösen. Mit K.M.F. Trading Journal kannst du Trades nach Instrument und Setup taggen und die Ergebnisse nach Tagen auswerten, sodass gehäufte Verluste sichtbar werden, statt in einer Monatszahl zu verschwinden, die sie versteckt.
      </Callout>

      <H2>Die eine Frage, die all das ersetzt</H2>
      <P>
        Im Moment des Einstiegs brauchst du keine Korrelationsmatrix. Du brauchst eine einzige Frage, gestellt vor der zweiten Position jeder Gruppe: <em>Gibt es ein einziges Ereignis, das alle auf dieselbe Weise entscheidet?</em>
      </P>
      <P>
        Wenn eine Fed-Entscheidung, eine Bitcoin-Bewegung, eine Risk-off-Session oder eine einzige Quartalszahl jede offene Position auf einmal erledigt, hältst du einen einzigen Trade. Dimensioniere ihn wie einen einzigen Trade. Verbindet kein einzelnes Ereignis sie, hast du echte Diversifikation und kannst jede Position für sich dimensionieren.
      </P>
      <P>
        Diese Frage dauert fünf Sekunden und fängt den allergrößten Teil des Korrelationsschadens in einem Retail-Konto ab. Trader, die Evaluations verlieren, tun das selten, indem sie 5 % auf eine Position riskieren — eine so große Position eröffnen sie fast nie. Sie tun es, indem sie fünfmal 1 % auf etwas riskieren, das in jeder relevanten Hinsicht dieselbe Idee war.
      </P>

      <Takeaways items={[
        'Drei Positionen mit je 1 % Risiko sind nur dann drei getrennte Wetten, wenn sie getrennte Treiber haben. Bei 0,85 Korrelation liegt ihr kombiniertes Risiko bei 2,85 %, und sie entsprechen etwa 1,1 unabhängigen Positionen, nicht drei.',
        'Kombiniertes Risiko = R × √(n + n(n−1)ρ). Korrelation ändert nicht den schlimmsten Fall — alle Stops getroffen sind immer 3 % —, sondern wie oft er eintritt.',
        'Bei 0,85 Korrelation stoppen alle drei Positionen in 47 % der Fälle gemeinsam aus, gegenüber 22 % bei Unabhängigkeit. Fast die Hälfte solcher Tage endet mit dem vollen Verlust.',
        'Korrelierte Verluste kommen gebündelt am selben Nachmittag und erzeugen Steilabfälle in der Equity-Kurve, die als kaputte Strategie fehlgedeutet und durch den Austausch eines funktionierenden Systems „repariert“ werden.',
        'Die teuren Cluster sind die unsichtbaren: die gemeinsame Währung, der Risk-on-Block, das Bitcoin-Beta, dasselbe Setup dreimal gelesen und Positionen aus demselben emotionalen Zustand.',
        'Korrelation steigt unter Stress, also ist die Diversifikation an deinem schlechtesten Tag am schwächsten. Dimensioniere für die Korrelation am schlechten Tag, nicht für den Durchschnitt.',
        'Budgetiere Risiko nach Treiber statt nach Ticker, und stelle vor der zweiten Position jeder Gruppe eine Frage: Gibt es ein einziges Ereignis, das alle auf dieselbe Weise entscheidet?',
      ]} />
    </BlogArticleLayout>
  );
}
