import BlogArticleLayout, {
  Intro, H2, P, Ul, Callout, Takeaways, Table, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function BestTimeToTradeForexDe() {
  return (
    <BlogArticleLayout
      slug="best-time-to-trade-forex"
      lang="de"
      title="Die beste Zeit für Forex-Trading: Warum die aktivsten Stunden deine schlechtesten sein können"
      metaTitle="Beste Forex-Handelszeiten: Sessions und echte Daten | K.M.F."
      metaDescription="Die Forex-Handelszeiten in deutscher Zeit, wann sie sich überschneiden und was 24 Millionen Trades über die aktivsten Stunden zeigen. Und wie du deine eigene beste Zeit findest."
      date="13. Dezember 2026"
      dateISO="2026-12-13"
      readTime="6 Min. Lesezeit"
      category="Statistik"
      categoryColor="#4FC3F7"
      relatedArticles={[
        { slug: 'how-many-trades-to-know-strategy-works', title: 'Wie viele Trades brauchst du, um zu wissen, ob deine Strategie funktioniert?', category: 'Statistics' },
        { slug: 'monday-effect-trading', title: 'Der Montags-Effekt: Warum Montag der schlechteste Tag ist, um aggressiv zu traden', category: 'Psychology' },
        { slug: 'swing-trading-vs-day-trading', title: 'Swing Trading vs Day Trading: Warum der langsamere Stil meist gewinnt', category: 'Improvement' },
      ]}
      faqItems={[
        { question: 'Was ist die beste Zeit für Forex-Trading?', answer: 'Die Überschneidung von London und New York, meist 14 bis 18 Uhr deutscher Zeit, ist bei den Hauptpaaren normalerweise die aktivste Phase. Das passt zu Strategien, die Bewegung brauchen. Wer in einer Spanne günstig kauft und teuer verkauft, ist in ruhigeren Stunden oft besser dran. Es hängt also von deinem Stil ab.' },
        { question: 'Wann öffnen die Forex-Sessions?', answer: 'Im Winter nach deutscher Zeit: Sydney um 22 Uhr, Tokio um 1 Uhr, London um 9 Uhr und New York um 14 Uhr. London und New York bleiben fast das ganze Jahr bei diesen Zeiten.' },
        { question: 'Wann überschneiden sich London und New York?', answer: 'Fast das ganze Jahr von 14 bis 18 Uhr deutscher Zeit. Einige Wochen im März und etwa eine Woche um Anfang November beginnt die Überschneidung schon um 13 Uhr, weil die USA und Europa die Uhren an verschiedenen Tagen umstellen.' },
        { question: 'Ist der Forex-Markt rund um die Uhr offen?', answer: 'Ja, von Sonntag 23 Uhr bis Freitag 23 Uhr deutscher Zeit. Am Wochenende ist er geschlossen, und an großen Feiertagen wie Weihnachten und Neujahr wird nur sehr wenig gehandelt.' },
        { question: 'Kann ich neben dem Job Forex traden?', answer: 'Ja. Such dir eine Session außerhalb deiner Arbeitszeit oder trade auf Vier-Stunden- und Tagescharts, wo die genaue Uhrzeit des Einstiegs viel weniger zählt.' },
      ]}
    >
      <Intro>
        Frag, wann man Forex traden soll, und du hörst überall dasselbe: wenn London und New York gleichzeitig offen sind, denn dann bewegt sich der Markt. Das stimmt auch. Nur hat ein großer Broker 24 Millionen echte Trades ausgewertet, und seine Kunden schnitten ausgerechnet in den Stunden mit der stärksten Bewegung am schlechtesten ab. Bevor du also deinen Tag nach London ausrichtest, solltest du wissen, wofür diese Stunden gut sind und ob sie zu dir passen.
      </Intro>

      <StatsStrip items={[
        { value: 38, suffix: ' %', label: <>des weltweiten Forex-Handels<br />laufen über Großbritannien (BIZ, 2025)</> },
        { value: 22, suffix: ' Pips', label: <>bewegte sich GBP/USD im Schnitt von<br />10 bis 11 Uhr (FXCM, 2005–2015)</> },
        { value: 47, suffix: ' %', label: <>der Trader waren mit GBP/USD<br />in dieser Stunde im Plus (FXCM)</> },
      ]} />

      <H2>Die vier Sessions in deutscher Zeit</H2>
      <P>
        Forex hat keine Eröffnungsglocke. Der Markt läuft von Sonntag 23 Uhr bis Freitag 23 Uhr, und eine „Session“ heißt nur, dass in einem Finanzzentrum gerade gearbeitet wird. Das sind die üblichen Zeiten von November bis März:
      </P>
      <Table
        headers={['Session', 'Deutsche Zeit', 'UTC', 'Diese Paare werden wach']}
        rows={[
          ['Sydney', '22:00 – 07:00', '21:00 – 06:00', 'AUD, NZD'],
          ['Tokio', '01:00 – 10:00', '00:00 – 09:00', 'JPY, AUD'],
          ['London', { value: '09:00 – 18:00', color: 'cyan' }, '08:00 – 17:00', 'EUR, GBP, CHF'],
          ['New York', { value: '14:00 – 23:00', color: 'cyan' }, '13:00 – 22:00', 'USD, CAD'],
        ]}
      />
      <P>
        Im Sommer bleiben London und New York für uns bei denselben Uhrzeiten. Tokio beginnt dann um 2 Uhr, weil Japan die Uhren nicht umstellt. Sydney beginnt um Mitternacht, weil Australien sie in die andere Richtung umstellt.
      </P>
      <Callout title="Eine Falle im Kalender">
        Die USA und Europa stellen die Uhren nicht am selben Tag um. 2027 sind die USA am 14. März dran, Europa am 28. März. Dazwischen öffnet New York um 13 Uhr deutscher Zeit statt um 14 Uhr. Im Herbst passiert das noch einmal für eine Woche. Wenn dein Setup zur New-York-Eröffnung im März plötzlich nicht mehr funktioniert, schau auf die Uhr, bevor du die Strategie beschuldigst.
      </Callout>

      <H2>Warum alle von der Überschneidung reden</H2>
      <P>
        Alle drei Jahre zählt die Bank für Internationalen Zahlungsausgleich (BIZ), wer wo was handelt. Im April 2025 liefen rund 38 % des gesamten Forex-Handels über Großbritannien und 19 % über die USA. Das ist mehr als der halbe Markt in zwei Ländern, und von 14 bis 18 Uhr wird in beiden gearbeitet.
      </P>
      <P>
        Dazu kommen um 14:30 Uhr viele der großen US-Daten, etwa zu Arbeitsmarkt und Inflation. Du hast also viele Käufer und Verkäufer, meist enge Spreads und einen Grund, warum sich der Kurs bewegen sollte.
      </P>

      <H2>Was 24 Millionen Trades gezeigt haben</H2>
      <P>
        2015 veröffentlichte der Broker FXCM eine Auswertung seiner eigenen Kunden: 24 Millionen Trades in den fünf beliebtesten Paaren, über zwölf Monate. Die Frage war einfach. Wenn du Trades zu einer bestimmten Stunde eröffnest, wie wahrscheinlich bist du am Ende im Plus? Das kam bei GBP/USD heraus, in deutscher Zeit:
      </P>
      <Table
        headers={['Eröffnet', 'Trader im Plus', 'Was der Markt macht']}
        rows={[
          ['10 – 11 Uhr', { value: '47 %', color: 'red' }, 'Londoner Vormittag, rund 22 Pips pro Stunde'],
          ['2 – 3 Uhr', { value: '55 %', color: 'green' }, 'Tokio, viel ruhiger'],
        ]}
      />
      <P>
        Das Muster zog sich durch die ganze Auswertung: Je aktiver der Markt, desto schlechter schnitten die Kunden ab. FXCM erklärt das so: Die meisten Privatanleger kaufen, was günstig aussieht, und verkaufen, was teuer aussieht. In einem ruhigen Markt kommt der Kurs oft zurück, und das geht auf. In einem schnellen läuft er weiter.
      </P>
      <P>
        Das heißt nicht, dass du nachts traden sollst. Es ist ein einziger Broker, die Daten sind über zehn Jahre alt, und 55 % im Plus sagt nichts darüber, wie viel sie verdient haben. Es zeigt aber, dass die besten Stunden für den Markt und die besten Stunden für dich verschieden sein können.
      </P>

      <H2>Wähl die Stunde nach deinem Stil</H2>
      <Table
        headers={['Wenn du...', 'Brauchst du', 'Probier zuerst', 'Vorsicht bei']}
        rows={[
          ['Ausbrüche oder Trends tradest', 'Bewegung, die weiterläuft', { value: 'Londoner Vormittag, Überschneidung', color: 'green' }, { value: 'Spätes New York', color: 'gold' }],
          ['Unterstützung kaufst, Widerstand verkaufst', 'Kurse in einer Spanne', { value: 'Tokio-Stunden', color: 'green' }, { value: 'London-Eröffnung, US-Daten', color: 'red' }],
          ['Scalpst', 'Sehr enge Spreads', { value: 'Überschneidung', color: 'green' }, { value: 'Gegen 23 Uhr', color: 'red' }],
          ['Swing-Trades im Tageschart machst', 'Ruhe zum Entscheiden', { value: 'Jede Stunde, die dir passt', color: 'green' }, { value: 'Freitagsschluss', color: 'gold' }],
        ]}
      />
      <P>
        Das sind Startpunkte, keine Regeln. Und wenn du Trades tagelang hältst, ist die Uhrzeit fast egal. Du solltest nur wissen, was du <A to="/blog/de/weekend-gap-risk">übers Wochenende</A> offen lässt.
      </P>

      <H2>Derselbe Stop ist nicht derselbe Stop</H2>
      <P>
        Hier kostet dich die Uhrzeit Geld, ohne dass du es merkst. Nehmen wir an, du nutzt bei GBP/USD immer einen Stop von 10 Pips.
      </P>
      <Ul items={[
        <><strong className="text-white">Am Londoner Vormittag</strong> maß die Auswertung im Schnitt 22 Pips Bewegung in einer Stunde. Dein Stop ist weniger als die Hälfte einer ganz normalen Stunde. Du kannst mit der Richtung recht haben und trotzdem rausfliegen.</>,
        <><strong className="text-white">Zwischen 5 und 6 Uhr deutscher Zeit</strong> waren es im Schnitt unter 4 Pips. Jetzt sind 10 Pips reichlich Platz, aber ein Ziel von 20 Pips kann Stunden dauern.</>,
        <><strong className="text-white">Wenn die Spreads steigen</strong>, steigen auch die Kosten. 1 Pip Spread sind 10 % eines 10-Pip-Stops. 3 Pips sind 30 %, weg, bevor der Trade anfängt.</>,
      ]} />
      <P>
        Lass also die Uhrzeit deinen Stop bestimmen und den Stop deine Größe. Wenn du am Londoner Vormittag 25 Pips Platz brauchst, nimm sie und <A to="/tools/lot-size-calculator">trade ein kleineres Lot</A>. Der riskierte Betrag bleibt gleich.
      </P>

      <H2>Finde deine eigenen besten Stunden</H2>
      <P>
        Deine eigenen Trades beantworten das besser als jede Studie. Es dauert etwa zwanzig Minuten:
      </P>
      <Ul items={[
        <><strong className="text-white">Sortiere deine geschlossenen Trades nach der Stunde der Eröffnung.</strong> Fass sie nach Sessions zusammen. Einzelne Stunden haben zu wenige Trades, um etwas auszusagen.</>,
        <><strong className="text-white">Berechne das durchschnittliche Ergebnis pro Trade</strong> für jede Gruppe, in R oder in Geld. <A to="/blog/de/profit-factor-vs-win-rate">Die Trefferquote allein</A> kann täuschen.</>,
        <><strong className="text-white">Ignoriere Gruppen mit weniger als 30 Trades.</strong> Selbst 30 sind nur <A to="/blog/de/how-many-trades-to-know-strategy-works">ein erster Hinweis</A>.</>,
        <><strong className="text-white">Lass deine schwächste Gruppe einen Monat weg</strong> und ändere sonst nichts. Dann vergleiche.</>,
      ]} />
      <P>Ein erfundenes Beispiel, was dabei herauskommen kann:</P>
      <Table
        headers={['Session', 'Trades', 'Schnitt pro Trade', 'Gesamt']}
        rows={[
          ['Londoner Vormittag', '48', { value: '+0,30R', color: 'green' }, { value: '+14,4R', color: 'green' }],
          ['Überschneidung', '41', { value: '+0,05R', color: 'cyan' }, { value: '+2,1R', color: 'cyan' }],
          ['Abends, nur New York', '37', { value: '−0,35R', color: 'red' }, { value: '−13,0R', color: 'red' }],
        ]}
      />
      <P>
        Dieser Trader hat insgesamt 3,5R gemacht und hat wahrscheinlich das Gefühl, auf der Stelle zu treten. Ohne die Abende wären es 16,5R gewesen. Vielleicht ist der Markt abends schlechter. Vielleicht ist es der Trader, nach so vielen Stunden am Bildschirm. Die Lösung ist dieselbe: Laptop zu.
      </P>
      <P>
        K.M.F. Trading Journal teilt deine Ergebnisse automatisch nach Sessions auf. Wenn du eine Tabelle führst, reicht eine zusätzliche Spalte mit der Eröffnungszeit.
      </P>

      <H2>Und wenn du einen Job hast?</H2>
      <P>
        Dann ist deine beste Session eine, in der du wach bist und dein Handy nicht unter dem Schreibtisch verstecken musst. Nach Feierabend bleibt dir bei uns die zweite Hälfte der New-York-Session. Wenn das nicht passt, trade den Vier-Stunden- oder Tageschart und schau ein- oder zweimal am Tag drauf.
      </P>
      <P>
        Für Tokio um 1 Uhr nachts aufzustehen klingt diszipliniert. Die meisten halten das zwei Wochen durch, und müde Entscheidungen sind teuer.
      </P>

      <Callout title="Die Sessions in deiner Ortszeit">
        Von uns kommt auch <a href="/liquidhours" className="text-kmf-accent hover:underline">LiquidHours</a>, eine kostenpflichtige Android-App auf Englisch. Sie zeigt, welche Sessions offen sind, und meldet sich, bevor sie beginnen. Auf der Seite läuft eine kostenlose Live-Uhr, die jede Zeitumstellung berücksichtigt.
      </Callout>

      <Takeaways title="Das Wichtigste" items={[
        'London und New York überschneiden sich fast das ganze Jahr von 14 bis 18 Uhr deutscher Zeit. Das ist meist die aktivste Phase des Tages.',
        'Aktiv heißt nicht profitabel. In der FXCM-Auswertung von 24 Millionen Trades schnitten die Kunden in den aktivsten Stunden am schlechtesten ab.',
        'Ausbrüche und Trends brauchen Bewegung. Trading in einer Spanne braucht Ruhe.',
        'Pass deinen Stop an die Uhrzeit an und deine Größe an den Stop.',
        'Sortiere deine Trades nach Sessions und lass die schwächste einen Monat weg.',
        'Achte auf die Zeitumstellung im März und um Anfang November.',
      ]} />
    </BlogArticleLayout>
  );
}
