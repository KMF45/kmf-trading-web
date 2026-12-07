import BlogArticleLayout, {
  Intro, H2, P, Ul, Callout, Takeaways, Table, StatsStrip
} from '../../../components/blog/BlogArticleLayout';
import { Link } from 'react-router-dom';

const A = ({ to, children }) => <Link to={to} className="text-kmf-accent hover:underline">{children}</Link>;

export default function LeverageVsMarginFr() {
  return (
    <BlogArticleLayout
      slug="leverage-vs-margin"
      lang="fr"
      title="Effet de levier ou marge : quelle différence, et qu'est-ce qui vide vraiment les comptes ?"
      metaTitle="Effet de levier et marge expliqués avec des chiffres | K.M.F."
      metaDescription="Le levier et la marge sont les deux faces d'une même chose, et aucun ne décide de ta perte par pip. Une explication simple, avec des calculs, l'appel de marge et les limites en Europe et aux États-Unis."
      date="7 décembre 2026"
      dateISO="2026-12-07"
      readTime="6 min de lecture"
      category="Gestion du risque"
      categoryColor="#00C853"
      relatedArticles={[
        { slug: 'position-sizing-guide', title: 'Guide du dimensionnement de position : combien dois-tu trader ?', category: 'Risk Management' },
        { slug: '1-percent-risk-rule', title: 'La règle des 1 % : la règle de trading qui garde les professionnels en vie', category: 'Risk Management' },
        { slug: 'is-100-enough-to-start-forex', title: '100 $ suffisent-ils pour trader le forex ? La vérité brutale', category: 'Risk Management' },
      ]}
      faqItems={[
        { question: "Quelle est la différence entre l'effet de levier et la marge ?", answer: "La marge est l'argent que ton courtier bloque pour garder une position ouverte. Le levier indique la taille de la position par rapport à cet argent. Avec un levier de 30:1, la marge représente un trentième de la position, soit environ 3,33 %." },
        { question: "Un levier plus élevé signifie-t-il plus de risque ?", answer: "Pas à lui seul. À taille de position égale, le gain et la perte par pip sont identiques à 30:1 et à 500:1. Un levier élevé devient dangereux parce qu'il permet d'ouvrir des positions bien plus grosses, et que beaucoup le font." },
        { question: "Qu'est-ce qu'un appel de marge ?", answer: "Un avertissement : ton equity est tombée à un seuil fixé par ton courtier, souvent 100 % de la marge utilisée. Si elle continue de baisser jusqu'au niveau de stop-out, le courtier commence à clôturer tes positions. Les seuils varient d'un courtier à l'autre." },
        { question: "Quel est le levier maximal en Europe et aux États-Unis ?", answer: "Pour les particuliers dans l'UE, 30:1 sur les principales paires de devises et moins sur le reste, jusqu'à 2:1 sur les CFD crypto. Aux États-Unis, le forex pour particuliers est limité à 50:1 sur les paires majeures et 20:1 sur les autres." },
        { question: "Puis-je perdre plus que mon dépôt ?", answer: "Cela dépend de l'endroit où ton compte est réglementé. Dans l'UE, les particuliers qui tradent des CFD bénéficient d'une protection contre le solde négatif et ne peuvent pas perdre plus que l'argent de leur compte CFD. Ailleurs, cette protection peut ne pas exister, et un gap brutal peut te laisser une dette." },
      ]}
    >
      <Intro>
        Deux amis achètent la même quantité d&apos;EUR/USD à la même seconde. L&apos;un a un levier de 30:1, l&apos;autre de 500:1. Le prix baisse de 50 pips. Qui perd le plus ? Si tu as répondu le second, tu n&apos;es pas le seul, mais c&apos;est faux. Ils perdent exactement la même chose. Comprendre pourquoi, c&apos;est comprendre le levier, la marge, et ce qui vide vraiment les comptes.
      </Intro>

      <StatsStrip items={[
        { value: 30, suffix: ':1', label: <>levier maximal sur les paires majeures<br />pour les particuliers dans l&apos;UE</> },
        { value: 40, suffix: ' %', label: <>de pertes en moins pour les traders à fort<br />levier après la limite US (Heimer & Simsek)</> },
        { value: 74, suffix: '–89 %', label: <>des comptes CFD de particuliers<br />perdaient de l&apos;argent (ESMA, 2018)</> },
      ]} />

      <H2>La réponse courte</H2>
      <P>
        <strong className="text-white">La marge</strong>, c&apos;est l&apos;argent que ton courtier bloque sur ton compte pour garder un trade ouvert. Ce n&apos;est pas un frais. Tu la récupères à la clôture, moins ce que tu as perdu.
      </P>
      <P>
        <strong className="text-white">Le levier</strong>, c&apos;est la taille du trade par rapport à cet argent. Si 1 000 $ de marge te permettent de tenir une position de 30 000 $, ton levier est de 30:1.
      </P>
      <P>
        C&apos;est donc la même chose, vue des deux côtés. 30:1 correspond à 3,33 % de marge, 50:1 à 2 %, 100:1 à 1 %. Divise 1 par le levier et tu obtiens la marge.
      </P>

      <H2>Le même trade chez quatre courtiers</H2>
      <P>
        Prenons un lot standard d&apos;EUR/USD à 1,1000. Ça fait 100 000 euros, donc une position de 110 000 $. On l&apos;ouvre chez quatre courtiers avec des leviers différents.
      </P>
      <Table
        headers={['Levier', 'Marge requise', 'Perte par pip', 'Perte après 50 pips']}
        rows={[
          ['30:1', { value: '3 667 $', color: 'cyan' }, '10 $', { value: '−500 $', color: 'red' }],
          ['50:1', { value: '2 200 $', color: 'cyan' }, '10 $', { value: '−500 $', color: 'red' }],
          ['100:1', { value: '1 100 $', color: 'cyan' }, '10 $', { value: '−500 $', color: 'red' }],
          ['500:1', { value: '220 $', color: 'cyan' }, '10 $', { value: '−500 $', color: 'red' }],
        ]}
      />
      <P>
        Regarde les deux dernières colonnes : rien ne bouge. Le levier a seulement changé la somme bloquée. Ce que tu perds à chaque pip dépend de la taille de ta position.
      </P>

      <H2>Alors pourquoi le levier a-t-il si mauvaise réputation ?</H2>
      <P>
        À cause de ce qu&apos;on en fait. Reprends le tableau. À 30:1, il faut 3 667 $ pour ouvrir ce trade, donc avec 1 000 $, c&apos;est tout simplement impossible. À 500:1, il suffit de 220 $, et la plateforme laisse faire. Un lot standard sur un compte de 1 000 $, c&apos;est 1 % de perte à chaque pip. L&apos;EUR/USD peut facilement bouger de 50 pips avant midi, soit la moitié du compte.
      </P>
      <P>
        On a de bonnes preuves là-dessus. En 2010, les autorités américaines ont plafonné le levier du forex pour les particuliers. Les économistes Rawley Heimer et Alp Simsek ont comparé l&apos;avant et l&apos;après. Le volume échangé a baissé de 23 %, et les pertes des traders qui utilisaient un fort levier ont diminué de 40 %.
      </P>
      <P>
        Ce serait donc trop facile de dire que le levier est inoffensif et que seule la taille compte. Sur le papier, c&apos;est vrai. En pratique, le levier fixe la taille de l&apos;erreur que tu as le droit de faire, et beaucoup d&apos;entre nous vont jusqu&apos;au bout.
      </P>

      <H2>Le chiffre à surveiller : ton levier réel</H2>
      <P>
        Oublie ce qu&apos;affiche la pub de ton courtier. Ce qui compte, c&apos;est ce que tu utilises en ce moment :
      </P>
      <Callout title="Levier réel" color="#00C853">
        La valeur totale de tes positions ouvertes, divisée par l&apos;equity de ton compte.
      </Callout>
      <P>Voici ce que ça donne pour un compte de 5 000 $ sur l&apos;EUR/USD à 1,1000 :</P>
      <Table
        headers={['Position', 'Valeur', 'Levier réel', 'Si le prix va de 1 % contre toi']}
        rows={[
          ['0,10 lot', '11 000 $', { value: '2,2×', color: 'green' }, { value: '−2,2 % du compte', color: 'green' }],
          ['0,20 lot', '22 000 $', { value: '4,4×', color: 'green' }, { value: '−4,4 %', color: 'cyan' }],
          ['0,50 lot', '55 000 $', { value: '11×', color: 'gold' }, { value: '−11 %', color: 'gold' }],
          ['1 lot', '110 000 $', { value: '22×', color: 'red' }, { value: '−22 %', color: 'red' }],
        ]}
      />
      <P>
        Toutes ces lignes sont autorisées sur un compte à 30:1. La première est un trade normal. Pour la dernière, il suffit d&apos;un mouvement de 1 %, qu&apos;une paire majeure peut faire en un jour ou deux, pour perdre plus d&apos;un cinquième de ton argent. Ton courtier ne voit de problème ni dans l&apos;une ni dans l&apos;autre.
      </P>

      <H2>Ce qu&apos;est vraiment un appel de marge</H2>
      <P>
        Ton courtier surveille un ratio, le <strong className="text-white">niveau de marge</strong> : ton equity divisée par la marge utilisée. Avec 1 000 $ d&apos;equity et 550 $ bloqués en marge, tu es à 182 %.
      </P>
      <P>
        Quand un trade va contre toi, ton equity baisse et le niveau de marge aussi. Beaucoup de courtiers t&apos;avertissent à 100 % : c&apos;est l&apos;appel de marge. S&apos;il continue de descendre jusqu&apos;au niveau de <strong className="text-white">stop-out</strong>, ils commencent à clôturer tes trades sans te demander ton avis. Pour les comptes CFD de particuliers dans l&apos;UE, cela doit se faire à 50 %. Ailleurs, ça dépend du courtier, alors renseigne-toi avant d&apos;en avoir besoin.
      </P>
      <P>
        Suivons le compte de 1 000 $. Il achète un demi-lot d&apos;EUR/USD à 100:1 : il perd donc 5 $ par pip et a 550 $ bloqués. Le stop-out arrive à 50 % de cette marge, quand l&apos;equity tombe à 275 $. Soit 725 $ de perte, ou 145 pips. Une seule erreur de direction, et 73 % du compte a disparu.
      </P>
      <P>
        Le stop-out protège bien plus le courtier que toi. Si c&apos;est lui qui ferme ton trade, ta position était trop grosse, ou il manquait un stop, ou les deux.
      </P>

      <H2>Qu&apos;est-ce qui vide les comptes, alors ?</H2>
      <P>
        Une taille de position qui n&apos;a rien à voir avec ton stop. La solution : partir de la fin et laisser la perte que tu acceptes décider de la taille.
      </P>
      <Ul items={[
        <><strong className="text-white">Décide de ce que tu peux perdre.</strong> Sur un compte de 5 000 $, <A to="/blog/fr/1-percent-risk-rule">1 %</A> fait 50 $.</>,
        <><strong className="text-white">Trouve la place de ton stop sur le graphique.</strong> Disons à 25 pips.</>,
        <><strong className="text-white">Divise.</strong> 50 $ pour 25 pips, c&apos;est 2 $ par pip, soit 0,20 lot sur l&apos;EUR/USD.</>,
        <><strong className="text-white">Regarde la marge seulement maintenant.</strong> À 30:1, il faut environ 733 $. À 100:1, il en faut 220. Dans les deux cas tu peux te le permettre, et dans les deux cas tu risques 50 $.</>,
      ]} />
      <P>
        Tu as vu à quel moment le levier est intervenu ? Tout à la fin, pour vérifier vite fait que le trade tient dans le compte. Notre <A to="/tools/lot-size-calculator">calculateur de lot</A> fait ces étapes pour toi, gratuitement.
      </P>

      <H2>Quand le stop ne te sauve pas</H2>
      <P>
        Un avertissement honnête. Un stop loss est un ordre de sortie, et le marché ne te garantit aucun prix. S&apos;il saute par-dessus ton stop, tu sors au prix suivant disponible.
      </P>
      <P>
        Le 15 janvier 2015, la Banque nationale suisse a cessé sans prévenir de maintenir le franc à 1,20 pour un euro. Le cours s&apos;est effondré si vite que beaucoup de stops ont été exécutés très loin de leur niveau. Les clients d&apos;un grand courtier, FXCM, se sont retrouvés à lui devoir environ 225 millions de dollars au total. Il a plus tard effacé la dette d&apos;environ 90 % d&apos;entre eux dans certains pays, mais ce jour-là, personne ne le savait.
      </P>
      <P>
        De tels jours sont rares. Mais c&apos;est à cause d&apos;eux qu&apos;il vaut mieux garder un levier réel modéré, même avec un stop serré. Avec un stop à 10 pips, une énorme position paraît sûre, jusqu&apos;au moment où il n&apos;y a plus aucun prix à 10 pips. C&apos;est pareil quand tu <A to="/blog/fr/weekend-gap-risk">gardes des trades pendant le week-end</A>.
      </P>

      <H2>Le levier auquel tu as droit</H2>
      <P>Voici les plafonds pour les particuliers dans l&apos;UE et aux États-Unis.</P>
      <Table
        headers={['Marché', 'UE, particuliers', 'États-Unis, forex']}
        rows={[
          ['Principales paires de devises', { value: '30:1', color: 'cyan' }, { value: '50:1', color: 'cyan' }],
          ['Autres paires de devises', '20:1', '20:1'],
          ['Or et grands indices', '20:1', 'Autres règles'],
          ['Autres matières premières et indices', '10:1', 'Autres règles'],
          ['Actions individuelles', '5:1', 'Autres règles'],
          ['Crypto', { value: '2:1', color: 'gold' }, 'Autres règles'],
        ]}
      />
      <P>
        Les chiffres de l&apos;UE concernent les CFD. Les particuliers y sont aussi protégés contre le solde négatif : impossible de perdre plus que ce qu&apos;il y a sur ton compte CFD. Si un courtier te propose 500:1 ou 1000:1, demande-lui dans quel pays il est réglementé et si cette protection s&apos;applique aussi.
      </P>

      <H2>Alors, élevé ou faible ?</H2>
      <P>
        Si tu calcules chaque position à partir de ton stop sans jamais tricher, ça ne change presque rien. Un levier plus élevé te laisse juste plus d&apos;argent disponible. Si tu débutes, ou si tu sais qu&apos;un mauvais jour te fait cliquer plus gros, prends le plus faible que propose ton courtier. Tu ne perds rien sur tes trades habituels, et le pire jour, la plateforme dira non à ta place.
      </P>
      <P>
        On dirait une règle de débutant. Ça n&apos;en est pas une. L&apos;expérience n&apos;empêche pas les mauvais jours, et une limite fixée à froid tient encore quand tu ne l&apos;es plus.
      </P>

      <Takeaways title="À retenir" items={[
        "La marge est l'argent bloqué. Le levier est la taille de la position par rapport à cet argent.",
        "À taille de position égale, tu perds autant par pip, quel que soit le levier.",
        "Un fort levier fait mal parce qu'il permet des positions trop grosses. Après le plafond américain de 2010, les pertes des traders à fort levier ont baissé de 40 %.",
        "Surveille ton levier réel : valeur totale des positions divisée par l'equity.",
        "Choisis ta taille d'après ton stop et la perte que tu acceptes. La marge se vérifie en dernier.",
        "Un stop peut être mal exécuté : garde un levier réel modéré même quand il est serré.",
      ]} />
    </BlogArticleLayout>
  );
}
