import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, Divider, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

export default function HowManyTradesToKnowFr() {
  return (
    <BlogArticleLayout
      slug="how-many-trades-to-know-strategy-works"
      lang="fr"
      title="Combien de trades avant de savoir si ta stratégie fonctionne ?"
      metaTitle="Combien de trades pour savoir si une stratégie fonctionne ? | K.M.F."
      metaDescription="La réponse n'est pas 30. Elle dépend de la taille de ton edge et du bruit autour — et une stratégie vraiment rentable est encore en perte après 30 trades dans environ 18 % des cas. Les maths, et ce que tu peux juger bien avant que ton P/L soit concluant."
      date="1 septembre 2026"
      dateISO="2026-09-01"
      readTime="11 min de lecture"
      category="Statistiques"
      categoryColor="#4FC3F7"
      relatedArticles={[
        { slug: 'trading-expectancy-explained', title: 'Trading Expectancy Explained: The Formula That Tells If Your Strategy Works', category: 'Statistics' },
        { slug: 'profit-factor-vs-win-rate', title: 'Profit Factor vs Win Rate: Which Metric Actually Predicts Trading Success?', category: 'Statistics' },
        { slug: 'how-to-recover-from-losing-streak', title: 'How to Recover from a Losing Streak Without Blowing Your Account', category: 'Psychology' },
      ]}
      faqItems={[
        { question: 'Combien de trades me faut-il pour savoir si ma stratégie fonctionne ?', answer: "Il n'y a pas de chiffre unique, car la réponse dépend de la taille de ton edge et du bruit dans tes résultats. Une approximation utile est n = (2 × écart-type / expectancy) au carré, les deux mesurés en R. Pour un système typique à 40 % de win rate, ratio 1:2 et un edge de +0,20R par trade, ça donne environ 216 trades avant que le P/L seul soit concluant. Un edge plus petit en demande beaucoup plus : à +0,10R par trade, il en faut près de 400." },
        { question: 'Puis-je juger une stratégie sur 20 ou 30 trades ?', answer: "Tu peux juger ton exécution, pas ton edge. Vingt trades suffisent pour mesurer le respect du plan, vérifier si tes entrées correspondent à tes critères écrits, si tes pertes sont plafonnées autour de −1R et si le spread et la commission mangent une grosse part de ton profit attendu. C'est très loin de suffire pour tirer la moindre conclusion du gain ou de la perte eux-mêmes." },
        { question: 'Pourquoi ma stratégie rentable est-elle encore en perte après 30 trades ?', answer: "Parce que c'est normal. En simulation, une stratégie avec un vrai edge de +0,20R par trade est encore dans le rouge après 30 trades dans environ 18 % des cas, et après 100 trades dans environ 9 %. Être en perte au trade 30 ne prouve presque rien. La plupart des traders abandonnent leurs systèmes précisément dans cette fenêtre." },
        { question: 'Les trades du backtest comptent-ils dans l\'échantillon ?', answer: "Ils comptent pour valider l'idée, pas pour valider la façon dont toi tu la trades. Un backtest mesure la stratégie avec une exécution parfaite, sans hésitation, sans signal sauté et souvent avec des exécutions optimistes. Ton échantillon live mesure la stratégie plus toi. Les deux sont utiles, mais seul l'échantillon live te dit ce que ton compte va réellement faire." },
      ]}
      howToSteps={[
        { name: 'Fige les règles et donne-leur une version', text: "Écris intégralement tes règles d'entrée, de sortie et de risque avant le début du test. Donne-leur un numéro de version. Toute modification de n'importe quelle règle crée la version 2 et remet le compteur de trades à zéro." },
        { name: 'Calcule ton échantillon cible avant de commencer', text: "Prends l'expectancy et l'écart-type en R de ton backtest et calcule n = (2 × écart-type / expectancy) au carré. Sans backtest, vise 150 à 250 trades comme objectif de travail pour un système autour de 1:2." },
        { name: 'Dimensionne le test pour qu\'il ne puisse pas te ruiner', text: "Risque la moitié de ta taille normale pendant l'évaluation. Un test capable de faire sauter le compte avant la fin de l'échantillon n'est pas un test — c'est un pari avec de la paperasse." },
        { name: 'Fais un point de contrôle du processus à 20–30 trades', text: "À ce stade, juge le respect du plan, la correspondance avec les critères d'entrée, la taille moyenne des pertes et les coûts totaux de trading. Ne juge pas le P/L. Ce point de contrôle attrape les échecs qu'aucun échantillon plus grand ne peut corriger." },
        { name: 'N\'évalue l\'edge qu\'à ton échantillon cible', text: "Quand l'échantillon est complet, calcule l'expectancy et le profit factor sur l'ensemble et décide : garder, ajuster une seule variable, ou abandonner. Ajuster une variable relance le compteur, donc fais ce changement délibérément." },
      ]}
    >
      <Intro>
        Tu en es à 23 trades sur une nouvelle stratégie et tu es en perte. Deux choses peuvent être vraies. La stratégie n'a pas d'edge et tu la regardes le prouver. Ou la stratégie est l'un des meilleurs systèmes que tu traderas jamais, et tu traverses une mauvaise passe tout à fait ordinaire. À 23 trades, ces deux possibilités se ressemblent à l'identique — pas de façon similaire, à l'identique — et aucune étude de graphiques ne les départagera. Ce n'est pas un discours motivant sur la patience. C'est de l'arithmétique, et l'arithmétique donne un chiffre concret. Ce chiffre n'est presque jamais 30, il est différent pour chaque stratégie et, pour la plupart des systèmes retail, il est nettement plus grand que tout le temps que la plupart des traders accordent à une méthode avant de la remplacer.
      </Intro>

      <StatsStrip items={[
        { value: 216, decimals: 0, label: <>trades avant que le P/L seul confirme<br />un vrai edge de +0,20R</> },
        { value: 18, decimals: 0, suffix: ' %', label: <>des cas où une stratégie rentable<br />est encore en perte après 30 trades</> },
        { value: 9, decimals: 0, suffix: ' %', label: <>des cas où elle est encore en perte<br />après 100 trades</> },
      ]} />

      <H2>D'où viennent les « 30 trades », et pourquoi ça ne répond pas à la question</H2>
      <P>
        La règle des 30 trades existe, mais elle répond à une autre question. Elle vient d'une convention de manuel liée au théorème central limite : à partir d'environ 30 observations, la distribution de la moyenne de l'échantillon commence à se comporter comme une loi normale, ce qui permet d'utiliser certains outils statistiques. C'est un seuil pour <em>savoir quelles maths tu as le droit d'utiliser</em>. Ça n'a jamais été un seuil pour <em>savoir quand un petit edge devient visible à travers le bruit</em>.
      </P>
      <P>
        Ce sont deux problèmes radicalement différents. Détecter un effet important dans des données calmes demande très peu d'observations. Détecter un petit effet dans des données extrêmement bruitées peut en demander des milliers. Le trading, c'est le second cas. Ton trade moyen vaut peut-être un cinquième de ton unité de risque, alors que les résultats individuels oscillent entre −1R et +3R. Le signal est petit et le bruit autour est environ sept fois plus grand. Trente observations de ça, ce n'est pas un échantillon. C'est une anecdote avec un tableur.
      </P>

      <H2>De quoi dépend la vraie réponse</H2>
      <P>
        Deux chiffres déterminent la durée du test, et aucun des deux n'est ton win rate.
      </P>
      <Ul items={[
        "Ton edge : l'expectancy par trade, mesurée en R. Ce que vaut le trade moyen, en multiple du montant risqué. C'est le signal.",
        "Ta variabilité : l'écart-type de tes résultats en R. À quel point les trades individuels se dispersent autour de cette moyenne. C'est le bruit.",
      ]} />
      <P>
        La taille d'échantillon approximative dont tu as besoin est le carré du rapport entre les deux, multiplié par deux :
      </P>
      <Callout title="La formule" color="#4FC3F7">
        <strong>n ≈ (2 × SD ÷ E)²</strong> &nbsp;— où E est ton expectancy par trade en R et SD l'écart-type de tes résultats en R. Deux erreurs standard, c'est l'approximation habituelle pour « peu probable que ce soit de la chance ». Divise ton edge par deux et l'échantillon nécessaire est multiplié par quatre.
      </Callout>
      <P>
        C'est sur cette dernière phrase qu'il faut s'arrêter. La relation est quadratique, pas linéaire. Un trader avec un edge mince n'a pas besoin d'un peu plus de preuves qu'un trader avec un edge solide — il en a besoin de beaucoup plus. Et des edges minces, c'est précisément ce qu'ont la plupart des stratégies retail une fois retirés le spread, la commission et le slippage. Si tu n'as jamais calculé ton <Link to="/blog/fr/trading-expectancy-explained" className="text-kmf-accent hover:underline">expectancy</Link>, tu n'as aucun moyen de savoir dans quelle catégorie tu es, donc aucun moyen de savoir combien de temps attendre.
      </P>
      <P>
        Une réserve, dite clairement : cette formule suppose que tes trades sont indépendants et que les conditions de marché restent comparables sur tout l'échantillon. Aucune de ces hypothèses n'est parfaitement vraie. Les deux sont généreuses envers toi, ce qui veut dire que l'exigence réelle est généralement plus haute, pas plus basse.
      </P>

      <H2>Trois stratégies, trois réponses très différentes</H2>
      <P>
        Voici trois systèmes, tous vraiment rentables, tous plausibles. Les seules différences sont la forme de l'edge et la dispersion des résultats.
      </P>

      <Table
        headers={['Profil de stratégie', 'Edge par trade', 'Variabilité (SD)', 'Trades nécessaires', 'Verdict']}
        rows={[
          ['Win rate 33 %, R:R 1:3', { value: '+0,32R', color: 'green' }, '1,88R', { value: '139', color: 'cyan' }, { value: 'Prouvable en quelques mois', color: 'green' }],
          ['Win rate 40 %, R:R 1:2', { value: '+0,20R', color: 'green' }, '1,47R', { value: '216', color: 'gold' }, { value: 'Prouvable en un an environ', color: 'gold' }],
          ['Win rate 55 %, R:R 1:1', { value: '+0,10R', color: 'green' }, '0,99R', { value: '396', color: 'red' }, { value: 'La plupart abandonnent avant', color: 'red' }],
        ]}
      />

      <P>
        Les trois gagnent de l'argent. Les trois valent la peine d'être tradées. Mais la troisième — le système à win rate élevé, celui qui rassure le plus au quotidien parce que tu gagnes plus souvent que tu ne perds — a besoin de près de trois fois plus de preuves que la première avant que son P/L démontre quoi que ce soit. Les traders préfèrent systématiquement la stratégie la plus difficile à valider, parce qu'un win rate de 55 % ressemble chaque semaine à une confirmation et qu'un win rate de 33 % ressemble chaque semaine à un échec. Lis <Link to="/blog/fr/profit-factor-vs-win-rate" className="text-kmf-accent hover:underline">profit factor vs win rate</Link> pour comprendre pourquoi la métrique confortable est celle qui trompe.
      </P>

      <Divider />

      <H2>Une stratégie gagnante qui a l'air cassée</H2>
      <P>
        La formule te dit quand le P/L devient concluant. Elle ne te dit pas à quoi il ressemble en chemin. C'est pourtant cette partie qui détruit réellement les comptes, alors autant la simuler plutôt que la supposer.
      </P>
      <P>
        Le tableau ci-dessous vient d'une simulation Monte Carlo : 300 000 tirages par case, chacun puisant des résultats dans la distribution propre à la stratégie. Il répond à une seule question — après n trades, à quelle fréquence un système vraiment rentable affiche-t-il encore une perte ?
      </P>

      <Table
        headers={['Trades effectués', 'Edge +0,32R', 'Edge +0,20R', 'Edge +0,10R']}
        rows={[
          ['20 trades', { value: '16 % encore en perte', color: 'red' }, { value: '25 % encore en perte', color: 'red' }, { value: '25 % encore en perte', color: 'red' }],
          ['50 trades', { value: '11 % encore en perte', color: 'gold' }, { value: '16 % encore en perte', color: 'red' }, { value: '20 % encore en perte', color: 'red' }],
          ['100 trades', { value: '3 % encore en perte', color: 'green' }, { value: '9 % encore en perte', color: 'gold' }, { value: '14 % encore en perte', color: 'red' }],
          ['200 trades', { value: '0,6 % encore en perte', color: 'green' }, { value: '2,5 % encore en perte', color: 'green' }, { value: '7 % encore en perte', color: 'gold' }],
          ['300 trades', { value: '0,1 % encore en perte', color: 'green' }, { value: '0,7 % encore en perte', color: 'green' }, { value: '4 % encore en perte', color: 'green' }],
        ]}
      />

      <P>
        Lis la première ligne. Un trader sur quatre qui fait tourner un système vraiment rentable est dans le rouge au trade 20. Ces traders n'ont pas de malchance au sens exotique du terme — ils sont la queue ordinaire d'un résultat normal. Ils vont conclure que la stratégie ne fonctionne pas. Ils auront tort, et aucune information à leur disposition à ce moment-là n'aurait pu le leur dire.
      </P>
      <P>
        Maintenant, applique la même logique à l'envers, parce qu'elle est symétrique et que personne n'aime cette moitié-là. Un système qui <em>perd</em> au même rythme — expectancy de −0,19R par trade — termine ses 20 premiers trades en gain dans environ 28 % des cas. C'est ainsi que des traders finissent par financer une méthode sans aucun edge : ils ont fait un test court, c'était vert, et le vert était du bruit. Les petits échantillons ne se contentent pas de ne pas confirmer les bonnes stratégies. Ils promeuvent activement les mauvaises.
      </P>

      <Callout title="La fenêtre où les traders abandonnent" color="#FF5252">
        Entre le trade 15 et le trade 40 se trouve une zone où une stratégie rentable a de très réelles chances de ressembler à un échec, et une stratégie perdante de très réelles chances de ressembler à une gagnante. Presque tous les changements de stratégie du trading retail se produisent dans cette fenêtre — autrement dit, la décision est prise exactement là où les données sont le moins capables de la justifier.
      </Callout>

      <H2>Ce que 20 trades peuvent vraiment te dire</H2>
      <P>
        Rien de tout ça ne veut dire que les 20 premiers trades sont gaspillés. Ça veut dire qu'ils répondent à une autre question. Ton P/L a besoin de 200 trades. Ton <em>exécution</em> en a besoin d'environ 20, et c'est à l'exécution que meurent en réalité la plupart des stratégies.
      </P>
      <Ul items={[
        "Le respect du plan. Quel pourcentage des 20 a suivi exactement tes règles écrites ? Si c'est moins de 80 %, tu n'as pas testé ta stratégie — tu as testé une variante improvisée, et le résultat ne veut rien dire, quelle que soit la taille de l'échantillon.",
        "La dérive des critères d'entrée. Tes entrées enregistrées correspondent-elles encore aux critères que tu as écrits, ou as-tu commencé à prendre des setups « assez proches » ? Ça se voit avec une clarté totale en 20 trades.",
        "La discipline sur les pertes. Tes pertes sont-elles plafonnées autour de −1R, ou plusieurs sont-elles à −1,6R parce que tu as élargi un stop ? Une seule perte non planifiée peut effacer l'edge de quinze trades bien exécutés.",
        "La charge des coûts. Additionne spread, commission et slippage sur les 20 trades et exprime-les en R. Si ton edge attendu est de +0,15R et que tes coûts atteignent 0,10R par trade, la version que tu trades n'a presque aucun edge, même si la version backtestée en a un.",
        "La compatibilité avec ta vie. As-tu vraiment pris les signaux, ou en as-tu raté un tiers parce qu'ils tombaient pendant que tu étais au travail ? Aucune taille d'échantillon ne répare une stratégie pour laquelle tu ne peux pas être présent.",
      ]} />
      <P>
        Chaque point de cette liste se mesure dans un journal au bout de deux ou trois semaines. Aucun n'exige de savoir déjà si la stratégie est rentable. Et c'est pour ça que l'écart entre backtest et résultats live — traité en détail dans notre article sur l'<Link to="/blog/fr/execution-gap-backtest-vs-live-trading" className="text-kmf-accent hover:underline">execution gap</Link> — est généralement visible bien avant l'edge.
      </P>

      <H2>Trois raisons légitimes d'abandonner une stratégie tôt</H2>
      <P>
        Attendre l'échantillon complet, c'est la règle par défaut, pas une religion. Il existe exactement trois conditions qui justifient d'arrêter avant la fin de l'échantillon, et remarque qu'aucune n'est « elle a perdu de l'argent ».
      </P>
      <H3>1. Tu ne peux pas l'exécuter dans ta vraie vie</H3>
      <P>
        Les signaux tombent pendant tes heures de travail. Le système demande quatre écrans et tu as un téléphone. Garder des positions la nuit t'empêche de dormir et tu les fermes tôt pour pouvoir t'endormir. Ce n'est pas un échec de la stratégie et ça ne se règle pas avec de la discipline — c'est une incompatibilité entre la méthode et la vie que tu as réellement. Arrête au trade 10 et tu n'as rien perdu.
      </P>
      <H3>2. Les coûts mangent l'edge</H3>
      <P>
        Si tes coûts de trading mesurés représentent une grosse fraction de ton edge attendu par trade, la version live du système est un autre système que celui que tu as testé. C'est de l'arithmétique et ça ne s'améliore pas avec plus de trades. Passe sur un instrument moins cher, prends moins de setups mais plus gros, ou abandonne la méthode. Notre analyse <Link to="/blog/fr/market-order-vs-limit-order" className="text-kmf-accent hover:underline">ordre au marché vs ordre limite</Link> couvre la plus grosse part récupérable de ce coût.
      </P>
      <H3>3. Ton respect du plan est trop faible pour mesurer quoi que ce soit</H3>
      <P>
        En dessous d'environ 80 % de respect du plan, l'échantillon n'est pas un test de ta stratégie. C'est un test d'un hybride entre ta stratégie et tes impulsions, et tu ne peux en tirer aucune conclusion ni sur l'une ni sur l'autre. La solution n'est pas une nouvelle stratégie — une nouvelle stratégie sera exécutée tout aussi mal. La solution se trouve dans <Link to="/blog/fr/why-traders-break-their-rules" className="text-kmf-accent hover:underline">pourquoi tu enfreins tes propres règles</Link>.
      </P>

      <Divider />

      <H2>Tu n'as pas 500 trades. Tu as 25 échantillons de 20 stratégies.</H2>
      <P>
        Voici la raison pour laquelle la plupart des traders ne tranchent jamais cette question, et elle n'a rien à voir avec les statistiques.
      </P>
      <P>
        Un trader avec trois ans et 800 trades enregistrés donne l'impression d'avoir des données à profusion. Puis tu ouvres le journal : un système de breakout pendant six semaines, une variante façon ICT pendant deux mois, une méthode de pullback sur moyennes mobiles jusqu'à deux mauvaises semaines, puis une approche supply and demand, puis retour au breakout avec un nouveau filtre. Huit cents trades, vingt-cinq systèmes différents, aucun échantillon de plus de 40. Il n'y a rien dans ce journal dont on puisse tirer une conclusion — aucun des systèmes n'a jamais reçu assez de trades pour prouver ou réfuter quoi que ce soit.
      </P>
      <P>
        Pendant ce temps, un trader qui a fait tourner un seul système inchangé pendant 400 trades sait, avec une confiance raisonnable, s'il fonctionne. Il a peut-être découvert que non — ce qui est en soi une réponse définitive et précieuse, que le premier trader n'obtiendra jamais sur rien.
      </P>
      <P>
        Pire : le moment des changements n'est pas aléatoire. Les traders abandonnent une méthode pendant son drawdown, qui est par définition sa pire période. Ça veut dire que tu sors systématiquement de chaque système à son point bas et que tu adoptes le suivant après avoir vu sa bonne période. Répété, ça transforme une série d'edges viables en perte garantie. Si ce schéma te parle, les étapes pour l'interrompre sont dans notre article sur <Link to="/blog/fr/how-to-recover-from-losing-streak" className="text-kmf-accent hover:underline">se remettre d'une série de pertes</Link>.
      </P>

      <Callout title="Versionne ta stratégie, pas seulement tes trades" color="#4FC3F7">
        Un journal n'accumule des preuves que si l'étiquette de stratégie reste constante. Associe à chaque trade un nom de stratégie et un numéro de version, et traite tout changement de règle comme une nouvelle version avec un compteur remis à zéro. K.M.F. Trading Journal suit les multiples de R, le respect du plan et les statistiques par stratégie, pour que l'échantillon se construise tout seul pendant que tu trades, au lieu d'être reconstitué de mémoire après coup.
      </Callout>

      <H2>Comment mener le test correctement</H2>
      <P>
        Tout se résume à cinq décisions, dont quatre se prennent avant le premier trade.
      </P>
      <Ul items={[
        "Fige les règles par écrit et donne-leur un numéro de version. Toute modification de n'importe quelle règle crée la version 2 et remet le compteur à zéro. C'est la règle qui fait le plus de travail.",
        "Calcule ton échantillon cible à l'avance à partir de l'expectancy et de l'écart-type du backtest. Pas de backtest ? Vise 150 à 250 trades pour un système autour de 1:2 et accepte que ce chiffre soit une estimation.",
        "Divise ta taille de position par deux pendant toute la durée du test. Un échantillon que tu ne peux pas te permettre de terminer n'est pas un échantillon, et une taille réduite retire aussi l'essentiel de la pression émotionnelle qui fait s'effondrer le respect du plan en plein test.",
        "Place un point de contrôle du processus au trade 20–30 — respect du plan, correspondance aux critères, perte moyenne, charge des coûts. C'est là que tu élimines les trois raisons d'abandon précoce. Ce n'est pas là que tu juges la rentabilité.",
        "N'évalue l'edge que quand l'échantillon est complet, puis choisis l'une de trois issues : la garder telle quelle, changer exactement une variable et relancer le compteur, ou l'abandonner et avancer avec une vraie réponse.",
      ]} />
      <P>
        Une habitude utile en parallèle : fais tes bilans sur un échantillon fixe plutôt que sur un calendrier fixe. Faire le point chaque dimanche garantit qu'un jour ou l'autre tu réagiras à une semaine rouge qui ne veut rien dire. Notre <Link to="/blog/fr/weekly-trading-review-template" className="text-kmf-accent hover:underline">modèle de bilan hebdomadaire</Link> est construit autour de métriques de processus précisément pour cette raison — le rythme hebdomadaire sert à maintenir la qualité d'exécution, pas à juger des edges.
      </P>

      <H2>La conclusion qui dérange</H2>
      <P>
        Le résumé honnête, c'est que la plupart des traders retail n'accumuleront jamais assez de trades sur une seule méthode pour savoir si elle a fonctionné. Pas parce que le chiffre serait inatteignable — 200 trades, c'est quelques mois pour un day trader et environ un an pour un swing trader — mais parce que rester sur un seul système inchangé pendant la période où il a l'air cassé exige de supporter exactement l'inconfort que les changements de stratégie servent à soulager.
      </P>
      <P>
        Il y a pourtant une compensation, et elle est de taille. Dès que tu acceptes que le P/L ne pourra pas répondre à la question avant encore 200 trades, la pression quitte complètement le P/L. Il n'y a rien à y lire, alors tu arrêtes de le lire. Ce qui reste à travailler, c'est la partie que tu peux mesurer maintenant et contrôler maintenant : respect du plan, qualité d'exécution, coûts, régularité. Tout ça s'améliore en quelques semaines. Et un trader qui utilise la période d'attente pour l'améliorer a, au trade 200, une stratégie nettement meilleure que celle avec laquelle il a commencé au trade 1 — quel que soit le côté où l'échantillon finit par pencher.
      </P>

      <Takeaways items={[
        "La règle des 30 trades répond à une autre question. C'est un seuil pour savoir quels outils statistiques s'appliquent, pas pour savoir quand un petit edge devient visible à travers un bruit important.",
        "L'exigence réelle est n ≈ (2 × SD ÷ E)², les deux en R. Un edge de +0,32R demande environ 139 trades ; +0,20R environ 216 ; +0,10R près de 400. Divise l'edge par deux et l'échantillon nécessaire est multiplié par quatre.",
        "Une stratégie vraiment rentable est encore en perte après 30 trades dans environ 18 % des cas, et après 100 trades dans environ 9 %. Être en perte au trade 30 ne prouve presque rien.",
        "La symétrie joue dans les deux sens : un système perdant termine ses 20 premiers trades en gain dans environ 28 % des cas. Les petits échantillons ne se contentent pas de ne pas confirmer les bonnes stratégies — ils promeuvent activement les mauvaises.",
        "Vingt trades ne peuvent pas évaluer ton edge, mais ils peuvent évaluer entièrement ton exécution : respect du plan, dérive des entrées, discipline sur les pertes, charge des coûts et compatibilité de la méthode avec ta vraie vie.",
        "Seules trois choses justifient d'abandonner tôt une stratégie — tu ne peux pas l'exécuter dans ta vie, les coûts mangent l'edge, ou ton respect du plan est trop faible pour tester quoi que ce soit. « Elle a perdu de l'argent » n'est pas sur la liste.",
        "Chaque changement de règle relance le compteur. Huit cents trades sur vingt-cinq systèmes ne contiennent aucune conclusion ; quatre cents trades sur un seul système contiennent une réponse définitive, même si cette réponse est non.",
      ]} />
    </BlogArticleLayout>
  );
}
