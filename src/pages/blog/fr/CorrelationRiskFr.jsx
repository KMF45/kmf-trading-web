import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, Divider, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

export default function CorrelationRiskFr() {
  return (
    <BlogArticleLayout
      slug="correlation-risk-trading"
      lang="fr"
      title="Risque de corrélation : pourquoi trois trades à 1 % ne sont souvent qu'un seul trade à 3 %"
      metaTitle="Risque de corrélation en trading : la position cachée de 3 % | K.M.F."
      metaDescription="Tu as ouvert trois positions risquant 1 % chacune. Avec une corrélation de 0,85, elles se comportent comme une seule position de 2,85 % et sortent toutes les trois au stop ensemble dans 47 % des cas. Les maths, les clusters que la plupart des traders ratent, et comment dimensionner un panier corrélé."
      date="2 septembre 2026"
      dateISO="2026-09-02"
      readTime="11 min de lecture"
      category="Gestion du risque"
      categoryColor="#00C853"
      relatedArticles={[
        { slug: '1-percent-risk-rule', title: 'The 1% Risk Rule: The Trading Rule That Keeps Professional Traders Alive', category: 'Risk Management' },
        { slug: 'position-sizing-guide', title: 'Position Sizing Guide: How Much Should You Trade?', category: 'Risk Management' },
        { slug: 'prop-firm-daily-drawdown-guide', title: 'How to Never Break the Daily Drawdown Rule Again: A Prop Firm Survival Guide', category: 'Risk Management' },
      ]}
      faqItems={[
        { question: "Qu'est-ce que le risque de corrélation en trading ?", answer: "Le risque de corrélation, c'est l'écart entre le risque que tu crois prendre et celui que tu prends réellement quand plusieurs positions ouvertes sont portées par le même facteur. Trois positions risquant 1 % chacune ressemblent à trois paris séparés de 1 %. Si les trois dépendent du dollar américain, elles se rapprochent d'une seule position risquant 3 %, car un seul mouvement du dollar les tranche toutes les trois dans le même sens." },
        { question: 'De combien la corrélation augmente-t-elle mon risque réel ?', answer: "Pour trois positions égales, la volatilité combinée vaut 1 % multiplié par la racine carrée de (3 + 6 × corrélation). À corrélation nulle, ça donne 1,73 %. À 0,5, 2,45 %. À 0,85, 2,85 %, et à corrélation parfaite, exactement 3 %. Le pire cas ne change jamais — tous les stops touchés, c'est toujours 3 % — mais la corrélation détermine à quelle fréquence ce pire cas se produit vraiment." },
        { question: 'Quels trades sont corrélés sans en avoir l\'air ?', answer: "Toutes les positions qui partagent un moteur. Les paires avec une devise commune, les indices d'une même économie, les altcoins face au bitcoin, les actions d'un même secteur et tout ce qui appartient au bloc risk-on ou risk-off. Et, moins évident : les trades pris sur le même setup, dans la même session ou dans le même état émotionnel. Si une seule news peut toutes les trancher d'un coup, c'est un seul trade." },
        { question: 'La corrélation reste-t-elle stable dans le temps ?', answer: "Non, et c'est là que c'est dangereux. Les corrélations dérivent avec le régime de marché et ont tendance à grimper brutalement en période de stress — exactement le moment où la diversification est censée te protéger. Des actifs qui évoluaient indépendamment depuis des mois peuvent bouger comme un seul lors d'une annonce majeure ou d'un choc de liquidité. Dimensionne pour la corrélation du mauvais jour, pas pour la moyenne." },
      ]}
      howToSteps={[
        { name: 'Associe chaque position à son moteur principal', text: "Avant l'entrée, note ce qui décide vraiment ce trade : une devise, un indice, le bitcoin, un secteur ou un thème macro. Les positions qui partagent un moteur appartiennent au même cluster, quel que soit le ticker." },
        { name: 'Fixe un budget de risque par cluster, pas par trade', text: "Décide du risque total maximum pour un moteur — généralement le même 1 à 2 % que tu accorderais à un seul trade. Ce budget se répartit entre les positions du cluster, il n'est pas accordé à chacune d'elles." },
        { name: 'Vérifie la corrélation actuelle avant une deuxième position', text: "La corrélation n'est pas une propriété fixe. Regarde le comportement récent plutôt qu'un chiffre retenu de mémoire, et traite tout ce qui dépasse environ 0,7 comme le même instrument pour le dimensionnement." },
        { name: 'Limite le nombre de thèmes directionnels simultanés', text: "Deux ou trois thèmes non corrélés à la fois suffisent largement pour un compte retail. Au-delà, les positions supplémentaires ajoutent de l'exposition sans ajouter de vraie diversification." },
        { name: 'Analyse chaque mois les pertes groupées dans ton journal', text: "Filtre tes trades perdants par jour et par heure. Si tes pertes arrivent en groupe le même jour, tu as un problème de corrélation, pas de stratégie — et la solution passe par la taille des positions, pas par un nouveau setup." },
      ]}
    >
      <Intro>
        Tu es long EURUSD, long GBPUSD et long AUDUSD, chacun avec 1 % de risque. Trois setups, trois instruments, trois décisions séparées, trois stop loss. Ton risque est de 1 % par trade — c'est ce que t'a dit ton calculateur de position, et c'est ce que ton journal enregistrera. Puis le dollar se raffermit sur un titre concernant la Fed, et les trois stops sont exécutés en quatre minutes. Tu es à −3 % un jour où tu n'as jamais risqué plus de 1 %. Rien n'a dysfonctionné. Tu as simplement pris le même trade trois fois, et payé une commission pour le privilège de croire qu'il y en avait trois.
      </Intro>

      <StatsStrip items={[
        { value: 2.85, decimals: 2, suffix: ' %', label: <>risque effectif de trois positions « à 1 % »<br />à 0,85 de corrélation</> },
        { value: 47, decimals: 0, suffix: ' %', label: <>de chances que les trois sortent au stop<br />ensemble (22 % si vraiment indépendantes)</> },
        { value: 1.1, decimals: 1, label: <>positions réellement indépendantes<br />que tu détiens sur trois</> },
      ]} />

      <H2>Le calcul que tu crois faire</H2>
      <P>
        La <Link to="/blog/fr/1-percent-risk-rule" className="text-kmf-accent hover:underline">règle des 1 %</Link> est juste, et tous les calculateurs de taille de position l'appliquent correctement. Le problème n'est pas la règle. Le problème, c'est que la règle concerne une seule position, et que les traders l'appliquent position par position en supposant tacitement que les résultats vont se répartir.
      </P>
      <P>
        Cette hypothèse porte un poids énorme. Trois paris de 1 % vraiment indépendants forment un portefeuille raisonnable : parfois l'un perd, de temps en temps deux, rarement les trois. Trois copies du même pari à 1 % chacune, c'est un pari de 3 % avec des étapes en plus. Le compte ne fait aucune différence entre « un trade à 3 % » et « trois trades corrélés à 1 % » — seul ton journal le peut, et seulement si tu notes ce qui fait bouger chaque position.
      </P>
      <P>
        Le plus inconfortable, c'est que l'illusion est la plus forte exactement là où se concentrent les traders retail : les paires majeures du forex (qui partagent par construction le dollar), les CFD sur indices (qui suivent des paniers qui se chevauchent, composés des mêmes entreprises) et les altcoins (qui expriment pour la plupart une opinion sur le bitcoin, avec de la volatilité en plus).
      </P>

      <H2>Ce que la corrélation fait vraiment à ton risque</H2>
      <P>
        Pour des positions de même taille, le risque combiné n'est ni la somme, ni la moyenne. Il évolue avec la racine carrée du total ajusté de la corrélation :
      </P>
      <Callout title="La formule" color="#00C853">
        <strong>Risque combiné = R × √(n + n(n−1)ρ)</strong> &nbsp;— où R est le risque par position, n le nombre de positions et ρ la corrélation moyenne entre paires. Avec trois positions à 1 % : √3 = 1,73 % si elles sont indépendantes, 3,00 % si elles bougent comme une seule.
      </Callout>
      <P>
        La deuxième colonne ci-dessous est la plus révélatrice. « Positions indépendantes effectives » répond à la question qui t'intéresse vraiment — combien de paris réellement distincts tu détiens, et non combien de tickets tu as achetés.
      </P>

      <Table
        headers={['Corrélation moyenne', 'Risque combiné de trois trades à 1 %', 'Positions indépendantes effectives', 'Ce que tu détiens vraiment']}
        rows={[
          ['0,00 — sans lien', { value: '1,73 %', color: 'green' }, { value: '3,00', color: 'green' }, { value: 'Vraie diversification', color: 'green' }],
          ['0,30 — lien lâche', { value: '2,19 %', color: 'green' }, { value: '1,88', color: 'gold' }, { value: 'À peu près deux trades', color: 'gold' }],
          ['0,50 — même thème', { value: '2,45 %', color: 'gold' }, { value: '1,50', color: 'gold' }, { value: 'Un trade et demi', color: 'gold' }],
          ['0,70 — moteur commun', { value: '2,68 %', color: 'red' }, { value: '1,25', color: 'red' }, { value: 'À peine plus qu\'un trade', color: 'red' }],
          ['0,85 — même trade, 3 tickers', { value: '2,85 %', color: 'red' }, { value: '1,11', color: 'red' }, { value: 'Un seul trade en taille triple', color: 'red' }],
        ]}
      />

      <P>
        Compare la dernière ligne à la première. Les deux apparaissent dans ton journal comme « trois trades à 1 % de risque ». L'une est un portefeuille diversifié. L'autre est un pari directionnel de 3 % que tu t'es caché à toi-même derrière trois symboles. Ta <Link to="/blog/fr/position-sizing-guide" className="text-kmf-accent hover:underline">taille de position</Link> n'a jamais été le problème — elle était juste pour chaque trade pris isolément, et fausse pour le compte.
      </P>
      <P>
        Une précision à dire clairement : le chiffre combiné est une mesure de volatilité, pas une promesse. Le pire cas, au sens littéral, c'est toujours 3 % — tous les stops touchés — quelle que soit la corrélation. La corrélation ne change pas la taille du désastre, mais sa fréquence.
      </P>

      <H2>À quelle fréquence elles perdent toutes ensemble</H2>
      <P>
        C'est ici que l'abstraction devient un solde de compte. Le tableau ci-dessous simule trois positions, chacune avec 60 % de chances de toucher son stop (un système à 40 % de win rate), liées par un moteur commun — 500 000 simulations par ligne.
      </P>

      <Table
        headers={['Corrélation moyenne', 'Les trois sortent au stop ensemble', 'vs indépendantes', 'Lecture pratique']}
        rows={[
          ['0,00', { value: '21,5 %', color: 'green' }, '—', { value: 'Les chances que tu supposais', color: 'green' }],
          ['0,30', { value: '29,4 %', color: 'gold' }, { value: '1,4×', color: 'gold' }, { value: 'Des journées nettement pires', color: 'gold' }],
          ['0,50', { value: '35,0 %', color: 'gold' }, { value: '1,6×', color: 'gold' }, { value: 'Un tiers des journées à −3 %', color: 'gold' }],
          ['0,70', { value: '41,2 %', color: 'red' }, { value: '1,9×', color: 'red' }, { value: 'Les drawdowns arrivent en blocs', color: 'red' }],
          ['0,85', { value: '46,9 %', color: 'red' }, { value: '2,2×', color: 'red' }, { value: 'Pile ou face sur une journée à −3 %', color: 'red' }],
        ]}
      />

      <P>
        À 0,85, près de la moitié de tes journées avec trois positions corrélées se terminent à −3 % plein. Tu l'avais prévu comme un événement rare et tu avais calibré ta tolérance émotionnelle en conséquence. Ce n'est pas rare. C'est pile ou face, et ça arrive en grappes qui ressemblent exactement à une stratégie cassée — c'est ainsi que le risque de corrélation est pris à tort pour un problème de stratégie, et « réparé » en remplaçant un système qui fonctionnait.
      </P>

      <Callout title="Le mauvais diagnostic" color="#FF5252">
        Les pertes corrélées n'arrivent pas étalées. Elles arrivent le même après-midi, trois d'un coup, et la courbe de capital fait des falaises au lieu d'une pente douce. Les traders lisent ces falaises comme la preuve que leur edge est cassé — voir <Link to="/blog/fr/how-many-trades-to-know-strategy-works" className="text-kmf-accent hover:underline">combien de trades il faut pour vraiment savoir</Link> — et changent de setup. Le setup allait très bien. Le portefeuille n'était qu'une seule position.
      </Callout>

      <Divider />

      <H2>Les clusters que la plupart des traders ratent</H2>
      <P>
        Tout le monde sait qu'EURUSD et GBPUSD évoluent ensemble. Les corrélations coûteuses sont celles qui ne se lisent pas dans le ticker.
      </P>

      <H3>La devise commune</H3>
      <P>
        Chaque paire majeure est un pari sur deux devises, et les traders n'en remarquent presque toujours qu'une. Long EURUSD, short USDCHF et long AUDUSD ressemblent à trois opinions différentes. C'est une seule : short dollar, exprimé trois fois. Le test est simple — si une seule annonce sur le dollar peut trancher les trois, c'est une seule position.
      </P>

      <H3>Le bloc risk-on / risk-off</H3>
      <P>
        Les indices actions, l'AUD et le NZD, la crypto à bêta élevé et les devises liées aux matières premières bougent souvent comme un seul complexe de sentiment. Long S&amp;P, long AUDJPY et long bitcoin, ce n'est pas un portefeuille diversifié — c'est un seul pari à effet de levier sur une semaine calme.
      </P>

      <H3>Le bêta du bitcoin</H3>
      <P>
        La plupart des altcoins sont une position bitcoin à volatilité amplifiée. En détenir quatre, c'est détenir une seule position bitcoin en taille quadruple, avec une liquidité moindre et des spreads plus larges à la sortie. Notre comparaison <Link to="/blog/fr/crypto-vs-forex-journaling" className="text-kmf-accent hover:underline">journal crypto vs journal forex</Link> explique pourquoi c'est facile à manquer, justement dans un journal crypto.
      </P>

      <H3>La corrélation de setup</H3>
      <P>
        Celle-ci n'apparaît dans aucune matrice de corrélation, parce qu'elle ne vit pas dans les instruments. Si les trois positions viennent du même pattern, lu dans la même session, ou ont été ouvertes à vingt minutes d'intervalle, elles partagent un moteur : ton jugement. Quand la lecture est fausse, elle est fausse trois fois. La corrélation entre instruments est peut-être de 0,3 ; la corrélation entre décisions est de 1,0.
      </P>

      <H3>La corrélation d'état</H3>
      <P>
        La version la plus chère. Des positions ouvertes dans le même état émotionnel — après une perte, en fin de session frustrante, en courant après un mouvement raté — échouent ensemble parce qu'elles sont issues du même processus compromis. Ce n'est pas le marché qui les a regroupées. C'est toi. C'est le mécanisme derrière l'essentiel des dégâts de l'<Link to="/blog/fr/overtrading-checklist" className="text-kmf-accent hover:underline">overtrading</Link> : c'est rarement un trade catastrophique, ce sont cinq trades médiocres et corrélés.
      </P>

      <H2>La corrélation monte exactement quand ça compte</H2>
      <P>
        Si la corrélation était stable, le problème serait réglé : la mesurer une fois, dimensionner en conséquence, passer à autre chose. Elle n'est pas stable. Elle dérive avec le régime de marché et tend fortement à augmenter en période de stress — le phénomène bien documenté où des relations qui tenaient depuis des mois convergent parce que tout se réévalue en même temps face à un seul facteur.
      </P>
      <P>
        Pour un trader, ça a un sens précis et malvenu. La diversification de ton portefeuille se mesure les jours ordinaires et se consomme les jours extraordinaires. Le mardi tranquille où tu n'as pas besoin de protection, tes trois positions se comportent de façon semi-indépendante. Lors de l'annonce qui produit ta pire journée du trimestre, elles se comportent comme une seule. La diversification s'évapore précisément le jour où elle était censée être rentable.
      </P>
      <P>
        Conséquence pratique : dimensionner selon la corrélation moyenne sous-estime systématiquement le risque de tes pires résultats. Dimensionne pour la corrélation du mauvais jour. Le même raisonnement vaut pour le <Link to="/blog/fr/weekend-gap-risk" className="text-kmf-accent hover:underline">risque de gap du week-end</Link>, où toutes les positions ouvertes sont tranchées en même temps par le même vide d'informations.
      </P>

      <H2>Ce que ça fait à un compte de prop firm</H2>
      <P>
        Sur un compte personnel, le risque de corrélation coûte de l'argent. Sur un compte financé, il met fin au compte.
      </P>
      <P>
        Une évaluation typique autorise environ 5 % de perte journalière et 10 % au total. Un trader qui risque 1 % par position avec trois positions corrélées ouvertes est à un titre défavorable d'un −3 % avant midi, avec l'essentiel de la session encore devant lui. Ajoute le réflexe quasi universel de vouloir rattraper une mauvaise matinée, et la limite journalière n'est plus une frontière lointaine — elle est à une décision près.
      </P>
      <P>
        Les firmes fixent leurs limites en le sachant. La règle de drawdown journalier fait échouer les traders bien plus souvent que l'objectif de profit, et les paniers corrélés en sont le mécanisme le plus fréquent. L'analyse complète se trouve dans notre guide sur le <Link to="/blog/fr/prop-firm-daily-drawdown-guide" className="text-kmf-accent hover:underline">drawdown journalier en prop firm</Link>, mais la règle propre à la corrélation est courte : sur un compte financé, le budget de risque appartient au moteur, jamais au ticker.
      </P>

      <Divider />

      <H2>Comment dimensionner un panier corrélé</H2>
      <P>
        La solution n'est pas « ne jamais prendre de trades liés ». Les trades liés sont souvent là où se trouvent les signaux les plus forts — une vraie conviction sur le dollar doit pouvoir s'exprimer. La solution, c'est d'arrêter de laisser le nombre de tickets décider de la taille du pari.
      </P>
      <Ul items={[
        "Budgétise par moteur, pas par trade. Décide que le dollar a droit à 1 % aujourd'hui. Si tu veux trois positions liées au dollar, chacune risque environ 0,33 %. Même conviction, même exposition, trois chances que l'une d'elles soit la bonne façon de l'exprimer.",
        "Traite tout ce qui dépasse environ 0,7 de corrélation comme le même instrument. Pas un instrument similaire — le même. À ce niveau, tu choisis quel ticker utiliser, pas combien de positions détenir.",
        "Limite les thèmes simultanés à deux ou trois. Au-delà, tu ajoutes de l'exposition sans ajouter d'indépendance, et tu ne peux de toute façon plus surveiller correctement ton portefeuille.",
        "Dimensionne le panier pour que le cas « tous les stops touchés » soit supportable et ennuyeux. Si tous les stops du cluster touchés produisent un chiffre qui changerait ta façon de trader demain, le panier est trop gros — quoi que dise aujourd'hui le coefficient de corrélation.",
        "Vérifie la corrélation avant d'ajouter, pas après. La deuxième position d'un cluster, c'est le moment où la décision se prend. À la troisième, tu gères déjà une erreur au lieu de faire un choix.",
      ]} />

      <Callout title="Trouve tes propres clusters" color="#4FC3F7">
        Filtre tes trades perdants par jour et par heure. Si tes pertes arrivent par groupes de deux ou trois le même après-midi alors que tes gains sont dispersés, tu as un problème de corrélation — et aucun changement de stratégie ne le réglera. K.M.F. Trading Journal te permet de tagger tes trades par instrument et par setup et de revoir tes résultats jour par jour, pour que les pertes groupées deviennent visibles au lieu de se diluer dans un chiffre mensuel qui les cache.
      </Callout>

      <H2>La seule question qui remplace tout ça</H2>
      <P>
        Tu n'as pas besoin d'une matrice de corrélation au moment de l'entrée. Tu as besoin d'une seule question, posée avant la deuxième position de n'importe quel groupe : <em>existe-t-il un seul événement qui les tranche toutes de la même façon ?</em>
      </P>
      <P>
        Si une décision de la Fed, un mouvement du bitcoin, une session risk-off ou une seule publication de résultats règle toutes tes positions ouvertes d'un coup, tu détiens un seul trade. Dimensionne-le comme un seul trade. Si aucun événement unique ne les relie, tu as une vraie diversification et tu peux dimensionner chaque position pour elle-même.
      </P>
      <P>
        Cette question prend cinq secondes et attrape l'immense majorité des dégâts de corrélation sur un compte retail. Les traders qui ratent leurs évaluations le font rarement en risquant 5 % sur une position — ils ne prennent presque jamais une position de cette taille. Ils le font en risquant 1 % cinq fois sur ce qui était, à tous points de vue importants, la même idée.
      </P>

      <Takeaways items={[
        "Trois positions risquant 1 % chacune ne sont trois paris distincts que si elles ont des moteurs distincts. À 0,85 de corrélation, leur risque combiné est de 2,85 % et elles représentent environ 1,1 position indépendante, pas trois.",
        "Risque combiné = R × √(n + n(n−1)ρ). La corrélation ne change pas le pire cas — tous les stops touchés, c'est toujours 3 % — elle change sa fréquence.",
        "À 0,85 de corrélation, les trois positions sortent au stop ensemble dans 47 % des cas, contre 22 % si elles étaient indépendantes. Près de la moitié de ces journées se terminent en perte maximale.",
        "Les pertes corrélées arrivent groupées le même après-midi et creusent des falaises dans la courbe de capital, interprétées à tort comme une stratégie cassée et « réparées » en remplaçant un système qui fonctionnait.",
        "Les clusters coûteux sont les invisibles : la devise commune, le bloc risk-on, le bêta du bitcoin, le même setup lu trois fois et les positions ouvertes dans le même état émotionnel.",
        "La corrélation monte en période de stress, donc la diversification est la plus faible lors de ta pire journée. Dimensionne pour la corrélation du mauvais jour, pas pour la moyenne.",
        "Budgétise le risque par moteur plutôt que par ticker, et pose une seule question avant la deuxième position de tout groupe : existe-t-il un seul événement qui les tranche toutes de la même façon ?",
      ]} />
    </BlogArticleLayout>
  );
}
