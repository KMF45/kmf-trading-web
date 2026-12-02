import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, Divider, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

export default function CorrelationRiskRo() {
  return (
    <BlogArticleLayout
      slug="correlation-risk-trading"
      lang="ro"
      title="Riscul de corelație: de ce trei trade-uri de 1% sunt adesea un singur trade de 3%"
      metaTitle="Riscul de Corelație în Trading: Poziția Ascunsă de 3% | K.M.F."
      metaDescription="Ai deschis trei poziții cu risc de 1% fiecare. Dacă au corelație 0.85, se comportă ca o singură poziție de 2.85% și ies toate trei pe stop în 47% din cazuri. Matematica, clusterele pe care le ratează majoritatea traderilor și cum dimensionezi un coș corelat."
      date="2 septembrie 2026"
      dateISO="2026-09-02"
      readTime="11 min citire"
      category="Managementul Riscului"
      categoryColor="#00C853"
      relatedArticles={[
        { slug: '1-percent-risk-rule', title: 'The 1% Risk Rule: The Trading Rule That Keeps Professional Traders Alive', category: 'Risk Management' },
        { slug: 'position-sizing-guide', title: 'Position Sizing Guide: How Much Should You Trade?', category: 'Risk Management' },
        { slug: 'prop-firm-daily-drawdown-guide', title: 'How to Never Break the Daily Drawdown Rule Again: A Prop Firm Survival Guide', category: 'Risk Management' },
      ]}
      faqItems={[
        { question: 'Ce este riscul de corelație în trading?', answer: 'Riscul de corelație e diferența dintre riscul pe care crezi că ți-l asumi și riscul pe care ți-l asumi de fapt atunci când mai multe poziții deschise sunt mișcate de același factor. Trei poziții cu risc de 1% fiecare arată ca trei pariuri separate de 1%. Dacă toate trei depind de dolarul american, sunt mai aproape de o singură poziție cu risc de 3%, pentru că o singură mișcare a dolarului le decide pe toate trei în aceeași direcție.' },
        { question: 'Cu cât îmi crește corelația riscul real?', answer: 'Pentru trei poziții egale, volatilitatea combinată este 1% înmulțit cu rădăcina pătrată din (3 + 6 × corelația). La corelație zero înseamnă 1.73%. La corelație 0.5, 2.45%. La 0.85, 2.85%, iar la corelație perfectă exact 3%. Cazul cel mai rău nu se schimbă niciodată — toate stop-urile lovite înseamnă mereu 3% — dar corelația decide cât de des se întâmplă efectiv cazul cel mai rău.' },
        { question: 'Ce trade-uri sunt corelate fără să pară corelate?', answer: 'Orice poziții care au același motor. Perechi cu o monedă comună, indici din aceeași economie, altcoin-uri față de bitcoin, acțiuni din același sector și tot ce intră în blocul risk-on sau risk-off. Și, mai puțin evident: trade-uri luate din același setup, în aceeași sesiune sau în aceeași stare emoțională. Dacă o singură știre le poate decide pe toate deodată, sunt un singur trade.' },
        { question: 'Corelația rămâne aceeași în timp?', answer: 'Nu, și asta e partea periculoasă. Corelațiile se schimbă odată cu regimul pieței și tind să crească brusc în perioadele de stres — exact momentul în care diversificarea ar trebui să te protejeze. Active care s-au mișcat independent luni de zile pot merge ca unul singur la o știre majoră sau la un șoc de lichiditate. Dimensionează pentru corelația din ziua proastă, nu pentru cea medie.' },
      ]}
      howToSteps={[
        { name: 'Etichetează fiecare poziție cu motorul ei principal', text: 'Înainte de intrare, notează ce decide de fapt trade-ul: o monedă, un indice, bitcoin, un sector sau o temă macro. Pozițiile cu același motor fac parte din același cluster, indiferent de ticker.' },
        { name: 'Stabilește un buget de risc pe cluster, nu pe trade', text: 'Decide riscul total maxim pentru un singur motor — de obicei același 1–2% pe care l-ai permite unui singur trade. Bugetul se împarte între pozițiile din cluster, nu se acordă fiecăreia în parte.' },
        { name: 'Verifică corelația actuală înainte de a doua poziție', text: 'Corelația nu e o proprietate fixă. Uită-te la comportamentul recent, nu la o cifră pe care ți-o amintești, și tratează orice peste aproximativ 0.7 ca fiind practic același instrument când calculezi mărimea.' },
        { name: 'Limitează numărul de teme direcționale simultane', text: 'Două sau trei teme necorelate deodată sunt suficiente pentru un cont de retail. Peste atât, pozițiile în plus adaugă expunere fără să adauge diversificare reală.' },
        { name: 'Analizează lunar pierderile grupate în jurnal', text: 'Filtrează trade-urile pierzătoare după zi și oră. Dacă pierderile vin în grupuri în aceeași zi, ai o problemă de corelație, nu de strategie, iar soluția e mărimea pozițiilor, nu un setup nou.' },
      ]}
    >
      <Intro>
        Ești long pe EURUSD, long pe GBPUSD și long pe AUDUSD, fiecare cu risc de 1% din cont. Trei setup-uri, trei instrumente, trei decizii separate, trei stop loss-uri. Riscul tău e 1% per trade — asta ți-a spus calculatorul de poziție și asta va scrie în jurnal. Apoi dolarul se întărește pe un titlu despre Fed și toate trei stop-urile se execută în patru minute. Ești pe minus 3% într-o zi în care n-ai riscat niciodată mai mult de 1%. Nimic n-a funcționat greșit. Pur și simplu ai luat același trade de trei ori și ai plătit comision pentru privilegiul de a crede că sunt trei.
      </Intro>

      <StatsStrip items={[
        { value: 2.85, decimals: 2, suffix: '%', label: <>risc efectiv a trei poziții „de 1%”<br />la corelație 0.85</> },
        { value: 47, decimals: 0, suffix: '%', label: <>șansa ca toate trei să iasă pe stop<br />împreună (22% dacă ar fi independente)</> },
        { value: 1.1, decimals: 1, label: <>poziții independente efective<br />pe care le ai de fapt din trei</> },
      ]} />

      <H2>Calculul pe care crezi că îl faci</H2>
      <P>
        <Link to="/blog/ro/1-percent-risk-rule" className="text-kmf-accent hover:underline">Regula de 1%</Link> e corectă, și orice calculator de poziție o aplică bine. Problema nu e regula. Problema e că regula se referă la o singură poziție, iar traderii o aplică poziție cu poziție, presupunând în tăcere că rezultatele se vor împrăștia.
      </P>
      <P>
        Presupunerea asta duce o greutate enormă. Trei pariuri de 1% cu adevărat independente formează un portofoliu rezonabil: uneori pierde unul, ocazional două, rar toate trei. Trei copii ale aceluiași pariu, de 1% fiecare, sunt un pariu de 3% cu pași în plus. Contul nu face diferența între „un trade de 3%” și „trei trade-uri corelate de 1%” — doar jurnalul tău o poate face, și doar dacă notezi ce mișcă fiecare poziție.
      </P>
      <P>
        Partea incomodă e că iluzia e cea mai puternică exact acolo unde se concentrează traderii de retail: perechile valutare majore (care au, prin construcție, dolarul în comun), CFD-urile pe indici (care urmăresc coșuri suprapuse din aceleași companii) și altcoin-urile (care, în mare parte, exprimă o opinie despre bitcoin, cu volatilitate în plus).
      </P>

      <H2>Ce face de fapt corelația cu riscul tău</H2>
      <P>
        Pentru poziții de aceeași mărime, riscul combinat nu e suma și nici media. Crește cu rădăcina pătrată a totalului ajustat pentru corelație:
      </P>
      <Callout title="Formula" color="#00C853">
        <strong>Risc combinat = R × √(n + n(n−1)ρ)</strong> &nbsp;— unde R e riscul pe poziție, n e numărul de poziții, iar ρ e corelația medie între perechi. Cu trei poziții de 1%: √3 = 1.73% dacă sunt independente, 3.00% dacă se mișcă la unison.
      </Callout>
      <P>
        A doua coloană de mai jos e cea mai revelatoare. „Poziții independente efective” răspunde la întrebarea care te interesează de fapt — câte pariuri cu adevărat separate ții, nu câte tickete ai cumpărat.
      </P>

      <Table
        headers={['Corelație medie', 'Risc combinat al trei trade-uri de 1%', 'Poziții independente efective', 'Ce ții de fapt']}
        rows={[
          ['0.00 — fără legătură', { value: '1.73%', color: 'green' }, { value: '3.00', color: 'green' }, { value: 'Diversificare reală', color: 'green' }],
          ['0.30 — legătură slabă', { value: '2.19%', color: 'green' }, { value: '1.88', color: 'gold' }, { value: 'Cam două trade-uri', color: 'gold' }],
          ['0.50 — aceeași temă', { value: '2.45%', color: 'gold' }, { value: '1.50', color: 'gold' }, { value: 'Un trade și jumătate', color: 'gold' }],
          ['0.70 — motor comun', { value: '2.68%', color: 'red' }, { value: '1.25', color: 'red' }, { value: 'Abia mai mult de un trade', color: 'red' }],
          ['0.85 — același trade, 3 tickere', { value: '2.85%', color: 'red' }, { value: '1.11', color: 'red' }, { value: 'Un trade de trei ori mai mare', color: 'red' }],
        ]}
      />

      <P>
        Compară ultimul rând cu primul. Amândouă apar în jurnal ca „trei trade-uri cu risc de 1%”. Unul e un portofoliu diversificat. Celălalt e un pariu direcțional de 3% pe care ți l-ai ascuns singur în spatele a trei simboluri. <Link to="/blog/ro/position-sizing-guide" className="text-kmf-accent hover:underline">Mărimea pozițiilor</Link> n-a fost niciodată problema — a fost corectă pentru fiecare trade în parte și greșită pentru cont.
      </P>
      <P>
        O precizare care merită spusă direct: cifra combinată e o măsură a volatilității, nu o promisiune. Cazul cel mai rău, la propriu, e mereu 3% — toate stop-urile lovite — indiferent de corelație. Corelația nu schimbă mărimea dezastrului, ci cât de des vine.
      </P>

      <H2>Cât de des pierd toate împreună</H2>
      <P>
        Aici abstracția devine sold în cont. Tabelul de mai jos simulează trei poziții, fiecare cu 60% șanse să-și lovească stop-ul (un sistem cu win rate de 40%), legate printr-un motor comun — 500.000 de rulări pe rând.
      </P>

      <Table
        headers={['Corelație medie', 'Toate trei ies pe stop împreună', 'față de independente', 'Ce înseamnă practic']}
        rows={[
          ['0.00', { value: '21.5%', color: 'green' }, '—', { value: 'Șansele pe care le-ai presupus', color: 'green' }],
          ['0.30', { value: '29.4%', color: 'gold' }, { value: '1.4×', color: 'gold' }, { value: 'Zile vizibil mai proaste', color: 'gold' }],
          ['0.50', { value: '35.0%', color: 'gold' }, { value: '1.6×', color: 'gold' }, { value: 'O treime din zile sunt −3%', color: 'gold' }],
          ['0.70', { value: '41.2%', color: 'red' }, { value: '1.9×', color: 'red' }, { value: 'Drawdown-urile vin în blocuri', color: 'red' }],
          ['0.85', { value: '46.9%', color: 'red' }, { value: '2.2×', color: 'red' }, { value: 'Cap sau pajură pe o zi de −3%', color: 'red' }],
        ]}
      />

      <P>
        La 0.85, aproape jumătate din zilele în care ții trei poziții corelate se termină la −3% complet. Ai planificat ca asta să fie un eveniment rar și ți-ai calibrat toleranța emoțională pe măsură. Nu e rar. E cap sau pajură, și vine în grupuri care se simt exact ca o strategie stricată — așa ajunge riscul de corelație să fie diagnosticat greșit drept problemă de strategie și „reparat” prin înlocuirea unui sistem care funcționa.
      </P>

      <Callout title="Diagnosticul greșit" color="#FF5252">
        Pierderile corelate nu vin împrăștiate. Vin în aceeași după-amiază, câte trei deodată, iar curba de capital face prăpăstii în loc de o pantă lină. Traderii citesc prăpăstiile ca dovadă că edge-ul s-a stricat — vezi <Link to="/blog/ro/how-many-trades-to-know-strategy-works" className="text-kmf-accent hover:underline">de câte trade-uri ai nevoie ca să știi cu adevărat</Link> — și schimbă setup-ul. Setup-ul era în regulă. Portofoliul era o singură poziție.
      </Callout>

      <Divider />

      <H2>Clusterele pe care le ratează majoritatea traderilor</H2>
      <P>
        Toată lumea știe că EURUSD și GBPUSD se mișcă împreună. Corelațiile scumpe sunt cele care nu se văd din ticker.
      </P>

      <H3>Moneda comună</H3>
      <P>
        Fiecare pereche majoră e un pariu pe două monede, iar traderii o observă, de regulă, doar pe una. Long EURUSD, short USDCHF și long AUDUSD arată ca trei opinii diferite. Sunt una singură: short pe dolar, exprimat de trei ori. Semnul e simplu — dacă o singură știre despre dolar le poate decide pe toate trei, sunt o singură poziție.
      </P>

      <H3>Blocul risk-on / risk-off</H3>
      <P>
        Indicii bursieri, AUD și NZD, crypto cu beta mare și monedele legate de mărfuri se mișcă des ca un singur complex de sentiment. Long pe S&amp;P, long pe AUDJPY și long pe bitcoin nu e un portofoliu diversificat — e un singur pariu cu levier că săptămâna asta va fi liniștită.
      </P>

      <H3>Beta față de bitcoin</H3>
      <P>
        Majoritatea altcoin-urilor sunt o poziție pe bitcoin cu volatilitate amplificată. Să ții patru dintre ele înseamnă să ții o singură poziție pe bitcoin de patru ori mai mare, cu lichiditate mai slabă și spread-uri mai mari la ieșire. Comparația noastră <Link to="/blog/ro/crypto-vs-forex-journaling" className="text-kmf-accent hover:underline">jurnal crypto vs jurnal forex</Link> explică de ce asta scapă ușor din vedere tocmai într-un jurnal de crypto.
      </P>

      <H3>Corelația de setup</H3>
      <P>
        Asta nu apare în nicio matrice de corelație, pentru că nu ține de instrumente. Dacă toate trei pozițiile vin din același pattern, citit în aceeași sesiune, sau au fost deschise la douăzeci de minute una de alta, au un motor comun: judecata ta. Când citirea e greșită, e greșită de trei ori. Corelația dintre instrumente poate fi 0.3; corelația dintre decizii e 1.0.
      </P>

      <H3>Corelația de stare</H3>
      <P>
        Cea mai scumpă variantă. Pozițiile deschise în aceeași stare emoțională — după o pierdere, spre finalul unei sesiuni frustrante, alergând după o mișcare pe care ai ratat-o — pică împreună pentru că au fost produse de același proces compromis. Nu piața le-a grupat. Tu le-ai grupat. Ăsta e mecanismul din spatele majorității pagubelor din <Link to="/blog/ro/overtrading-checklist" className="text-kmf-accent hover:underline">overtrading</Link>: rareori e un trade catastrofal, aproape mereu sunt cinci trade-uri mediocre și corelate.
      </P>

      <H2>Corelația crește exact când contează</H2>
      <P>
        Dacă corelația ar fi stabilă, problema ar fi rezolvată: o măsori o dată, dimensionezi pe măsură și mergi mai departe. Nu e stabilă. Corelația se schimbă odată cu regimul pieței și are o tendință puternică să crească în perioadele de stres — fenomenul bine documentat în care relații care au ținut luni de zile converg, pentru că totul se reevaluează deodată în funcție de un singur factor.
      </P>
      <P>
        Pentru un trader, asta are un sens precis și deloc plăcut. Diversificarea din portofoliu se măsoară în zilele obișnuite și se consumă în cele extraordinare. Într-o marți liniștită, când nu ai nevoie de protecție, cele trei poziții se mișcă semi-independent. La știrea care îți aduce cea mai proastă zi din trimestru, se mișcă la unison. Diversificarea dispare fix în ziua în care trebuia să-și plătească existența.
      </P>
      <P>
        Consecința practică: dacă dimensionezi după corelația medie, subestimezi sistematic riscul celor mai proaste rezultate. Dimensionează pentru corelația din ziua proastă. Același raționament se aplică și la <Link to="/blog/ro/weekend-gap-risk" className="text-kmf-accent hover:underline">riscul de gap în weekend</Link>, unde toate pozițiile deschise sunt decise simultan de același vid de știri.
      </P>

      <H2>Ce face asta unui cont de prop firm</H2>
      <P>
        Pe un cont personal, riscul de corelație costă bani. Pe un cont finanțat, termină contul.
      </P>
      <P>
        O evaluare tipică permite cam 5% pierdere zilnică și 10% în total. Un trader care riscă 1% pe poziție, cu trei poziții corelate deschise, e la un titlu nefavorabil distanță de −3% înainte de prânz, cu cea mai mare parte a sesiunii încă înainte. Adaugă reflexul aproape universal de a recupera o dimineață proastă și limita zilnică nu mai e o graniță îndepărtată — e la o decizie distanță.
      </P>
      <P>
        Firmele își construiesc limitele știind asta. Regula de drawdown zilnic pică traderii mult mai des decât ținta de profit, iar coșurile corelate sunt mecanismul cel mai frecvent. Analiza completă e în ghidul nostru despre <Link to="/blog/ro/prop-firm-daily-drawdown-guide" className="text-kmf-accent hover:underline">drawdown-ul zilnic la prop firm</Link>, dar regula specifică pentru corelație e scurtă: pe un cont finanțat, bugetul de risc aparține motorului, niciodată ticker-ului.
      </P>

      <Divider />

      <H2>Cum dimensionezi un coș corelat</H2>
      <P>
        Soluția nu e „nu lua niciodată trade-uri legate între ele”. Trade-urile legate sunt adesea cele cu cele mai puternice semnale — o opinie reală despre dolar trebuie să poată fi exprimată. Soluția e să nu mai lași numărul de tickete să decidă mărimea pariului.
      </P>
      <Ul items={[
        'Bugetează pe motor, nu pe trade. Decide că dolarul primește azi 1%. Dacă vrei trei poziții legate de dolar, fiecare riscă în jur de 0.33%. Aceeași convingere, aceeași expunere, trei șanse ca una dintre ele să fie exprimarea bună.',
        'Tratează orice corelație peste aproximativ 0.7 ca fiind același instrument. Nu un instrument asemănător — același. La nivelul ăsta alegi ce ticker folosești, nu câte poziții ții.',
        'Limitează temele simultane la două sau trei. Peste atât adaugi expunere fără să adaugi independență, și oricum nu mai poți urmări portofoliul cum trebuie.',
        'Dimensionează coșul astfel încât cazul „toate stop-urile lovite” să fie suportabil și plictisitor. Dacă lovirea tuturor stop-urilor din cluster produce o cifră care ți-ar schimba felul în care tranzacționezi mâine, coșul e prea mare, indiferent ce spune azi coeficientul de corelație.',
        'Verifică corelația înainte să adaugi, nu după. A doua poziție dintr-un cluster e momentul în care se ia decizia. La a treia, deja gestionezi o greșeală în loc să faci o alegere.',
      ]} />

      <Callout title="Găsește-ți propriile clustere" color="#4FC3F7">
        Filtrează trade-urile pierzătoare după zi și oră. Dacă pierderile vin în grupuri de două-trei în aceeași după-amiază, iar câștigurile sunt împrăștiate, ai o problemă de corelație — și nicio schimbare de strategie n-o va rezolva. K.M.F. Trading Journal îți permite să etichetezi trade-urile după instrument și setup și să revezi rezultatele pe zile, așa că pierderile grupate devin vizibile, în loc să se piardă într-o medie lunară care le ascunde.
      </Callout>

      <H2>Singura întrebare care înlocuiește tot ce e mai sus</H2>
      <P>
        Nu ai nevoie de o matrice de corelație în momentul intrării. Ai nevoie de o singură întrebare, pusă înainte de a doua poziție din orice grup: <em>există un singur eveniment care le decide pe toate în același fel?</em>
      </P>
      <P>
        Dacă o decizie a Fed, o mișcare a bitcoin-ului, o sesiune risk-off sau o singură raportare de rezultate închide toate pozițiile deodată, ții un singur trade. Dimensionează-l ca pe un singur trade. Dacă niciun eveniment nu le leagă, ai diversificare reală și poți dimensiona fiecare poziție separat.
      </P>
      <P>
        Întrebarea durează cinci secunde și prinde marea majoritate a pagubelor de corelație dintr-un cont de retail. Traderii care pică evaluări rareori o fac riscând 5% pe o poziție — aproape niciodată nu deschid o poziție atât de mare. O fac riscând 1% de cinci ori pe ceea ce, din toate punctele de vedere care contau, era aceeași idee.
      </P>

      <Takeaways items={[
        'Trei poziții cu risc de 1% fiecare sunt trei pariuri separate doar dacă au motoare separate. La corelație 0.85, riscul lor combinat e 2.85% și reprezintă cam 1.1 poziții independente, nu trei.',
        'Risc combinat = R × √(n + n(n−1)ρ). Corelația nu schimbă cazul cel mai rău — toate stop-urile lovite înseamnă mereu 3% — ci cât de des vine.',
        'La corelație 0.85, toate trei pozițiile ies pe stop împreună în 47% din cazuri, față de 22% dacă ar fi independente. Aproape jumătate din astfel de zile se termină cu pierdere completă.',
        'Pierderile corelate vin grupate în aceeași după-amiază și fac prăpăstii în curba de capital, citite greșit ca strategie stricată și „reparate” prin înlocuirea unui sistem care funcționa.',
        'Clusterele scumpe sunt cele invizibile: moneda comună, blocul risk-on, beta față de bitcoin, același setup citit de trei ori și pozițiile deschise în aceeași stare emoțională.',
        'Corelația crește în perioadele de stres, deci diversificarea e cea mai slabă exact în ziua ta cea mai proastă. Dimensionează pentru corelația din ziua proastă, nu pentru cea medie.',
        'Bugetează riscul pe motor, nu pe ticker, și pune o singură întrebare înainte de a doua poziție din orice grup: există un singur eveniment care le decide pe toate în același fel?',
      ]} />
    </BlogArticleLayout>
  );
}
