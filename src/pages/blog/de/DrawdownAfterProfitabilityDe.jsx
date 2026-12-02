import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, Divider, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

export default function DrawdownAfterProfitabilityDe() {
  return (
    <BlogArticleLayout
      slug="drawdown-after-profitability"
      lang="de"
      title="Der Drawdown des profitablen Traders: Warum Verlieren mehr wehtut, nachdem du gewonnen hast"
      metaTitle="Drawdown nach der Profitabilität: Die Identitätsfalle | K.M.F."
      metaDescription="Ein Drawdown als Anfänger ist ein Geldproblem. Ein Drawdown nach elf profitablen Monaten ist ein Identitätsproblem. Warum profitable Trader funktionierende Systeme zerstören — und wie du normale Varianz von einem kaputten Edge unterscheidest."
      date="17. August 2026"
      dateISO="2026-08-17"
      readTime="11 Min. Lesezeit"
      category="Psychologie"
      categoryColor="#CE93D8"
      relatedArticles={[
        { slug: 'how-to-recover-from-losing-streak', title: 'How to Recover from a Losing Streak Without Blowing Your Account', category: 'Psychology' },
        { slug: 'confidence-vs-overconfidence', title: 'Confidence vs Overconfidence: The Invisible Line That Separates Winners from Blowups', category: 'Psychology' },
        { slug: 'trading-expectancy-explained', title: 'Trading Expectancy Explained: The Formula That Tells If Your Strategy Works', category: 'Statistics' },
      ]}
      faqItems={[
        { question: 'Warum fühlt sich ein Drawdown schlimmer an, nachdem ich profitabel geworden bin?', answer: 'Weil du jetzt etwas zu verlieren hast, das kein Geld ist: eine Erfolgsbilanz. Ein Anfänger im Drawdown verliert Kapital. Ein profitabler Trader im Drawdown verliert den Beleg dafür, dass er ein kompetenter Trader ist. Die Kontomathematik ist identisch, aber das Zweite bedroht deine Identität — und Bedrohungen der Identität lösen eine weit stärkere Abwehrreaktion aus als finanzielle.' },
        { question: 'Woran erkenne ich, ob meine Strategie nicht mehr funktioniert oder ob es nur Varianz ist?', answer: 'Prüfe deine Prozessdaten, nicht deinen P/L. Liegt deine Planeinhaltung noch über 90 %, entsprechen deine Setups noch deinen ursprünglichen Kriterien und sind deine Verluste noch bei etwa −1R gedeckelt, steckst du mit an Sicherheit grenzender Wahrscheinlichkeit in normaler Varianz. Ein wirklich kaputter Edge zeigt sich in aufgeweichten Einstiegskriterien, Verlusten über dem geplanten Risiko und einer steigenden Zahl von Ausführungsfehlern — nicht bloß in einem roten Monat.' },
        { question: 'Wie lange kann ein normaler Drawdown bei einer profitablen Strategie dauern?', answer: 'Länger, als die meisten Trader erwarten. Bei 40 % Win Rate liegt die Wahrscheinlichkeit einer Verlustserie von sechs Trades innerhalb von 100 Trades bei etwa 87 %. Drawdowns über 20 bis 40 Trades sind bei profitablen Trendfolgesystemen völlig normal. Weniger als 30 Trades Underperformance sagen statistisch fast nichts aus.' },
        { question: 'Sollte ich die Positionsgröße im Drawdown reduzieren?', answer: 'Ja, aber aus dem richtigen Grund. Reduziere die Größe, um deine Entscheidungsqualität zu schützen, nicht weil du das Vertrauen in die Strategie verloren hast. Eine kleinere Größe senkt den emotionalen Einsatz, sodass du deine Regeln weiter korrekt ausführen kannst, während die Stichprobe wächst. Die Größe zu erhöhen, um „es schneller zurückzuholen“, ist der häufigste Weg, auf dem profitable Trader Jahre an Fortschritt zerstören.' },
      ]}
      howToSteps={[
        { name: 'Leg deine Beweisakte an, bevor du sie brauchst', text: 'Schreib, solange du profitabel bist, deine Ausgangswerte auf: Win Rate, Profit Factor, durchschnittliches R, längste bisherige Verlustserie und typische Drawdown-Tiefe. Dieses Dokument existiert, um von einer künftigen Version von dir gelesen zu werden, die all das vergessen hat.' },
        { name: 'Leg deine Drawdown-Schwellen im Voraus fest', text: 'Entscheide jetzt, schriftlich, ab welcher Drawdown-Tiefe du die Größe reduzierst und ab welcher du aufhörst zu traden und eine Analyse machst. Zahlen, die du ruhig gewählt hast, sind vertrauenswürdig. Zahlen, die du bei −12 % wählst, nicht.' },
        { name: 'Trenne Prozesskennzahlen von Ergebniskennzahlen', text: 'Erfasse Planeinhaltung, Setup-Qualität und Ausführungsfehler unabhängig vom P/L. Im Drawdown sind das die einzigen Kennzahlen, die Varianz von einem echten Problem unterscheiden können.' },
        { name: 'Führe dein Journal auch in der roten Phase weiter', text: 'Die meisten Trader hören genau dann auf zu protokollieren, wenn die Daten am wichtigsten sind. Verpflichte dich, im Drawdown jeden Trade zu erfassen — auch die, für die du dich schämst. Eine Lücke im Journal ist eine Lücke in deiner Fähigkeit zur Diagnose.' },
        { name: 'Mach eine Analyse nach 30 Trades, keine tägliche', text: 'Bewerte deinen Edge auf einer festen Stichprobe von mindestens 30 Trades, nicht nach jedem Verlusttag. Wer zu oft auswertet, ändert garantiert irgendwann ein funktionierendes System als Reaktion auf Rauschen.' },
      ]}
    >
      <Intro>
        Zwei Trader liegen diesen Monat 8 % im Minus. Der erste ist seit sechs Monaten dabei und hatte noch nie einen profitablen Monat. Der zweite hat gerade elf profitable Monate in Folge hinter sich. Gleiches Instrument, gleicher Drawdown, gleiche Kontogröße. Frag die meisten Leute, welcher der beiden in größerer Gefahr ist, und sie zeigen auf den Anfänger. Sie liegen falsch. Der Anfänger zuckt mit den Schultern, nennt es Lehrgeld und macht weiter. Der profitable Trader schläft nicht, verbringt das Wochenende damit, Regeln umzuschreiben, die ein Jahr lang funktioniert haben, und hat eine echte Chance, den einzigen Edge zu zerlegen, den er je aufgebaut hat. Der Drawdown ist identisch. Was er bedroht, ist es nicht.
      </Intro>

      <StatsStrip items={[
        { value: 87, decimals: 0, suffix: ' %', label: <>Chance auf eine Serie von 6 Verlusttrades<br />in 100 Trades bei 40 % Win Rate</> },
        { value: 25, decimals: 0, suffix: ' %', label: <>Gewinn nötig, um sich von<br />einem 20-%-Drawdown zu erholen</> },
        { value: 30, decimals: 0, suffix: '+', label: <>Trades mindestens, bevor ein Drawdown<br />etwas über deinen Edge aussagt</> },
      ]} />

      <H2>Zwei Trader, dieselben −8 %</H2>
      <P>
        Der Drawdown des Anfängers kostet ihn Geld. Das ist alles. Er hat keine Erfolgsbilanz, der etwas widersprechen könnte, kein Selbstbild, das auf Trading-Kompetenz gebaut ist, keine Geschichte über sich selbst, die der rote Monat unterbricht. Er hat mit Verlusten gerechnet. Der Verlust bestätigt, was er ohnehin glaubte — und Bestätigung, selbst von etwas Unangenehmem, ist psychologisch billig.
      </P>
      <P>
        Der Drawdown des profitablen Traders kostet ihn Geld und etwas deutlich Teureres: den Beleg dafür, dass er gut darin ist. Elf grüne Monate waren nicht nur Einkommen. Sie waren Beweis. Sie rechtfertigten die Jahre vor dem Bildschirm, die Hobbys, die er aufgegeben hat, die Gespräche, in denen er sich ohne Zögern Trader nannte. Ein Drawdown verringert nicht nur seinen Kontostand. Er öffnet wieder eine Frage, die er für endgültig geklärt hielt.
      </P>
      <P>
        Deshalb prallt der Standardrat — „Drawdowns sind normal, halte dich an deinen Plan“ — an profitablen Tradern ab. Sie wissen, dass Drawdowns normal sind. Sie kennen die Statistik auswendig. Das Wissen hilft nicht, denn angegriffen wurde nie ihr statistisches Verständnis. Angegriffen wurde ihre Identität.
      </P>

      <H2>Geldverlust vs. Bedrohung der Identität</H2>
      <P>
        Menschen verteidigen ein bedrohtes Selbstbild weit aggressiver als einen bedrohten Kontostand. Ein finanzieller Verlust erzeugt eine Rechnung: wie viel, wie zurückholen, in welchem Zeitraum. Eine Identitätsbedrohung erzeugt etwas Älteres und weniger Nützliches — den dringenden Drang, die Bedrohung sofort zu beenden, mit allen verfügbaren Mitteln.
      </P>
      <P>
        Schau, wie „es beenden“ am Trading-Schreibtisch aussieht. Es sieht nicht nach Panik aus. Es sieht produktiv aus. Es sieht aus wie ein Trader, der sonntags um 23 Uhr seinen Backtest öffnet, einen Filter hinzufügt und sich einredet, er sei gründlich. Es sieht aus wie eine größere Position beim nächsten Setup mit hoher Überzeugung, weil ein entscheidender Gewinn das Unbehagen mit einem Schlag beenden würde. Es sieht aus wie das Lesen über eine neue Strategie — und zum ersten Mal seit Monaten ein Funke Erleichterung.
      </P>
      <P>
        Jede dieser Handlungen stellt das Gefühl von Kompetenz innerhalb von Minuten wieder her. Keine davon stellt den Edge wieder her, denn der Edge war nie kaputt. Das ist die Falle: Die Verhaltensweisen, die den psychischen Schmerz am effizientesten lindern, sind genau die, die ein funktionierendes System am effizientesten zerstören.
      </P>

      <Callout title="Das Warnzeichen" color="#CE93D8">
        Wenn sich eine geplante Änderung deiner Strategie gut anfühlt, <em>bevor</em> du irgendwelche Daten darüber hast, ob sie funktioniert, optimierst du nicht. Du beruhigst dich selbst. Echte Verbesserungen fühlen sich nach Arbeit an; selten nach Erleichterung.
      </Callout>

      <H2>Die Regressions-Illusion</H2>
      <P>
        Unter dem ersten Mechanismus läuft ein zweiter, und der ist arithmetisch statt emotional.
      </P>
      <P>
        Elf profitable Monate waren nicht elf Monate reines Können. Sie waren Können plus günstige Varianz. Dein Edge erzeugte eine positive Expectancy, und die Reihenfolge von Gewinnen und Verlusten fiel zufällig freundlich aus — Gewinner kamen gebündelt, die schlimmste Verlustserie fiel in eine Woche, in der du flat warst, ein paar Grenzfälle gingen zu deinen Gunsten aus. Zieh das Glück ab, und die zugrunde liegende Leistung war gut, aber weniger spektakulär, als die Equity-Kurve vermuten ließ.
      </P>
      <P>
        Dreht die Varianz, läuft dieselbe Verzerrung rückwärts. Deine Ergebnisse unterschätzen jetzt deinen Edge. Aber weil du die gesamte gute Phase dem Können zugeschrieben hast, bleibt als einzige Erklärung für die schlechte Phase, dass das Können verschwunden ist. Ist es nicht. Geändert hat sich nur, in welcher Hälfte der Verteilung du gerade stehst.
      </P>
      <P>
        Deshalb zählt die <Link to="/blog/de/trading-expectancy-explained" className="text-kmf-accent hover:underline">Expectancy</Link> mehr als jede Equity-Kurve. Die Expectancy beschreibt den Motor. Die Kurve beschreibt den Motor plus das Wetter. Trader, die immer nur auf die Kurve schauen, werden Wetter weiter mit Motorschaden verwechseln.
      </P>

      <H2>Die vier Arten, wie profitable Trader einen funktionierenden Edge zerstören</H2>
      <P>
        Sie sind danach geordnet, wie viel Schaden sie anrichten, nicht danach, wie häufig sie sind. Die zerstörerischste ist zugleich die, die am seriösesten aussieht.
      </P>

      <H3>1. Die Optimierung mitten im Drawdown</H3>
      <P>
        Du fügst einen Filter hinzu, verschärfst eine Einstiegsbedingung oder führst eine Bestätigungsregel ein — mitten im Drawdown, mit den Trades des Drawdowns als Beleg. Das Problem: Du optimierst auf der kleinsten, am wenigsten repräsentativen Stichprobe, die du je haben wirst, ausgewählt genau deshalb, weil sie schlecht lief. Du beseitigst keinen Fehler. Du passt eine Kurve an Rauschen an — und das an einem System, dessen Validierung Jahre gedauert hat. Ist eine Änderung wirklich gerechtfertigt, ist sie es auch in 30 Trades noch, wenn du sie an einer vollständigen Stichprobe statt an deiner schlechtesten testen kannst.
      </P>

      <H3>2. Größer werden, um die Erholung abzukürzen</H3>
      <P>
        Die Rechnung ist verführerisch und falsch. Ein Drawdown von 20 % braucht 25 % Gewinn zur Erholung; bei doppelter Größe nur 12,5 % „normalen“ Fortschritt. Was die Rechnung verschweigt: Doppelte Größe verdoppelt auch die Tiefe der nächsten ungünstigen Serie — und du willst das genau in dem Moment tun, in dem deine Entscheidungsqualität am stärksten beeinträchtigt ist. Erholungstempo ist schlicht das falsche Ziel — in unserem Leitfaden zur <Link to="/blog/de/position-sizing-guide" className="text-kmf-accent hover:underline">Positionsgröße</Link> steht, warum sich die Größe am Kontostand orientieren sollte, nie an emotionaler Dringlichkeit.
      </P>

      <H3>3. Strategie-Hopping im schlechtestmöglichen Moment</H3>
      <P>
        Ein System im Drawdown aufzugeben heißt, jede Strategie systematisch an ihrem Tiefpunkt zu verkaufen. Eine neue übernehmen, ihre günstige Phase mitnehmen, sie aufgeben, wenn sie unvermeidlich in den Drawdown geht, wiederholen. Konsequent ausgeführt verwandelt das ein Portfolio profitabler Edges in einen garantierten Verlust, weil du von jedem System die schlechte Phase mitnimmst und keine seiner Erholungen.
      </P>

      <H3>4. Der Journal-Blackout</H3>
      <P>
        Das ist der leise Fehler, und er macht die anderen drei unheilbar. Trades zu protokollieren ist angenehm, wenn die Einträge grün sind, und unangenehm, wenn nicht — also bekommen die Journale der meisten Trader eine auffällige Lücke, die genau durch ihre schlechteste Phase läuft. Ergebnis: Die einzige Phase, die dir sagen könnte, ob dein Edge kaputt ist, ist die einzige Phase ohne Daten. Sechs Monate später kannst du nicht rekonstruieren, was passiert ist, und dir bleibt die Geschichte, die du dir damals erzählt hast — geschrieben von dem Teil deines Gehirns, der das Unbehagen loswerden wollte.
      </P>

      <Callout title="Warum die Lücke teuer ist" color="#FF5252">
        Jede Diagnose im nächsten Abschnitt braucht Prozessdaten aus dem Inneren des Drawdowns. Wenn du aufhörst zu protokollieren, sobald die Ergebnisse rot werden, entscheidest du dich dafür, normale Varianz nicht mehr von einer wirklich kaputten Strategie unterscheiden zu können — dauerhaft, für diese Episode.
      </Callout>

      <Divider />

      <H2>Normaler Drawdown vs. kaputter Edge: die Diagnose</H2>
      <P>
        Die Frage „Funktioniert meine Strategie noch?“ lässt sich nicht mit dem P/L beantworten, denn der P/L ist ja gerade das, was infrage steht. Sie wird mit dem Prozess beantwortet. Das trennt die beiden Fälle:
      </P>

      <Table
        headers={['Signal', 'Normale Varianz', 'Wirklich kaputter Edge']}
        rows={[
          ['Planeinhaltung', { value: 'Weiterhin 90 %+', color: 'green' }, { value: 'Unter 70 % gefallen', color: 'red' }],
          ['Einstiegskriterien', { value: 'Unverändert gegenüber deinen schriftlichen Regeln', color: 'green' }, { value: 'Still aufgeweicht, um Trades zu finden', color: 'red' }],
          ['Durchschnittliche Verlustgröße', { value: 'Weiterhin bei etwa −1R gedeckelt', color: 'green' }, { value: 'Regelmäßig über −1,5R', color: 'red' }],
          ['Ausführungsfehler', { value: 'Selten und protokolliert, wenn sie passieren', color: 'green' }, { value: 'Häufig und nicht protokolliert', color: 'red' }],
          ['Stichprobengröße', { value: 'Unter 30 Trades — noch nicht aussagekräftig', color: 'cyan' }, { value: '50+ Trades und weiterhin negativ', color: 'gold' }],
          ['Setup-Häufigkeit', { value: 'Weniger Setups — Marktbedingungen haben sich verschoben', color: 'cyan' }, { value: 'Mehr Trades als üblich, geringere Qualität', color: 'red' }],
          ['Trade-Begründung', { value: 'Jeder Einstieg lässt sich auf eine Regel zurückführen', color: 'green' }, { value: 'Einstiege, die du schriftlich nicht begründen kannst', color: 'red' }],
        ]}
      />

      <P>
        Lies die mittlere Spalte genau. Wenn die meisten deiner Signale dort liegen, hast du kein Strategieproblem — du hast ein Varianzproblem, und die richtige Reaktion ist, an der Strategie nichts zu ändern. Reduziere die Größe, wenn die emotionale Last deine Ausführung beeinträchtigt, aber lass die Regeln in Ruhe.
      </P>
      <P>
        Die rechte Spalte beschreibt etwas anderes, und beachte, dass fast jeder Eintrag darin <em>dein Verhalten</em> beschreibt, nicht das des Marktes. Das ist die unbequeme Erkenntnis, die in dieser Tabelle steckt: Wenn der Edge eines profitablen Traders wirklich aufhört zu funktionieren, liegt es meist daran, dass der Trader aufgehört hat, ihn auszuführen — oft als Reaktion auf den Drawdown selbst. Der Drawdown zerstört den Edge nicht. Die Reaktion darauf schon.
      </P>
      <P>
        Sobald du weißt, in welcher Situation du bist, findest du die praktische Abfolge — aufhören, Größe reduzieren, zurück zu den Grundlagen, wieder hochskalieren — Schritt für Schritt in unserem Leitfaden zur <Link to="/blog/de/how-to-recover-from-losing-streak" className="text-kmf-accent hover:underline">Erholung nach einer Verlustserie</Link>. Dieser Artikel ist die Diagnose; jener die Behandlung.
      </P>

      <H2>Die Beweisakte</H2>
      <P>
        Das Kernproblem: Der Trader, der den Drawdown ruhig beurteilen müsste, ist während des Drawdowns nicht verfügbar. Also delegierst du die Aufgabe an die Version von dir, die jetzt verfügbar ist, solange es gut läuft.
      </P>
      <P>
        Eine Beweisakte ist ein kurzes Dokument, das du schreibst, solange du profitabel bist, und liest, wenn du es nicht bist. Sie enthält deine Ausgangswerte — Win Rate, Profit Factor, durchschnittliches R, längste Verlustserie bisher, tiefster Drawdown bisher — und zwei vorab festgelegte Schwellen: die Drawdown-Tiefe, ab der du die Größe reduzierst, und die, ab der du aufhörst und analysierst. Das ist das ganze Dokument. Eine Seite.
      </P>
      <P>
        Ihr Wert liegt nicht in der Information. Diese Zahlen kennst du schon. Ihr Wert liegt darin, dass sie von jemandem geschrieben wurde, dem du vertraust, zu einem Zeitpunkt, an dem er keinen Grund hatte, dich anzulügen — und dass dort in deiner eigenen Handschrift steht, dass ein Drawdown von 15 % schon einmal passiert ist und sich aufgelöst hat. Im Drawdown wirst du ein äußerst überzeugendes Argument dafür produzieren, dass es diesmal anders ist. Die Beweisakte ist das Einzige, was dann mit Daten statt mit Beruhigung dagegenhält.
      </P>
      <P>
        Die Schwellenwerte zählen aus demselben Grund. Ein Limit, das du ruhig festgelegt hast, ist ein echtes Limit. Ein Limit, das du bei −12 % festlegst, ist eine Verhandlung — und die verlierst du.
      </P>

      <Callout title="Halte die Aufzeichnungen vollständig" color="#4FC3F7">
        Eine Beweisakte funktioniert nur, wenn die zugrunde liegenden Daten vollständig sind — auch die roten Phasen. K.M.F. Trading Journal erfasst Planeinhaltung, R-Vielfache und Ausführungsfehler neben dem P/L, sodass die Diagnose oben genau dann verfügbar bleibt, wenn dein Gedächtnis am unzuverlässigsten ist.
      </Callout>

      <Divider />

      <H2>Was sich wirklich ändert, wenn du profitabel wirst</H2>
      <P>
        Die meisten Trader halten Profitabilität für eine Ziellinie: erreichen, und die psychologische Schwierigkeit ist vorbei. Sie ist eher ein Übergang. Die konkreten Belastungen ändern sich, und niemand warnt dich vor den neuen.
      </P>
      <Ul items={[
        'Der Einsatz steigt. Geld zu verlieren, das du nie wirklich hattest, ist verkraftbar. Eine über Jahre aufgebaute Erfolgsbilanz zu verlieren, ist ein anderes Gewicht — und der Markt nimmt darauf keine Rücksicht.',
        'Deine Fehler werden subtiler. Anfänger brechen offensichtliche Regeln. Profitable Trader brechen raffinierte — ein etwas zu früher Einstieg, ein minimal aufgeweichter Filter —, die im Journal viel schwerer zu erkennen und viel leichter zu rechtfertigen sind.',
        'Langeweile wird zu einem echten Risiko. Ein funktionierendes System ist repetitiv. Trader, die Aufregung brauchten, um dabeizubleiben, führen sie unbewusst wieder ein — meist über Größe oder Häufigkeit.',
        'Die Erholungsmathematik wird härter. Auf einem größeren Konto ist derselbe prozentuale Drawdown ein viel größerer absoluter Betrag, und dein Nervensystem reagiert auf absolute Beträge, egal was der Prozentsatz sagt.',
        'Niemand gratuliert dir zu einem flachen Monat, in dem du korrekt ausgeführt hast. Die Bestätigung von außen, die mit der Gewinnserie kam, verschwindet genau dann, wenn Disziplin die meiste Kraft kostet.',
      ]} />
      <P>
        Nichts davon spricht dagegen, profitabel zu werden. Es spricht dagegen, Profitabilität als Ende der psychologischen Arbeit zu betrachten. Der Trader, der das dritte Jahr übersteht, ist nicht der, der eine bessere Strategie gefunden hat als der, der aufgegeben hat. Meist ist es dieselbe Strategie. Der Unterschied: Einer von beiden hat sie weiter ausgeführt, durch die Phase hindurch, in der sie kaputt aussah.
      </P>

      <Callout title="Welcher Druck trifft dich am stärksten?" color="#FFB300">
        Identitätsbedrohung wirkt nicht bei jedem Trader gleich — es hängt davon ab, welche Biases deine Entscheidungen dominieren. Der kostenlose <Link to="/tools/trader-personality-test" className="text-kmf-accent hover:underline">Trader-Persönlichkeitstest</Link> ermittelt deinen dominanten Bias in 16 Fragen und gibt dir drei konkrete Gegenmaßnahmen.
      </Callout>

      <Takeaways items={[
        'Der Drawdown eines Anfängers kostet Geld. Der Drawdown eines profitablen Traders kostet Geld plus den Beleg, dass er kompetent ist — und Identitätsbedrohungen lösen eine weit zerstörerischere Reaktion aus als finanzielle.',
        'Die Verhaltensweisen, die den psychischen Schmerz am schnellsten lindern (optimieren, Größe erhöhen, Strategie wechseln), sind genau die, die einen funktionierenden Edge am schnellsten zerstören. Erleichterung ist das Warnzeichen, nicht das Ziel.',
        'Eine profitable Phase ist Können plus günstige Varianz. Wer alles dem Können zuschreibt, schreibt den Drawdown garantiert komplett dem Verlust des Könnens zu. Beurteile den Motor (Expectancy), nicht das Wetter (Equity-Kurve).',
        'Diagnostiziere mit Prozessdaten, nie mit dem P/L: Planeinhaltung über 90 %, Verluste bei etwa −1R gedeckelt und unveränderte Einstiegskriterien bedeuten Varianz, keine kaputte Strategie — egal, wie rot der Monat aussieht.',
        'Wenn der Edge eines profitablen Traders wirklich bricht, liegt es meist daran, dass er aufgehört hat, ihn auszuführen — als Reaktion auf den Drawdown. Der Drawdown zerstört den Edge selten; die Reaktion darauf schon.',
        'Schreib deine Beweisakte, solange du profitabel bist — Ausgangswerte plus zwei vorab festgelegte Drawdown-Schwellen. Ruhig gewählte Limits sind echte Limits; bei −12 % gewählte Limits sind Verhandlungen, die du verlierst.',
        'Lass dein Journal in einer roten Phase nie verstummen. Die einzige Phase, die dir sagen kann, ob dein Edge kaputt ist, ist die, die du am liebsten nicht festhalten würdest.',
      ]} />
    </BlogArticleLayout>
  );
}
