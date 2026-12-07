import BlogArticleLayout, {
  Intro, H2, P, Ul, Callout, Takeaways, Table, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function LeverageVsMarginRo() {
  return (
    <BlogArticleLayout
      slug="leverage-vs-margin"
      lang="ro"
      title="Levier vs marjă: care e diferența și ce îți golește de fapt contul?"
      metaTitle="Levier (leverage) vs marjă (margin), explicat cu cifre | K.M.F."
      metaDescription="Levierul și marja sunt două fețe ale aceluiași lucru și niciuna nu decide cât pierzi pe pip. Explicație simplă, cu exemple calculate, margin call și limitele din UE și SUA."
      date="7 decembrie 2026"
      dateISO="2026-12-07"
      readTime="6 min citire"
      category="Managementul Riscului"
      categoryColor="#00C853"
      relatedArticles={[
        { slug: 'position-sizing-guide', title: 'Position Sizing: Cât de Mult Ar Trebui Să Tranzacționezi?', category: 'Risk Management' },
        { slug: '1-percent-risk-rule', title: 'Regula de 1% Risc: Regula Care Ține Traderii Profesioniști în Viață', category: 'Risk Management' },
        { slug: 'is-100-enough-to-start-forex', title: 'Sunt $100 de Ajuns ca Să Tranzacționezi Forex? Adevărul Brutal', category: 'Risk Management' },
      ]}
      faqItems={[
        { question: 'Care e diferența dintre levier și marjă?', answer: 'Marja (margin) e suma pe care brokerul o blochează ca să țină o poziție deschisă. Levierul (leverage) arată de câte ori e poziția mai mare decât suma aceea. La un levier de 30:1, marja e a treizecea parte din poziție, adică aproximativ 3,33%.' },
        { question: 'Un levier mai mare înseamnă risc mai mare?', answer: 'Nu de unul singur. Dacă mărimea poziției rămâne aceeași, câștigi și pierzi la fel pe pip și la 30:1, și la 500:1. Levierul mare devine periculos pentru că îți permite să deschizi poziții mult mai mari, iar mulți chiar o fac.' },
        { question: 'Ce e un margin call?', answer: 'Un avertisment că equity-ul tău a scăzut până la un prag stabilit de broker, adesea 100% din marja folosită. Dacă scade în continuare până la nivelul de stop-out, brokerul începe să-ți închidă pozițiile. Pragurile diferă de la un broker la altul.' },
        { question: 'Care e levierul maxim în UE și în SUA?', answer: 'Pentru traderii retail din UE, 30:1 la perechile valutare principale și mai puțin la restul, până la 2:1 la CFD-urile pe crypto. În SUA, forexul retail e limitat la 50:1 pe perechile principale și 20:1 pe celelalte.' },
        { question: 'Pot pierde mai mult decât am depus?', answer: 'Depinde unde e reglementat contul tău. Clienții retail de CFD-uri din UE au protecție împotriva soldului negativ, deci nu pot pierde mai mult decât banii din contul de CFD-uri. În alte părți protecția poate lipsi, iar un gap brusc te poate lăsa dator.' },
      ]}
    >
      <Intro>
        Doi prieteni cumpără aceeași cantitate de EUR/USD, în aceeași secundă. Unul are levier de 30:1, celălalt de 500:1. Prețul scade cu 50 de pips. Cine pierde mai mult? Dacă ai zis al doilea, nu ești singurul, dar te-ai înșelat. Pierd exact la fel. Dacă înțelegi de ce, ai înțeles levierul, marja și ce golește de fapt conturile.
      </Intro>

      <StatsStrip items={[
        { value: 30, suffix: ':1', label: <>levierul maxim pe perechile principale<br />pentru traderii retail din UE</> },
        { value: 40, suffix: '%', label: <>pierderi mai mici la traderii cu levier mare,<br />după limita din SUA (Heimer & Simsek)</> },
        { value: 74, suffix: '–89%', label: <>din conturile retail de CFD-uri<br />pierdeau bani (ESMA, 2018)</> },
      ]} />

      <H2>Pe scurt</H2>
      <P>
        <strong className="text-white">Marja</strong> (<em>margin</em>) e suma din contul tău pe care brokerul o blochează ca să țină trade-ul deschis. Nu e un comision. O primești înapoi când închizi, minus ce ai pierdut.
      </P>
      <P>
        <strong className="text-white">Levierul</strong> (<em>leverage</em>) arată de câte ori e trade-ul mai mare decât suma aceea. Dacă 1.000 $ marjă îți permit să ții o poziție de 30.000 $, ai un levier de 30:1.
      </P>
      <P>
        Deci e același lucru, privit din două părți. Un levier de 30:1 înseamnă 3,33% marjă, 50:1 înseamnă 2%, iar 100:1 înseamnă 1%. Împarți 1 la levier și ai aflat marja.
      </P>

      <H2>Același trade, la patru brokeri</H2>
      <P>
        Să luăm un lot standard de EUR/USD la 1.1000. Sunt 100.000 de euro, deci poziția valorează 110.000 $. O deschidem la patru brokeri cu levier diferit.
      </P>
      <Table
        headers={['Levier', 'Marja necesară', 'Pierdere pe pip', 'Pierdere după 50 de pips']}
        rows={[
          ['30:1', { value: '3.667 $', color: 'cyan' }, '10 $', { value: '−500 $', color: 'red' }],
          ['50:1', { value: '2.200 $', color: 'cyan' }, '10 $', { value: '−500 $', color: 'red' }],
          ['100:1', { value: '1.100 $', color: 'cyan' }, '10 $', { value: '−500 $', color: 'red' }],
          ['500:1', { value: '220 $', color: 'cyan' }, '10 $', { value: '−500 $', color: 'red' }],
        ]}
      />
      <P>
        Uită-te la ultimele două coloane: nu se schimbă nimic. Levierul a schimbat doar suma blocată. Cât pierzi la fiecare pip depinde de mărimea poziției.
      </P>

      <H2>Atunci de ce are levierul o reputație așa proastă?</H2>
      <P>
        Din cauza a ce fac oamenii cu el. Privește din nou tabelul. La 30:1 îți trebuie 3.667 $ ca să deschizi trade-ul, deci cineva cu 1.000 $ pur și simplu nu poate. La 500:1 îi trebuie 220 $, iar platforma îl lasă. Un lot standard pe un cont de 1.000 $ pierde 1% la fiecare pip. EUR/USD poate face lejer 50 de pips până la prânz, adică jumătate din cont.
      </P>
      <P>
        Există și dovezi solide. În 2010, autoritățile din SUA au limitat levierul la forexul retail. Economiștii Rawley Heimer și Alp Simsek au comparat ce s-a întâmplat înainte și după. Volumul tranzacționat a scăzut cu 23%, iar pierderile celor care foloseau levier mare au scăzut cu 40%.
      </P>
      <P>
        Așa că ar fi prea simplu să spunem că levierul e inofensiv și contează doar mărimea poziției. Pe hârtie, așa e. În practică, levierul hotărăște cât de mare e greșeala pe care ai voie s-o faci, iar mulți dintre noi profită de toată limita.
      </P>

      <H2>Cifra pe care s-o urmărești: levierul tău real</H2>
      <P>
        Uită ce scrie în reclama brokerului. Contează cât folosești chiar acum:
      </P>
      <Callout title="Levierul real" color="#00C853">
        Valoarea totală a pozițiilor tale deschise, împărțită la equity-ul din cont.
      </Callout>
      <P>Iată cum arată la un cont de 5.000 $ care tranzacționează EUR/USD la 1.1000:</P>
      <Table
        headers={['Poziția', 'Valoarea', 'Levier real', 'Dacă prețul merge 1% împotriva ta']}
        rows={[
          ['0.10 loturi', '11.000 $', { value: '2,2×', color: 'green' }, { value: '−2,2% din cont', color: 'green' }],
          ['0.20 loturi', '22.000 $', { value: '4,4×', color: 'green' }, { value: '−4,4%', color: 'cyan' }],
          ['0.50 loturi', '55.000 $', { value: '11×', color: 'gold' }, { value: '−11%', color: 'gold' }],
          ['1 lot', '110.000 $', { value: '22×', color: 'red' }, { value: '−22%', color: 'red' }],
        ]}
      />
      <P>
        Toate rândurile sunt permise pe un cont de 30:1. Primul e un trade obișnuit. La ultimul, ajunge o mișcare de 1%, pe care o pereche principală o poate face într-o zi sau două, ca să pierzi mai mult de o cincime din bani. Pentru broker, amândouă sunt în regulă.
      </P>

      <H2>Ce e, de fapt, un margin call</H2>
      <P>
        Brokerul urmărește un singur raport, <strong className="text-white">nivelul marjei</strong> (<em>margin level</em>): equity-ul tău împărțit la marja folosită. Cu 1.000 $ equity și 550 $ blocați ca marjă, ești la 182%.
      </P>
      <P>
        Când trade-ul merge împotriva ta, equity-ul scade, iar nivelul marjei scade și el. Mulți brokeri te avertizează la 100%. Ăsta e margin call-ul. Dacă scade în continuare până la nivelul de <strong className="text-white">stop-out</strong>, încep să-ți închidă trade-urile fără să te mai întrebe. La conturile retail de CFD-uri din UE, asta trebuie să se întâmple la 50%. În rest, depinde de broker, așa că află dinainte.
      </P>
      <P>
        Să urmărim contul de 1.000 $. Cumpără o jumătate de lot de EUR/USD la 100:1, deci pierde 5 $ pe pip și are 550 $ blocați. Stop-out-ul vine la 50% din marjă, când equity-ul ajunge la 275 $. Adică după o pierdere de 725 $, sau 145 de pips. Traderul a greșit direcția o singură dată și i s-a dus 73% din cont.
      </P>
      <P>
        Stop-out-ul îl protejează mult mai mult pe broker decât pe tine. Dacă ajunge să-ți închidă el trade-ul, fie poziția era prea mare, fie nu aveai stop, fie amândouă.
      </P>

      <H2>Atunci ce golește conturile?</H2>
      <P>
        O mărime a poziției care n-are nicio legătură cu stopul tău. Soluția e să pornești invers și să lași pierderea pe care o poți accepta să hotărască mărimea:
      </P>
      <Ul items={[
        <><strong className="text-white">Hotărăște cât poți pierde.</strong> La un cont de 5.000 $, <A to="/blog/ro/1-percent-risk-rule">1%</A> înseamnă 50 $.</>,
        <><strong className="text-white">Găsește locul stopului pe grafic.</strong> Să zicem că e la 25 de pips.</>,
        <><strong className="text-white">Împarte.</strong> 50 $ la 25 de pips înseamnă 2 $ pe pip, adică 0.20 loturi pe EUR/USD.</>,
        <><strong className="text-white">Abia acum uită-te la marjă.</strong> La 30:1, trade-ul cere cam 733 $. La 100:1, cere 220 $. Oricum ți-l permiți și oricum riști tot 50 $.</>,
      ]} />
      <P>
        Observă când a apărut levierul: la sfârșit de tot, ca o verificare rapidă că trade-ul încape în cont. <A to="/tools/lot-size-calculator">Calculatorul nostru de loturi</A> face pașii ăștia în locul tău și e gratuit.
      </P>

      <H2>Când stopul nu te salvează</H2>
      <P>
        Un avertisment sincer. Un stop loss e un ordin de ieșire, iar piața nu-ți garantează niciun preț. Dacă sare peste stopul tău, ieși la următorul preț disponibil.
      </P>
      <P>
        Pe 15 ianuarie 2015, Banca Națională a Elveției a renunțat, fără niciun avertisment, să mai țină francul la 1.20 pentru un euro. Prețul a căzut atât de repede încât multe stopuri s-au executat departe de locul unde fuseseră puse. Clienții unui broker mare, FXCM, s-au trezit că îi datorează împreună aproximativ 225 de milioane de dolari. Brokerul a iertat ulterior cam 90% dintre acești clienți, în anumite țări, dar în ziua aceea nimeni nu știa asta.
      </P>
      <P>
        Astfel de zile sunt rare. Tot din cauza lor e bine să ții levierul real la un nivel moderat, chiar dacă ai stopul aproape. Cu un stop de 10 pips, o poziție uriașă pare sigură, până în clipa în care nu mai există niciun preț la 10 pips distanță. La fel e și când <A to="/blog/ro/weekend-gap-risk">ții trade-uri peste weekend</A>.
      </P>

      <H2>Cât levier ai voie să folosești</H2>
      <P>Acestea sunt limitele pentru traderii retail din UE și din SUA.</P>
      <Table
        headers={['Piața', 'UE, retail', 'SUA, forex retail']}
        rows={[
          ['Perechi valutare principale', { value: '30:1', color: 'cyan' }, { value: '50:1', color: 'cyan' }],
          ['Alte perechi valutare', '20:1', '20:1'],
          ['Aur și indici principali', '20:1', 'Alte reguli'],
          ['Alte mărfuri și indici', '10:1', 'Alte reguli'],
          ['Acțiuni individuale', '5:1', 'Alte reguli'],
          ['Crypto', { value: '2:1', color: 'gold' }, 'Alte reguli'],
        ]}
      />
      <P>
        Cifrele pentru UE se referă la CFD-uri. Clienții retail din UE au și protecție împotriva soldului negativ, adică nu pot pierde mai mult decât au în contul de CFD-uri. Dacă un broker îți oferă 500:1 sau 1000:1, merită să întrebi în ce țară e reglementat și dacă ai și acolo aceeași protecție.
      </P>

      <H2>Deci mare sau mic?</H2>
      <P>
        Dacă îți calculezi fiecare poziție după stop și nu trișezi niciodată, aproape că nu contează. Un levier mai mare doar îți lasă mai mulți bani liberi. Dacă ești la început sau știi că într-o zi proastă apeși pe loturi mai mari, alege cel mai mic levier pe care îl oferă brokerul. La trade-urile obișnuite nu pierzi nimic, iar în cea mai proastă zi platforma o să spună „nu” în locul tău.
      </P>
      <P>
        Poate sună a regulă pentru începători. Nu e. Experiența nu te scapă de zilele proaste, iar o limită pusă când ești calm funcționează și când nu mai ești.
      </P>

      <Takeaways title="De reținut" items={[
        'Marja e suma blocată. Levierul arată de câte ori e poziția mai mare decât ea.',
        'La aceeași mărime a poziției, pierzi la fel pe pip indiferent de levier.',
        'Levierul mare face rău pentru că îți permite poziții prea mari. După limita din SUA, din 2010, pierderile celor cu levier mare au scăzut cu 40%.',
        'Urmărește levierul real: valoarea totală a pozițiilor împărțită la equity.',
        'Alege mărimea după stop și după pierderea pe care o accepți. Marja o verifici la urmă.',
        'Stopul se poate executa la un preț mai prost, așa că ține levierul real moderat chiar și cu un stop apropiat.',
      ]} />
    </BlogArticleLayout>
  );
}
