import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, StatsStrip, Figure
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function WhatToTrackInTradingJournalDe() {
  return (
    <BlogArticleLayout
      slug="what-to-track-in-a-trading-journal"
      lang="de"
      title="Was gehört ins Trading-Journal? 9 Dinge, die zählen, und 5, die du weglassen kannst"
      metaTitle="Was gehört ins Trading-Journal? 9 Dinge, die zählen | K.M.F."
      metaDescription="Viele Trading-Journale scheitern, weil sie zu viel verlangen. Diese 9 Dinge lohnen sich bei jedem Trade, 5 kannst du dir sparen. Mit einem vollständigen Beispiel."
      date="7. Dezember 2026"
      dateISO="2026-12-07"
      readTime="6 Min. Lesezeit"
      category="Verbesserung"
      categoryColor="#FFB300"
      relatedArticles={[
        { slug: 'why-traders-fail-at-journaling', title: 'Warum 90 % der Trader am Journaling scheitern (und wie du zu den 10 % gehörst)', category: 'Psychology' },
        { slug: 'weekly-trading-review-template', title: 'Wie du ein wöchentliches Trading-Review machst (mit komplettem Template)', category: 'Improvement' },
        { slug: 'r-multiple-explained', title: 'R-Vielfaches erklärt: Wie du Trade-Qualität misst (nicht nur Gewinn)', category: 'Statistics' },
      ]}
      faqItems={[
        { question: 'Was sollte ich in ein Trading-Journal schreiben?', answer: 'Notiere bei jedem Trade, warum du eingestiegen bist, wie das Setup heißt, Einstieg, Stop und Ziel, wie du dich gefühlt hast, was du während des Trades geändert hast, warum du ausgestiegen bist, das Ergebnis in R nach Kosten und ob du dich an deinen Plan gehalten hast. Dazu ein Screenshot vom Chart.' },
        { question: 'Wie lange sollte ein Eintrag dauern?', answer: 'Etwa zwei Minuten: eine vor dem Einstieg und eine nach dem Schließen. Wenn du regelmäßig länger als fünf brauchst, schreibst du vermutlich Dinge auf, die du nie wieder liest.' },
        { question: 'Reicht es, nur Verlusttrades zu notieren?', answer: 'Nein. Wenn du nur Verluste aufschreibst, hast du nichts, womit du sie vergleichen kannst. Außerdem entgehen dir die Gewinne, bei denen du deine Regeln gebrochen und Glück gehabt hast.' },
        { question: 'Nach wie vielen Trades sagt mir das Journal etwas?', answer: 'Wiederkehrende Gewohnheiten, etwa das Verschieben des Stops, erkennst du nach ein paar Dutzend Trades. Ob eine Strategie wirklich Geld verdient, zeigt sich erst viel später, oft nach einigen hundert Trades, je nachdem, wie groß ihr Vorteil ist.' },
      ]}
    >
      <Intro>
        Stell dir ein Trading-Journal mit 24 Spalten vor. Einstieg, Ausstieg, Session, Mondphase, RSI auf drei Zeitebenen, Stimmung von 1 bis 10. Elf Tage lang wird es sorgfältig ausgefüllt. Am zwölften kommt ein heftiger Verlust, die Tabelle bleibt zu, und das war&apos;s. Falls dir das bekannt vorkommt: An deiner Disziplin lag es wahrscheinlich nicht. Das Journal hat zu viel verlangt.
      </Intro>

      <StatsStrip items={[
        { value: 138, label: <>Experimente zum Verfolgen von<br />Fortschritten (Harkin et al., 2016)</> },
        { value: 1.5, decimals: 1, suffix: '×', label: <>so häufig realisierten Anleger<br />Gewinne wie Verluste (Odean, 1998)</> },
        { value: 2, suffix: ' Min.', label: <>reichen für einen guten Eintrag.<br />Unsere Faustregel</> },
      ]} />

      <H2>Bringt Aufschreiben wirklich etwas?</H2>
      <P>
        2016 hat ein Team um Benjamin Harkin 138 Experimente mit fast 20.000 Menschen ausgewertet. Die Frage: Was passiert, wenn man seinen Fortschritt auf dem Weg zu einem Ziel verfolgt? Wer dazu angeregt wurde, schnitt besser ab, und der Effekt war größer, wenn die Beobachtungen auch festgehalten wurden. Bei den meisten Zielen ging es nicht ums Trading, also kann dir niemand dasselbe Ergebnis am Chart versprechen. Aber das Prinzip ist gut belegt: Was schwarz auf weiß dasteht, kannst du dir schlechter schönreden.
      </P>
      <P>
        Und schönreden können Trader gut. Terrance Odean hat 10.000 Konten bei einem US-Broker untersucht und festgestellt, dass die Leute ihre Gewinne etwa anderthalbmal so häufig mitnahmen, wie sie ihre Verluste schlossen. Das ist das Gegenteil von „Verluste begrenzen, Gewinne laufen lassen“, dem Satz, den jeder Trader kennt. Falls du es genauso machst, wird dein Gedächtnis es dir kaum verraten. Deine Aufzeichnungen schon.
      </P>

      <H2>Vor dem Einstieg: vier Dinge</H2>

      <H3>1. Warum du den Trade machst</H3>
      <P>
        Ein Satz, geschrieben vor dem Klick. „Der Kurs ist zum Hoch von gestern zurückgekommen und hat dort zweimal gehalten.“ Wenn du den Satz nicht zu Ende bringst, hast du gerade etwas gelernt, und es hat dich nichts gekostet. Hinterher aufgeschrieben zählt er nicht. Da weißt du schon, wie es ausging, und dein Gedächtnis räumt die Geschichte still und leise auf.
      </P>

      <H3>2. Wie das Setup heißt</H3>
      <P>
        Wähl aus einer kurzen Liste mit drei bis fünf Namen und erfinde nicht spontan neue. Nur so kannst du später herausfinden, welches Setup dein Geld verdient. Wenn jeder Trade sein eigenes Etikett hat, gibt es nichts zu vergleichen. Einen Namen nimmst du noch dazu: <em>kein Setup</em>. An manchen Tagen wirst du ihn brauchen, und es ist gut zu sehen, wie oft.
      </P>

      <H3>3. Einstieg, Stop, Ziel und Größe</H3>
      <P>
        Aus diesen vier Zahlen ergibt sich, wie viel du verlieren wolltest, falls du falschliegst. Dieser Betrag ist dein <A to="/blog/de/r-multiple-explained">1R</A>, und jedes Ergebnis wird daran gemessen. Notiere den ersten Stop, den du gesetzt hast. Auch wenn du ihn später verschiebst, bleibt die ursprüngliche Zahl stehen.
      </P>

      <H3>4. Wie du dich fühlst</H3>
      <P>
        Ein Wort genügt: ruhig, gelangweilt, gehetzt, wütend, euphorisch. Die ersten zwei Wochen kommt man sich dabei albern vor. Um den vierzigsten Trade herum fällt dir vielleicht auf, dass alle mit <em>gelangweilt</em> etwas gemeinsam haben, und Gewinn ist es nicht.
      </P>

      <Figure
        src="/images/app/de/cal-emo-714.webp"
        alt="Ein Trading-Monat in K.M.F. Trading Journal, jeder Tag mit der notierten Emotion"
        caption="Ein Monat in Emotionen statt in Geld. K.M.F. Trading Journal, Beispieldaten."
        phone
        width={714}
        height={1004}
      />

      <H2>Während der Trade läuft: eine Sache</H2>

      <H3>5. Alles, was du geändert hast</H3>
      <P>
        Stop verschoben. Die Hälfte zu früh geschlossen. Nachgekauft. Ein paar Worte dazu, was und warum. Die meisten lassen diese Zeile weg, dabei ist sie vielleicht die nützlichste auf der ganzen Seite: Sie zeigt den Unterschied zwischen dem Trade, den du geplant hast, und dem, den du tatsächlich gemacht hast. Wenn hier oft <A to="/blog/de/breakeven-stop-too-early">„auf Breakeven gezogen“</A> steht, weißt du, womit du anfangen kannst.
      </P>

      <H2>Nach dem Schließen: vier Dinge</H2>

      <H3>6. Warum du raus bist</H3>
      <P>
        Ziel erreicht, ausgestoppt, der Grund für den Trade ist weggefallen, oder du hast Angst bekommen. Sei beim letzten Punkt ehrlich. Außer dir liest es niemand.
      </P>

      <H3>7. Das Ergebnis in R, nach Kosten</H3>
      <P>
        Ein Gewinn von 200 $ sagt nichts, solange du nicht weißt, ob du dafür 50 $ oder 800 $ riskiert hast. Zieh Spread, Kommission und Swap ab und teile den Rest durch das geplante Risiko. Jetzt kannst du einen Trade vom März neben einen vom November legen, selbst wenn sich dein Konto inzwischen verdoppelt hat.
      </P>

      <H3>8. Hast du dich an den Plan gehalten?</H3>
      <P>
        Ja oder nein. „Größtenteils“ heißt nein. Der Gewinn spielt dabei keine Rolle: Ein Verlust kann ein Ja sein und ein Gewinn ein Nein. Über <A to="/blog/de/good-loss-vs-bad-win">gute Verluste und schlechte Gewinne</A> haben wir einen ganzen Artikel geschrieben. Wer sie verwechselt, belohnt seine schlechten Gewohnheiten.
      </P>

      <H3>9. Ein Screenshot</H3>
      <P>
        Mach ihn beim Ausstieg, mit eingezeichnetem Einstieg und Stop. In drei Monaten weißt du nicht mehr, wie der Chart aussah. Und wenn du mit dir selbst darüber streitest, wie sauber das Setup wirklich war, klärt ein Bild die Sache.
      </P>

      <H2>So sieht ein vollständiger Eintrag aus</H2>
      <P>
        Hier ein erfundener Trade auf einem Konto mit 5.000 $, so wie wir ihn notieren würden.
      </P>
      <Table
        headers={['Was', 'Eintrag']}
        rows={[
          ['Warum', 'Rücklauf zum Ausbruchsniveau, hat im Stundenchart zweimal gehalten'],
          ['Setup', 'Pullback'],
          ['Zahlen', 'EUR/USD Long bei 1,0850, Stop 1,0825, Ziel 1,0900, 0,20 Lots. Risiko: 50 $ (1R)'],
          ['Gefühl', { value: 'Nervös. Die letzten zwei verloren', color: 'gold' }],
          ['Geändert', { value: 'Nichts, solange er lief', color: 'green' }],
          ['Warum raus', { value: 'Angst bekommen und bei 1,0870 geschlossen. Das Ziel wurde später erreicht', color: 'red' }],
          ['Ergebnis', { value: '+40 $, minus 2 $ Kosten = +0,76R', color: 'cyan' }],
          ['Plan eingehalten?', { value: 'Nein', color: 'red' }],
          ['Screenshot', 'Gespeichert'],
        ]}
      />
      <P>
        Im Kontoauszug steht ein Gewinn von 38 $, mehr nicht. Das Journal zeigt jemanden, der nach zwei Verlusten nervös war und mehr als die Hälfte eines guten Trades verschenkt hat. Einmal ist das egal. Wenn es in neun von dreißig Einträgen steht, ist es deine teuerste Gewohnheit.
      </P>

      <H2>Fünf Dinge, die du weglassen kannst</H2>
      <Ul items={[
        <><strong className="text-white">Alles, was dein Broker ohnehin speichert.</strong> Ticketnummern, die genaue Sekunde, der Swap pro Nacht. Das kannst du jederzeit exportieren.</>,
        <><strong className="text-white">Jeden Indikator auf dem Chart.</strong> Wenn der RSI nicht der Grund für den Einstieg war, gehört er nicht in den Eintrag. Auf dem Screenshot ist er sowieso.</>,
        <><strong className="text-white">Stimmungsnoten von 1 bis 10.</strong> Nach zwei Monaten weiß keiner mehr, was eine 6 von einer 7 unterscheidet. Ein Wort ist schneller geschrieben und leichter zu zählen.</>,
        <><strong className="text-white">Was du hättest tun sollen.</strong> Wenn man den Ausgang kennt, wirkt die richtige Antwort immer offensichtlich. Heb dir das für den Wochenrückblick auf, wenn du viele Trades auf einmal siehst.</>,
        <><strong className="text-white">Aufsätze über den Markt.</strong> Zwei Seiten über Zentralbanken erklären nicht, warum du deinen Stop verschoben hast. Wenn du sie gern schreibst, nimm dafür ein eigenes Heft.</>,
      ]} />

      <H2>Die Frage, für die sich das alles lohnt</H2>
      <P>
        Sortiere deine Trades nach ein, zwei Monaten in zwei Stapel: die, bei denen du dich an den Plan gehalten hast, und die anderen. So könnte das bei jemandem aussehen, der das Quartal bei null beendet hat. Die Zahlen sind erfunden, aber die Rechnung ist es wert.
      </P>
      <Table
        headers={['Stapel', 'Trades', 'Durchschnitt', 'Gesamt']}
        rows={[
          ['Plan eingehalten', '25', { value: '+0,30R', color: 'green' }, { value: '+7,5R', color: 'green' }],
          ['Nicht eingehalten', '15', { value: '−0,50R', color: 'red' }, { value: '−7,5R', color: 'red' }],
          ['Alle Trades', '40', '0,00R', '0,0R'],
        ]}
      />
      <P>
        Wer hier nur auf den Kontostand schaut, sucht sich eine neue Strategie. Wer die zwei Stapel sieht, behält die Strategie und arbeitet an den fünfzehn Trades. Dasselbe Konto, der gegenteilige Schluss. Vierzig Trades <A to="/blog/de/how-many-trades-to-know-strategy-works">beweisen noch nicht, dass die Strategie funktioniert</A>, aber sie können dir zeigen, wo das Geld verschwindet.
      </P>

      <Callout title="Wenn dir neun immer noch zu viel sind" color="#FFB300">
        Fang mit drei an: warum du eingestiegen bist, das Ergebnis in R und ob du dich an den Plan gehalten hast. Mach das zwanzig Trades lang, dann nimm den Rest dazu. Ein kurzes Journal, das du führst, ist besser als ein perfektes, das du aufgibst.
      </Callout>

      <H2>Papier, Tabelle oder App?</H2>
      <P>
        Das, was du im März noch benutzt. Für die ersten zwanzig Trades ist Papier völlig in Ordnung. Eine Tabelle rechnet für dich, wenn du Lust hast, sie zu pflegen. Eine App ist schneller, direkt am Handy, gleich nach dem Schließen, solange die Erinnerung frisch ist.
      </P>
      <P>
        Wir bauen selbst eine, sind also nicht ganz neutral: K.M.F. Trading Journal hält Zahlen, Emotionen, Checkliste und Wochenrückblick an einem Ort fest und berechnet die Statistik für dich. Die ersten 7 Tage sind kostenlos. Wenn dir ein Notizbuch mehr liegt, nimm das Notizbuch. Die neun Zeilen bleiben dieselben.
      </P>

      <Takeaways title="Das Wichtigste" items={[
        'Vorher: warum du einsteigst, welches Setup es ist, die Zahlen und wie du dich fühlst.',
        'Währenddessen: was du geändert hast und warum.',
        'Danach: warum du raus bist, das Ergebnis in R nach Kosten, ob du dich an den Plan gehalten hast, und ein Screenshot.',
        'Lass weg, was dein Broker speichert und was du nie wieder liest.',
        'Sortiere deine Trades nach „Plan eingehalten“, bevor du der Strategie die Schuld gibst.',
        'Wenn es pro Trade länger als ein paar Minuten dauert, kürze.',
      ]} />
    </BlogArticleLayout>
  );
}
