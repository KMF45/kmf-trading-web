import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, Divider, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

export default function TradingScamsFakeGurusDe() {
  return (
    <BlogArticleLayout
      slug="trading-scams-fake-gurus"
      lang="de"
      title="Der Lambo im Thumbnail: Wie du Trading-Betrug und falsche Gurus erkennst, bevor sie dich erkennen"
      metaTitle="Trading-Betrug und falsche Gurus: 9 Warnsignale, bevor du zahlst | K.M.F."
      metaDescription="Amerikaner meldeten 2024 Verluste von 5,7 Milliarden Dollar durch Anlagebetrug — mehr als durch jede andere Betrugsart. Wie falsche Trading-Gurus, Signalgruppen und „Account Manager“ arbeiten, welche Warnsignale sie alle teilen, und ein 60-Sekunden-Test, der dein Geld schützt."
      date="2. Dezember 2026"
      dateISO="2026-12-02"
      readTime="12 Min. Lesezeit"
      category="Psychologie"
      categoryColor="#CE93D8"
      relatedArticles={[
        { slug: 'trading-vs-gambling', title: 'When Trading Becomes Gambling (And How to Avoid It)', category: 'Psychology' },
        { slug: 'strategy-is-not-enough', title: 'The Perfect Strategy Myth: Why the Same Setup Makes One Trader Rich and Another Broke', category: 'Psychology' },
        { slug: 'is-100-enough-to-start-forex', title: 'Is $100 Enough to Trade Forex? The Brutal Truth', category: 'Risk Management' },
      ]}
      faqItems={[
        { question: 'Woran erkenne ich, ob ein Trading-Guru ein Betrüger ist?', answer: 'Verlange eine einzige Sache: eine vollständige, überprüfbare Aufstellung aller Trades, einschließlich der Verlierer, über mindestens mehrere Monate — idealerweise ein Live-Konto, das mit einem unabhängigen Tracker verbunden ist. Seriöse Trader können dir ihren Prozess und ihre Verluste zeigen. Betrüger zeigen Screenshots von Gewinnen, Lifestyle-Fotos und Erfahrungsberichte, und ihr Geld stammt aus deinem Abo, deiner Kursgebühr oder deiner Einzahlung, nicht aus dem Trading.' },
        { question: 'Lohnen sich kostenpflichtige Signalgruppen?', answer: 'Meistens nicht, und zwar aus einem strukturellen Grund: Wenn die Signale einen verlässlichen Edge hätten, wäre es das am wenigsten profitable, sie für eine Monatsgebühr zu verkaufen. Selbst ehrliche Anbieter veröffentlichen selten eine vollständige, geprüfte Erfolgsbilanz, und Einstiege zu kopieren, ohne die Begründung zu verstehen, lehrt dich nichts, was du nutzen kannst, wenn die Gruppe verschwindet.' },
        { question: 'Was ist „Pig Butchering“ oder Betrug mit einem „Account Manager“?', answer: 'Es ist ein langfristig angelegter Anlagebetrug. Ein freundlicher Fremder — oft kennengelernt über eine „falsch zugestellte“ Nachricht, soziale Medien oder eine Dating-App — baut langsam Vertrauen auf und stellt dann eine Trading-Plattform oder einen „Account Manager“ vor, der auf einer vom Betrüger kontrollierten Website gefälschte Gewinne anzeigt. Kleine Auszahlungen funktionieren anfangs manchmal. Sobald das Opfer einen großen Betrag einzahlt, stoppen die Auszahlungen, und es werden neue „Gebühren“ oder „Steuern“ verlangt, um das Geld freizugeben.' },
        { question: 'Wie viel Geld verlieren Menschen durch Anlagebetrug?', answer: 'Sehr viel, und die Zahlen steigen. Die US-Verbraucherschutzbehörde FTC meldete, dass Verbraucher 2024 durch Anlagebetrug 5,7 Milliarden Dollar verloren haben — mehr als in jeder anderen Betrugskategorie —, bei einem Medianverlust von über 9.000 Dollar. Das FBI verzeichnete im selben Jahr separat rund 6,57 Milliarden Dollar Verluste durch Anlagebetrug. Beide Zahlen umfassen nur Menschen, die es gemeldet haben.' },
        { question: 'Was soll ich tun, wenn ich glaube, betrogen worden zu sein?', answer: 'Hör sofort auf, Geld zu überweisen — auch keine „Freigabegebühr“ oder „Steuer“, die verlangt wird, um dein Guthaben freizuschalten; das ist Teil des Betrugs. Sichere alle Nachrichten, Wallet-Adressen und Transaktionsbelege, kontaktiere deine Bank oder Börse und erstatte Anzeige bei der Polizei; informiere zusätzlich die Finanzaufsicht (in Deutschland die BaFin). Sei sehr vorsichtig bei jedem, der dich danach kontaktiert und anbietet, dein Geld gegen Gebühr zurückzuholen: Recovery-Betrug zielt gezielt auf frühere Opfer.' },
      ]}
      howToSteps={[
        { name: 'Frag, womit die Person tatsächlich Geld verdient', text: 'Finde vor allem anderen heraus, woher ihr Einkommen stammt. Kommt es aus Kursen, Abos, Affiliate-Links oder deinen Einzahlungen statt aus ihrem eigenen Trading, liegt ihr Interesse darin, dir etwas zu verkaufen — nicht darin, gut zu traden.' },
        { name: 'Verlange eine vollständige, überprüfbare Erfolgsbilanz', text: 'Bitte um alle Trades über Monate, einschließlich der Verlierer, idealerweise von einem Live-Konto mit unabhängigem Tracker. Screenshots von Gewinn-Trades sind keine Erfolgsbilanz.' },
        { name: 'Prüfe die Regulierung selbst', text: 'Suche die Firma oder Person im offiziellen Register einer Finanzaufsicht wie BaFin, FCA, den ESMA-Mitgliedsbehörden, SEC oder CFTC. Nutze die Website der Behörde selbst, niemals einen Link von der Person, die du überprüfst.' },
        { name: 'Teste die Auszahlung, bevor du der Plattform vertraust', text: 'Zahle nie einen großen Betrag auf eine Plattform ein, zu der dich ein Fremder gebracht hat. Hast du bereits eingezahlt, beantrage eine Auszahlung — jede neue Gebühr, Steuer oder Verzögerung, die verlangt wird, um dein Geld freizugeben, ist ein Warnsignal.' },
        { name: 'Schlaf über jedes dringende Angebot', text: 'Warte mindestens 24 Stunden, bevor du für irgendetwas rund ums Trading bezahlst, das mit einer Frist kommt. Echte Chancen überstehen eine Nacht. Druck ist ein Verkaufswerkzeug, keine Marktbedingung.' },
      ]}
    >
      <Intro>
        Du erinnerst dich wahrscheinlich an den ersten. Es war spät, du hast gescrollt, und da war er: ein junger Mann, an einen mattschwarzen Sportwagen gelehnt, den Laptop aufgeklappt auf der Motorhaube, hinter ihm leuchtete ein grüner Chart. „Mit 22 habe ich meinen Job gekündigt“, stand darunter. „Kommentiere GOLD und ich schicke dir die Strategie.“ Du hast nicht kommentiert. Aber du hast dir das Video zweimal angesehen. Und irgendwo im Hinterkopf flüsterte eine kleine, müde Stimme: <em>Was, wenn es stimmt — und ich der Einzige bin, der es nicht macht?</em> Diese Stimme ist keine Dummheit. Sie ist Hoffnung, und Hoffnung ist das Wertvollste, was ein Betrüger finden kann. In diesem Artikel geht es darum, sie zu schützen.
      </Intro>

      <StatsStrip items={[
        { value: 5.7, decimals: 1, prefix: '$', suffix: ' Mrd.', label: <>gemeldete Verluste durch Anlagebetrug<br />in den USA 2024 (FTC)</> },
        { value: 9000, decimals: 0, prefix: '$', suffix: '+', label: <>Medianverlust pro Opfer,<br />das Geld verloren hat (FTC)</> },
        { value: 56, decimals: 0, suffix: ' %', label: <>der untersuchten Finfluencer gaben Ratschläge,<br />die im Schnitt Geld verloren</> },
      ]} />

      <H2>Das älteste Geschäftsmodell im Trading</H2>
      <P>
        Jeder Trader stößt irgendwann auf dieselbe leise Frage: <em>Wenn diese Person wirklich mit Trading Geld verdienen kann, warum ist sie dann so beschäftigt damit, mir etwas zu verkaufen?</em>
      </P>
      <P>
        Halte an dieser Frage fest, denn sie öffnet fast alles andere. Trading ist schwer. Eine Strategie mit echtem Edge ist selten, zerbrechlich und — wenn sie funktioniert — mit eigenem Kapital gehandelt weit profitabler, als sie für 97 Dollar im Monat zu verkaufen. Kurse, Signale und „Mentoring“ zu verkaufen ist dagegen einfach, unbegrenzt skalierbar und bringt Geld, ob der Käufer gewinnt oder verliert. Das ist kein moralisches Urteil über jeden, der Trading unterrichtet. Es beschreibt nur, wo das Geld zuverlässig liegt.
      </P>
      <P>
        Die Zahlen zeigen, wie groß dieses Geschäft geworden ist. 2024 meldeten Amerikaner der Verbraucherschutzbehörde FTC Verluste von <strong>5,7 Milliarden Dollar</strong> durch Anlagebetrug — mehr als in jeder anderen Betrugskategorie und 24 % mehr als im Vorjahr. Das Internet Crime Complaint Center des FBI verzeichnete für dasselbe Jahr separat <strong>6,57 Milliarden Dollar</strong> Verluste durch Anlagebetrug. Und das sind nur die, die sich gemeldet haben. Viele tun es nie, weil die Scham, hereingelegt worden zu sein, oft schwerer wiegt als das Geld selbst.
      </P>

      <H2>Die Besetzung</H2>
      <P>
        Betrug im Trading hat erkennbare Formen. Sobald du sie klar gesehen hast, verlieren sie den größten Teil ihrer Macht.
      </P>

      <H3>Der Lifestyle-Guru</H3>
      <P>
        Er verkauft das Gefühl, nicht die Methode. Die gemietete Villa, die Flughafen-Lounge, das Bündel Bargeld, aufgefächert auf einem Hotelbett. Achte darauf, was nie zu sehen ist: ein ganzer Monat an Trades, eine Verlustwoche, ein Drawdown. Das echte Leben eines Traders besteht vor allem aus Warten, Journal führen und Stillhalten. Das verkauft sich nicht. Also wird es nie gezeigt.
      </P>

      <H3>Die Signalgruppe</H3>
      <P>
        Ein Telegram- oder Discord-Kanal, eine Monatsgebühr und ein Strom von „BUY GOLD NOW“-Alerts. Gewinner werden lautstark mit Screenshots gefeiert. Verlierer verschwinden leise oder werden umgeschrieben zu „Wir wurden ausgestoppt, haben das Risiko aber perfekt gemanagt“. Die vollständige Bilanz kannst du nie prüfen, weil es keine vollständige Bilanz gibt — nur einen Zusammenschnitt der Highlights.
      </P>

      <H3>Der Finfluencer</H3>
      <P>
        Nicht immer bewusster Betrug — manchmal einfach ein selbstsicherer Mensch mit einer Kamera und einem guten Monat. Aber Selbstsicherheit ist kein Können. Eine Studie von Kakhbod, Kazempour, Livdan und Schürhoff über Finfluencer auf der Plattform StockTwits stufte 56 % von ihnen als <em>„antiskilled“</em> ein: Wer ihren Ratschlägen folgte, verlor im Schnitt Geld. Die unbequeme Wendung: Gerade diese hatten <em>mehr</em> Follower als die wirklich fähigen. Ihre Beiträge waren optimistischer, aufregender — und erzeugten mehr Interaktion. Der Algorithmus belohnt keine Treffsicherheit. Er belohnt Aufmerksamkeit.
      </P>

      <H3>Der freundliche Fremde und der „Account Manager“</H3>
      <P>
        Das ist die grausamste Variante, und sie beginnt selten mit Trading. Eine „falsch zugestellte“ Nachricht. Ein netter Mensch auf einer Dating-App. Wochen von Guten-Morgen-Nachrichten und Gesprächen, die echt wirken. Dann, ganz sanft: „Mein Onkel hat mir beigebracht, wie man mit Krypto tradet. Ich zeig’s dir.“ Die Plattform sieht professionell aus. Deine kleine Einzahlung wächst wunderbar. Sogar eine kleine Auszahlung klappt. Dann zahlst du deine Ersparnisse ein — und plötzlich gibt es eine „Steuer“, eine „Verifizierungsgebühr“, eine „Freigabegebühr“. Die Gewinne waren nie echt. Der Freund auch nicht. Ermittler nennen das <em>Pig Butchering</em>, weil das Opfer vor der Schlachtung gezielt mit Vertrauen gemästet wird.
      </P>

      <Callout title="Wenn dir jemand, den du online kennengelernt hast, Trading beibringt" color="#FF5252">
        Halt an. Ein Fremder, der eine Beziehung zu dir aufbaut und dir dann eine Trading-Plattform vorstellt, ist das teuerste Muster im gesamten Anlagebetrug. Echte Freunde schleusen deine Ersparnisse nicht über eine Website, von der du noch nie gehört hast.
      </Callout>

      <Divider />

      <H2>Die neun Warnsignale</H2>
      <P>
        Verschiedene Kostüme, dasselbe Skelett. Fast jeder Trading-Betrug trägt mehrere davon:
      </P>
      <Table
        headers={['Warnsignal', 'Was sie sagen', 'Was es wirklich bedeutet']}
        rows={[
          ['Garantierte Renditen', '„10 % im Monat, garantiert“', { value: 'Kein seriöser Trader kann Renditen versprechen. Eine Garantie ist ein Verkaufsspruch.', color: 'red' }],
          ['Dringlichkeit', '„Nur noch 3 Plätze — heute Abend verdoppelt sich der Preis“', { value: 'Druck, damit du nicht nachdenkst. Märkte schließen nicht für immer.', color: 'red' }],
          ['Screenshots statt Bilanz', '„Schau dir diesen +4.800-$-Trade an“', { value: 'Ein Gewinn-Trade beweist nichts. Wo sind die anderen 200?', color: 'red' }],
          ['Lifestyle als Beweis', 'Autos, Villen, Bargeld, Flughäfen', { value: 'Beweis für Ausgeben oder Mieten, nicht für Trading-Gewinn.', color: 'red' }],
          ['Geheimes System', '„Die Banken wollen nicht, dass du das weißt“', { value: 'Echte Methoden lassen sich erklären. Das Geheimnis schützt den Verkäufer.', color: 'red' }],
          ['Zahlen, um auszuzahlen', '„Zahl die 20 % Steuer, dann geben wir deine Gewinne frei“', { value: 'Dein Geld ist schon weg. Schick nichts mehr hinterher.', color: 'red' }],
          ['Kontakt außerhalb der Plattform', '„Schreib mir auf WhatsApp, nicht hier“', { value: 'Du wirst weg von Belegen und Moderation gelockt.', color: 'gold' }],
          ['Belohnung fürs Anwerben', '„Bring 3 Freunde mit und dein Abo ist gratis“', { value: 'Einkommen aus Anwerbung, nicht aus Trading. Eine getarnte Pyramide.', color: 'gold' }],
          ['Keine oder falsche Regulierung', '„Wir sind offshore registriert — das ist sicherer“', { value: 'Prüfe das Register der Aufsichtsbehörde selbst.', color: 'gold' }],
        ]}
      />
      <P>
        Ein Warnsignal verdient einen eigenen Satz, weil es gerade die erwischt, die schon spüren, dass etwas nicht stimmt: <strong>Jede Forderung nach Geld, um dein Geld freizugeben, ist der Betrug selbst</strong> — kein Schritt auf dem Weg hinaus.
      </P>

      <H2>Warum auch kluge Menschen darauf hereinfallen</H2>
      <P>
        Es ist verlockend zu glauben, Betrug treffe nur die Unvorsichtigen. Tut er nicht. Er trifft die Müden, die Hoffnungsvollen und die, die Pech hatten — also irgendwann jeden von uns.
      </P>
      <Ul items={[
        'Er kommt im richtigen Moment. Nach einer Verlustserie, einer Kündigung, einer Trennung, einem Monat, in dem die Rechnungen nicht aufgingen. Betrug braucht dich nicht naiv. Er braucht dich verletzlich, und das Leben liefert solche Momente zuverlässig.',
        'Er verkauft eine Abkürzung am langweiligen Teil vorbei. Echter Fortschritt im Trading ist langsam: kleines Risiko, Hunderte Trades, ehrliche Auswertung. Ein Guru bietet an, all das zu überspringen. Ein Teil von dir weiß, dass es zu schön ist, um wahr zu sein. Ein anderer Teil ist einfach so müde vom Langsamen.',
        'Er leiht sich das Vertrauen anderer. Hunderte Kommentare wie „Das hat mein Leben verändert“. Viele sind gefälscht, manche bezahlt, und manche stammen von echten Menschen, die ihr Geld bloß noch nicht verloren haben.',
        'Er gibt dir das Gefühl, auserwählt zu sein. „Ich nehme nicht jeden.“ Exklusivität schmeichelt, und Schmeichelei senkt die Deckung schneller als jedes Argument.',
        'Er nutzt bereits gezahlte Kosten aus. Wer für den Kurs bezahlt hat und zugibt, dass er wertlos war, gibt zu, hereingelegt worden zu sein. Also zahlen Menschen stattdessen für den „Fortgeschrittenen“-Kurs.',
      ]} />
      <P>
        Aufsichtsbehörden behandeln inzwischen schon die Werbung selbst als Straftat. 2024 klagte die britische Financial Conduct Authority neun Personen an — darunter Reality-TV-Stars — wegen eines Instagram-Kontos, das ein nicht zugelassenes Forex-Trading-Programm an Millionen Follower bewarb. Die Follower waren nicht dumm. Sie wurden von Gesichtern überzeugt, die sie kannten und denen sie zu vertrauen glaubten.
      </P>

      <Callout title="Ein sanfter Hinweis, falls es dir schon passiert ist" color="#CE93D8">
        Wenn du für einen Kurs bezahlt hast, der dir nichts beigebracht hat, oder in einer Gruppe, der du vertraut hast, Geld verloren hast, bist du in sehr großer Gesellschaft — und die Scham ist genau das, was Opfer schweigen und Betrüger im Geschäft hält. Melde es, sprich darüber und betrachte es als Lehrgeld, das du nie ein zweites Mal zahlst. Der Trader, der diese Lektion gelernt hat, ist weit sicherer als der, dem sie noch bevorsteht.
      </Callout>

      <Divider />

      <H2>Der 60-Sekunden-Test</H2>
      <P>
        Du musst kein Experte sein, um dich zu schützen. Du brauchst fünf Fragen, ruhig gestellt, bevor irgendein Geld fließt:
      </P>
      <Ul items={[
        'Woher kommt das Einkommen dieser Person wirklich — aus Trading oder aus dem, was sie mir verkauft?',
        'Kann ich jeden Trade sehen, einschließlich der Verluste, über Monate — aus einer Quelle, die sie nicht kontrolliert?',
        'Steht diese Firma oder Person im offiziellen Register einer Finanzaufsicht, das ich selbst geprüft habe?',
        'Werde ich gedrängt? Würde dieses Angebot eine Nacht Bedenkzeit überleben?',
        'Wenn ich Geld einzahle, kann ich es wieder abheben — ohne dafür etwas zu bezahlen?',
      ]} />
      <P>
        Wenn dich eine Antwort beunruhigt, ist diese Unruhe eine Information. Schließ den Tab. Der Markt ist morgen noch da — und deine Ersparnisse auch.
      </P>

      <H2>Das Gegenmittel: deine eigenen Zahlen</H2>
      <P>
        Hier ist der tiefste Grund, warum Betrug funktioniert: Die meisten Trader kennen ihre eigenen Zahlen nicht. Wenn du deine Win Rate, dein durchschnittliches R oder deine echte <Link to="/blog/de/trading-expectancy-explained" className="text-kmf-accent hover:underline">Expectancy</Link> nicht kennst, haben die selbstsicheren Behauptungen eines Fremden nichts, woran sie abprallen könnten. Jedes Versprechen klingt plausibel, weil dir ein Vergleichswert fehlt.
      </P>
      <P>
        Ein Trader, der ein ehrliches Journal führt, ist sehr schwer hereinzulegen. Verspricht dir jemand 10 % im Monat, weißt du, was 10 % im Monat in deinen eigenen Daten erfordern würden — und wie weit das von allem entfernt ist, was du je gesehen hast. Zeigt dir jemand einen einzigen grünen Screenshot, weißt du, dass ein Trade nichts aussagt; du hast deine eigenen Ergebnisse <Link to="/blog/de/how-many-trades-to-know-strategy-works" className="text-kmf-accent hover:underline">Dutzende Trades lang</Link> schwanken sehen, bevor sie etwas bedeuteten. Selbsterkenntnis ist der beste Betrugsfilter, der je erfunden wurde.
      </P>
      <P>
        Sie füllt auch die Leere, von der Betrug lebt. Die Anziehungskraft eines Gurus ist am stärksten, wenn du dich verloren fühlst — wenn sich dein Trading wie <Link to="/blog/de/trading-vs-gambling" className="text-kmf-accent hover:underline">Glücksspiel</Link> anfühlt und du verzweifelt willst, dass dir jemand Gewissheit gibt. Eine klare Aufzeichnung dessen, was du tust, was funktioniert und was nicht, ersetzt diese Verzweiflung durch Richtung. Du hörst auf, nach einem Retter zu suchen, weil du endlich deinen eigenen Weg siehst.
      </P>

      <Callout title="Bau dir den Maßstab, den Betrüger nicht fälschen können" color="#4FC3F7">
        K.M.F. Trading Journal erfasst bei jedem Trade deine Win Rate, R-Vielfachen, deinen Profit Factor und deine Planeinhaltung, sodass du immer weißt, wie realistische Performance aussieht — deine eigene. Wenn ein Versprechen nicht zur Realität passt, siehst du es sofort.
      </Callout>

      <H2>Wie echte Hilfe aussieht</H2>
      <P>
        Nichts davon heißt, dass du niemandem vertrauen solltest. Gute Lehrer gibt es, und von ihnen zu lernen kann dir Jahre sparen. Sie sehen nur ganz anders aus als der Mann am Auto.
      </P>
      <Ul items={[
        'Sie sprechen über Verluste so offen wie über Gewinne und stellen das Risikomanagement in den Mittelpunkt von allem.',
        'Sie erklären ihre Überlegungen so, dass du eines Tages ohne sie auskommst.',
        'Sie versprechen nie Renditen und drängen dich nie.',
        'Sie freuen sich, wenn du sie überprüfst, und haben nichts dagegen, wenn du dir Zeit für die Entscheidung nimmst.',
        'Ihre ehrliche Botschaft ist meist ein wenig enttäuschend: kleines Risiko, Geduld, Journal, viele Monate. Diese Enttäuschung ist der Klang der Wahrheit.',
      ]} />
      <P>
        Trading wird nie das Leben aus dem Thumbnail sein. An seinen besten Tagen ist es leiser und weit erfüllender: ein Mensch an einem Schreibtisch, der genau weiß, was er tut und warum — und dem man keinen Traum verkaufen kann, weil er bereits einen echten baut.
      </P>

      <Takeaways items={[
        'Anlagebetrug ist die teuerste Betrugskategorie in den USA: 5,7 Milliarden Dollar gemeldete Verluste 2024 (FTC), bei einem Medianverlust von über 9.000 Dollar — und viele Opfer melden sich nie.',
        'Frag immer, woher das Geld eines Gurus wirklich kommt. Ein echter Edge ist gehandelt mehr wert als für eine Monatsgebühr verkauft.',
        'In einer Studie über Finfluencer gaben 56 % Ratschläge, die im Schnitt Geld verloren — und sie hatten mehr Follower als die fähigen. Beliebtheit ist kein Beweis.',
        'Die neun Warnsignale: Garantien, Dringlichkeit, Screenshots statt Bilanz, Lifestyle als Beweis, geheime Systeme, Zahlen fürs Auszahlen, Kontakt außerhalb der Plattform, Belohnung fürs Anwerben und fehlende Regulierung.',
        'Jede Forderung nach Geld, um dein Geld freizugeben, ist der Betrug selbst. Hör auf zu zahlen, sichere die Belege und melde es.',
        'Betrug gelingt durch verletzliche Momente, nicht durch Dummheit. Wenn es dir passiert ist, melde es und betrachte es als Lehrgeld, das du nie ein zweites Mal zahlst.',
        'Dein eigenes Journal ist der beste Schutz: Wenn du deine echten Zahlen kennst, klingen unmögliche Versprechen unmöglich.',
      ]} />
    </BlogArticleLayout>
  );
}
