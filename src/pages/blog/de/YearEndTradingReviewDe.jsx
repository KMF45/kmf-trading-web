import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function YearEndTradingReviewDe() {
  return (
    <BlogArticleLayout
      slug="year-end-trading-review"
      lang="de"
      title="Trading-Jahresrückblick: Was 2026 dir verrät, bevor du 2027 wieder Geld riskierst"
      metaTitle="Trading-Jahresrückblick: 7 Fragen vor 2027 | K.M.F."
      metaDescription="Dein Kontostand ist dieses Jahr gestiegen. Aber hast du wirklich Geld verdient? Sieben Fragen mit Rechenbeispielen zeigen, wie dein Trading-Jahr tatsächlich war."
      date="7. Dezember 2026"
      dateISO="2026-12-07"
      readTime="6 Min. Lesezeit"
      category="Verbesserung"
      categoryColor="#FFB300"
      relatedArticles={[
        { slug: 'weekly-trading-review-template', title: 'Wie du ein wöchentliches Trading-Review machst (mit komplettem Template)', category: 'Improvement' },
        { slug: 'how-many-trades-to-know-strategy-works', title: 'Wie viele Trades brauchst du, um zu wissen, ob deine Strategie funktioniert?', category: 'Statistics' },
        { slug: 'when-to-withdraw-trading-profits', title: 'Wann du Trading-Gewinne abheben solltest (und warum Nie-Abheben still deine Disziplin ruiniert)', category: 'Discipline' },
      ]}
      faqItems={[
        { question: 'Wie berechne ich meinen echten Trading-Gewinn fürs Jahr?', answer: 'Nimm den Kontostand am Ende, zieh den Kontostand vom Anfang und alle Einzahlungen ab und rechne alle Auszahlungen dazu. Wenn an einem der beiden Tage Positionen offen sind, nimm die Equity statt des Kontostands.' },
        { question: 'Wann sollte ich den Jahresrückblick machen?', answer: 'Nach deinem letzten Trade des Jahres oder wenn du in die Weihnachtspause gehst. Plane etwa zwei Stunden ein, ohne offene Charts.' },
        { question: 'Was, wenn ich dieses Jahr nur wenige Trades hatte?', answer: 'Mach den Rückblick trotzdem, aber nimm die Zahlen als Hinweise. Unter etwa hundert Trades kann Glück Können leicht verdecken oder vortäuschen. Wie oft du dich an deine Regeln gehalten hast, lohnt sich trotzdem zu wissen.' },
        { question: 'Sollte ich Verlusttrades vor Jahresende schließen?', answer: 'Nur wenn der Grund, sie zu halten, weggefallen ist oder eine Steuerberatung in deinem Land dazu rät. Das Datum allein ist kein Grund, einen Trade zu schließen.' },
      ]}
      howToSteps={[
        { name: 'Finde heraus, was du wirklich verdient hast', text: 'Kontostand am Ende minus Kontostand am Anfang, minus Einzahlungen, plus Auszahlungen.' },
        { name: 'Nimm deine drei besten Trades heraus', text: 'Schau, wie viel vom Jahr an ihnen hing und ob du sie wieder machen könntest.' },
        { name: 'Sieh dir deine drei schlechtesten an', text: 'Vergleiche jeden Verlust mit dem Risiko, das du geplant hattest.' },
        { name: 'Teile deine Trades danach auf, ob du dich an den Plan gehalten hast', text: 'Vergleiche das durchschnittliche Ergebnis der beiden Gruppen.' },
        { name: 'Rechne zusammen, was dich Trading gekostet hat', text: 'Spreads, Kommissionen, Swaps, Abos, Daten und Challenge-Gebühren.' },
        { name: 'Untersuche deinen größten Drawdown', text: 'Notiere, wie tief er war und wie du dich dabei verhalten hast.' },
        { name: 'Such dir eine einzige Regel für den Januar aus', text: 'So konkret, dass du mit Ja oder Nein sagen kannst, ob du sie eingehalten hast.' },
      ]}
    >
      <Intro>
        Angenommen, du bist mit 5.000 $ ins Jahr gestartet und beendest es mit 7.100 $. Fühlt sich nach einem guten Jahr an. 42 % im Plus, vielleicht erzählst du es sogar beim Weihnachtsessen. Dann schaust du auf deinen Kontoauszug und erinnerst dich an die 3.000 $, die du im April eingezahlt, und die 500 $, die du im August abgehoben hast. Rechnest du noch mal nach, hast du 400 $ verloren.
      </Intro>

      <StatsStrip items={[
        { value: 145, suffix: ' %', label: <>mehr neue Selbstverpflichtungen<br />zum Jahresanfang (Dai et al., 2014)</> },
        { value: 100, suffix: ' %', label: <>Gewinn brauchst du, um 50 % Drawdown<br />wieder aufzuholen</> },
        { value: 1, label: <>Regel, die du im Januar änderst.<br />Nicht zehn</> },
      ]} />

      <P>
        Der Fehler passiert schnell, und böse Absicht steckt nicht dahinter. Einzahlungen tun nicht weh, Verluste verteilen sich über Monate, und am Ende erzählt der Kontostand eine Geschichte, die niemand überprüft hat. Beim Jahresrückblick überprüfst du sie. Nimm dir zwei Stunden, mach die Charts zu und beantworte sieben Fragen.
      </P>

      <H2>1. Was habe ich wirklich verdient?</H2>
      <P>Vier Zahlen, alle in deiner Kontohistorie:</P>
      <Table
        headers={['', 'Betrag']}
        rows={[
          ['Kontostand am 31. Dezember', '7.100 $'],
          ['Minus Kontostand am 1. Januar', '−5.000 $'],
          ['Minus alle Einzahlungen', '−3.000 $'],
          ['Plus alle Auszahlungen', '+500 $'],
          ['Was du wirklich verdient hast', { value: '−400 $', color: 'red' }],
        ]}
      />
      <P>
        Wenn an einem der beiden Tage Trades offen sind, nimm die Equity statt des Kontostands. Du hast mehrere Konten? Rechne jedes einzeln und zähl alles zusammen, auch das, an das du lieber nicht denkst. Das zählt ebenfalls.
      </P>

      <H2>2. Was bleibt ohne meine drei besten Trades?</H2>
      <P>
        Stell dir ein Jahr mit 120 Trades und 18R Gewinn vor, wobei 1R dein Risiko pro Trade ist. Die drei besten brachten +6R, +5R und +4R, zusammen 15R. Die anderen 117 Trades, all die Morgen und der ganze Stress, brachten also 3R.
      </P>
      <P>
        Das muss keine schlechte Nachricht sein. Wenn du Trends folgst, sollen ein paar große Gewinner den Rest bezahlen. Die Frage ist, ob du diese drei Trades noch einmal machen könntest. War es dein normales Setup, gehalten wie im Plan? Gut, dann pass auf das auf, was dir beim Halten geholfen hat. Oder hattest du vergessen, ein Ziel zu setzen, und Glück gehabt? Dann war dein Jahr dünner, als es aussieht.
      </P>

      <H2>3. Und meine drei schlechtesten?</H2>
      <P>
        Jetzt das unangenehme Ende der Liste. Im selben erfundenen Jahr waren die drei schlechtesten Trades −3R, −2,5R und −2R. Mit einem Stop, der da bleibt, wo du ihn gesetzt hast, hätte jeder etwa 1R kosten dürfen. Du hast 7,5R statt 3R verloren, drei Trades haben dich also 4,5R extra gekostet. Ein Viertel des Jahresgewinns, weg in drei schlechten Nachmittagen.
      </P>
      <P>
        Manchmal ist es wirklich eine Kurslücke übers Wochenende, und du konntest wenig tun. Öfter steckt ein verschobener Stop dahinter oder gar keiner. Lies deine Notizen von diesen Tagen und schreib auf, was kurz davor war. Falls es ein anderer Verlust war, wird dir unser Artikel über <A to="/blog/de/revenge-trading">Revenge Trading</A> bekannt vorkommen.
      </P>

      <H2>4. Wie lief es, wenn ich mich an meine Regeln gehalten habe?</H2>
      <P>
        Teile das Jahr in zwei Gruppen: Trades nach Plan und Trades gegen den Plan. Vergleiche das durchschnittliche Ergebnis. Dieser eine Vergleich beantwortet die Frage, über die viele Trader den ganzen Januar grübeln: Brauche ich eine neue Strategie, oder muss ich mich nur an die alte halten?
      </P>
      <P>
        Pass auf, wie du die einzelnen Trades bewertest. 1988 zeigten Jonathan Baron und John Hershey, dass Menschen ein und dieselbe Entscheidung für klüger halten, wenn sie zufällig gut ausgeht. Sie nannten das „Outcome Bias“, und eine Wiederholung der Studie von 2023 kam zum gleichen Ergebnis. Also: Deck die Gewinnspalte mit der Hand ab, entscheide, ob der Trade nach Plan war, und schau erst dann, was er gebracht hat.
      </P>
      <P>
        Wenn du nie notiert hast, ob du dich an den Plan gehalten hast, musst du diesmal schätzen. Und nächstes Jahr kommt genau das als Erstes in <A to="/blog/de/what-to-track-in-a-trading-journal">dein Journal</A>.
      </P>

      <H2>5. Was hat mich Trading gekostet?</H2>
      <P>
        Zuerst Spreads, Kommissionen und Swaps. Dann alles, was nie im Auszug steht: Chart-Abos, Marktdaten, Kurse, Signalgruppen, Challenges von Prop-Firmen. Rechne alles zusammen und teile es durch deine Kontogröße.
      </P>
      <P>
        Ein Beispiel: 120 Trades zu je 4 $ sind 480 $. Dazu 30 $ im Monat für eine Chart-Plattform, macht 840 $. Bei einem Konto von 7.000 $ musst du erst mal 12 % verdienen, nur um bei null zu landen. Manche wechseln wegen weniger die Strategie.
      </P>

      <H2>6. Was habe ich in meiner schlimmsten Phase gemacht?</H2>
      <P>
        Such den tiefsten Rückgang, von einem Höchststand bis zum Tief danach. Wie tief war er? Je weiter es runtergeht, desto schwerer wird der Weg zurück, und zwar schneller, als die meisten denken.
      </P>
      <Table
        headers={['Drawdown', 'Nötiger Gewinn zum Aufholen']}
        rows={[
          ['10 %', { value: '11,1 %', color: 'green' }],
          ['20 %', { value: '25 %', color: 'cyan' }],
          ['30 %', { value: '42,9 %', color: 'gold' }],
          ['50 %', { value: '100 %', color: 'red' }],
        ]}
      />
      <P>
        Dann schau, wie du dich auf dem Weg nach unten verhalten hast. Wurden deine Positionen größer oder kleiner? Hast du öfter gehandelt oder Setups genommen, die du sonst ignorierst? Fast jeder wird im Drawdown ein bisschen zu jemand anderem. Besser, du lernst diese Person jetzt im Dezember kennen, wenn kein Geld auf dem Spiel steht.
      </P>

      <H2>7. Was ist die eine Sache, die ich ändere?</H2>
      <P>
        Inzwischen hast du eine Liste. Streich alles bis auf die Zeile, die dich am meisten gekostet hat.
      </P>
      <P>
        Es gibt einen guten Grund, hier streng zu sein. Hengchen Dai, Katherine Milkman und Jason Riis haben den sogenannten Fresh-Start-Effekt untersucht. Auf einer Website, auf der sich Menschen verbindlich zu Zielen verpflichten, waren neue Verpflichtungen zum Jahresanfang um 145 % wahrscheinlicher. Auch die Besuche von Studierenden im Fitnessstudio nahmen zu, aber nur um rund 12 %. Im Januar sind wir sehr gut im Versprechen und nur ein bisschen besser im Machen. Also versprich dir etwas Kleines.
      </P>
      <Ul items={[
        <><strong className="text-white">Zu vage:</strong> „Ich werde disziplinierter.“</>,
        <><strong className="text-white">Zu viel:</strong> elf neue Regeln und der Wecker auf 5 Uhr.</>,
        <><strong className="text-white">Genau richtig:</strong> „Nach zwei Verlusten an einem Tag höre ich bis morgen auf.“ Das kannst du jeden Abend mit Ja oder Nein beantworten.</>,
      ]} />

      <Callout title="Wenn du nur wenige Trades hattest" color="#4FC3F7">
        Bei weniger als etwa hundert Trades im Jahr sind die Gewinnzahlen nur Hinweise. Glück kann eine gute Strategie verdecken oder eine schlechte gut aussehen lassen, und das länger, als man meint. Hier steht, <A to="/blog/de/how-many-trades-to-know-strategy-works">wie viele Trades du brauchst</A>. Bei deinem Verhalten ist das anders: Wenn du deinen Stop in zwölf von vierzig Trades verschoben hast, brauchst du keine weiteren Daten.
      </Callout>

      <H2>Zwei Fallen im Dezember</H2>
      <H3>Das Jahr retten wollen</H3>
      <P>
        Wenn du zwei Wochen vor Schluss 6 % im Minus bist, ist die Versuchung groß, das noch aufzuholen. Der Markt weiß aber nicht, dass dein Jahr am 31. endet. Rund um die Feiertage wird außerdem weniger gehandelt, Spreads können größer werden, und der Kurs kann ohne guten Grund springen. Kein guter Zeitpunkt, um etwas zu erzwingen.
      </P>
      <H3>Trades wegen des Datums schließen</H3>
      <P>
        Als Terrance Odean 10.000 Brokerkonten untersuchte, fiel der Dezember auf. Von Januar bis November hielten die Leute an Verlusten fest und verkauften Gewinne. Im Dezember drehte sich das um, sie verkauften Verluste bereitwilliger, vor allem aus steuerlichen Gründen. Je nachdem, wo du lebst, kann das sinnvoll sein, frag dazu eine Steuerberatung. Wenn es nicht um Steuern geht, sollte auch das Datum keine Rolle spielen.
      </P>

      <H2>Alles auf eine Seite</H2>
      <P>Am Ende solltest du das hier ausfüllen können:</P>
      <Ul items={[
        '2026 habe ich wirklich verdient oder verloren: ____',
        'Ohne meine drei besten Trades: ____',
        'Meine drei schlechtesten Trades haben mich ____ mehr gekostet als geplant',
        'Durchschnitt, wenn ich mich an meine Regeln gehalten habe: ____R. Wenn nicht: ____R',
        'Kosten insgesamt: ____, also ____ % meines Kontos',
        'Größter Drawdown: ____ %. Was ich dabei gemacht habe: ____',
        'Meine eine Regel für den Januar: ____',
      ]} />
      <P>
        Heb die Seite so auf, dass du sie nächsten Dezember wiederfindest. Egal, was in der ersten Zeile steht: Du gehst mit einem Wissen ins neue Jahr, um das sich die meisten Trader nie bemühen. Und wenn die Zahl schlechter ist als erhofft, ist sie wenigstens echt. Damit kannst du arbeiten.
      </P>

      <Takeaways title="Das Wichtigste" items={[
        'Dein Kontostand ist nicht dein Ergebnis. Zieh Einzahlungen ab und rechne Auszahlungen dazu.',
        'Prüf, was ohne deine drei besten Trades bleibt und was dich die drei schlechtesten zusätzlich gekostet haben.',
        'Bewerte jeden Trade, bevor du auf das Ergebnis schaust.',
        'Zähl alle Kosten mit, auch Abos und Challenge-Gebühren.',
        'Such dir für Januar eine Regel aus, die du mit Ja oder Nein beantworten kannst.',
        'Versuch nicht, das Jahr in den letzten zwei Wochen zu retten.',
      ]} />
    </BlogArticleLayout>
  );
}
