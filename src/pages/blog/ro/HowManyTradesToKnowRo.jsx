import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, Divider, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

export default function HowManyTradesToKnowRo() {
  return (
    <BlogArticleLayout
      slug="how-many-trades-to-know-strategy-works"
      lang="ro"
      title="De câte trade-uri ai nevoie ca să știi că strategia ta funcționează?"
      metaTitle="Câte Trade-uri Îți Trebuie Ca Să Știi Dacă o Strategie Funcționează? | K.M.F."
      metaDescription="Răspunsul nu e 30. Depinde de mărimea edge-ului tău și de zgomotul din jurul lui — iar o strategie cu adevărat profitabilă e încă pe minus după 30 de trade-uri în aproximativ 18% din cazuri. Matematica și ce poți evalua cu mult înainte ca P/L-ul să fie concludent."
      date="1 septembrie 2026"
      dateISO="2026-09-01"
      readTime="11 min citire"
      category="Statistici"
      categoryColor="#4FC3F7"
      relatedArticles={[
        { slug: 'trading-expectancy-explained', title: 'Trading Expectancy Explained: The Formula That Tells If Your Strategy Works', category: 'Statistics' },
        { slug: 'profit-factor-vs-win-rate', title: 'Profit Factor vs Win Rate: Which Metric Actually Predicts Trading Success?', category: 'Statistics' },
        { slug: 'how-to-recover-from-losing-streak', title: 'How to Recover from a Losing Streak Without Blowing Your Account', category: 'Psychology' },
      ]}
      faqItems={[
        { question: 'De câte trade-uri am nevoie ca să știu că strategia mea funcționează?', answer: 'Nu există un singur număr, pentru că răspunsul depinde de cât de mare e edge-ul tău și de cât de zgomotoase sunt rezultatele. O aproximare utilă e n = (2 × deviația standard / expectancy) la pătrat, ambele măsurate în R. Pentru un sistem tipic cu win rate de 40%, raport 1:2 și un edge de +0.20R pe trade, ies aproximativ 216 trade-uri până când P/L-ul singur devine concludent. Un edge mai mic cere mult mai mult: la +0.10R pe trade ai nevoie de aproape 400.' },
        { question: 'Pot evalua o strategie după 20 sau 30 de trade-uri?', answer: 'Îți poți evalua execuția, nu edge-ul. Douăzeci de trade-uri ajung ca să măsori respectarea planului, dacă intrările corespund criteriilor scrise, dacă pierderile sunt plafonate în jur de −1R și dacă spread-ul și comisionul îți mănâncă o parte mare din profitul așteptat. Nu ajung nici pe departe ca să tragi vreo concluzie din profit sau pierdere.' },
        { question: 'De ce strategia mea profitabilă e încă pe minus după 30 de trade-uri?', answer: 'Pentru că e normal. În simulare, o strategie cu un edge real de +0.20R pe trade e încă pe minus după 30 de trade-uri în aproximativ 18% din rulări și după 100 de trade-uri în aproximativ 9%. Să fii pe minus la trade-ul 30 nu dovedește aproape nimic. Majoritatea traderilor abandonează sistemele exact în intervalul ăsta.' },
        { question: 'Trade-urile din backtest se pun la socoteală?', answer: 'Se pun la validarea ideii, nu la validarea felului în care o tranzacționezi tu. Un backtest măsoară strategia cu execuție perfectă, fără ezitări, fără semnale sărite și adesea cu execuții optimiste. Eșantionul live măsoară strategia plus pe tine. Amândouă sunt utile, dar doar eșantionul live îți spune ce va face de fapt contul.' },
      ]}
      howToSteps={[
        { name: 'Îngheață regulile și dă-le o versiune', text: 'Scrie complet regulile de intrare, ieșire și risc înainte să înceapă testul. Dă-le un număr de versiune. Orice schimbare a oricărei reguli creează versiunea 2 și resetează contorul de trade-uri la zero.' },
        { name: 'Calculează-ți eșantionul țintă înainte să începi', text: 'Ia expectancy-ul și deviația standard în R din backtest și calculează n = (2 × SD / expectancy) la pătrat. Dacă n-ai backtest, folosește 150–250 de trade-uri ca țintă de lucru pentru un sistem în jur de 1:2.' },
        { name: 'Dimensionează testul astfel încât să nu te poată ruina', text: 'Riscă jumătate din mărimea normală pe durata evaluării. Un test care poate arde contul înainte să se termine eșantionul nu e un test — e un pariu cu acte.' },
        { name: 'Fă un punct de control al procesului la 20–30 de trade-uri', text: 'În acest punct evaluează respectarea planului, potrivirea cu criteriile de intrare, mărimea medie a pierderii și costurile totale de tranzacționare. Nu evalua P/L-ul. Punctul ăsta prinde eșecurile pe care niciun eșantion mai mare nu le poate repara.' },
        { name: 'Evaluează edge-ul doar la eșantionul țintă', text: 'Când eșantionul e complet, calculează expectancy-ul și profit factor-ul pe tot setul și decide: păstrezi, ajustezi o singură variabilă sau renunți. Ajustarea unei variabile resetează contorul, așa că fă schimbarea deliberat.' },
      ]}
    >
      <Intro>
        Ești la 23 de trade-uri cu o strategie nouă și ești pe minus. Două lucruri pot fi adevărate. Strategia n-are edge și te uiți cum o demonstrează. Sau strategia e unul dintre cele mai bune sisteme pe care le vei tranzacționa vreodată și treci printr-o perioadă proastă obișnuită. La 23 de trade-uri, cele două variante arată identic — nu asemănător, identic — și oricât ai studia graficele, nu le vei putea separa. Nu e un îndemn motivațional la răbdare. E aritmetică, iar aritmetica scoate un număr concret. Numărul ăla aproape niciodată nu e 30, e diferit pentru fiecare strategie și, pentru majoritatea sistemelor de retail, e considerabil mai mare decât tot timpul pe care îl acordă majoritatea traderilor unei metode înainte s-o înlocuiască.
      </Intro>

      <StatsStrip items={[
        { value: 216, decimals: 0, label: <>trade-uri până când P/L-ul singur confirmă<br />un edge real de +0.20R</> },
        { value: 18, decimals: 0, suffix: '%', label: <>din cazuri, o strategie profitabilă<br />e încă pe minus după 30 de trade-uri</> },
        { value: 9, decimals: 0, suffix: '%', label: <>din cazuri e încă pe minus<br />după 100 de trade-uri</> },
      ]} />

      <H2>De unde vine „30 de trade-uri” și de ce nu răspunde la întrebarea asta</H2>
      <P>
        Regula celor 30 de trade-uri există, dar răspunde la altă întrebare. Vine dintr-o convenție de manual legată de teorema limită centrală: cu aproximativ 30 de observații sau mai multe, distribuția mediei eșantionului începe să se comporte ca o distribuție normală, ceea ce îți permite să folosești un anumit set de instrumente statistice. E un prag pentru <em>ce matematică ai voie să folosești</em>. N-a fost niciodată un prag pentru <em>momentul în care un edge mic devine vizibil prin zgomot</em>.
      </P>
      <P>
        Sunt probleme complet diferite. Ca să detectezi un efect mare într-un set de date liniștit îți trebuie foarte puține observații. Ca să detectezi un efect mic într-unul extrem de zgomotos îți pot trebui mii. Trading-ul e al doilea caz. Trade-ul tău mediu poate valora o cincime din unitatea de risc, în timp ce rezultatele individuale oscilează între −1R și +3R. Semnalul e mic, iar zgomotul din jurul lui e de aproximativ șapte ori mai mare. Treizeci de observații din așa ceva nu sunt un eșantion. Sunt o anecdotă cu un spreadsheet.
      </P>

      <H2>De ce depinde răspunsul real</H2>
      <P>
        Două numere decid cât de lung trebuie să fie testul, și niciunul nu e win rate-ul.
      </P>
      <Ul items={[
        'Edge-ul tău: expectancy pe trade, măsurat în R. Cât valorează trade-ul mediu, ca multiplu al sumei riscate. Ăsta e semnalul.',
        'Variabilitatea ta: deviația standard a rezultatelor în R. Cât de mult se împrăștie trade-urile individuale în jurul mediei. Ăsta e zgomotul.',
      ]} />
      <P>
        Mărimea aproximativă a eșantionului de care ai nevoie e pătratul raportului dintre ele, dublat:
      </P>
      <Callout title="Formula" color="#4FC3F7">
        <strong>n ≈ (2 × SD ÷ E)²</strong> &nbsp;— unde E e expectancy-ul pe trade în R, iar SD e deviația standard a rezultatelor în R. Două erori standard sunt aproximarea obișnuită pentru „puțin probabil să fie noroc”. Înjumătățește edge-ul și eșantionul necesar se înmulțește cu patru.
      </Callout>
      <P>
        Ultima propoziție e cea la care merită să te oprești. Relația e pătratică, nu liniară. Un trader cu un edge subțire nu are nevoie de ceva mai multe dovezi decât unul cu un edge puternic — are nevoie de dramatic mai multe. Iar edge-uri subțiri au exact majoritatea strategiilor de retail, după ce scazi spread-ul, comisionul și slippage-ul. Dacă nu ți-ai calculat niciodată <Link to="/blog/ro/trading-expectancy-explained" className="text-kmf-accent hover:underline">expectancy-ul</Link>, n-ai cum să știi în ce categorie ești, deci n-ai cum să știi cât să aștepți.
      </P>
      <P>
        O rezervă, spusă direct: formula presupune că trade-urile sunt independente și că piața rămâne comparabilă pe tot eșantionul. Niciuna dintre presupuneri nu e perfect adevărată. Amândouă sunt generoase cu tine, ceea ce înseamnă că cerința reală e de obicei mai mare, nu mai mică.
      </P>

      <H2>Trei strategii, trei răspunsuri foarte diferite</H2>
      <P>
        Iată trei sisteme, toate cu adevărat profitabile, toate plauzibile. Singurele diferențe sunt forma edge-ului și cât de mult se împrăștie rezultatele.
      </P>

      <Table
        headers={['Profilul strategiei', 'Edge pe trade', 'Variabilitate (SD)', 'Trade-uri necesare', 'Verdict']}
        rows={[
          ['Win rate 33%, R:R 1:3', { value: '+0.32R', color: 'green' }, '1.88R', { value: '139', color: 'cyan' }, { value: 'Demonstrabilă în câteva luni', color: 'green' }],
          ['Win rate 40%, R:R 1:2', { value: '+0.20R', color: 'green' }, '1.47R', { value: '216', color: 'gold' }, { value: 'Demonstrabilă în cam un an', color: 'gold' }],
          ['Win rate 55%, R:R 1:1', { value: '+0.10R', color: 'green' }, '0.99R', { value: '396', color: 'red' }, { value: 'Majoritatea renunță înainte', color: 'red' }],
        ]}
      />

      <P>
        Toate trei fac bani. Toate trei merită tranzacționate. Dar a treia — sistemul cu win rate mare, cel care te liniștește cel mai mult de la o zi la alta pentru că câștigi mai des decât pierzi — are nevoie de aproape de trei ori mai multe dovezi decât prima înainte ca P/L-ul ei să demonstreze ceva. Traderii preferă sistematic strategia cel mai greu de validat, pentru că un win rate de 55% se simte ca o confirmare în fiecare săptămână, iar unul de 33% se simte ca un eșec în fiecare săptămână. Vezi <Link to="/blog/ro/profit-factor-vs-win-rate" className="text-kmf-accent hover:underline">profit factor vs win rate</Link> ca să înțelegi de ce metrica comodă e cea care te induce în eroare.
      </P>

      <Divider />

      <H2>O strategie câștigătoare care pare stricată</H2>
      <P>
        Formula îți spune când P/L-ul devine concludent. Nu-ți spune cum arată P/L-ul până acolo. Asta e partea care distruge efectiv conturile, așa că merită simulată, nu presupusă.
      </P>
      <P>
        Tabelul de mai jos vine dintr-o simulare Monte Carlo: 300.000 de rulări pe celulă, fiecare extrăgând rezultate din distribuția proprie a strategiei. Răspunde la o singură întrebare — după n trade-uri, cât de des e încă pe minus un sistem cu adevărat profitabil?
      </P>

      <Table
        headers={['Trade-uri făcute', 'Edge +0.32R', 'Edge +0.20R', 'Edge +0.10R']}
        rows={[
          ['20 de trade-uri', { value: '16% încă pe minus', color: 'red' }, { value: '25% încă pe minus', color: 'red' }, { value: '25% încă pe minus', color: 'red' }],
          ['50 de trade-uri', { value: '11% încă pe minus', color: 'gold' }, { value: '16% încă pe minus', color: 'red' }, { value: '20% încă pe minus', color: 'red' }],
          ['100 de trade-uri', { value: '3% încă pe minus', color: 'green' }, { value: '9% încă pe minus', color: 'gold' }, { value: '14% încă pe minus', color: 'red' }],
          ['200 de trade-uri', { value: '0.6% încă pe minus', color: 'green' }, { value: '2.5% încă pe minus', color: 'green' }, { value: '7% încă pe minus', color: 'gold' }],
          ['300 de trade-uri', { value: '0.1% încă pe minus', color: 'green' }, { value: '0.7% încă pe minus', color: 'green' }, { value: '4% încă pe minus', color: 'green' }],
        ]}
      />

      <P>
        Citește primul rând. Unul din patru traderi care rulează un sistem cu adevărat profitabil e pe minus la trade-ul 20. Traderii ăștia nu au ghinion într-un sens exotic — sunt coada obișnuită a unui rezultat normal. Vor concluziona că strategia nu funcționează. Se vor înșela, și n-au avut la momentul respectiv nicio informație care să le spună asta.
      </P>
      <P>
        Acum aplică aceeași logică invers, pentru că e simetrică și nimeni nu iubește jumătatea asta. Un sistem care <em>pierde</em> în același ritm — expectancy de −0.19R pe trade — își termină primele 20 de trade-uri pe plus în aproximativ 28% din cazuri. Așa ajung traderii să finanțeze o metodă fără niciun edge: au făcut un test scurt, a ieșit pe verde, iar verdele era zgomot. Eșantioanele mici nu doar că nu reușesc să confirme strategiile bune. Le promovează activ pe cele proaste.
      </P>

      <Callout title="Intervalul în care traderii renunță" color="#FF5252">
        Între trade-ul 15 și trade-ul 40 e o zonă în care o strategie profitabilă are șanse foarte reale să pară un eșec, iar o strategie pierzătoare are șanse foarte reale să pară câștigătoare. Aproape orice schimbare de strategie din trading-ul de retail se petrece în intervalul ăsta — adică decizia se ia exact acolo unde datele sunt cel mai puțin capabile s-o susțină.
      </Callout>

      <H2>Ce îți pot spune de fapt 20 de trade-uri</H2>
      <P>
        Nimic din toate astea nu înseamnă că primele 20 de trade-uri sunt irosite. Înseamnă că răspund la altă întrebare. P/L-ul tău are nevoie de 200 de trade-uri. <em>Execuția</em> ta are nevoie de vreo 20, iar execuția e locul unde mor de fapt majoritatea strategiilor.
      </P>
      <Ul items={[
        'Respectarea planului. Ce procent din cele 20 au urmat exact regulile scrise? Dacă e sub 80%, nu ți-ai testat strategia — ai testat o variantă improvizată a ei, iar rezultatul nu înseamnă nimic, indiferent de mărimea eșantionului.',
        'Derapajul criteriilor de intrare. Intrările din jurnal mai corespund criteriilor pe care le-ai scris sau ai început să iei setup-uri „destul de apropiate”? Asta se vede foarte clar în 20 de trade-uri.',
        'Disciplina pierderilor. Pierderile sunt plafonate în jur de −1R sau câteva sunt de −1.6R pentru că ai lărgit un stop? O singură pierdere neplanificată poate șterge edge-ul a cincisprezece trade-uri bine executate.',
        'Povara costurilor. Adună spread-ul, comisionul și slippage-ul pe cele 20 de trade-uri și exprimă-le în R. Dacă edge-ul așteptat e +0.15R și costurile ajung la 0.10R pe trade, varianta pe care o tranzacționezi n-are aproape niciun edge, chiar dacă varianta din backtest are.',
        'Compatibilitatea cu viața ta. Ai luat efectiv semnalele sau ai ratat o treime din ele pentru că au apărut cât erai la serviciu? Niciun eșantion nu repară o strategie la care nu poți fi prezent.',
      ]} />
      <P>
        Fiecare punct din listă se poate măsura dintr-un jurnal după două-trei săptămâni. Niciunul nu cere să știi deja dacă strategia e profitabilă. Și de asta diferența dintre backtest și rezultatele live — explicată pe larg în articolul despre <Link to="/blog/ro/execution-gap-backtest-vs-live-trading" className="text-kmf-accent hover:underline">execution gap</Link> — se vede de obicei mult înaintea edge-ului.
      </P>

      <H2>Trei motive legitime să renunți devreme la o strategie</H2>
      <P>
        Să aștepți eșantionul complet e regula implicită, nu o religie. Există exact trei condiții care justifică oprirea înainte de finalul eșantionului, și observă că niciuna nu e „a pierdut bani”.
      </P>
      <H3>1. N-o poți executa în viața ta reală</H3>
      <P>
        Semnalele apar în orele de serviciu. Sistemul cere patru monitoare și tu ai un telefon. Pozițiile ținute peste noapte nu te lasă să dormi și le închizi devreme ca să poți adormi. Nu e un eșec al strategiei și nu se repară cu disciplină — e o nepotrivire între metodă și viața pe care o ai de fapt. Renunță la trade-ul 10 și n-ai pierdut nimic.
      </P>
      <H3>2. Costurile mănâncă edge-ul</H3>
      <P>
        Dacă costurile de tranzacționare măsurate sunt o fracțiune mare din edge-ul așteptat pe trade, versiunea live a sistemului e alt sistem decât cel testat. E aritmetică și nu se îmbunătățește cu mai multe trade-uri. Fie treci pe un instrument mai ieftin, fie iei mai puține setup-uri și mai mari, fie renunți la metodă. Analiza noastră despre <Link to="/blog/ro/market-order-vs-limit-order" className="text-kmf-accent hover:underline">market order vs limit order</Link> acoperă cea mai mare bucată recuperabilă din costul ăsta.
      </P>
      <H3>3. Respectarea planului e prea mică ca să măsori ceva</H3>
      <P>
        Sub aproximativ 80% respectare, eșantionul nu e un test al strategiei. E un test al unui hibrid între strategia ta și impulsurile tale, și nu poți trage concluzii despre niciuna dintre ele. Soluția nu e o strategie nouă — o strategie nouă va fi executată la fel de prost. Soluția e în articolul <Link to="/blog/ro/why-traders-break-their-rules" className="text-kmf-accent hover:underline">de ce îți încalci propriile reguli</Link>.
      </P>

      <Divider />

      <H2>Nu ai 500 de trade-uri. Ai 25 de eșantioane din 20 de strategii.</H2>
      <P>
        Iată motivul pentru care majoritatea traderilor nu rezolvă niciodată întrebarea asta, și n-are nicio legătură cu statistica.
      </P>
      <P>
        Un trader cu trei ani și 800 de trade-uri în jurnal pare cineva cu date din belșug. Apoi te uiți în jurnal: un sistem de breakout timp de șase săptămâni, o variantă cu iz de ICT două luni, o metodă de pullback pe medii mobile până la două săptămâni proaste, apoi o abordare de supply and demand, apoi înapoi la breakout cu un filtru nou. Opt sute de trade-uri, douăzeci și cinci de sisteme diferite, niciun eșantion mai lung de 40. Nu ai din ce trage o concluzie în jurnalul ăla — niciunul dintre sisteme n-a primit vreodată destule trade-uri ca să demonstreze sau să infirme ceva.
      </P>
      <P>
        Între timp, un trader care a rulat un singur sistem neschimbat timp de 400 de trade-uri știe, cu o încredere rezonabilă, dacă funcționează. Poate a descoperit că nu — ceea ce e, în sine, un răspuns definitiv și valoros, pe care primul trader nu-l va obține niciodată despre nimic.
      </P>
      <P>
        Mai rău, schimbările nu sunt întâmplătoare ca moment. Traderii abandonează o metodă în timpul drawdown-ului ei, care e prin definiție cea mai proastă perioadă a ei. Asta înseamnă că ieși sistematic din fiecare sistem în punctul cel mai de jos și îl adopți pe următorul după ce i-ai văzut perioada bună. Repetat, asta transformă o serie de edge-uri viabile într-o pierdere garantată. Dacă pattern-ul ți se pare cunoscut, pașii prin care îl întrerupi sunt în articolul despre <Link to="/blog/ro/how-to-recover-from-losing-streak" className="text-kmf-accent hover:underline">revenirea după o serie de pierderi</Link>.
      </P>

      <Callout title="Versionează-ți strategia, nu doar trade-urile" color="#4FC3F7">
        Un jurnal acumulează dovezi doar dacă eticheta strategiei rămâne constantă. Marchează fiecare trade cu numele strategiei și un număr de versiune și tratează orice schimbare de regulă ca pe o versiune nouă, cu contorul de la zero. K.M.F. Trading Journal urmărește R-multiplii, respectarea planului și statisticile pe fiecare strategie, așa că eșantionul se construiește singur în timp ce tranzacționezi, în loc să-l reconstruiești din memorie după aceea.
      </Callout>

      <H2>Cum faci testul cum trebuie</H2>
      <P>
        Totul se reduce la cinci decizii, dintre care patru se iau înainte de primul trade.
      </P>
      <Ul items={[
        'Îngheață regulile în scris și dă-le un număr de versiune. Orice schimbare a oricărei reguli creează versiunea 2 și resetează contorul la zero. E regula care face cea mai multă treabă.',
        'Calculează-ți dinainte eșantionul țintă din expectancy-ul și deviația standard din backtest. N-ai backtest? Folosește 150–250 de trade-uri pentru un sistem în jur de 1:2 și acceptă că numărul e o estimare.',
        'Înjumătățește mărimea poziției pe durata testului. Un eșantion pe care nu-ți permiți să-l termini nu e un eșantion, iar mărimea redusă elimină și cea mai mare parte din presiunea emoțională care face ca respectarea planului să se prăbușească la jumătatea testului.',
        'Stabilește un punct de control al procesului la trade-ul 20–30 — respectarea planului, potrivirea cu criteriile, pierderea medie, povara costurilor. Aici elimini cele trei motive de renunțare timpurie. Nu aici judeci profitabilitatea.',
        'Evaluează edge-ul doar când eșantionul e complet, apoi alege una din trei variante: o păstrezi neschimbată, schimbi exact o variabilă și resetezi contorul, sau renunți și mergi mai departe cu un răspuns real.',
      ]} />
      <P>
        Un obicei util pe lângă asta: fă analiza pe un eșantion fix, nu pe un calendar fix. Dacă faci analiza în fiecare duminică, e garantat că la un moment dat vei reacționa la o săptămână pe roșu care nu înseamnă nimic. <Link to="/blog/ro/weekly-trading-review-template" className="text-kmf-accent hover:underline">Șablonul nostru de analiză săptămânală</Link> e construit pe metrici de proces exact din motivul ăsta — ritmul săptămânal e pentru menținerea calității execuției, nu pentru judecarea edge-urilor.
      </P>

      <H2>Concluzia incomodă</H2>
      <P>
        Rezumatul sincer e că majoritatea traderilor de retail nu vor acumula niciodată destule trade-uri pe o singură metodă ca să știe dacă a funcționat. Nu pentru că numărul ar fi de neatins — 200 de trade-uri înseamnă câteva luni pentru un day trader și cam un an pentru un swing trader — ci pentru că să rămâi cu un singur sistem neschimbat prin perioada în care pare stricat cere să tolerezi exact disconfortul pe care schimbarea strategiei există ca să-l aline.
      </P>
      <P>
        Există însă o compensație, și e una mare. Odată ce accepți că P/L-ul nu poate răspunde la întrebare încă 200 de trade-uri, presiunea dispare complet de pe P/L. N-ai ce citi în el, așa că nu-l mai citești. Ce rămâne de lucrat e partea pe care o poți măsura acum și controla acum: respectarea planului, calitatea execuției, costurile, consecvența. Astea se îmbunătățesc în câteva săptămâni. Iar un trader care folosește perioada de așteptare ca să le îmbunătățească are la trade-ul 200 o strategie mult mai bună decât cea cu care a pornit la trade-ul 1 — indiferent încotro înclină eșantionul până la urmă.
      </P>

      <Takeaways items={[
        'Regula celor 30 de trade-uri răspunde la altă întrebare. E un prag pentru ce instrumente statistice se aplică, nu pentru momentul în care un edge mic devine vizibil printr-un zgomot mare.',
        'Cerința reală e n ≈ (2 × SD ÷ E)², ambele în R. Un edge de +0.32R are nevoie de vreo 139 de trade-uri; +0.20R de vreo 216; +0.10R de aproape 400. Înjumătățește edge-ul și eșantionul necesar se înmulțește cu patru.',
        'O strategie cu adevărat profitabilă e încă pe minus după 30 de trade-uri în aproximativ 18% din cazuri și după 100 de trade-uri în aproximativ 9%. Să fii pe minus la trade-ul 30 nu dovedește aproape nimic.',
        'Simetria taie în ambele sensuri: un sistem pierzător își termină primele 20 de trade-uri pe plus în aproximativ 28% din cazuri. Eșantioanele mici nu doar că nu confirmă strategiile bune — le promovează activ pe cele proaste.',
        'Douăzeci de trade-uri nu-ți pot evalua edge-ul, dar îți pot evalua complet execuția: respectarea planului, derapajul intrărilor, disciplina pierderilor, costurile și dacă metoda se potrivește cu viața ta reală.',
        'Doar trei lucruri justifică renunțarea timpurie la o strategie — n-o poți executa în viața ta, costurile mănâncă edge-ul sau respectarea planului e prea mică ca să testezi ceva. „A pierdut bani” nu e pe listă.',
        'Orice schimbare de regulă resetează contorul. Opt sute de trade-uri pe douăzeci și cinci de sisteme nu conțin nicio concluzie; patru sute de trade-uri pe un singur sistem conțin un răspuns definitiv, chiar dacă răspunsul e nu.',
      ]} />
    </BlogArticleLayout>
  );
}
