import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function YearEndTradingReviewRo() {
  return (
    <BlogArticleLayout
      slug="year-end-trading-review"
      lang="ro"
      title="Bilanțul anului de trading: ce îți spune 2026 înainte să riști bani în 2027"
      metaTitle="Bilanțul anului de trading: 7 întrebări înainte de 2027 | K.M.F."
      metaDescription="Soldul tău a crescut anul ăsta. Dar chiar ai făcut bani? Șapte întrebări, cu exemple calculate, care îți arată cum a fost de fapt anul tău de trading."
      date="7 decembrie 2026"
      dateISO="2026-12-07"
      readTime="6 min citire"
      category="Progres"
      categoryColor="#FFB300"
      relatedArticles={[
        { slug: 'weekly-trading-review-template', title: 'Cum Faci un Review Săptămânal de Trading (Cu un Template Complet)', category: 'Improvement' },
        { slug: 'how-many-trades-to-know-strategy-works', title: 'De câte trade-uri ai nevoie ca să știi că strategia ta funcționează?', category: 'Statistics' },
        { slug: 'when-to-withdraw-trading-profits', title: 'Când să-ți retragi profitul din trading (și de ce faptul că nu retragi niciodată îți distruge disciplina)', category: 'Discipline' },
      ]}
      faqItems={[
        { question: 'Cum calculez profitul real din trading pe tot anul?', answer: 'Din soldul final scazi soldul de la început și toate depunerile, apoi aduni toate retragerile. Dacă ai poziții deschise la una dintre cele două date, folosește equity în loc de sold.' },
        { question: 'Când ar trebui să fac bilanțul anului de trading?', answer: 'După ultimul trade din an sau când te oprești pentru sărbători. Rezervă-ți cam două ore, fără niciun grafic deschis.' },
        { question: 'Ce fac dacă am avut puține trade-uri anul ăsta?', answer: 'Fă bilanțul oricum, dar ia cifrele ca pe niște indicii. Sub aproximativ o sută de trade-uri, norocul poate ușor să ascundă priceperea sau să treacă drept pricepere. Merită totuși să știi cât de des ți-ai respectat regulile.' },
        { question: 'Ar trebui să închid trade-urile pe pierdere înainte de sfârșitul anului?', answer: 'Doar dacă motivul pentru care le țineai a dispărut sau dacă un consultant fiscal îți spune că are sens în țara ta. Data din calendar nu e un motiv să închizi un trade.' },
      ]}
      howToSteps={[
        { name: 'Află cât ai făcut de fapt', text: 'Soldul final minus soldul inițial, minus depunerile, plus retragerile.' },
        { name: 'Scoate cele mai bune trei trade-uri', text: 'Vezi cât din an a depins de ele și dacă le-ai putea lua din nou.' },
        { name: 'Uită-te la cele mai proaste trei', text: 'Compară cât ai pierdut la fiecare cu cât plănuiai să riști.' },
        { name: 'Separă trade-urile după plan', text: 'Compară media celor la care ai respectat planul cu media celorlalte.' },
        { name: 'Adună cât te-a costat tradingul', text: 'Spread-uri, comisioane, swap-uri, abonamente, date și taxe de challenge.' },
        { name: 'Analizează cel mai mare drawdown', text: 'Notează cât de adânc a fost și cum te-ai purtat în timpul lui.' },
        { name: 'Alege o singură regulă pentru ianuarie', text: 'O schimbare destul de clară încât să poți răspunde cu da sau nu dacă ai respectat-o.' },
      ]}
    >
      <Intro>
        Să zicem că ai început anul cu 5.000 $ și îl termini cu 7.100 $. Pare un an bun. Ești pe plus cu 42%, poate te și lauzi la masa de Crăciun. Apoi deschizi extrasul de cont și îți amintești de cei 3.000 $ depuși în aprilie și de cei 500 $ retrași în august. Refaci calculul: ai pierdut 400 $.
      </Intro>

      <StatsStrip items={[
        { value: 145, suffix: '%', label: <>mai multe angajamente noi la început<br />de an (Dai et al., 2014)</> },
        { value: 100, suffix: '%', label: <>câștig îți trebuie ca să recuperezi<br />un drawdown de 50%</> },
        { value: 1, label: <>regulă de schimbat în ianuarie.<br />Nu zece</> },
      ]} />

      <P>
        E o greșeală ușor de făcut și cât se poate de omenească. Depunerile nu dor, pierderile se împrăștie pe mai multe luni, așa că soldul ajunge să spună o poveste pe care n-a verificat-o nimeni. La bilanțul de final de an o verifici. Rezervă-ți două ore, închide graficele și răspunde la șapte întrebări.
      </P>

      <H2>1. Cât am făcut de fapt?</H2>
      <P>Ai nevoie de patru cifre, pe toate le găsești în istoricul contului:</P>
      <Table
        headers={['', 'Suma']}
        rows={[
          ['Soldul pe 31 decembrie', '7.100 $'],
          ['Minus soldul pe 1 ianuarie', '−5.000 $'],
          ['Minus tot ce ai depus', '−3.000 $'],
          ['Plus tot ce ai retras', '+500 $'],
          ['Cât ai făcut de fapt', { value: '−400 $', color: 'red' }],
        ]}
      />
      <P>
        Dacă ai trade-uri deschise la vreuna dintre date, folosește equity în loc de sold. Ai mai multe conturi? Fă calculul la fiecare și adună-le, inclusiv pe cel la care ai prefera să nu te gândești. Și acela se pune.
      </P>

      <H2>2. Ce rămâne dacă scot cele mai bune trei trade-uri?</H2>
      <P>
        Imaginează-ți un an cu 120 de trade-uri și un profit de 18R, unde 1R e cât riști la un trade. Cele mai bune trei au fost +6R, +5R și +4R. Împreună fac 15R. Deci celelalte 117 trade-uri, cu toate diminețile și tot stresul, au adus 3R.
      </P>
      <P>
        Nu e neapărat o veste proastă. Dacă urmărești trenduri, e normal ca în câteva câștiguri mari să stea profitul întregului an. Întrebarea e dacă ai putea lua din nou cele trei trade-uri. Erau setup-ul tău obișnuit, ținute cum scrie în plan? Foarte bine, atunci ai grijă de ce te-a ajutat să le ții. Sau ai uitat să pui target și ai avut noroc? Atunci anul tău a fost mai slab decât pare.
      </P>

      <H2>3. Dar cele mai proaste trei?</H2>
      <P>
        Urmează partea neplăcută a listei. În același an imaginar, cele mai proaste trei trade-uri au fost −3R, −2.5R și −2R. Cu un stop lăsat acolo unde l-ai pus, fiecare ar fi trebuit să te coste cam 1R. Ai pierdut 7.5R în loc de 3R, deci trei trade-uri te-au costat în plus 4.5R. Un sfert din profitul anului, dus în trei după-amiezi proaste.
      </P>
      <P>
        Uneori e chiar un gap de weekend și n-aveai ce face. De cele mai multe ori e un stop mutat sau unul care n-a existat. Recitește notele din zilele acelea și scrie ce s-a întâmplat chiar înainte. Dacă a fost tot o pierdere, s-ar putea să te recunoști în articolul despre <A to="/blog/ro/revenge-trading">revenge trading</A>.
      </P>

      <H2>4. Cum a mers când mi-am respectat regulile?</H2>
      <P>
        Împarte anul în două: trade-urile la care ai respectat planul și cele la care nu. Compară media lor. Așa afli răspunsul la întrebarea pe care și-o pun mulți traderi tot ianuarie: am nevoie de o strategie nouă sau doar trebuie să mă țin de cea pe care o am?
      </P>
      <P>
        Atenție la cum judeci fiecare trade. În 1988, Jonathan Baron și John Hershey au arătat că oamenii consideră aceeași decizie mai bună dacă se întâmplă să iasă bine. Fenomenul se numește „outcome bias”, adică judecata după rezultat, iar un studiu din 2023 l-a confirmat. Așa că acoperă cu mâna coloana de profit, hotărăște dacă trade-ul a fost ca la carte și abia apoi uită-te cât a adus.
      </P>
      <P>
        Dacă n-ai notat niciodată când ai respectat planul, de data asta va trebui să ghicești. E și primul lucru de adăugat la anul în <A to="/blog/ro/what-to-track-in-a-trading-journal">jurnal</A>.
      </P>

      <H2>5. Cât m-a costat tradingul?</H2>
      <P>
        Întâi spread-urile, comisioanele și swap-urile. Apoi tot ce nu apare în extras: abonamente la platforme de grafice, date de piață, cursuri, grupuri de semnale, challenge-uri la prop firm-uri. Adună tot și împarte la mărimea contului.
      </P>
      <P>
        De exemplu, 120 de trade-uri a câte 4 $ înseamnă 480 $. Mai pune 30 $ pe lună pentru o platformă de grafice și ajungi la 840 $. La un cont de 7.000 $, trebuie să faci 12% doar ca să ieși pe zero. Unii schimbă strategia pentru mai puțin de atât.
      </P>

      <H2>6. Ce am făcut în cea mai grea perioadă?</H2>
      <P>
        Caută cea mai mare scădere, de la un maxim al contului până la minimul de după. Cât de adâncă a fost? Cu cât cobori mai mult, cu atât e mai greu să urci înapoi, iar diferența crește mai repede decât ai crede.
      </P>
      <Table
        headers={['Drawdown', 'Câștigul necesar ca să revii']}
        rows={[
          ['10%', { value: '11,1%', color: 'green' }],
          ['20%', { value: '25%', color: 'cyan' }],
          ['30%', { value: '42,9%', color: 'gold' }],
          ['50%', { value: '100%', color: 'red' }],
        ]}
      />
      <P>
        Apoi vezi cum te-ai purtat în timp ce cobora. Ai mărit poziția sau ai micșorat-o? Ai intrat mai des? Ai luat setup-uri pe care în mod normal le-ai ignora? Aproape fiecare dintre noi devine alt om într-un drawdown. E mai bine să-l cunoști acum, în decembrie, când nu ai bani în joc.
      </P>

      <H2>7. Care e singurul lucru pe care îl schimb?</H2>
      <P>
        Până aici ai adunat deja o listă. Taie tot, în afară de lucrul care te-a costat cel mai mult.
      </P>
      <P>
        Ai un motiv bun să fii strict. Hengchen Dai, Katherine Milkman și Jason Riis au studiat ceea ce ei numesc „efectul noului început”. Pe un site unde oamenii își iau angajamente oficiale, probabilitatea unui angajament nou era cu 145% mai mare la început de an. Au crescut și vizitele studenților la sală, dar numai cu vreo 12%. În ianuarie ne pricepem de minune la promisiuni și doar ceva mai bine la respectat. Așa că promite-ți ceva mic.
      </P>
      <Ul items={[
        <><strong className="text-white">Prea vag:</strong> „O să fiu mai disciplinat.”</>,
        <><strong className="text-white">Prea mult:</strong> unsprezece reguli noi și alarma la 5 dimineața.</>,
        <><strong className="text-white">Cam așa:</strong> „După două pierderi într-o zi, mă opresc până mâine.” În fiecare seară poți verifica, cu da sau nu.</>,
      ]} />

      <Callout title="Dacă ai avut puține trade-uri" color="#4FC3F7">
        Sub aproximativ o sută de trade-uri pe an, ia cifrele de profit ca pe niște indicii. Norocul poate ascunde o strategie bună sau poate înfrumuseța una proastă mai mult timp decât crezi. Vezi aici <A to="/blog/ro/how-many-trades-to-know-strategy-works">de câte trade-uri ai nevoie</A>. Cu obiceiurile e altceva: dacă ai mutat stopul de douăsprezece ori din patruzeci, nu-ți trebuie mai multe date.
      </Callout>

      <H2>Două capcane de decembrie</H2>
      <H3>Să încerci să salvezi anul</H3>
      <P>
        Dacă ești pe minus cu 6% și mai sunt două săptămâni, e tentant să recuperezi până se schimbă anul. Piața habar n-are că anul tău se termină pe 31. În plus, în preajma sărbătorilor se tranzacționează mai puțin, așa că spread-urile se pot mări, iar prețul poate sări fără un motiv anume. Nu e momentul să forțezi.
      </P>
      <H3>Să închizi trade-uri din cauza datei</H3>
      <P>
        În cele 10.000 de conturi studiate de Terrance Odean, decembrie a ieșit în evidență. Din ianuarie până în noiembrie, oamenii țineau de pierderi și vindeau câștigurile. În decembrie s-a inversat: vindeau mai ușor pierderile, în mare parte din motive fiscale. În funcție de țara în care locuiești, poate avea sens, iar un consultant fiscal îți poate spune. Dacă nu impozitul e motivul, nici data nu ar trebui să fie.
      </P>

      <H2>Pune totul pe o pagină</H2>
      <P>La final ar trebui să poți completa asta:</P>
      <Ul items={[
        'În 2026 am câștigat sau am pierdut de fapt: ____',
        'Fără cele mai bune trei trade-uri: ____',
        'Cele mai proaste trei m-au costat cu ____ mai mult decât plănuisem',
        'Media când mi-am respectat regulile: ____R. Când nu: ____R',
        'Costuri totale: ____, adică ____% din cont',
        'Cel mai mare drawdown: ____%. Ce am făcut atunci: ____',
        'Singura mea regulă pentru ianuarie: ____',
      ]} />
      <P>
        Păstrează pagina undeva unde s-o găsești și în decembrie viitor. Orice ar scrie pe primul rând, intri în noul an știind ceva ce majoritatea traderilor nu se obosesc să afle. Iar dacă cifra e mai proastă decât sperai, măcar e cea adevărată. De aici poți construi.
      </P>

      <Takeaways title="De reținut" items={[
        'Soldul nu e rezultatul tău. Scade depunerile și adună retragerile.',
        'Vezi ce rămâne fără cele mai bune trei trade-uri și cât te-au costat în plus cele mai proaste trei.',
        'Judecă fiecare trade înainte să te uiți cât a adus.',
        'Numără toate costurile, inclusiv abonamentele și taxele de challenge.',
        'Alege pentru ianuarie o singură regulă, la care poți răspunde cu da sau nu.',
        'Nu încerca să salvezi anul în ultimele două săptămâni.',
      ]} />
    </BlogArticleLayout>
  );
}
