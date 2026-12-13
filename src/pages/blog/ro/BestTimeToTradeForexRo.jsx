import BlogArticleLayout, {
  Intro, H2, P, Ul, Callout, Takeaways, Table, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function BestTimeToTradeForexRo() {
  return (
    <BlogArticleLayout
      slug="best-time-to-trade-forex"
      lang="ro"
      title="Cea mai bună oră pentru forex: de ce orele cele mai active pot fi cele mai proaste pentru tine"
      metaTitle="Cea mai bună oră pentru forex: program sesiuni și date | K.M.F."
      metaDescription="Programul sesiunilor forex la ora României, când se suprapun și ce arată 24 de milioane de tranzacții despre orele cele mai active. Plus cum îți găsești orele tale bune."
      date="13 decembrie 2026"
      dateISO="2026-12-13"
      readTime="6 min citire"
      category="Statistici"
      categoryColor="#4FC3F7"
      relatedArticles={[
        { slug: 'how-many-trades-to-know-strategy-works', title: 'De câte trade-uri ai nevoie ca să știi că strategia ta funcționează?', category: 'Statistics' },
        { slug: 'monday-effect-trading', title: 'Efectul de Luni: De Ce Luni E Cea Mai Proastă Zi Să Tranzacționezi Agresiv', category: 'Psychology' },
        { slug: 'swing-trading-vs-day-trading', title: 'Swing Trading vs Day Trading: De Ce Stilul Mai Lent Câștigă de Obicei', category: 'Improvement' },
      ]}
      faqItems={[
        { question: 'Care e cea mai bună oră pentru forex?', answer: 'Suprapunerea dintre Londra și New York, de obicei între 15:00 și 19:00 ora României, e în mod normal cea mai activă perioadă pentru perechile principale. Se potrivește strategiilor care au nevoie de mișcare. Cine cumpără jos și vinde sus într-un interval se descurcă adesea mai bine în orele liniștite, deci răspunsul depinde de stilul tău.' },
        { question: 'La ce oră se deschid sesiunile forex?', answer: 'Iarna, la ora României: Sydney la 23:00, Tokyo la 02:00, Londra la 10:00 și New York la 15:00. Londra și New York rămân la aceleași ore aproape tot anul.' },
        { question: 'Când se suprapun Londra și New York?', answer: 'Între 15:00 și 19:00 ora României, aproape tot anul. Câteva săptămâni în martie și aproximativ o săptămână pe la începutul lui noiembrie, suprapunerea începe de la 14:00, pentru că SUA și Europa schimbă ora la date diferite.' },
        { question: 'Piața forex e deschisă 24 de ore din 24?', answer: 'Da, de luni de la 00:00 până vineri la miezul nopții, ora României. În weekend e închisă, iar de sărbători mari, cum sunt Crăciunul și Anul Nou, se tranzacționează foarte puțin.' },
        { question: 'Pot face forex dacă am serviciu?', answer: 'Da. Alege o sesiune din afara programului tău sau lucrează pe grafice de patru ore ori zilnice, unde ora exactă a intrării contează mult mai puțin.' },
      ]}
    >
      <Intro>
        Întreabă când e bine să faci forex și primești peste tot același răspuns: când sunt deschise și Londra, și New York-ul, pentru că atunci se mișcă piața. Și chiar se mișcă. Numai că un broker mare s-a uitat la 24 de milioane de tranzacții reale și a văzut că clienții lui ieșeau cel mai prost tocmai în orele cu cele mai mari mișcări. Deci, înainte să-ți organizezi ziua după Londra, merită să știi la ce sunt bune orele acelea și dacă ți se potrivesc.
      </Intro>

      <StatsStrip items={[
        { value: 38, suffix: '%', label: <>din tranzacțiile forex din lume<br />trec prin Marea Britanie (BIS, 2025)</> },
        { value: 22, suffix: ' pips', label: <>mișcarea medie GBP/USD între 11 și 12,<br />ora României (FXCM, 2005–2015)</> },
        { value: 47, suffix: '%', label: <>dintre traderi ieșeau pe plus<br />pe GBP/USD în aceeași oră (FXCM)</> },
      ]} />

      <H2>Cele patru sesiuni, la ora României</H2>
      <P>
        Forexul nu are clopoțel de deschidere. Merge de luni de la 00:00 până vineri la miezul nopții, iar o „sesiune” înseamnă doar că oamenii dintr-un centru financiar sunt la birou. Acesta e programul obișnuit din noiembrie până în martie:
      </P>
      <Table
        headers={['Sesiune', 'Ora României', 'UTC', 'Ce perechi se trezesc']}
        rows={[
          ['Sydney', '23:00 – 08:00', '21:00 – 06:00', 'AUD, NZD'],
          ['Tokyo', '02:00 – 11:00', '00:00 – 09:00', 'JPY, AUD'],
          ['Londra', { value: '10:00 – 19:00', color: 'cyan' }, '08:00 – 17:00', 'EUR, GBP, CHF'],
          ['New York', { value: '15:00 – 00:00', color: 'cyan' }, '13:00 – 22:00', 'USD, CAD'],
        ]}
      />
      <P>
        Vara, Londra și New York rămân la aceleași ore pentru noi. Tokyo începe la 03:00, pentru că Japonia nu schimbă ora. Sydney începe la 01:00, pentru că Australia o schimbă în sens invers.
      </P>
      <Callout title="O capcană din calendar">
        SUA și Europa nu schimbă ora în aceeași zi. În 2027, SUA trece la ora de vară pe 14 martie, iar Europa pe 28 martie. Între ele, New York-ul se deschide la 14:00 ora României, nu la 15:00. Se întâmplă din nou toamna, timp de o săptămână. Dacă un setup de la deschiderea New York-ului nu mai merge dintr-odată în martie, uită-te la ceas înainte să dai vina pe strategie.
      </Callout>

      <H2>De ce toată lumea vorbește despre suprapunere</H2>
      <P>
        O dată la trei ani, Banca Reglementelor Internaționale (BIS) numără cine ce tranzacționează și unde. În aprilie 2025, aproximativ 38% din tot forexul trecea prin Marea Britanie și 19% prin SUA. Adică peste jumătate din piață, în două țări, iar între 15:00 și 19:00 lucrează amândouă.
      </P>
      <P>
        Tot atunci, la 15:30, apar și multe dintre rapoartele mari din SUA, cum sunt cele despre locuri de muncă și inflație. Ai deci mulți cumpărători și vânzători, spread-uri de obicei mici și un motiv ca prețul să plece undeva.
      </P>

      <H2>Ce au arătat 24 de milioane de tranzacții</H2>
      <P>
        În 2015, brokerul FXCM a publicat o analiză a propriilor clienți: 24 de milioane de tranzacții pe cele mai populare cinci perechi, în douăsprezece luni. Întrebarea era simplă. Dacă deschizi tranzacții la o anumită oră, ce șanse ai să ieși pe plus? Pentru GBP/USD a ieșit așa, la ora României:
      </P>
      <Table
        headers={['Ora deschiderii', 'Traderi ieșiți pe plus', 'Ce face piața']}
        rows={[
          ['11:00 – 12:00', { value: '47%', color: 'red' }, 'Dimineața la Londra, cam 22 de pips pe oră'],
          ['03:00 – 04:00', { value: '55%', color: 'green' }, 'Tokyo, mult mai liniște'],
        ]}
      />
      <P>
        Tiparul s-a repetat în tot studiul: clienții ieșeau cel mai prost când piața era cea mai activă. Explicația celor de la FXCM e că majoritatea traderilor retail cumpără ce pare ieftin și vând ce pare scump. Într-o piață liniștită, prețul se întoarce des și ies pe plus. Într-una rapidă, merge mai departe.
      </P>
      <P>
        Nu înseamnă să pui alarma la trei dimineața. E un singur broker, datele au peste zece ani, iar faptul că 55% ieșeau pe plus nu spune nimic despre cât câștigau. Arată însă că orele cele mai bune pentru piață și orele cele mai bune pentru tine pot fi diferite.
      </P>

      <H2>Alege ora după cum tranzacționezi</H2>
      <Table
        headers={['Dacă...', 'Ai nevoie de', 'Încearcă întâi', 'Atenție la']}
        rows={[
          ['Mergi pe breakout sau pe trend', 'Mișcare care continuă', { value: 'Dimineața la Londra, suprapunerea', color: 'green' }, { value: 'Finalul sesiunii New York', color: 'gold' }],
          ['Cumperi la suport, vinzi la rezistență', 'Preț care stă într-un interval', { value: 'Orele Tokyo', color: 'green' }, { value: 'Deschiderea Londrei, știrile din SUA', color: 'red' }],
          ['Faci scalping', 'Spread-uri foarte mici', { value: 'Suprapunerea', color: 'green' }, { value: 'În jur de miezul nopții', color: 'red' }],
          ['Faci swing pe grafic zilnic', 'Un moment liniștit de gândire', { value: 'Orice oră potrivită pentru tine', color: 'green' }, { value: 'Închiderea de vineri', color: 'gold' }],
        ]}
      />
      <P>
        Sunt puncte de plecare, nu reguli. Iar dacă ții pozițiile zile întregi, ora aproape că nu mai contează. Trebuie doar să știi cu ce rămâi deschis <A to="/blog/ro/weekend-gap-risk">peste weekend</A>.
      </P>

      <H2>Același stop nu e mereu același stop</H2>
      <P>
        Aici te costă ora fără să observi. Să zicem că folosești mereu un stop de 10 pips pe GBP/USD.
      </P>
      <Ul items={[
        <><strong className="text-white">Dimineața la Londra</strong>, studiul a măsurat o mișcare medie de 22 de pips într-o oră. Stopul tău e mai puțin de jumătate dintr-o oră obișnuită. Poți avea dreptate cu direcția și tot să fii scos din piață.</>,
        <><strong className="text-white">Între 06:00 și 07:00, ora României</strong>, media era sub 4 pips. Acum 10 pips înseamnă loc destul, dar un target de 20 poate dura ore întregi.</>,
        <><strong className="text-white">Când cresc spread-urile</strong>, crește și costul. Un spread de 1 pip înseamnă 10% dintr-un stop de 10 pips. Unul de 3 pips înseamnă 30%, pierdut înainte să înceapă tranzacția.</>,
      ]} />
      <P>
        Așa că lasă ora să-ți schimbe stopul, iar stopul să-ți schimbe mărimea poziției. Dacă dimineața la Londra ai nevoie de 25 de pips, folosește-i și <A to="/tools/lot-size-calculator">intră cu un lot mai mic</A>. Suma riscată rămâne aceeași.
      </P>

      <H2>Găsește-ți orele tale bune</H2>
      <P>
        Tranzacțiile tale îți răspund mai bine decât orice studiu. Durează cam douăzeci de minute:
      </P>
      <Ul items={[
        <><strong className="text-white">Sortează tranzacțiile închise după ora la care le-ai deschis.</strong> Grupează-le pe sesiuni. Pe ore separate ai prea puține ca să însemne ceva.</>,
        <><strong className="text-white">Calculează rezultatul mediu pe tranzacție</strong> pentru fiecare grup, în R sau în bani. <A to="/blog/ro/profit-factor-vs-win-rate">Win rate-ul singur</A> te poate păcăli.</>,
        <><strong className="text-white">Ignoră grupurile cu mai puțin de 30 de tranzacții.</strong> Chiar și 30 sunt doar <A to="/blog/ro/how-many-trades-to-know-strategy-works">un prim indiciu</A>.</>,
        <><strong className="text-white">Renunță o lună la cel mai slab grup</strong> și nu schimba nimic altceva. Apoi compară.</>,
      ]} />
      <P>Un exemplu inventat, ca să vezi ce poate ieși la iveală:</P>
      <Table
        headers={['Sesiune', 'Tranzacții', 'Medie pe tranzacție', 'Total']}
        rows={[
          ['Dimineața la Londra', '48', { value: '+0,30R', color: 'green' }, { value: '+14,4R', color: 'green' }],
          ['Suprapunerea', '41', { value: '+0,05R', color: 'cyan' }, { value: '+2,1R', color: 'cyan' }],
          ['Seara, doar New York', '37', { value: '−0,35R', color: 'red' }, { value: '−13,0R', color: 'red' }],
        ]}
      />
      <P>
        Traderul acesta a făcut 3,5R în total și probabil simte că bate pasul pe loc. Fără seri ar fi avut 16,5R. Poate că seara e mai slabă piața. Poate că mai slab e el, după atâtea ore la ecran. Soluția e aceeași: închide laptopul.
      </P>
      <P>
        K.M.F. Trading Journal îți împarte singur rezultatele pe sesiuni. Dacă ții un tabel, ajunge o coloană în plus cu ora deschiderii.
      </P>

      <H2>Și dacă ai serviciu?</H2>
      <P>
        Atunci cea mai bună sesiune e una în care ești treaz și nu-ți ascunzi telefonul sub birou. În România, după program îți rămâne a doua parte a sesiunii New York. Dacă nu ți se potrivește, lucrează pe graficul de patru ore sau pe cel zilnic și verifică-l o dată sau de două ori pe zi.
      </P>
      <P>
        Să te trezești la 2 noaptea pentru Tokyo sună a disciplină. La cei mai mulți ține două săptămâni, iar deciziile luate obosit costă scump.
      </P>

      <Callout title="Vezi sesiunile la ora ta">
        Tot noi facem <a href="/liquidhours" className="text-kmf-accent hover:underline">LiquidHours</a>, o aplicație Android cu plată, care îți arată ce sesiuni sunt deschise și te anunță înainte să înceapă. Pe pagina ei ai gratuit un ceas live, care ține cont singur de schimbarea orei.
      </Callout>

      <Takeaways title="De reținut" items={[
        'Londra și New York se suprapun între 15:00 și 19:00 ora României, aproape tot anul. E de obicei cea mai activă parte a zilei.',
        'Activ nu înseamnă profitabil. În studiul FXCM pe 24 de milioane de tranzacții, clienții ieșeau cel mai prost în orele cele mai aglomerate.',
        'Breakout-ul și trendul au nevoie de mișcare. Tranzacționarea în interval are nevoie de liniște.',
        'Adaptează stopul la oră, apoi mărimea poziției la stop.',
        'Grupează-ți tranzacțiile pe sesiuni și renunță o lună la cea mai slabă.',
        'Atenție la schimbarea orei, în martie și pe la începutul lui noiembrie.',
      ]} />
    </BlogArticleLayout>
  );
}
