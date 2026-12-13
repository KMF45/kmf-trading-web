import BlogArticleLayout, {
  Intro, H2, P, Ul, Callout, Takeaways, Table, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function BestTimeToTradeForexFr() {
  return (
    <BlogArticleLayout
      slug="best-time-to-trade-forex"
      lang="fr"
      title="Quelle est la meilleure heure pour trader le forex ? Pourquoi les heures les plus actives sont peut-être les pires pour toi"
      metaTitle="Meilleure heure pour trader le forex : sessions et chiffres | K.M.F."
      metaDescription="Les horaires des sessions forex à l'heure de Paris, quand elles se chevauchent, et ce que 24 millions de trades disent des heures les plus actives. Et comment trouver tes meilleures heures."
      date="13 décembre 2026"
      dateISO="2026-12-13"
      readTime="6 min de lecture"
      category="Statistiques"
      categoryColor="#4FC3F7"
      relatedArticles={[
        { slug: 'how-many-trades-to-know-strategy-works', title: 'Combien de trades avant de savoir si ta stratégie fonctionne ?', category: 'Statistics' },
        { slug: 'monday-effect-trading', title: "L'effet lundi : pourquoi le lundi est le pire jour pour trader agressivement", category: 'Psychology' },
        { slug: 'swing-trading-vs-day-trading', title: 'Swing Trading vs Day Trading : pourquoi le style le plus lent gagne le plus souvent', category: 'Improvement' },
      ]}
      faqItems={[
        { question: "Quelle est la meilleure heure pour trader le forex ?", answer: "Le chevauchement de Londres et New York, en général de 14 h à 18 h à l'heure de Paris, est normalement la période la plus active sur les paires majeures. Il convient aux stratégies qui ont besoin de mouvement. Si tu achètes bas et vends haut dans un range, les heures calmes te réussissent souvent mieux. Tout dépend donc de ton style." },
        { question: "À quelle heure ouvrent les sessions forex ?", answer: "En hiver, à l'heure de Paris : Sydney à 22 h, Tokyo à 1 h, Londres à 9 h et New York à 14 h. Londres et New York gardent ces horaires presque toute l'année." },
        { question: "Quand Londres et New York se chevauchent-elles ?", answer: "De 14 h à 18 h à l'heure de Paris, presque toute l'année. Pendant quelques semaines en mars et environ une semaine vers le début de novembre, le chevauchement commence dès 13 h, car les États-Unis et l'Europe ne changent pas d'heure le même jour." },
        { question: "Le forex est-il ouvert 24 heures sur 24 ?", answer: "Oui, du dimanche 23 h au vendredi 23 h, heure de Paris. Il ferme le week-end, et les échanges sont très faibles les jours de grande fête comme Noël et le jour de l'An." },
        { question: "Peut-on trader le forex en ayant un travail ?", answer: "Oui. Choisis une session en dehors de tes heures de travail, ou trade sur des graphiques en quatre heures ou journaliers, où l'heure exacte d'entrée compte beaucoup moins." },
      ]}
    >
      <Intro>
        Demande quand trader le forex et tu entendras partout la même réponse : quand Londres et New York sont ouvertes en même temps, parce que c&apos;est là que le marché bouge. C&apos;est vrai, il bouge. Mais quand un grand courtier a analysé 24 millions de trades réels, ses clients s&apos;en sortaient le moins bien justement aux heures où les prix bougeaient le plus. Avant de caler ta journée sur Londres, autant savoir à quoi servent ces heures, et si elles te conviennent.
      </Intro>

      <StatsStrip items={[
        { value: 38, suffix: ' %', label: <>des échanges mondiaux de devises<br />passent par le Royaume-Uni (BRI, 2025)</> },
        { value: 22, suffix: ' pips', label: <>de mouvement moyen sur GBP/USD<br />de 10 h à 11 h (FXCM, 2005–2015)</> },
        { value: 47, suffix: ' %', label: <>des traders étaient gagnants<br />sur GBP/USD à cette heure-là (FXCM)</> },
      ]} />

      <H2>Les quatre sessions, à l&apos;heure de Paris</H2>
      <P>
        Le forex n&apos;a pas de cloche d&apos;ouverture. Il tourne du dimanche 23 h au vendredi 23 h, et une « session » veut simplement dire que les gens d&apos;une place financière sont au bureau. Voici les horaires habituels de novembre à mars :
      </P>
      <Table
        headers={['Session', 'Heure de Paris', 'UTC', 'Paires qui se réveillent']}
        rows={[
          ['Sydney', '22:00 – 07:00', '21:00 – 06:00', 'AUD, NZD'],
          ['Tokyo', '01:00 – 10:00', '00:00 – 09:00', 'JPY, AUD'],
          ['Londres', { value: '09:00 – 18:00', color: 'cyan' }, '08:00 – 17:00', 'EUR, GBP, CHF'],
          ['New York', { value: '14:00 – 23:00', color: 'cyan' }, '13:00 – 22:00', 'USD, CAD'],
        ]}
      />
      <P>
        En été, Londres et New York gardent les mêmes horaires pour nous. Tokyo commence à 2 h, parce que le Japon ne change pas d&apos;heure. Sydney commence à minuit, parce que l&apos;Australie change dans l&apos;autre sens.
      </P>
      <Callout title="Un piège dans le calendrier">
        Les États-Unis et l&apos;Europe ne changent pas d&apos;heure le même jour. En 2027, ce sera le 14 mars pour les États-Unis et le 28 mars pour l&apos;Europe. Entre les deux, New York ouvre à 13 h à Paris au lieu de 14 h. Ça recommence une semaine en automne. Si ton setup d&apos;ouverture de New York cesse soudain de marcher en mars, regarde l&apos;horloge avant d&apos;accuser ta stratégie.
      </Callout>

      <H2>Pourquoi tout le monde parle du chevauchement</H2>
      <P>
        Tous les trois ans, la Banque des règlements internationaux (BRI) compte qui échange quoi, et où. En avril 2025, environ 38 % du forex passait par le Royaume-Uni et 19 % par les États-Unis. Plus de la moitié du marché dans deux pays, et de 14 h à 18 h, les deux travaillent.
      </P>
      <P>
        Beaucoup de grands chiffres américains, comme l&apos;emploi et l&apos;inflation, sortent aussi à 14 h 30. Tu as donc beaucoup d&apos;acheteurs et de vendeurs, des spreads généralement serrés, et une raison pour que le prix aille quelque part.
      </P>

      <H2>Ce que 24 millions de trades ont montré</H2>
      <P>
        En 2015, le courtier FXCM a publié une analyse de ses propres clients : 24 millions de trades sur les cinq paires les plus populaires, en douze mois. La question était simple. Si tu ouvres tes trades à une heure donnée, quelles chances as-tu de finir gagnant ? Voici le résultat sur GBP/USD, à l&apos;heure de Paris :
      </P>
      <Table
        headers={["Heure d'ouverture", 'Traders gagnants', 'Ce que fait le marché']}
        rows={[
          ['10 h – 11 h', { value: '47 %', color: 'red' }, "Matinée de Londres, environ 22 pips par heure"],
          ['2 h – 3 h', { value: '55 %', color: 'green' }, 'Tokyo, bien plus calme'],
        ]}
      />
      <P>
        La tendance se retrouvait dans toute l&apos;étude : plus le marché était actif, moins les clients s&apos;en sortaient. L&apos;explication de FXCM : la plupart des particuliers achètent ce qui semble bon marché et vendent ce qui semble cher. Dans un marché calme, le prix revient souvent et ça paie. Dans un marché rapide, il continue.
      </P>
      <P>
        Ça ne veut pas dire qu&apos;il faut trader la nuit. C&apos;est un seul courtier, les données ont plus de dix ans, et 55 % de gagnants ne dit rien de ce qu&apos;ils ont gagné. Mais ça montre que les meilleures heures du marché et les tiennes peuvent être différentes.
      </P>

      <H2>Choisis l&apos;heure selon ton style</H2>
      <Table
        headers={['Si tu...', 'Il te faut', "Essaie d'abord", 'Méfie-toi de']}
        rows={[
          ['Trades les cassures ou les tendances', 'Un mouvement qui continue', { value: 'Matinée de Londres, chevauchement', color: 'green' }, { value: 'Fin de session à New York', color: 'gold' }],
          ['Achètes le support, vends la résistance', 'Un prix qui reste dans un range', { value: 'Heures de Tokyo', color: 'green' }, { value: 'Ouverture de Londres, chiffres US', color: 'red' }],
          ['Fais du scalping', 'Des spreads très serrés', { value: 'Chevauchement', color: 'green' }, { value: 'Vers 23 h', color: 'red' }],
          ['Fais du swing en journalier', 'Un moment calme pour décider', { value: "L'heure qui t'arrange", color: 'green' }, { value: 'Clôture du vendredi', color: 'gold' }],
        ]}
      />
      <P>
        Ce sont des points de départ, pas des règles. Et si tu gardes tes trades plusieurs jours, l&apos;heure ne compte presque plus. Sache simplement ce que tu laisses ouvert <A to="/blog/fr/weekend-gap-risk">pendant le week-end</A>.
      </P>

      <H2>Le même stop n&apos;est pas toujours le même stop</H2>
      <P>
        C&apos;est là que l&apos;heure te coûte de l&apos;argent sans que tu le voies. Disons que tu utilises toujours un stop de 10 pips sur GBP/USD.
      </P>
      <Ul items={[
        <><strong className="text-white">Le matin à Londres</strong>, l&apos;étude mesurait 22 pips de mouvement moyen en une heure. Ton stop fait moins de la moitié d&apos;une heure ordinaire. Tu peux avoir raison sur la direction et te faire sortir quand même.</>,
        <><strong className="text-white">Entre 5 h et 6 h à Paris</strong>, la moyenne était inférieure à 4 pips. Là, 10 pips laissent largement de la place, mais un objectif de 20 pips peut prendre des heures.</>,
        <><strong className="text-white">Quand les spreads s&apos;élargissent</strong>, le coût grimpe aussi. Un spread de 1 pip, c&apos;est 10 % d&apos;un stop de 10 pips. À 3 pips, c&apos;est 30 %, perdus avant même que le trade commence.</>,
      ]} />
      <P>
        Laisse donc l&apos;heure décider de ton stop, et le stop décider de ta taille. Si tu as besoin de 25 pips le matin à Londres, prends-les et <A to="/tools/lot-size-calculator">trade un lot plus petit</A>. La somme risquée reste la même.
      </P>

      <H2>Trouve tes propres meilleures heures</H2>
      <P>
        Tes trades répondent mieux à cette question que n&apos;importe quelle étude. Compte une vingtaine de minutes :
      </P>
      <Ul items={[
        <><strong className="text-white">Trie tes trades clôturés selon l&apos;heure d&apos;ouverture.</strong> Regroupe-les par session. Heure par heure, il y en a trop peu pour conclure quoi que ce soit.</>,
        <><strong className="text-white">Calcule le résultat moyen par trade</strong> de chaque groupe, en R ou en argent. <A to="/blog/fr/profit-factor-vs-win-rate">Le taux de réussite seul</A> peut te tromper.</>,
        <><strong className="text-white">Ignore les groupes de moins de 30 trades.</strong> Même 30, ce n&apos;est qu&apos;<A to="/blog/fr/how-many-trades-to-know-strategy-works">un premier indice</A>.</>,
        <><strong className="text-white">Supprime ton pire groupe pendant un mois</strong> sans rien changer d&apos;autre. Puis compare.</>,
      ]} />
      <P>Un exemple inventé de ce que tu peux découvrir :</P>
      <Table
        headers={['Session', 'Trades', 'Moyenne par trade', 'Total']}
        rows={[
          ['Matinée de Londres', '48', { value: '+0,30R', color: 'green' }, { value: '+14,4R', color: 'green' }],
          ['Chevauchement', '41', { value: '+0,05R', color: 'cyan' }, { value: '+2,1R', color: 'cyan' }],
          ['Le soir, New York seule', '37', { value: '−0,35R', color: 'red' }, { value: '−13,0R', color: 'red' }],
        ]}
      />
      <P>
        Ce trader a gagné 3,5R au total et a sans doute l&apos;impression de faire du surplace. Sans les soirées, il aurait fait 16,5R. Le marché est peut-être moins bon le soir. Ou alors c&apos;est lui, après tant d&apos;heures devant l&apos;écran. Dans les deux cas, la solution est de fermer l&apos;ordinateur.
      </P>
      <P>
        K.M.F. Trading Journal répartit tes résultats par session automatiquement. Si tu tiens un tableur, une colonne de plus avec l&apos;heure d&apos;ouverture suffit.
      </P>

      <H2>Et si tu as un travail ?</H2>
      <P>
        Alors ta meilleure session est celle que tu peux trader réveillé, sans cacher ton téléphone sous le bureau. Chez nous, après le travail, il reste la seconde moitié de la session de New York. Si ça ne te va pas, trade en quatre heures ou en journalier et regarde une ou deux fois par jour.
      </P>
      <P>
        Se lever à 1 h du matin pour Tokyo, ça fait discipliné. La plupart des gens tiennent deux semaines, et les décisions prises fatigué coûtent cher.
      </P>

      <Callout title="Les sessions à ton heure">
        Nous faisons aussi <a href="/liquidhours" className="text-kmf-accent hover:underline">LiquidHours</a>, une application Android payante, en anglais, qui montre les sessions ouvertes et te prévient avant leur début. Sa page propose une horloge en direct gratuite, qui tient compte des changements d&apos;heure.
      </Callout>

      <Takeaways title="À retenir" items={[
        "Londres et New York se chevauchent de 14 h à 18 h à l'heure de Paris, presque toute l'année. C'est en général le moment le plus actif de la journée.",
        "Actif ne veut pas dire rentable. Dans l'étude de FXCM sur 24 millions de trades, les clients s'en sortaient le moins bien aux heures les plus actives.",
        "Les cassures et les tendances ont besoin de mouvement. Le trading en range a besoin de calme.",
        "Adapte ton stop à l'heure, puis ta taille au stop.",
        "Regroupe tes trades par session et supprime la pire pendant un mois.",
        "Attention aux changements d'heure en mars et vers le début de novembre.",
      ]} />
    </BlogArticleLayout>
  );
}
