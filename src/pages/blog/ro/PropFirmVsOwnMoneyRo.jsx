import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, Divider, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

export default function PropFirmVsOwnMoneyRo() {
  return (
    <BlogArticleLayout
      slug="prop-firm-vs-own-money"
      lang="ro"
      title="Prop firm sau banii tăi: care drum te face cu adevărat trader?"
      metaTitle="Prop Firm sau Banii Tăi: Avantaje și Dezavantaje Sincere | K.M.F."
      metaDescription="Un cont finanțat de 100.000 $ pentru câteva sute de dolari sau un cont mic care e cu adevărat al tău? Rate de promovare, date despre payout-uri, costuri ascunse și psihologia ambelor drumuri — și cum îl alegi pe cel potrivit pentru cine ești acum."
      date="2 decembrie 2026"
      dateISO="2026-12-02"
      readTime="12 min citire"
      category="Managementul riscului"
      categoryColor="#00C853"
      relatedArticles={[
        { slug: 'scared-money-prop-firm', title: "Trading with 'Scared Money': Why Your 100k Prop Account Feels Like a Burden", category: 'Psychology' },
        { slug: 'prop-firm-daily-drawdown-guide', title: 'How to Never Break the Daily Drawdown Rule Again: A Prop Firm Survival Guide', category: 'Risk Management' },
        { slug: 'is-100-enough-to-start-forex', title: 'Is $100 Enough to Trade Forex? The Brutal Truth', category: 'Risk Management' },
      ]}
      faqItems={[
        { question: 'E mai bine să tranzacționez cu o prop firm sau cu banii mei?', answer: 'Depinde de ce îți trebuie cel mai mult acum. O prop firm îți dă acces la un cont mare pentru o taxă limitată, ceea ce se potrivește unui trader cu un proces dovedit, care respectă regulile, dar are puțin capital. Banii tăi îți dau libertate, niciun risc de încălcare a regulilor și o curbă de învățare mai lentă, dar sinceră, ceea ce se potrivește unui trader care încă își construiește consecvența. Mulți traderi câștigă făcând ambele, în ordine: își dovedesc procesul pe un cont personal mic, apoi încearcă un challenge.' },
        { question: 'Ce procent dintre traderi trec challenge-urile prop firm?', answer: 'Nu există o cifră auditată pentru întreaga industrie. Setul de date cel mai citat — o analiză a peste 300.000 de conturi de la zece firme, făcută de FPFX Technology și publicată de Finance Magnates în 2024 — a arătat că aproximativ 14% au trecut un challenge și că cam 7% dintre toți cumpărătorii au primit vreodată un payout. Firmele publică cifre diferite, așa că privește orice valoare izolată ca orientativă.' },
        { question: 'De ce pică atât de mulți traderi challenge-urile prop firm?', answer: 'Mai ales din cauza regulilor, nu a pieței. Limitele de pierdere zilnică, de drawdown maxim și presiunea timpului pedepsesc exact obiceiurile pe care le au cei mai mulți traderi retail: poziții prea mari, revenge trading după o pierdere și trade-uri forțate ca să atingă ținta. O strategie care supraviețuiește unui drawdown de 15% pe un cont personal poate pica un challenge care se termină la 10%.' },
        { question: 'E o pierdere de timp să tranzacționez cu un cont propriu mic?', answer: 'Nu. Un cont mic nu te poate îmbogăți repede, dar te poate învăța tot ce îți va cere mai târziu o prop firm — risc constant, respectarea regulilor și revenirea după serii de pierderi — cu bani reali și emoții reale în joc. Profiturile sunt mici; lecțiile nu.' },
      ]}
      howToSteps={[
        { name: 'Măsoară-ți procesul înainte să alegi un drum', text: 'Uită-te la ultimele 50–100 de trade-uri: respectarea planului, pierderea medie în R, cel mai mare drawdown și numărul de zile în care ți-ai încălcat propria limită zilnică de pierdere. Jurnalul decide pentru ce drum ești pregătit, nu entuziasmul.' },
        { name: 'Compară cel mai mare drawdown al tău cu limitele firmei', text: 'Dacă drawdown-ul tău maxim istoric e mai mare decât pierderea maximă din challenge sau dacă cea mai proastă zi a ta depășește limita zilnică, nu ești încă pregătit pentru acel challenge — oricât de bune ar fi fost cele mai bune săptămâni.' },
        { name: 'Bugetează taxele de challenge ca pe un cost, nu ca pe un bilet de loterie', text: 'Decide dinainte câte încercări îți permiți și tratează totalul ca pe o cheltuială de afacere. Dacă ai simți nevoia să cumperi alt challenge imediat după ce ai picat, îl folosești ca pe un aparat de joc.' },
        { name: 'Exersează regulile mai întâi pe contul tău', text: 'Aplică exact limitele de pierdere zilnică și de drawdown ale firmei pe un cont personal mic, timp de o lună. Dacă nu le poți respecta cu banii tăi, un cont prop nu va schimba asta.' },
        { name: 'Verifică firma înainte să plătești', text: 'Citește tot regulamentul, inclusiv condițiile de payout, regulile de consecvență și strategiile interzise, și caută istoricul firmei în plata traderilor. Firmele pot schimba regulile sau se pot închide; împarte-ți riscul în loc să depinzi de una singură.' },
      ]}
    >
      <Intro>
        Imaginează-ți două traderițe în aceeași duminică seara. Prima își deschide un cont la broker și depune 2.000 $ — banii dintr-un bonus pe care îl strânge din primăvară. Mâna îi stă mult timp deasupra butonului. A doua cumpără un challenge prop firm de 100.000 $ cu câteva sute de dolari și se simte, pentru prima dată după ani de zile, ca un trader adevărat. Una riscă tot ce are pentru un cont minuscul. Cealaltă riscă aproape nimic pentru unul uriaș. Întreabă-te sincer pe care dintre ele ai vrea să fii — și apoi care dintre ele are mai multe șanse să mai tranzacționeze peste un an. Răspunsurile nu sunt mereu aceleași.
      </Intro>

      <StatsStrip items={[
        { value: 14, decimals: 0, suffix: '%', label: <>din conturile de challenge au trecut, într-un studiu<br />pe peste 300.000 de conturi (FPFX, 2024)</> },
        { value: 7, decimals: 0, suffix: '%', label: <>dintre toți cumpărătorii de challenge<br />au primit vreodată un payout (același studiu)</> },
        { value: 74, decimals: 0, suffix: '%+', label: <>din conturile CFD retail pierd bani<br />pe capitalul propriu (ESMA)</> },
      ]} />

      <H2>Două uși, două promisiuni diferite</H2>
      <P>
        O prop firm promite <em>acces</em>: un cont mare, un profit split adesea anunțat la 80% sau mai mult și un cost limitat la taxa de challenge. Un cont personal promite <em>proprietate</em>: fiecare regulă e a ta, fiecare dolar de profit e al tău — la fel și fiecare dolar pierdut.
      </P>
      <P>
        Ambele promisiuni sunt reale. Ambele vin cu un preț care nu e scris pe pagina de vânzare. Și — partea pe care cele mai multe comparații o sar — ambele drumuri îi pierd pe cei mai mulți dintre cei care pornesc pe ele. Datele ESMA au arătat că 74–89% din conturile CFD retail pierd bani pe capitalul propriu. Pe partea de prop trading, setul de date cel mai citat din industrie a arătat că doar aproximativ 14% din conturile de challenge au trecut și doar în jur de 7% dintre cumpărători au primit vreodată un payout. Nicio ușă nu e cea ușoară. Întrebarea e care drum greu ți se potrivește.
      </P>

      <H2>Ce îți dă de fapt prop firm-ul</H2>
      <H3>Pârghie pe oportunitate, nu pe risc</H3>
      <P>
        Adevărata magie a modelului e asimetria. Pentru câteva sute de dolari poți tranzacționa un cont pe care majoritatea oamenilor l-ar strânge în ani de zile. Dacă ești un trader disciplinat, cu un proces care funcționează și foarte puțin capital, nu există o cale mai rapidă de a transforma priceperea într-un venit care contează.
      </P>
      <H3>O pierdere plafonată</H3>
      <P>
        Când un cont finanțat e pierdut, pierzi taxa — nu economiile. Pentru mulți traderi, e prima dată când trading-ul pare financiar suportabil. Niciun margin call nu ajunge în contul tău bancar.
      </P>
      <H3>Un regulament gata făcut</H3>
      <P>
        Limitele de pierdere zilnică și de drawdown maxim sunt, într-un fel, un cadou. Mulți traderi care n-au reușit niciodată să-și impună singuri reguli descoperă că regulile firmei le dau structura care le lipsea. Regulile sunt stricte tocmai pentru că funcționează.
      </P>

      <H2>Ce îți ia prop firm-ul pe tăcute</H2>
      <H3>Spațiul pentru ghinionul obișnuit</H3>
      <P>
        Un challenge tipic îți închide contul la aproximativ 5% pierdut într-o zi sau 10% în total. Limitele astea sunt mai strânse decât drawdown-urile normale ale multor strategii profitabile. Un sistem care și-ar reveni frumos dintr-o scădere de 14% pe contul tău pur și simplu nu primește ocazia. Ghidul nostru despre <Link to="/blog/ro/static-vs-trailing-drawdown" className="text-kmf-accent hover:underline">drawdown static vs trailing</Link> arată cum o limită trailing se poate strânge și mai mult pe măsură ce faci profit.
      </P>
      <H3>Liniștea</H3>
      <P>
        Banii nu sunt ai tăi, dar presiunea este. Mulți traderi descoperă că un cont mare se simte mai greu, nu mai ușor — fiecare poziție măsurată în raport cu o regulă care poate termina totul chiar în după-amiaza asta. Am scris un articol întreg despre sentimentul ăsta: <Link to="/blog/ro/scared-money-prop-firm" className="text-kmf-accent hover:underline">trading cu bani de frică</Link>.
      </P>
      <H3>Caruselul taxelor</H3>
      <P>
        Iată o aritmetică simplă la care merită să te gândești. Dacă șansa ta de a trece e de 14%, ai avea nevoie în medie de vreo șapte încercări ca să treci o dată — înainte de orice payout, care e un obstacol separat. Reducerile și ofertele de „reset” apar exact când ești cel mai frustrat. Fără un buget stabilit dinainte, taxele de challenge devin pe tăcute cel mai scump aparat de joc din viața ta.
      </P>
      <H3>Dependența de afacerea altcuiva</H3>
      <P>
        Contul tău finanțat există în interiorul unei companii. Regulile, condițiile de payout și chiar firma însăși se pot schimba. La începutul lui 2024, o prop firm cunoscută și-a oprit activitatea aproape peste noapte după ce a pierdut accesul la platforma de trading, iar traderii ei au rămas să aștepte. Prop trading-ul poate fi o oportunitate bună; nu e niciodată o garanție.
      </P>

      <Callout title="Citește regulamentul ca pe un contract" color="#FFB300">
        Înainte să plătești, citește fiecare condiție: cum se calculează pierderea zilnică (pe balanță sau pe equity?), drawdown trailing sau static, numărul minim de zile de trading, regulile de consecvență, restricțiile pe știri, calendarul payout-urilor. Cele mai multe încălcări despre care auzim nu sunt trade-uri proaste — sunt reguli pe care traderul nu le-a citit niciodată.
      </Callout>

      <Divider />

      <H2>Ce îți dau banii tăi</H2>
      <H3>Libertatea de a supraviețui unui drawdown normal</H3>
      <P>
        Nimeni nu-ți închide contul pentru că marțea a fost proastă. Poți trece printr-o serie de pierderi adâncă, dar normală, și îți poți lăsa edge-ul să se manifeste pe <Link to="/blog/ro/how-many-trades-to-know-strategy-works" className="text-kmf-accent hover:underline">un număr relevant de trade-uri</Link>. Multe strategii bune își arată calitatea doar pe intervalul ăsta.
      </P>
      <H3>Emoții sincere</H3>
      <P>
        Să pierzi 20 $ din banii tăi te învață ceva ce nu te poate învăța pierderea a 500 $ „virtuali”. Banii reali construiesc disciplină reală, iar obiceiurile formate cu miză reală sunt cele care rezistă când miza crește.
      </P>
      <H3>Fiecare decizie e a ta</H3>
      <P>
        Ții poziția peste weekend, tranzacționezi pe știri, folosești strategia în care crezi, iei o lună liberă. Nicio regulă de consecvență, niciun număr minim de zile, nicio cerere de payout care ar putea fi analizată. Când faci profit, rezultatul e în întregime al tău — și la fel e și încrederea.
      </P>

      <H2>Ce te costă banii tăi</H2>
      <H3>Încetineala</H3>
      <P>
        La un risc de 1%, un cont de 2.000 $ riscă 20 $ pe trade. O lună foarte bună ar putea aduce 100 $. Poate părea aproape jignitor după ore întregi în fața ecranului, și e motivul principal pentru care traderii abandonează drumul ăsta. Dar încetineala nu e timp pierdut: e prețul învățării fără arbitru.
      </P>
      <H3>Tentația pozițiilor prea mari</H3>
      <P>
        Pentru că profiturile par prea mici, conturile mici te invită să riști mult. Traderul care „are nevoie doar de un trade bun” ca să merite e traderul care pierde contul. Analiza noastră sinceră despre <Link to="/blog/ro/is-100-enough-to-start-forex" className="text-kmf-accent hover:underline">dacă 100 $ ajung ca să faci trading pe forex</Link> acoperă capcana asta în detaliu.
      </P>
      <H3>Pierdere personală neplafonată</H3>
      <P>
        Fără disciplină, contul tău n-are nicio frână automată. O prop firm te oprește la 10%. Brokerul te lasă să pierzi tot. Libertatea care îi protejează pe traderii buni le permite și zilelor proaste să devină dezastre.
      </P>

      <H2>Una lângă alta</H2>
      <Table
        headers={['', 'Prop firm', 'Banii tăi']}
        rows={[
          ['Capitalul pe care îl controlezi', { value: 'Mare (10k–200k+ $)', color: 'green' }, { value: 'Cât reușești să economisești', color: 'gold' }],
          ['Pierderea personală maximă', { value: 'Taxa de challenge', color: 'green' }, { value: 'Tot depozitul', color: 'red' }],
          ['Spațiu pentru drawdown-uri normale', { value: 'Strâmt (adesea 5% zilnic / 10% total)', color: 'red' }, { value: 'Cât decizi tu', color: 'green' }],
          ['Presiune', { value: 'Mare — o regulă poate termina totul', color: 'red' }, { value: 'Personală — bani reali, frică reală', color: 'gold' }],
          ['Profitul pe care îl păstrezi', { value: 'Un split, adesea 80%+', color: 'cyan' }, { value: '100%', color: 'green' }],
          ['Libertate de stil', { value: 'Limitată de regulament', color: 'gold' }, { value: 'Completă', color: 'green' }],
          ['Riscul de contrapartidă', { value: 'Firma poate schimba regulile sau se poate închide', color: 'gold' }, { value: 'Doar al brokerului', color: 'green' }],
          ['Potrivit pentru', { value: 'Traderi dovediți, care respectă regulile și au puțin capital', color: 'cyan' }, { value: 'Traderi care încă își construiesc consecvența', color: 'cyan' }],
        ]}
      />

      <H2>Întrebarea din spatele întrebării</H2>
      <P>
        Când traderii întreabă „prop firm sau banii mei?”, de multe ori întreabă de fapt altceva: <em>„Sunt destul de bun?”</em> Un challenge pare o scurtătură spre răspuns. Îl treci și ești trader adevărat. Îl pici și — mă rog, poți oricând să cumperi altul.
      </P>
      <P>
        Dar un challenge e un mod foarte scump de a afla ceva ce jurnalul tău îți poate spune deja gratuit. Dacă ultimele 100 de trade-uri arată o respectare a planului de peste 90%, pierderi ținute aproape de 1R și cel mai mare drawdown confortabil în limitele firmei, ești pregătit să încerci. Dacă arată revenge trades, limite zilnice încălcate și un drawdown care ar fi pierdut contul de două ori, nicio taxă nu va schimba asta — iar cel mai valoros lucru pe care îl poți cumpăra acum e timp pe un cont mic.
      </P>

      <Callout title="Lasă datele să-ți aleagă drumul" color="#4FC3F7">
        K.M.F. Trading Journal îți urmărește respectarea planului, R-multiplii, drawdown-ul și rezultatele zilnice, ca să-ți poți pune istoricul lângă regulile unei prop firm înainte să plătești o taxă — și să vezi clar dacă îți cumperi o oportunitate sau un bilet de loterie.
      </Callout>

      <H2>Un drum care le folosește pe amândouă</H2>
      <P>
        Pentru cei mai mulți traderi, cel mai bun răspuns nu e „ori-ori”, ci „pe rând”:
      </P>
      <Ul items={[
        'Începe mic, cu banii tăi. Învață cum se simt pierderile reale și ține un jurnal de la primul trade.',
        'Adoptă reguli de tip prop pe contul tău: o limită de pierdere zilnică, un drawdown maxim, un risc fix pe trade. Trăiește în limitele lor cel puțin o lună.',
        'Compară-ți rezultatele cu regulile unui challenge real. Dacă pe hârtie l-ai fi trecut confortabil, ești pregătit să încerci de-adevăratelea.',
        'Stabilește dinainte un buget pentru challenge-uri — de exemplu, un număr fix de încercări — și oprește-te când s-a terminat. Întoarce-te la contul tău, studiază ce s-a stricat și revino mai târziu.',
        'Dacă primești finanțare, păstrează-ți contul personal în viață. E plasa ta de siguranță, independența ta și dovada că poți tranzacționa fără permisiunea nimănui.',
      ]} />
      <P>
        La final, ambele uși duc în aceeași cameră. O prop firm nu te va face disciplinat, iar banii tăi nu te vor face răbdător. Doar tu poți face asta, câte un trade sincer pe rând. Alege ușa care te lasă să exersezi lucrurile astea fără să te pierzi pe drum — și ține minte că traderul care mai e aici și anul viitor, mai calm și mai înțelept, a câștigat deja mai mult decât poate plăti orice challenge.
      </P>

      <Takeaways items={[
        'Niciun drum nu e ușor: 74–89% din conturile CFD retail pierd bani pe capitalul propriu (ESMA), iar într-un studiu pe peste 300.000 de conturi prop doar aproximativ 14% au trecut și în jur de 7% dintre cumpărători au fost plătiți vreodată.',
        'O prop firm îți oferă un cont mare și o pierdere personală plafonată — dar limite strânse de drawdown, presiune mare și dependență de regulile și supraviețuirea firmei.',
        'Banii tăi îți oferă libertate, emoții sincere și 100% din profit — dar creștere lentă, tentația pozițiilor prea mari și nicio frână automată pentru pierderi.',
        'La o rată de promovare de 14% ai avea nevoie în medie de vreo șapte încercări ca să treci o dată. Bugetează taxele de challenge ca pe un cost, niciodată ca pe un bilet de loterie.',
        'Înainte să plătești un challenge, verifică-ți jurnalul: dacă cel mai mare drawdown sau cea mai proastă zi ar încălca limitele firmei, încă nu ești pregătit.',
        'Pentru cei mai mulți traderi, cel mai solid drum e pe etape: își dovedesc procesul pe un cont personal mic, cu reguli de tip prop, apoi încearcă un challenge — și își păstrează contul propriu.',
      ]} />
    </BlogArticleLayout>
  );
}
