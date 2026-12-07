import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, StatsStrip, Figure
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function WhatToTrackInTradingJournalRo() {
  return (
    <BlogArticleLayout
      slug="what-to-track-in-a-trading-journal"
      lang="ro"
      title="Ce notezi într-un jurnal de trading: 9 lucruri care contează și 5 la care poți renunța"
      metaTitle="Ce notezi într-un jurnal de trading: 9 lucruri care contează | K.M.F."
      metaDescription="Multe jurnale de trading sunt abandonate pentru că cer prea mult. Iată cele 9 lucruri pe care merită să le notezi la fiecare trade, 5 la care poți renunța și un exemplu complet."
      date="7 decembrie 2026"
      dateISO="2026-12-07"
      readTime="6 min citire"
      category="Progres"
      categoryColor="#FFB300"
      relatedArticles={[
        { slug: 'why-traders-fail-at-journaling', title: 'De Ce 90% Dintre Traderi Eșuează la Jurnalizare (Și Cum Să Fii în Cei 10%)', category: 'Psychology' },
        { slug: 'weekly-trading-review-template', title: 'Cum Faci un Review Săptămânal de Trading (Cu un Template Complet)', category: 'Improvement' },
        { slug: 'r-multiple-explained', title: 'R-Multiple Explicat: Cum Măsori Calitatea unui Trade (Nu Doar Profitul)', category: 'Statistics' },
      ]}
      faqItems={[
        { question: 'Ce ar trebui să scriu într-un jurnal de trading?', answer: 'La fiecare trade, notează de ce ai intrat, numele setup-ului, intrarea, stopul și targetul, cum te simțeai, ce ai schimbat cât timp a fost deschis, de ce ai ieșit, rezultatul în R după costuri și dacă ți-ai respectat planul. Apoi salvează o captură cu graficul.' },
        { question: 'Cât ar trebui să dureze o notă în jurnal?', answer: 'Cam două minute: unul înainte să intri și unul după ce închizi. Dacă durează des mai mult de cinci, probabil scrii lucruri pe care nu le vei mai citi niciodată.' },
        { question: 'E de ajuns să notez doar trade-urile pe pierdere?', answer: 'Nu. Dacă notezi doar pierderile, nu ai cu ce să le compari. În plus, îți scapă câștigurile la care ți-ai încălcat regulile și ai avut noroc.' },
        { question: 'După câte trade-uri îmi spune jurnalul ceva?', answer: 'Obiceiurile care se repetă, cum ar fi mutatul stopului, se văd după câteva zeci de trade-uri. Ca să afli dacă o strategie chiar face bani ai nevoie de mult mai multe, adesea de câteva sute, în funcție de cât de mare e avantajul ei.' },
      ]}
    >
      <Intro>
        Imaginează-ți un jurnal de trading cu 24 de coloane. Intrare, ieșire, sesiune, faza lunii, RSI pe trei timeframe-uri, starea ta de la 1 la 10. Îl completezi cu grijă unsprezece zile. În a douăsprezecea vine o pierdere urâtă, nu mai deschizi tabelul și gata. Dacă ai trecut prin asta, probabil că nu disciplina a fost problema. Jurnalul îți cerea prea mult.
      </Intro>

      <StatsStrip items={[
        { value: 138, label: <>de experimente despre urmărirea<br />progresului (Harkin et al., 2016)</> },
        { value: 1.5, decimals: 1, suffix: '×', label: <>mai des vând investitorii pe câștig<br />decât pe pierdere (Odean, 1998)</> },
        { value: 2, suffix: ' min', label: <>ajung pentru o notă bună.<br />E regula noastră</> },
      ]} />

      <H2>Chiar ajută să notezi?</H2>
      <P>
        În 2016, o echipă condusă de Benjamin Harkin a analizat 138 de experimente, cu aproape 20.000 de oameni, ca să vadă ce se întâmplă când îți urmărești progresul spre un obiectiv. Cei îndemnați să-l urmărească s-au descurcat mai bine, iar efectul a fost mai puternic atunci când au și notat ce au observat. Majoritatea obiectivelor n-aveau legătură cu tradingul, deci nimeni nu-ți poate promite același rezultat pe grafic. Dar ideea rămâne în picioare: e mai greu să te minți singur când ai totul scris negru pe alb.
      </P>
      <P>
        Și traderii chiar se mint. Terrance Odean a studiat 10.000 de conturi de la un broker american și a văzut că oamenii își încasau câștigurile cam de o dată și jumătate mai des decât își închideau pierderile. Exact invers față de „taie pierderile și lasă profitul să crească”, sfatul pe care l-a auzit orice trader. Dacă faci și tu la fel, memoria n-o să-ți spună. Jurnalul, da.
      </P>

      <H2>Înainte să intri: patru lucruri</H2>

      <H3>1. De ce iei trade-ul</H3>
      <P>
        O singură propoziție, scrisă înainte să apeși butonul. „Prețul a revenit la maximul de ieri și l-a ținut de două ori.” Dacă nu reușești s-o termini, tocmai ai aflat ceva important și nu te-a costat nimic. Dacă o scrii după, nu se pune: știi deja cum s-a terminat, iar memoria aranjează povestea fără să-ți dai seama.
      </P>

      <H3>2. Numele setup-ului</H3>
      <P>
        Alege dintr-o listă scurtă, de trei până la cinci nume, și nu inventa altele pe loc. Așa vei putea afla mai târziu care setup îți aduce banii. Dacă fiecare trade are eticheta lui, nu ai ce compara. Mai adaugă un nume pe listă: <em>fără setup</em>. În unele zile o să ai nevoie de el și e bine să vezi cât de des.
      </P>

      <H3>3. Intrarea, stopul, targetul și mărimea poziției</H3>
      <P>
        Din cele patru cifre afli cât erai pregătit să pierzi dacă te înșelai. Suma asta e <A to="/blog/ro/r-multiple-explained">1R</A>, iar fiecare rezultat se măsoară în funcție de ea. Notează primul stop pe care l-ai pus. Chiar dacă îl muți mai târziu, în jurnal rămâne cel inițial.
      </P>

      <H3>4. Cum te simți</H3>
      <P>
        Ajunge un cuvânt: calm, plictisit, grăbit, nervos, euforic. În primele două săptămâni o să ți se pară o prostie. Pe la al patruzecilea trade s-ar putea să observi că toate cele marcate cu <em>plictisit</em> au ceva în comun, iar acel ceva nu e profitul.
      </P>

      <Figure
        src="/images/app/ro/cal-emo-714.webp"
        alt="O lună de trading în K.M.F. Trading Journal, cu emoția notată în fiecare zi"
        caption="O lună văzută prin emoții, nu prin bani. K.M.F. Trading Journal, date demonstrative."
        phone
        width={714}
        height={1004}
      />

      <H2>Cât e deschis: un singur lucru</H2>

      <H3>5. Ce ai schimbat</H3>
      <P>
        Ai mutat stopul. Ai închis jumătate mai devreme. Ai mai adăugat la poziție. Scrie în câteva cuvinte ce ai făcut și de ce. Majoritatea sar peste rândul ăsta, deși e poate cel mai util din toată pagina: îți arată diferența dintre trade-ul pe care l-ai plănuit și cel pe care l-ai făcut de fapt. Dacă găsești des <A to="/blog/ro/breakeven-stop-too-early">„mutat la breakeven”</A>, ai găsit primul lucru de reparat.
      </P>

      <H2>După ce închizi: patru lucruri</H2>

      <H3>6. De ce ai ieșit</H3>
      <P>
        A atins targetul, a atins stopul, motivul pentru care intraseși a dispărut sau ți s-a făcut frică. Fii sincer cu ultima variantă. Oricum nu citește nimeni în afară de tine.
      </P>

      <H3>7. Rezultatul în R, după costuri</H3>
      <P>
        Un câștig de 200 $ nu înseamnă nimic până nu știi dacă ai riscat 50 $ sau 800 $ pentru el. Scade spread-ul, comisionul și swap-ul, apoi împarte ce rămâne la suma pe care plănuiai s-o riști. Acum poți pune unul lângă altul un trade din martie și unul din noiembrie, chiar dacă între timp contul ți s-a dublat.
      </P>

      <H3>8. Ți-ai respectat planul?</H3>
      <P>
        Da sau nu. „În mare parte” înseamnă nu. Nu te uita la profit: un trade pierdut poate fi un „da”, iar unul câștigat poate fi un „nu”. Am scris un articol întreg despre <A to="/blog/ro/good-loss-vs-bad-win">pierderi bune și câștiguri proaste</A>, pentru că, dacă le încurci, ajungi să-ți răsplătești obiceiurile proaste.
      </P>

      <H3>9. O captură de ecran</H3>
      <P>
        Fă-o la ieșire, cu intrarea și stopul desenate pe grafic. Peste trei luni n-o să-ți mai amintești cum arăta. Iar când o să te contrazici singur despre cât de curat era setup-ul, imaginea o să facă lumină.
      </P>

      <H2>Cum arată o notă completă</H2>
      <P>
        Iată un trade inventat, pe un cont de 5.000 $, notat așa cum l-am nota noi.
      </P>
      <Table
        headers={['Ce notezi', 'Exemplu']}
        rows={[
          ['De ce', 'A revenit la nivelul de breakout și l-a ținut de două ori pe graficul de 1 oră'],
          ['Setup', 'Pullback'],
          ['Cifre', 'EUR/USD, cumpărare la 1.0850, stop 1.0825, target 1.0900, 0.20 loturi. Risc: 50 $ (1R)'],
          ['Cum mă simt', { value: 'Nervos. Le-am pierdut pe ultimele două', color: 'gold' }],
          ['Ce am schimbat', { value: 'Nimic cât a fost deschis', color: 'green' }],
          ['De ce am ieșit', { value: 'Mi s-a făcut frică și am închis la 1.0870. Mai târziu a atins targetul', color: 'red' }],
          ['Rezultat', { value: '+40 $, minus 2 $ costuri = +0.76R', color: 'cyan' }],
          ['Am respectat planul?', { value: 'Nu', color: 'red' }],
          ['Captură', 'Salvată'],
        ]}
      />
      <P>
        În extrasul de la broker, ăsta e un câștig de 38 $ și atât. În jurnal se vede un trader cu emoții după două pierderi, care a renunțat la mai bine de jumătate dintr-un trade bun. O dată nu-i nimic. Dacă apare de nouă ori în treizeci de note, e cel mai scump obicei pe care îl ai.
      </P>

      <H2>Cinci lucruri la care poți renunța</H2>
      <Ul items={[
        <><strong className="text-white">Tot ce notează deja brokerul.</strong> Numărul tranzacției, secunda exactă, swap-ul pe fiecare noapte. Le poți exporta oricând ai nevoie.</>,
        <><strong className="text-white">Toți indicatorii de pe grafic.</strong> Dacă nu RSI-ul te-a făcut să intri, n-are ce căuta în notă. Oricum se vede în captură.</>,
        <><strong className="text-white">Note de la 1 la 10 pentru stare.</strong> După două luni nimeni nu mai știe care e diferența dintre 6 și 7. Un cuvânt e mai ușor de scris și mai ușor de numărat.</>,
        <><strong className="text-white">Ce ar fi trebuit să faci.</strong> După ce știi finalul, răspunsul corect pare mereu evident. Păstrează asta pentru revizia săptămânală, când te uiți la mai multe trade-uri odată.</>,
        <><strong className="text-white">Eseuri despre piață.</strong> Două pagini despre băncile centrale nu-ți spun de ce ai mutat stopul. Dacă îți place să le scrii, ține-le într-un caiet separat.</>,
      ]} />

      <H2>Întrebarea pentru care merită tot efortul</H2>
      <P>
        După o lună sau două, împarte trade-urile în două grămezi: cele la care ai respectat planul și cele la care nu. Uite cum ar putea arăta pentru cineva care a terminat trimestrul pe zero. Cifrele sunt inventate, dar merită să urmărești calculul.
      </P>
      <Table
        headers={['Grămada', 'Trade-uri', 'Media', 'Total']}
        rows={[
          ['A respectat planul', '25', { value: '+0.30R', color: 'green' }, { value: '+7.5R', color: 'green' }],
          ['Nu l-a respectat', '15', { value: '−0.50R', color: 'red' }, { value: '−7.5R', color: 'red' }],
          ['Toate', '40', '0.00R', '0.0R'],
        ]}
      />
      <P>
        Dacă s-ar uita doar la sold, omul ăsta și-ar căuta altă strategie. Uitându-se la cele două grămezi, ar păstra strategia și ar lucra la cele cincisprezece trade-uri. Același cont, concluzii opuse. Patruzeci de trade-uri nu <A to="/blog/ro/how-many-trades-to-know-strategy-works">dovedesc că strategia funcționează</A>, dar îți pot arăta pe unde se scurg banii.
      </P>

      <Callout title="Dacă și nouă sunt prea multe" color="#FFB300">
        Începe cu trei: de ce ai intrat, rezultatul în R și dacă ți-ai respectat planul. Fă asta la douăzeci de trade-uri, apoi adaugă restul. Mai bine un jurnal scurt de care te ții decât unul perfect pe care îl abandonezi.
      </Callout>

      <H2>Caiet, tabel sau aplicație?</H2>
      <P>
        Pe care îl vei mai folosi și în martie. Pentru primele douăzeci de trade-uri, caietul e foarte bun. Tabelul îți face calculele, dacă nu te deranjează să ai grijă de el. Aplicația e mai rapidă, pe telefon, imediat ce închizi trade-ul, când încă ții minte totul.
      </P>
      <P>
        Noi facem una, așa că poți să ne suspectezi de subiectivism: K.M.F. Trading Journal ține la un loc cifrele, emoțiile, checklist-ul și revizia săptămânală și îți calculează singur statisticile. Primele 7 zile sunt gratuite. Dacă te descurci mai bine cu un caiet, folosește caietul. Cele nouă rânduri sunt aceleași.
      </P>

      <Takeaways title="De reținut" items={[
        'Înainte: de ce intri, ce setup e, cifrele și cum te simți.',
        'Cât e deschis: ce ai schimbat și de ce.',
        'După: de ce ai ieșit, rezultatul în R după costuri, dacă ai respectat planul și o captură.',
        'Renunță la ce notează deja brokerul și la ce nu vei mai citi niciodată.',
        'Înainte să dai vina pe strategie, separă trade-urile la care ai respectat planul.',
        'Dacă îți ia mai mult de câteva minute pe trade, scurtează jurnalul.',
      ]} />
    </BlogArticleLayout>
  );
}
