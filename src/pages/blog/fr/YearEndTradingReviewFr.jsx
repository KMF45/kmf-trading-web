import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function YearEndTradingReviewFr() {
  return (
    <BlogArticleLayout
      slug="year-end-trading-review"
      lang="fr"
      title="Le bilan de ton année de trading : ce que 2026 t'apprend avant de risquer ton argent en 2027"
      metaTitle="Bilan de ton année de trading : 7 questions avant 2027 | K.M.F."
      metaDescription="Ton solde a augmenté cette année. Mais as-tu vraiment gagné de l'argent ? Sept questions, avec des exemples chiffrés, pour voir ton année de trading telle qu'elle a été."
      date="7 décembre 2026"
      dateISO="2026-12-07"
      readTime="6 min de lecture"
      category="Amélioration"
      categoryColor="#FFB300"
      relatedArticles={[
        { slug: 'weekly-trading-review-template', title: 'Comment faire une revue de trading hebdomadaire (avec un modèle complet)', category: 'Improvement' },
        { slug: 'how-many-trades-to-know-strategy-works', title: 'Combien de trades avant de savoir si ta stratégie fonctionne ?', category: 'Statistics' },
        { slug: 'when-to-withdraw-trading-profits', title: 'Quand retirer tes profits de trading (et pourquoi ne jamais retirer ruine discrètement ta discipline)', category: 'Discipline' },
      ]}
      faqItems={[
        { question: "Comment calculer mon vrai profit de trading sur l'année ?", answer: "Prends ton solde final, retire le solde de départ et tous tes dépôts, puis ajoute tous tes retraits. Si tu as des positions ouvertes à l'une des deux dates, utilise l'equity à la place du solde." },
        { question: "Quand faire le bilan de son année de trading ?", answer: "Après ton dernier trade de l'année, ou quand tu t'arrêtes pour les fêtes. Prévois environ deux heures, sans aucun graphique ouvert." },
        { question: "Et si j'ai pris peu de trades cette année ?", answer: "Fais le bilan quand même, mais prends les chiffres comme des indices. En dessous d'une centaine de trades, la chance peut facilement masquer le talent ou s'y substituer. Savoir combien de fois tu as suivi tes règles reste utile." },
        { question: "Faut-il clôturer ses trades perdants avant la fin de l'année ?", answer: "Seulement si la raison de les garder a disparu, ou si un conseiller fiscal de ton pays te le recommande. La date seule n'est pas une raison de clôturer un trade." },
      ]}
      howToSteps={[
        { name: "Calcule ce que tu as vraiment gagné", text: "Solde final moins solde de départ, moins les dépôts, plus les retraits." },
        { name: "Retire tes trois meilleurs trades", text: "Regarde quelle part de l'année en dépendait et si tu pourrais les reprendre." },
        { name: "Regarde tes trois pires trades", text: "Compare chaque perte à ce que tu avais prévu de risquer." },
        { name: "Sépare tes trades selon que tu as suivi ton plan ou non", text: "Compare le résultat moyen des deux groupes." },
        { name: "Additionne ce que le trading t'a coûté", text: "Spreads, commissions, swaps, abonnements, données et frais de challenge." },
        { name: "Étudie ton pire drawdown", text: "Note sa profondeur et la façon dont tu t'es comporté." },
        { name: "Choisis une seule règle pour janvier", text: "Un changement assez précis pour pouvoir dire par oui ou par non si tu l'as respecté." },
      ]}
    >
      <Intro>
        Disons que tu as commencé l&apos;année avec 5 000 $ et que tu la finis avec 7 100 $. Ça ressemble à une bonne année. Tu es à +42 %, tu en parleras peut-être même au repas de Noël. Puis tu ouvres ton relevé et tu te souviens des 3 000 $ ajoutés en avril et des 500 $ retirés en août. Tu refais le calcul : tu as perdu 400 $.
      </Intro>

      <StatsStrip items={[
        { value: 145, suffix: ' %', label: <>de nouveaux engagements en plus<br />en début d&apos;année (Dai et al., 2014)</> },
        { value: 100, suffix: ' %', label: <>de gain nécessaire pour effacer<br />un drawdown de 50 %</> },
        { value: 1, label: <>règle à changer en janvier.<br />Pas dix</> },
      ]} />

      <P>
        L&apos;erreur est facile à faire, et bien humaine. Les dépôts ne font pas mal, les pertes s&apos;étalent sur des mois, et le solde finit par raconter une histoire que personne n&apos;a vérifiée. Le bilan de fin d&apos;année sert à la vérifier. Prends deux heures, ferme tes graphiques et réponds à sept questions.
      </P>

      <H2>1. Combien ai-je vraiment gagné ?</H2>
      <P>Quatre chiffres, tous dans l&apos;historique de ton compte :</P>
      <Table
        headers={['', 'Montant']}
        rows={[
          ['Solde au 31 décembre', '7 100 $'],
          ['Moins le solde au 1er janvier', '−5 000 $'],
          ['Moins tous tes dépôts', '−3 000 $'],
          ['Plus tous tes retraits', '+500 $'],
          ['Ce que tu as vraiment gagné', { value: '−400 $', color: 'red' }],
        ]}
      />
      <P>
        Si tu as des trades ouverts à l&apos;une des deux dates, utilise l&apos;equity à la place du solde. Tu as plusieurs comptes ? Fais le calcul pour chacun et additionne, y compris celui auquel tu préfères ne pas penser. Il compte aussi.
      </P>

      <H2>2. Que reste-t-il sans mes trois meilleurs trades ?</H2>
      <P>
        Imagine une année de 120 trades et 18R de gain, 1R étant ce que tu risques par trade. Les trois meilleurs ont fait +6R, +5R et +4R, soit 15R à eux trois. Les 117 autres, avec tous ces matins et tout ce stress, ont donc rapporté 3R.
      </P>
      <P>
        Ce n&apos;est pas forcément une mauvaise nouvelle. Si tu suis les tendances, quelques gros gains sont censés payer tout le reste. La question est de savoir si tu pourrais reprendre ces trois trades. C&apos;était ton setup habituel, tenu comme prévu dans ton plan ? Parfait, alors préserve ce qui t&apos;a aidé à les tenir. Ou tu avais oublié de placer un objectif et tu as eu de la chance ? Alors ton année était plus mince qu&apos;elle n&apos;en a l&apos;air.
      </P>

      <H2>3. Et mes trois pires ?</H2>
      <P>
        Passons au bout désagréable de la liste. Dans cette même année imaginaire, les trois pires trades ont fait −3R, −2,5R et −2R. Avec un stop qui reste là où tu l&apos;as mis, chacun aurait dû coûter environ 1R. Tu as perdu 7,5R au lieu de 3R : trois trades t&apos;ont donc coûté 4,5R de trop. Un quart du gain de l&apos;année, parti en trois mauvais après-midis.
      </P>
      <P>
        Parfois, c&apos;est vraiment un gap de week-end et tu n&apos;y pouvais pas grand-chose. Le plus souvent, il y a un stop déplacé, ou pas de stop du tout. Relis tes notes de ces jours-là et écris ce qui s&apos;est passé juste avant. Si c&apos;était une autre perte, tu te reconnaîtras peut-être dans notre article sur le <A to="/blog/fr/revenge-trading">revenge trading</A>.
      </P>

      <H2>4. Qu&apos;est-ce que ça donne quand je suis mes règles ?</H2>
      <P>
        Sépare l&apos;année en deux : les trades où tu as suivi ton plan et ceux où tu ne l&apos;as pas suivi. Compare leur résultat moyen. Cette seule comparaison répond à la question que beaucoup de traders se posent tout le mois de janvier : me faut-il une nouvelle stratégie, ou juste m&apos;en tenir à celle que j&apos;ai ?
      </P>
      <P>
        Attention à ta façon de juger chaque trade. En 1988, Jonathan Baron et John Hershey ont montré qu&apos;on trouve une même décision plus intelligente quand elle finit bien, par hasard. Ils ont appelé ça le biais de résultat, et une nouvelle étude l&apos;a confirmé en 2023. Alors cache la colonne des gains avec ta main, décide si le trade était dans les règles, et regarde seulement ensuite ce qu&apos;il a rapporté.
      </P>
      <P>
        Si tu n&apos;as jamais noté quand tu suivais ton plan, il faudra deviner pour cette fois. C&apos;est aussi la première chose à ajouter à <A to="/blog/fr/what-to-track-in-a-trading-journal">ton journal</A> l&apos;an prochain.
      </P>

      <H2>5. Combien le trading m&apos;a-t-il coûté ?</H2>
      <P>
        D&apos;abord les spreads, les commissions et les swaps. Puis tout ce qui n&apos;apparaît jamais sur le relevé : abonnements aux graphiques, données de marché, formations, groupes de signaux, challenges de prop firms. Additionne le tout et divise par la taille de ton compte.
      </P>
      <P>
        Par exemple, 120 trades à 4 $ chacun font 480 $. Ajoute 30 $ par mois pour une plateforme de graphiques, et tu arrives à 840 $. Sur un compte de 7 000 $, il faut déjà gagner 12 % pour être à zéro. Certains changent de stratégie pour moins que ça.
      </P>

      <H2>6. Qu&apos;ai-je fait pendant ma pire période ?</H2>
      <P>
        Cherche la plus forte baisse, d&apos;un sommet jusqu&apos;au creux qui a suivi. Quelle profondeur ? Plus tu descends, plus la remontée est dure, et ça s&apos;aggrave plus vite qu&apos;on ne le croit.
      </P>
      <Table
        headers={['Drawdown', 'Gain nécessaire pour revenir']}
        rows={[
          ['10 %', { value: '11,1 %', color: 'green' }],
          ['20 %', { value: '25 %', color: 'cyan' }],
          ['30 %', { value: '42,9 %', color: 'gold' }],
          ['50 %', { value: '100 %', color: 'red' }],
        ]}
      />
      <P>
        Regarde ensuite comment tu t&apos;es comporté pendant la descente. Tes positions ont-elles grossi ou diminué ? As-tu tradé plus souvent, ou pris des setups que tu ignores d&apos;habitude ? On devient presque tous quelqu&apos;un d&apos;autre en plein drawdown. Autant faire connaissance maintenant, en décembre, sans argent en jeu.
      </P>

      <H2>7. Quelle est la seule chose que je change ?</H2>
      <P>
        À ce stade, tu as une liste. Barre tout, sauf la ligne qui t&apos;a coûté le plus cher.
      </P>
      <P>
        Il y a une bonne raison d&apos;être strict. Hengchen Dai, Katherine Milkman et Jason Riis ont étudié ce qu&apos;ils appellent l&apos;effet nouveau départ. Sur un site où les gens prennent des engagements formels, la probabilité d&apos;un nouvel engagement augmentait de 145 % en début d&apos;année. Les étudiants allaient aussi plus souvent à la salle de sport, mais seulement d&apos;environ 12 %. En janvier, on est très forts pour promettre et à peine meilleurs pour tenir. Alors promets-toi quelque chose de petit.
      </P>
      <Ul items={[
        <><strong className="text-white">Trop vague :</strong> « Je vais être plus discipliné. »</>,
        <><strong className="text-white">Trop ambitieux :</strong> onze nouvelles règles et le réveil à 5 heures.</>,
        <><strong className="text-white">Comme il faut :</strong> « Après deux pertes dans la journée, j&apos;arrête jusqu&apos;au lendemain. » Tu peux vérifier chaque soir, par oui ou par non.</>,
      ]} />

      <Callout title="Si tu as pris peu de trades" color="#4FC3F7">
        En dessous d&apos;une centaine de trades dans l&apos;année, prends les chiffres de gain comme des indices. La chance peut cacher une bonne stratégie ou embellir une mauvaise plus longtemps qu&apos;on ne l&apos;imagine. Voici <A to="/blog/fr/how-many-trades-to-know-strategy-works">combien de trades il te faut</A>. Pour ton comportement, c&apos;est différent : si tu as déplacé ton stop douze fois sur quarante, tu n&apos;as pas besoin de plus de données.
      </Callout>

      <H2>Deux pièges de décembre</H2>
      <H3>Vouloir sauver l&apos;année</H3>
      <P>
        À −6 % avec deux semaines devant toi, c&apos;est tentant de se refaire avant le Nouvel An. Le marché, lui, ne sait pas que ton année se termine le 31. Et pendant les fêtes, il y a moins d&apos;échanges : les spreads peuvent s&apos;élargir et les prix sauter sans bonne raison. Ce n&apos;est pas le moment de forcer.
      </P>
      <H3>Clôturer à cause de la date</H3>
      <P>
        Dans les 10 000 comptes étudiés par Terrance Odean, décembre sort du lot. De janvier à novembre, les gens gardaient leurs pertes et vendaient leurs gains. En décembre, c&apos;était l&apos;inverse : ils vendaient plus facilement leurs pertes, en grande partie pour des raisons fiscales. Selon le pays où tu vis, ça peut se défendre, et un conseiller fiscal te le dira. Si ce n&apos;est pas une question d&apos;impôts, la date ne devrait pas compter non plus.
      </P>

      <H2>Tout sur une page</H2>
      <P>À la fin, tu devrais pouvoir remplir ceci :</P>
      <Ul items={[
        "En 2026, j'ai vraiment gagné ou perdu : ____",
        "Sans mes trois meilleurs trades : ____",
        "Mes trois pires trades m'ont coûté ____ de plus que prévu",
        "Moyenne quand j'ai suivi mes règles : ____R. Sinon : ____R",
        "Coûts totaux : ____, soit ____ % de mon compte",
        "Pire drawdown : ____ %. Ce que j'ai fait à ce moment-là : ____",
        "Ma seule règle pour janvier : ____",
      ]} />
      <P>
        Garde cette page là où tu la retrouveras en décembre prochain. Peu importe ce que dit la première ligne, tu entres dans la nouvelle année en sachant une chose que la plupart des traders ne prennent jamais la peine de vérifier. Et si le chiffre est moins bon qu&apos;espéré, au moins c&apos;est le vrai. Tu peux partir de là.
      </P>

      <Takeaways title="À retenir" items={[
        "Ton solde n'est pas ton résultat. Retire les dépôts et ajoute les retraits.",
        "Regarde ce qui reste sans tes trois meilleurs trades et ce que les trois pires t'ont coûté de trop.",
        "Juge chaque trade avant de regarder ce qu'il a rapporté.",
        "Compte tous les frais, abonnements et challenges compris.",
        "Choisis pour janvier une seule règle, vérifiable par oui ou par non.",
        "N'essaie pas de sauver l'année dans les deux dernières semaines.",
      ]} />
    </BlogArticleLayout>
  );
}
