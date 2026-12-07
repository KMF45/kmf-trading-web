import BlogArticleLayout, {
  Intro, H2, H3, P, Ul, Callout, Takeaways, Table, StatsStrip, Figure
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function WhatToTrackInTradingJournalFr() {
  return (
    <BlogArticleLayout
      slug="what-to-track-in-a-trading-journal"
      lang="fr"
      title="Que noter dans un journal de trading : 9 choses qui comptent et 5 dont tu peux te passer"
      metaTitle="Que noter dans un journal de trading : 9 choses qui comptent | K.M.F."
      metaDescription="Beaucoup de journaux de trading sont abandonnés parce qu'ils en demandent trop. Voici 9 choses à noter à chaque trade, 5 à laisser de côté et un exemple complet."
      date="7 décembre 2026"
      dateISO="2026-12-07"
      readTime="6 min de lecture"
      category="Amélioration"
      categoryColor="#FFB300"
      relatedArticles={[
        { slug: 'why-traders-fail-at-journaling', title: 'Pourquoi 90 % des traders échouent à tenir un journal (et comment être dans les 10 %)', category: 'Psychology' },
        { slug: 'weekly-trading-review-template', title: 'Comment faire une revue de trading hebdomadaire (avec un modèle complet)', category: 'Improvement' },
        { slug: 'r-multiple-explained', title: "Le R-multiple expliqué : comment mesurer la qualité d'un trade (pas juste le profit)", category: 'Statistics' },
      ]}
      faqItems={[
        { question: 'Que faut-il écrire dans un journal de trading ?', answer: "Pour chaque trade, note pourquoi tu es entré, le nom du setup, ton entrée, ton stop et ton objectif, ce que tu ressentais, ce que tu as changé en cours de route, pourquoi tu es sorti, le résultat en R après frais et si tu as respecté ton plan. Ajoute une capture du graphique." },
        { question: 'Combien de temps faut-il pour remplir une entrée ?', answer: "Environ deux minutes : une avant d'entrer, une après avoir clôturé. Si tu dépasses souvent les cinq minutes, tu écris sans doute des choses que tu ne reliras jamais." },
        { question: 'Suffit-il de noter les trades perdants ?', answer: "Non. Si tu ne notes que tes pertes, tu n'as rien à quoi les comparer. Et tu passes à côté des gains obtenus en enfreignant tes règles, avec un coup de chance." },
        { question: 'Au bout de combien de trades mon journal devient-il utile ?', answer: "Les habitudes qui se répètent, comme déplacer ton stop, se voient au bout de quelques dizaines de trades. Pour savoir si une stratégie gagne vraiment de l'argent, il en faut bien plus, souvent quelques centaines, selon la taille de son avantage." },
      ]}
    >
      <Intro>
        Imagine un journal de trading avec 24 colonnes. Entrée, sortie, session, phase de la lune, RSI sur trois unités de temps, humeur de 1 à 10. Il est rempli avec soin pendant onze jours. Le douzième, une grosse perte tombe, le tableau reste fermé, et c&apos;est terminé. Si ça te rappelle quelque chose, ce n&apos;était sans doute pas un problème de discipline. Ton journal t&apos;en demandait trop.
      </Intro>

      <StatsStrip items={[
        { value: 138, label: <>expériences sur le suivi des progrès<br />(Harkin et al., 2016)</> },
        { value: 1.5, decimals: 1, suffix: '×', label: <>plus souvent, les investisseurs vendaient<br />leurs gains que leurs pertes (Odean, 1998)</> },
        { value: 2, suffix: ' min', label: <>suffisent pour une bonne entrée.<br />C&apos;est notre règle</> },
      ]} />

      <H2>Est-ce que noter aide vraiment ?</H2>
      <P>
        En 2016, une équipe menée par Benjamin Harkin a passé en revue 138 expériences, soit près de 20 000 personnes, pour savoir ce qui se passe quand on suit ses progrès vers un objectif. Les personnes incitées à le faire s&apos;en sortaient mieux, et l&apos;effet était plus fort quand elles notaient ce qu&apos;elles observaient. La plupart de ces objectifs n&apos;avaient rien à voir avec le trading, donc personne ne peut te promettre le même résultat sur un graphique. Mais l&apos;idée tient la route : c&apos;est plus dur de se raconter des histoires quand tout est écrit noir sur blanc.
      </P>
      <P>
        Et les traders s&apos;en racontent. Terrance Odean a étudié 10 000 comptes chez un courtier américain et constaté que les gens encaissaient leurs gains environ une fois et demie plus souvent qu&apos;ils ne coupaient leurs pertes. Exactement l&apos;inverse de « coupe tes pertes et laisse courir tes gains », le conseil que tout trader a entendu. Si tu fais pareil, ta mémoire ne te le dira sans doute pas. Ton journal, si.
      </P>

      <H2>Avant d&apos;entrer : quatre choses</H2>

      <H3>1. Pourquoi tu prends ce trade</H3>
      <P>
        Une seule phrase, écrite avant de cliquer. « Le prix est revenu sur le plus haut d&apos;hier et l&apos;a tenu deux fois. » Si tu n&apos;arrives pas à la finir, tu viens d&apos;apprendre quelque chose, et gratuitement. L&apos;écrire après ne compte pas : tu connais déjà la fin, et ta mémoire arrange discrètement l&apos;histoire.
      </P>

      <H3>2. Le nom du setup</H3>
      <P>
        Choisis dans une liste courte, de trois à cinq noms, sans en inventer sur le moment. C&apos;est ce qui te permettra de savoir plus tard quel setup te rapporte. Si chaque trade a sa propre étiquette, il n&apos;y a rien à comparer. Ajoute un dernier nom à la liste : <em>aucun setup</em>. Certains jours, tu en auras besoin, et c&apos;est bien de voir combien de fois.
      </P>

      <H3>3. L&apos;entrée, le stop, l&apos;objectif et la taille</H3>
      <P>
        Ces quatre chiffres disent combien tu étais prêt à perdre si tu te trompais. Ce montant, c&apos;est ton <A to="/blog/fr/r-multiple-explained">1R</A>, et chaque résultat se mesure par rapport à lui. Note le premier stop que tu as placé. Même si tu le déplaces ensuite, le chiffre de départ reste.
      </P>

      <H3>4. Ce que tu ressens</H3>
      <P>
        Un mot suffit : calme, ennui, précipitation, colère, euphorie. Les deux premières semaines, ça paraît ridicule. Vers le quarantième trade, tu remarqueras peut-être que tous ceux marqués <em>ennui</em> ont un point commun, et que ce n&apos;est pas le profit.
      </P>

      <Figure
        src="/images/app/fr/cal-emo-714.webp"
        alt="Un mois de trading dans K.M.F. Trading Journal, avec l'émotion notée chaque jour"
        caption="Un mois vu à travers les émotions plutôt que l'argent. K.M.F. Trading Journal, données d'exemple."
        phone
        width={714}
        height={1004}
      />

      <H2>Pendant le trade : une seule chose</H2>

      <H3>5. Ce que tu as changé</H3>
      <P>
        Stop déplacé. Moitié clôturée trop tôt. Position renforcée. Quelques mots, avec la raison. La plupart des traders sautent cette ligne, alors que c&apos;est peut-être la plus utile de la page : elle montre l&apos;écart entre le trade que tu avais prévu et celui que tu as vraiment fait. Si tu y lis souvent <A to="/blog/fr/breakeven-stop-too-early">« stop remonté au point d&apos;entrée »</A>, tu sais par quoi commencer.
      </P>

      <H2>Après la clôture : quatre choses</H2>

      <H3>6. Pourquoi tu es sorti</H3>
      <P>
        Objectif atteint, stop touché, la raison du trade a disparu, ou tu as eu peur. Sois honnête sur la dernière. Personne d&apos;autre ne te lit.
      </P>

      <H3>7. Le résultat en R, après frais</H3>
      <P>
        Un gain de 200 $ ne veut rien dire tant que tu ne sais pas si tu as risqué 50 $ ou 800 $ pour l&apos;obtenir. Retire le spread, la commission et le swap, puis divise par ce que tu avais prévu de risquer. Un trade de mars et un trade de novembre deviennent comparables, même si ton compte a doublé entre-temps.
      </P>

      <H3>8. As-tu respecté ton plan ?</H3>
      <P>
        Oui ou non. « Presque » veut dire non. Oublie le profit : un trade perdant peut être un oui, un trade gagnant peut être un non. On a écrit tout un article sur les <A to="/blog/fr/good-loss-vs-bad-win">bonnes pertes et les mauvais gains</A>, parce que les confondre revient à récompenser ses mauvaises habitudes.
      </P>

      <H3>9. Une capture d&apos;écran</H3>
      <P>
        Prends-la à la sortie, avec ton entrée et ton stop tracés dessus. Dans trois mois, tu ne te souviendras plus du graphique. Et si tu te demandes un jour à quel point ce setup était propre, l&apos;image tranchera.
      </P>

      <H2>À quoi ressemble une entrée complète</H2>
      <P>
        Voici un trade inventé, sur un compte de 5 000 $, noté comme on le ferait.
      </P>
      <Table
        headers={['Quoi', 'Exemple']}
        rows={[
          ['Pourquoi', 'Retour sur le niveau de cassure, tenu deux fois en H1'],
          ['Setup', 'Pullback'],
          ['Chiffres', 'EUR/USD, achat à 1,0850, stop 1,0825, objectif 1,0900, 0,20 lot. Risque : 50 $ (1R)'],
          ['Ressenti', { value: 'Nerveux. Les deux derniers étaient perdants', color: 'gold' }],
          ['Changements', { value: "Aucun tant qu'il était ouvert", color: 'green' }],
          ['Pourquoi sorti', { value: "J'ai eu peur et clôturé à 1,0870. L'objectif a été atteint plus tard", color: 'red' }],
          ['Résultat', { value: '+40 $, moins 2 $ de frais = +0,76R', color: 'cyan' }],
          ['Plan respecté ?', { value: 'Non', color: 'red' }],
          ['Capture', 'Enregistrée'],
        ]}
      />
      <P>
        Sur ton relevé, c&apos;est un gain de 38 $, rien de plus. Dans le journal, on voit quelqu&apos;un de nerveux après deux pertes, qui a laissé filer plus de la moitié d&apos;un bon trade. Une fois, ce n&apos;est rien. Si ça revient dans neuf entrées sur trente, c&apos;est ton habitude la plus coûteuse.
      </P>

      <H2>Cinq choses dont tu peux te passer</H2>
      <Ul items={[
        <><strong className="text-white">Tout ce que ton courtier enregistre déjà.</strong> Numéro d&apos;ordre, seconde exacte, swap de chaque nuit. Tu peux l&apos;exporter quand tu veux.</>,
        <><strong className="text-white">Tous les indicateurs du graphique.</strong> Si le RSI n&apos;est pas la raison de ton entrée, il n&apos;a rien à faire là. Il est de toute façon sur la capture.</>,
        <><strong className="text-white">Les notes d&apos;humeur sur dix.</strong> Deux mois plus tard, personne ne sait plus distinguer un 6 d&apos;un 7. Un mot s&apos;écrit plus vite et se compte plus facilement.</>,
        <><strong className="text-white">Ce que tu aurais dû faire.</strong> Une fois la fin connue, la bonne réponse paraît toujours évidente. Garde ça pour la revue de la semaine, quand tu regardes plusieurs trades à la fois.</>,
        <><strong className="text-white">Les dissertations sur le marché.</strong> Deux pages sur les banques centrales ne te diront pas pourquoi tu as déplacé ton stop. Si tu aimes les écrire, prends un autre carnet.</>,
      ]} />

      <H2>La question qui justifie tout le reste</H2>
      <P>
        Après un mois ou deux, répartis tes trades en deux piles : ceux où tu as suivi le plan et ceux où tu ne l&apos;as pas suivi. Voilà ce que ça pourrait donner pour quelqu&apos;un qui a fini le trimestre à zéro. Les chiffres sont inventés, mais le calcul vaut le détour.
      </P>
      <Table
        headers={['Pile', 'Trades', 'Moyenne', 'Total']}
        rows={[
          ['Plan suivi', '25', { value: '+0,30R', color: 'green' }, { value: '+7,5R', color: 'green' }],
          ['Plan non suivi', '15', { value: '−0,50R', color: 'red' }, { value: '−7,5R', color: 'red' }],
          ['Tous les trades', '40', '0,00R', '0,0R'],
        ]}
      />
      <P>
        En ne regardant que son solde, cette personne irait chercher une nouvelle stratégie. En regardant les deux piles, elle garderait la sienne et travaillerait sur ces quinze trades. Même compte, conclusion opposée. Quarante trades ne <A to="/blog/fr/how-many-trades-to-know-strategy-works">prouvent pas que la stratégie fonctionne</A>, mais ils peuvent te montrer par où l&apos;argent s&apos;échappe.
      </P>

      <Callout title="Si neuf, c'est encore trop" color="#FFB300">
        Commence par trois : pourquoi tu es entré, le résultat en R et si tu as respecté ton plan. Fais-le pendant vingt trades, puis ajoute le reste. Mieux vaut un journal court que tu tiens qu&apos;un journal parfait que tu abandonnes.
      </Callout>

      <H2>Papier, tableur ou appli ?</H2>
      <P>
        Celui que tu utiliseras encore en mars. Pour les vingt premiers trades, le papier fait très bien l&apos;affaire. Un tableur fait les calculs, si ça ne te dérange pas de l&apos;entretenir. Une appli va plus vite, sur ton téléphone, juste après la clôture, quand tout est encore frais.
      </P>
      <P>
        On en développe une, donc on n&apos;est pas tout à fait neutres : K.M.F. Trading Journal réunit les chiffres, les émotions, la checklist et le bilan de la semaine, et calcule tes statistiques. Les 7 premiers jours sont gratuits. Si un carnet te convient mieux, prends un carnet. Les neuf lignes sont les mêmes.
      </P>

      <Takeaways title="À retenir" items={[
        "Avant : pourquoi tu entres, quel setup, les chiffres et ce que tu ressens.",
        "Pendant : ce que tu as changé, et pourquoi.",
        "Après : pourquoi tu es sorti, le résultat en R après frais, si tu as respecté le plan, et une capture.",
        "Laisse de côté ce que ton courtier enregistre déjà et ce que tu ne reliras jamais.",
        "Trie tes trades selon que tu as suivi le plan ou non, avant d'accuser la stratégie.",
        "Si ça te prend plus de quelques minutes par trade, raccourcis.",
      ]} />
    </BlogArticleLayout>
  );
}
