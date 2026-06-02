import React from "react";
import { Link } from "wouter";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export const articleDataNew: Record<string, {
  title: string;
  category: string;
  readTime: string;
  content: React.ReactNode;
  keywords: string[];
}> = {
  "comment-rediger-livret-2-vae": {
    title: "Comment rédiger son Livret 2 VAE : Guide de rédaction et méthodologie",
    category: "Méthodologie",
    readTime: "18 min",
    keywords: ["rédaction livret 2", "méthodologie VAE", "exemple livret 2", "compétences VAE", "référentiel diplôme"],
    content: (
      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
          La rédaction du Livret 2 est l'étape cruciale de votre démarche de Validation des Acquis de l'Expérience. C'est dans ce document que vous allez devoir démontrer, par l'écrit, que vous possédez les compétences requises par le diplôme visé. Cet exercice demande une rigueur d'analyse et une qualité de rédaction exemplaires.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Comprendre les attentes du jury à travers le Livret 2</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Le jury de la VAE n'attend pas de vous un simple récit de votre vie professionnelle. Il cherche à identifier des compétences transférables et théorisées. Chaque situation décrite doit être un prétexte pour illustrer une aptitude précise définie dans le référentiel du diplôme. La <Link href="/articles/structure-livret-1-vae"><span className="text-primary hover:underline cursor-pointer">structure du livret 1 VAE</span></Link> avait déjà posé les bases de votre éligibilité, mais le Livret 2 rentre dans le vif du sujet technique et analytique.
        </p>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Il est impératif d'utiliser un vocabulaire professionnel précis. Ne dites pas "j'ai fait", mais "j'ai mis en œuvre", "j'ai piloté", "j'ai coordonné". L'emploi du "je" est indispensable car c'est votre propre action qui est évaluée, et non celle de votre équipe ou de votre entreprise.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">L'importance du référentiel de compétences</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Avant d'écrire la moindre ligne, vous devez décortiquer le référentiel du diplôme. Chaque bloc de compétences doit trouver un écho dans votre récit. Si le référentiel mentionne la "gestion des conflits", vous devez impérativement présenter une situation où vous avez géré une crise, en expliquant votre méthodologie, les outils utilisés et le résultat obtenu.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">La méthodologie de description des situations</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Pour chaque situation choisie, nous recommandons la méthode STAR (Situation, Tâche, Action, Résultat), adaptée au contexte de la VAE :
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-8 text-secondary">
          <li><strong>Le contexte :</strong> Présentez brièvement l'entreprise, le service et les enjeux de la mission.</li>
          <li><strong>Votre rôle :</strong> Quelles étaient vos responsabilités exactes dans cette situation précise ?</li>
          <li><strong>Les actions :</strong> Décrivez précisément comment vous avez procédé. Quels outils avez-vous mobilisés ? Quelles décisions avez-vous prises ?</li>
          <li><strong>L'analyse :</strong> Pourquoi avez-vous agi ainsi ? Quelles connaissances théoriques avez-vous mobilisées ?</li>
          <li><strong>Le bilan :</strong> Quels ont été les résultats quantitatifs et qualitatifs ? Qu'avez-vous appris ?</li>
        </ul>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Les erreurs classiques à éviter lors de la rédaction</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Beaucoup de candidats tombent dans le piège de la description pure. Ils racontent ce qu'ils font au quotidien sans jamais prendre de hauteur. Or, la VAE demande une <strong>analyse réflexive</strong>. Vous devez montrer que vous comprenez le "pourquoi" de vos actions.
        </p>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Une autre erreur est de vouloir être trop exhaustif au détriment de la qualité. Il vaut mieux sélectionner trois ou quatre situations très riches et parfaitement analysées plutôt que d'en lister dix superficielles. La <Link href="/articles/duree-vae-complete"><span className="text-primary hover:underline cursor-pointer">durée d'une VAE complète</span></Link> dépend souvent de votre capacité à mener ce travail de sélection et de rédaction avec efficacité.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">L'accompagnement : Un gage de réussite</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          La solitude face à la page blanche est le principal ennemi du candidat. Un regard extérieur permet de déceler les compétences que vous exercez de manière "transparente" sans vous en rendre compte. C'est tout l'intérêt de solliciter un expert pour votre rédaction. Pour savoir si vous avez l'<Link href="/articles/experience-suffisante-vae"><span className="text-primary hover:underline cursor-pointer">expérience suffisante pour la VAE</span></Link>, un premier diagnostic est souvent nécessaire.
        </p>

        <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-foreground mb-2">Besoin d'une aide à la rédaction ?</h3>
              <p className="text-sm text-secondary mb-4">
                Nos experts vous aident à transformer votre expérience en un dossier convaincant pour le jury. Bénéficiez d'une méthodologie éprouvée et d'un style rédactionnel académique irréprochable.
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                  Obtenir un devis personnalisé pour mon Livret 2
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-base text-secondary italic">
          Pour en savoir plus sur nos services de rédaction et d'accompagnement, visitez notre <Link href="/"><span className="text-primary hover:underline cursor-pointer">page d'accueil</span></Link>.
        </p>
      </div>
    ),
  },
  "duree-vae-complete": {
    title: "Combien de temps dure une VAE ? Calendrier et étapes clés",
    category: "Guide pratique",
    readTime: "12 min",
    keywords: ["durée VAE", "calendrier VAE", "étapes VAE", "temps rédaction livret 2", "délai diplôme VAE"],
    content: (
      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
          Se lancer dans une Validation des Acquis de l'Expérience est un projet de moyenne à longue durée. En moyenne, il faut compter entre 8 et 12 mois pour mener à bien l'ensemble de la démarche. Comprendre le calendrier est essentiel pour s'organiser et ne pas perdre en motivation.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Les différentes phases du parcours VAE</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Le parcours n'est pas linéaire et comporte plusieurs jalons administratifs et pédagogiques. Chaque étape possède ses propres contraintes de temps.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">1. La phase de recevabilité (Livret 1) : 1 à 2 mois</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Cette première étape consiste à prouver que vous avez bien exercé les activités en lien avec le diplôme pendant au moins un an. La rédaction du Livret 1 est rapide, mais l'instruction par l'organisme certificateur peut prendre plusieurs semaines. La <Link href="/articles/structure-livret-1-vae"><span className="text-primary hover:underline cursor-pointer">structure du livret 1 VAE</span></Link> doit être respectée scrupuleusement pour éviter tout rejet administratif.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">2. La phase de rédaction (Livret 2) : 4 à 8 mois</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          C'est le cœur du travail. Cette phase dépend entièrement de votre disponibilité. Pour un dossier de qualité de 60 à 100 pages, on estime qu'environ 100 à 150 heures de travail personnel sont nécessaires. <Link href="/articles/comment-rediger-livret-2-vae"><span className="text-primary hover:underline cursor-pointer">Rédiger son livret 2 VAE</span></Link> demande de la régularité pour ne pas perdre le fil de son analyse.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Facteurs influençant la durée totale</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Plusieurs éléments peuvent raccourcir ou allonger votre calendrier :
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-8 text-secondary">
          <li><strong>Le niveau du diplôme :</strong> Un Master demandera une analyse plus poussée qu'un CAP.</li>
          <li><strong>Les sessions de jury :</strong> Certains certificateurs n'organisent que deux sessions par an. Si vous ratez la date limite de dépôt, vous repartez pour 6 mois d'attente.</li>
          <li><strong>L'accompagnement :</strong> Un expert vous aide à structurer vos idées plus vite et évite les impasses méthodologiques.</li>
        </ul>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">L'anticipation de la soutenance</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Une fois le dossier déposé, il s'écoule souvent 1 à 3 mois avant la convocation orale. La <Link href="/articles/preparation-soutenance-vae"><span className="text-primary hover:underline cursor-pointer">préparation à la soutenance VAE</span></Link> doit commencer dès le dépôt du livret 2 pour rester imprégné de son contenu.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Peut-on accélérer une VAE ?</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Il est difficile de descendre sous la barre des 6 mois en raison des délais administratifs incompressibles. Cependant, une immersion totale et un soutien rédactionnel professionnel peuvent considérablement fluidifier la phase de production du Livret 2. Pour ceux qui s'interrogent sur le coût d'un tel gain de temps, consultez les infos sur le <Link href="/articles/montant-financement-vae"><span className="text-primary hover:underline cursor-pointer">montant du financement VAE</span></Link> disponible.
        </p>

        <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-foreground mb-2">Optimisez votre calendrier VAE</h3>
              <p className="text-sm text-secondary mb-4">
                Ne perdez plus de temps sur la mise en forme ou les doutes méthodologiques. Nos rédacteurs vous aident à respecter vos échéances et à présenter un dossier parfait dans les meilleurs délais.
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                  Planifier ma VAE avec un expert
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-base text-secondary italic">
          Découvrez l'ensemble de nos services d'accompagnement sur notre <Link href="/"><span className="text-primary hover:underline cursor-pointer">page d'accueil</span></Link>.
        </p>
      </div>
    ),
  },
  "choisir-diplome-vae": {
    title: "Comment choisir le bon diplôme pour sa VAE ? Stratégie et RNCP",
    category: "Conseils",
    readTime: "14 min",
    keywords: ["choisir diplôme VAE", "référentiel RNCP", "équivalence expérience", "niveau diplôme VAE", "stratégie carrière"],
    content: (
      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
          Le choix du diplôme est l'étape la plus stratégique de votre démarche. Un diplôme trop ambitieux risque de mener à une validation partielle, tandis qu'un titre sous-évalué ne valorisera pas pleinement votre expertise. Voici comment trouver le juste équilibre.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Analyser son parcours avec lucidité</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          La première erreur est de choisir un diplôme uniquement sur son intitulé. Il faut impérativement confronter votre quotidien professionnel au référentiel d'activités et de compétences (RAC) du diplôme. Le RNCP (Répertoire National des Certifications Professionnelles) est votre outil de référence.
        </p>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Posez-vous les questions suivantes : Est-ce que je gère des budgets ? Est-ce que j'encadre du personnel ? Quel est mon degré d'autonomie et de responsabilité ? Pour certains, la <Link href="/articles/vae-sans-diplome"><span className="text-primary hover:underline cursor-pointer">VAE sans diplôme préalable</span></Link> est une excellente opportunité de faire un bond hiérarchique significatif.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Niveau de diplôme vs Niveau de poste</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          En France, la nomenclature des niveaux a évolué. Un niveau 6 correspond à une Licence (Bac+3), un niveau 7 à un Master (Bac+5). Si vous occupez un poste de cadre depuis plusieurs années, viser un niveau 7 est cohérent, même si vous n'avez qu'un Bac à l'origine. L'<Link href="/articles/experience-suffisante-vae"><span className="text-primary hover:underline cursor-pointer">expérience suffisante pour la VAE</span></Link> se mesure en qualité de responsabilités plus qu'en nombre d'années.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">La différence entre diplôme d'État et Titre Professionnel</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Il est crucial de comprendre la <Link href="/articles/difference-vae-formation-continue"><span className="text-primary hover:underline cursor-pointer">différence entre VAE et formation continue</span></Link>. Dans le cadre de la VAE, vous pouvez choisir :
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-8 text-secondary">
          <li><strong>Les diplômes de l'Éducation Nationale :</strong> BTS, Licences Pro, Masters (très académiques).</li>
          <li><strong>Les titres professionnels du Ministère du Travail :</strong> Plus axés sur les gestes métiers concrets.</li>
          <li><strong>Les titres certifiés par des écoles privées :</strong> Souvent très reconnus dans des secteurs spécifiques comme le marketing ou le digital.</li>
        </ul>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">L'importance du diagnostic d'éligibilité</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Avant de vous lancer dans la <Link href="/articles/comment-rediger-livret-2-vae"><span className="text-primary hover:underline cursor-pointer">rédaction du livret 2</span></Link>, assurez-vous de la pertinence de votre cible. Un expert en VAE pourra analyser votre CV et vous orienter vers la certification qui a le meilleur taux de réussite au vu de votre profil.
        </p>

        <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-foreground mb-2">Quel diplôme viser ?</h3>
              <p className="text-sm text-secondary mb-4">
                Ne faites pas d'erreur de trajectoire. Nous réalisons pour vous un audit de compétences pour identifier le diplôme le plus porteur pour votre carrière et le plus accessible selon votre expérience.
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                  Demander une étude de faisabilité gratuite
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-base text-secondary italic">
          Explorez nos solutions d'accompagnement global sur la <Link href="/"><span className="text-primary hover:underline cursor-pointer">page d'accueil</span></Link>.
        </p>
      </div>
    ),
  },
  "preparation-soutenance-vae": {
    title: "Réussir sa soutenance orale VAE : Conseils et simulations",
    category: "Méthodologie",
    readTime: "15 min",
    keywords: ["soutenance VAE", "oral VAE", "jury VAE", "présentation VAE", "questions jury"],
    content: (
      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
          La soutenance devant le jury est l'ultime étape de votre parcours VAE. C'est le moment où votre dossier écrit prend vie et où vous devez convaincre les experts de votre légitimité professionnelle. Une préparation minutieuse est la clé pour transformer cet essai en succès.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Le déroulement type de l'entretien</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          L'entretien dure généralement entre 45 minutes et une heure. Il se décompose souvent en deux parties : votre présentation liminaire (10 à 15 minutes) suivie d'un échange sous forme de questions-réponses avec le jury.
        </p>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Votre présentation ne doit pas être un résumé de votre <Link href="/articles/comment-rediger-livret-2-vae"><span className="text-primary hover:underline cursor-pointer">Livret 2</span></Link>. Le jury l'a déjà lu. Vous devez plutôt mettre en perspective votre parcours, expliquer votre démarche et souligner les points forts de votre expertise.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Maîtriser sa posture et son langage</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Vous êtes face à des pairs. Adoptez une posture de professionnel parlant à d'autres professionnels. Évitez d'être dans une position d'élève attendant une note. Utilisez le jargon du métier avec aisance, tout en restant capable de vulgariser certains points si nécessaire.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Anticiper les questions du jury</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Le jury cherchera à vérifier que vous êtes bien l'auteur du dossier et que vous maîtrisez les concepts théoriques sous-jacents à vos actions. Ils pourront vous poser des questions du type :
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-8 text-secondary">
          <li>"Pourquoi avoir choisi cette méthodologie plutôt qu'une autre dans telle situation ?"</li>
          <li>"Comment évaluez-vous l'impact de votre action sur la stratégie de l'entreprise ?"</li>
          <li>"Quelles sont les veilles réglementaires que vous pratiquez régulièrement ?"</li>
        </ul>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Gérer les lacunes éventuelles</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Si une question porte sur une compétence que vous maîtrisez moins, ne mentez pas. Admettez les limites de votre champ d'action actuel tout en expliquant comment vous comptez monter en compétence sur ce point. La lucidité est très appréciée par les jurés. Si vous craignez que votre expérience ne soit pas assez vaste, relisez nos conseils sur l'<Link href="/articles/experience-suffisante-vae"><span className="text-primary hover:underline cursor-pointer">expérience suffisante pour la VAE</span></Link>.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">L'importance des simulations orales</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Rien ne remplace la pratique. S'entraîner à voix haute, chronométrer son introduction et se confronter à des questions déstabilisantes permet de réduire considérablement le stress le jour J. C'est un service que nous proposons systématiquement dans nos forfaits d'accompagnement. La <Link href="/articles/duree-vae-complete"><span className="text-primary hover:underline cursor-pointer">durée de préparation finale</span></Link> est souvent le facteur déterminant de la validation totale.
        </p>

        <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-foreground mb-2">Prêt pour le grand oral ?</h3>
              <p className="text-sm text-secondary mb-4">
                Ne laissez pas le stress gâcher des mois de travail. Nous organisons des jurys blancs avec des experts de votre secteur pour vous mettre en conditions réelles et affiner votre discours.
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                  Réserver ma session de coaching oral
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-base text-secondary italic">
          Retrouvez tous nos conseils pour réussir votre diplôme sur la <Link href="/"><span className="text-primary hover:underline cursor-pointer">page d'accueil</span></Link>.
        </p>
      </div>
    ),
  },
  "structure-livret-1-vae": {
    title: "La structure du Livret 1 VAE : Dossier de recevabilité et pièces jointes",
    category: "Législation",
    readTime: "10 min",
    keywords: ["livret 1 VAE", "recevabilité VAE", "cerfa VAE", "pièces justificatives VAE", "éligibilité VAE"],
    content: (
      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
          Le Livret 1 est la porte d'entrée officielle de votre VAE. Appelé dossier de recevabilité, il permet à l'organisme certificateur de vérifier si votre projet respecte les conditions légales, notamment la durée minimale d'expérience d'un an en rapport avec le diplôme.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Le formulaire Cerfa : Le socle administratif</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Le cœur du Livret 1 est le formulaire Cerfa n°12818. Il doit être complété avec une précision chirurgicale. Une erreur de date ou d'intitulé d'entreprise peut entraîner un rejet administratif et retarder votre <Link href="/articles/duree-vae-complete"><span className="text-primary hover:underline cursor-pointer">calendrier VAE</span></Link>.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Les pièces justificatives indispensables</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Il ne suffit pas de déclarer vos expériences, il faut les prouver. Préparez un dossier solide comprenant :
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-8 text-secondary">
          <li><strong>Certificats de travail :</strong> Indiquant les dates exactes et les postes occupés.</li>
          <li><strong>Bulletins de salaire :</strong> Généralement le premier et le dernier de chaque période significative.</li>
          <li><strong>Attestations de bénévolat :</strong> Si vous valorisez une expérience associative.</li>
          <li><strong>Diplômes antérieurs :</strong> Surtout si vous visez une <Link href="/articles/choisir-diplome-vae"><span className="text-primary hover:underline cursor-pointer">équivalence de niveau</span></Link>.</li>
        </ul>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Rédiger le descriptif des activités</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Même si le Livret 1 est plus court que le <Link href="/articles/comment-rediger-livret-2-vae"><span className="text-primary hover:underline cursor-pointer">Livret 2</span></Link>, il contient une partie descriptive où vous devez résumer vos missions principales. L'enjeu est de montrer immédiatement le lien avec le référentiel du diplôme pour convaincre l'instructeur de votre éligibilité.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Le piège de l'éligibilité</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Attention, être "recevable" ne signifie pas que vous aurez le diplôme. Cela signifie simplement que vous avez le droit de tenter l'aventure. Le vrai défi commence après, lors de la démonstration de vos compétences. Si vous êtes actuellement en recherche d'emploi, sachez qu'il existe un accompagnement <Link href="/articles/vae-pole-emploi-financement"><span className="text-primary hover:underline cursor-pointer">VAE Pôle Emploi</span></Link> pour financer ces étapes.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Quand envoyer son Livret 1 ?</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Dès que votre choix de diplôme est arrêté. Plus vite vous obtenez votre avis de recevabilité, plus vite vous pouvez déclencher vos droits à la formation et commencer le travail de fond.
        </p>

        <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-foreground mb-2">Aide au montage du Livret 1</h3>
              <p className="text-sm text-secondary mb-4">
                Nous vous accompagnons dans la constitution de votre dossier administratif pour garantir sa recevabilité dès le premier envoi. Ne prenez pas de risque avec la bureaucratie.
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                  Confier mon dossier de recevabilité à un expert
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-base text-secondary italic">
          Découvrez notre expertise complète sur la <Link href="/"><span className="text-primary hover:underline cursor-pointer">page d'accueil</span></Link>.
        </p>
      </div>
    ),
  },
  "experience-suffisante-vae": {
    title: "Avez-vous une expérience suffisante pour la VAE ? Critères et calcul",
    category: "Conseils",
    readTime: "11 min",
    keywords: ["expérience VAE", "durée expérience VAE", "qualité expérience VAE", "référentiel compétences", "recevabilité"],
    content: (
      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
          La question de la "quantité" et de la "qualité" de l'expérience est au cœur de la réussite d'une VAE. Si la loi impose un minimum d'un an, la réalité du terrain demande souvent une analyse plus subtile de votre parcours.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">La règle légale : 1 an et 1607 heures</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Depuis la loi Travail de 2016, la durée d'expérience requise a été abaissée à un an. Cette année peut être continue ou discontinue, à temps plein ou à temps partiel. Ce qui compte, c'est que les activités exercées soient en rapport direct avec le <Link href="/articles/choisir-diplome-vae"><span className="text-primary hover:underline cursor-pointer">diplôme visé</span></Link>.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Expérience professionnelle vs Expérience extra-professionnelle</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          La VAE ne se limite pas au salariat. Sont également pris en compte :
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-8 text-secondary">
          <li>Le bénévolat et l'action associative.</li>
          <li>Les responsabilités syndicales.</li>
          <li>Les mandats électoraux locaux.</li>
          <li>Les périodes de formation en milieu professionnel (stages, alternance) sous certaines conditions.</li>
        </ul>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">L'adéquation avec le référentiel : Le vrai test</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Avoir 10 ans d'expérience ne garantit pas une VAE si cette expérience est trop segmentée ou trop éloignée des attentes du diplôme. Le jury évalue votre capacité à couvrir l'ensemble du référentiel. Si vous avez une "zone d'ombre" (une compétence du diplôme que vous n'avez jamais pratiquée), il faudra trouver dans votre parcours une situation connexe qui s'en rapproche.
        </p>
        <p className="text-base text-secondary leading-relaxed mb-6">
          C'est ici que l'analyse pour la <Link href="/articles/comment-rediger-livret-2-vae"><span className="text-primary hover:underline cursor-pointer">rédaction du livret 2</span></Link> devient cruciale. Il faut parfois "aller chercher" des compétences enfouies ou exercées de manière ponctuelle pour compléter le tableau.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Et si mon expérience est insuffisante ?</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Si après analyse il s'avère qu'une brique de compétence manque cruellement, plusieurs options s'offrent à vous :
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-8 text-secondary">
          <li><strong>La validation partielle :</strong> Obtenir le diplôme sauf pour un bloc de compétence, que vous validerez plus tard par une courte formation.</li>
          <li><strong>Le complément d'expérience :</strong> Attendre quelques mois en demandant des missions spécifiques à votre employeur pour combler la lacune.</li>
          <li><strong>La formation continue :</strong> Comprendre la <Link href="/articles/difference-vae-formation-continue"><span className="text-primary hover:underline cursor-pointer">différence entre VAE et formation continue</span></Link> pour choisir le parcours le plus pragmatique.</li>
        </ul>

        <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-foreground mb-2">Diagnostic de parcours gratuit</h3>
              <p className="text-sm text-secondary mb-4">
                Vous avez un doute sur la richesse de votre expérience ? Nos consultants analysent votre CV gratuitement et vous disent si vous êtes prêt pour la VAE ou s'il est préférable d'attendre.
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                  Faire analyser mon expérience par un expert
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-base text-secondary italic">
          Découvrez comment nous valorisons votre parcours sur notre <Link href="/"><span className="text-primary hover:underline cursor-pointer">page d'accueil</span></Link>.
        </p>
      </div>
    ),
  },
  "vae-pole-emploi-financement": {
    title: "VAE et Pôle Emploi (France Travail) : Financements et démarches",
    category: "Législation",
    readTime: "13 min",
    keywords: ["VAE Pôle Emploi", "France Travail VAE", "financement VAE chômage", "pass VAE", "aide VAE demandeur emploi"],
    content: (
      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
          Pour un demandeur d'emploi, la VAE est un levier puissant de retour à l'emploi durable. Elle permet de certifier des compétences acquises et de rassurer les recruteurs. France Travail (ex-Pôle Emploi) dispose de dispositifs spécifiques pour accompagner cette transition.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Le Pass VAE : L'outil de financement principal</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Le Pass VAE est une aide financière destinée à couvrir les frais d'accompagnement. Il permet de prendre en charge la prestation d'un cabinet expert qui vous aidera dans la <Link href="/articles/comment-rediger-livret-2-vae"><span className="text-primary hover:underline cursor-pointer">rédaction de votre dossier</span></Link>.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Quels frais sont pris en charge ?</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          L'enveloppe de financement peut couvrir :
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-8 text-secondary">
          <li>Les frais de recevabilité (étude du Livret 1).</li>
          <li>L'accompagnement méthodologique au Livret 2.</li>
          <li>La préparation à la soutenance orale.</li>
          <li>Les frais de transport et d'hébergement pour le jury dans certains cas.</li>
        </ul>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Pour connaître le <Link href="/articles/montant-financement-vae"><span className="text-primary hover:underline cursor-pointer">montant exact du financement VAE</span></Link> auquel vous avez droit, rapprochez-vous de votre conseiller France Travail avec un devis détaillé.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Maintenir ses allocations pendant la VAE</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Bonne nouvelle : la démarche VAE est compatible avec le maintien de vos allocations chômage (ARE). Comme il ne s'agit pas d'une formation à temps plein mais d'un travail personnel, vous restez disponible pour une recherche d'emploi. La <Link href="/articles/duree-vae-complete"><span className="text-primary hover:underline cursor-pointer">durée de la VAE</span></Link> s'inscrit parfaitement dans le temps d'une recherche d'emploi active.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">La stratégie : Viser un diplôme en tension</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          France Travail favorisera le financement si le diplôme visé correspond à un métier dit "en tension" dans votre région. Il est donc judicieux de bien <Link href="/articles/choisir-diplome-vae"><span className="text-primary hover:underline cursor-pointer">choisir son diplôme VAE</span></Link> en fonction des opportunités locales du marché du travail.
        </p>

        <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-foreground mb-2">Demandeur d'emploi : Zéro reste à charge</h3>
              <p className="text-sm text-secondary mb-4">
                Nous sommes habitués aux procédures France Travail. Nous vous fournissons tous les documents nécessaires (devis dématérialisé sur KAIROS) pour que votre accompagnement soit intégralement financé.
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                  Demander un devis pour France Travail
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-base text-secondary italic">
          Plus d'informations sur nos services dédiés sur la <Link href="/"><span className="text-primary hover:underline cursor-pointer">page d'accueil</span></Link>.
        </p>
      </div>
    ),
  },
  "vae-sans-diplome": {
    title: "Obtenir un Bac+3 ou Bac+5 par VAE sans diplôme préalable",
    category: "Expertise",
    readTime: "16 min",
    keywords: ["VAE sans diplôme", "passerelle VAE", "accès Master sans Licence", "validation acquis professionnels", "promotion sociale"],
    content: (
      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
          L'un des plus grands avantages de la VAE est de briser le plafond de verre académique. Il est tout à fait possible d'obtenir un Master (Bac+5) sans posséder de Licence, si votre expérience professionnelle démontre des compétences de niveau cadre supérieur.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Le principe de la validation des acquis</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          La VAE ne regarde pas d'où vous venez, mais ce que vous savez faire aujourd'hui. Si vous avez gravi les échelons par l'expérience, vos compétences réelles priment sur vos diplômes passés. Un technicien devenu chef de projet peut légitimement viser un diplôme d'ingénieur ou un Master en management.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">VAP 85 vs VAE : Ne pas confondre</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Il existe aussi la VAP 85 (Validation des Acquis Professionnels), qui permet d'entrer directement dans une formation de niveau supérieur sans avoir le diplôme requis pour s'y inscrire. La VAE, elle, donne directement le diplôme. Pour comprendre quelle voie est la plus rapide, consultez notre article sur la <Link href="/articles/duree-vae-complete"><span className="text-primary hover:underline cursor-pointer">durée d'une VAE</span></Link>.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Les défis spécifiques des "autodidactes"</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Le principal défi pour une personne sans diplôme élevé est la maîtrise des codes académiques lors de la <Link href="/articles/comment-rediger-livret-2-vae"><span className="text-primary hover:underline cursor-pointer">rédaction du livret 2</span></Link>. Le jury sera particulièrement attentif à votre capacité de conceptualisation et à l'usage d'un vocabulaire technique précis.
        </p>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Vous devez prouver que vous n'avez pas seulement "l'habitude" de faire, mais que vous avez aussi la "connaissance théorique" de ce que vous faites. C'est l'essence même de la <Link href="/articles/preparation-soutenance-vae"><span className="text-primary hover:underline cursor-pointer">préparation à l'oral VAE</span></Link>.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Comment sécuriser son parcours ?</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Pour réussir ce saut de niveau, un accompagnement expert est presque indispensable. Il permet de combler le fossé entre votre pratique quotidienne et les exigences du référentiel universitaire. Un audit de votre <Link href="/articles/experience-suffisante-vae"><span className="text-primary hover:underline cursor-pointer">expérience suffisante</span></Link> permettra de valider la faisabilité de votre projet ambitieux.
        </p>

        <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-foreground mb-2">Visez haut, nous vous soutenons</h3>
              <p className="text-sm text-secondary mb-4">
                Vous avez le talent, nous avons la plume. Ensemble, faisons reconnaître votre véritable valeur professionnelle par l'obtention d'un diplôme de haut niveau.
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                  Transformer mon expérience en Master ou Licence
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-base text-secondary italic">
          Découvrez nos histoires de réussite sur la <Link href="/"><span className="text-primary hover:underline cursor-pointer">page d'accueil</span></Link>.
        </p>
      </div>
    ),
  },
  "montant-financement-vae": {
    title: "Quel est le montant du financement VAE ? Plafonds et prises en charge",
    category: "Législation",
    readTime: "12 min",
    keywords: ["montant financement VAE", "prix accompagnement VAE", "plafond CPF VAE", "financement OPCO", "coût dossier VAE"],
    content: (
      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
          Le coût d'une VAE peut varier de quelques centaines à plusieurs milliers d'euros selon l'organisme certificateur et le niveau d'accompagnement choisi. Heureusement, de nombreux dispositifs permettent une prise en charge totale.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Le coût de l'accompagnement vs le coût de la certification</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Il faut distinguer deux types de frais :
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-8 text-secondary">
          <li><strong>Les frais de l'organisme certificateur :</strong> Droits d'inscription, frais de jury. Comptez entre 300€ et 1000€.</li>
          <li><strong>Les frais d'accompagnement :</strong> Aide à la <Link href="/articles/comment-rediger-livret-2-vae"><span className="text-primary hover:underline cursor-pointer">rédaction du livret 2</span></Link> et préparation orale. Comptez entre 1500€ et 4000€.</li>
        </ul>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Les plafonds de prise en charge par acteur</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Chaque financeur a ses propres barèmes :
        </p>
        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Le CPF (Compte Personnel de Formation)</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Il n'y a pas de plafond spécifique pour la VAE autre que le solde disponible sur votre compte. Si vous avez 3000€ sur votre CPF, vous pouvez les utiliser intégralement pour votre VAE. C'est souvent le moyen le plus simple pour financer une <Link href="/articles/duree-vae-complete"><span className="text-primary hover:underline cursor-pointer">VAE rapide</span></Link>.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Les OPCO pour les salariés</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Les OPCO financent souvent l'accompagnement sur la base d'un forfait (souvent autour de 2000€ à 3000€). Si le coût dépasse ce forfait, l'employeur peut compléter le financement dans le cadre du plan de développement des compétences. C'est une excellente option pour ceux qui veulent <Link href="/articles/choisir-diplome-vae"><span className="text-primary hover:underline cursor-pointer">choisir un diplôme</span></Link> en accord avec leur entreprise.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">France Travail pour les demandeurs d'emploi</h3>
        <p className="text-base text-secondary leading-relaxed mb-6">
          L'aide peut aller jusqu'à 3000€ via le chèque VAE. Pour en bénéficier, la démarche doit être validée par votre conseiller. Consultez notre guide sur la <Link href="/articles/vae-pole-emploi-financement"><span className="text-primary hover:underline cursor-pointer">VAE Pôle Emploi</span></Link> pour plus de détails.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Le reste à charge est-il fréquent ?</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Avec un bon montage de dossier de financement, le reste à charge est quasi nul pour la majorité de nos clients. Nous vous aidons à optimiser ces financements dès le premier rendez-vous.
        </p>

        <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-foreground mb-2">Simulez votre financement</h3>
              <p className="text-sm text-secondary mb-4">
                Ne vous laissez pas freiner par le prix. Contactez-nous pour une simulation gratuite de vos droits au financement (CPF, OPCO, France Travail).
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                  Vérifier mes droits au financement
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-base text-secondary italic">
          Retrouvez nos tarifs transparents sur la <Link href="/"><span className="text-primary hover:underline cursor-pointer">page d'accueil</span></Link>.
        </p>
      </div>
    ),
  },
  "difference-vae-formation-continue": {
    title: "VAE vs Formation Continue : Quelle voie choisir pour son diplôme ?",
    category: "Conseils",
    readTime: "13 min",
    keywords: ["VAE vs formation", "différence VAE formation", "reprise études adulte", "avantages VAE", "coût formation continue"],
    content: (
      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
          Pour obtenir un nouveau diplôme à l'âge adulte, deux voies s'opposent souvent : retourner sur les bancs de l'école (formation continue) ou faire valider son expérience (VAE). Voici un comparatif pour vous aider à trancher.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">La VAE : La reconnaissance de l'existant</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          La VAE part du principe que vous savez déjà. Vous n'apprenez rien de nouveau, vous apprenez à <strong>démontrer</strong> ce que vous savez. C'est un travail d'introspection et de rédaction. La <Link href="/articles/duree-vae-complete"><span className="text-primary hover:underline cursor-pointer">durée de la VAE</span></Link> est généralement plus courte qu'une formation classique.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">La formation continue : L'acquisition de nouveaux savoirs</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          La formation continue est idéale si vous souhaitez vous reconvertir totalement ou si vous sentez que vos bases théoriques sont trop fragiles. Elle demande une disponibilité importante pour suivre les cours.
        </p>

        <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Tableau comparatif express</h3>
        <div className="overflow-x-auto mb-8">
          <table className="min-w-full border-collapse border border-border/40">
            <thead>
              <tr className="bg-muted/50">
                <th className="border border-border/40 p-3 text-left">Critère</th>
                <th className="border border-border/40 p-3 text-left">VAE</th>
                <th className="border border-border/40 p-3 text-left">Formation Continue</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border/40 p-3 font-semibold">Temps</td>
                <td className="border border-border/40 p-3">Environ 100-150h de travail perso</td>
                <td className="border border-border/40 p-3">De 300h à 1200h de cours</td>
              </tr>
              <tr>
                <td className="border border-border/40 p-3 font-semibold">Objectif</td>
                <td className="border border-border/40 p-3">Certifier des acquis</td>
                <td className="border border-border/40 p-3">Apprendre un nouveau métier</td>
              </tr>
              <tr>
                <td className="border border-border/40 p-3 font-semibold">Coût</td>
                <td className="border border-border/40 p-3">2000€ à 5000€</td>
                <td className="border border-border/40 p-3">5000€ à 15000€</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Peut-on mixer les deux ?</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          Absolument. C'est ce qu'on appelle la VAE hybride. Vous faites valider une partie de votre diplôme par la VAE, et vous suivez quelques modules de formation pour les compétences qui vous manquent. Pour savoir si votre parcours permet une validation totale, vérifiez si vous avez l'<Link href="/articles/experience-suffisante-vae"><span className="text-primary hover:underline cursor-pointer">expérience suffisante</span></Link>.
        </p>

        <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Le critère de la rédaction</h2>
        <p className="text-base text-secondary leading-relaxed mb-6">
          La VAE repose à 90% sur votre capacité à produire un dossier écrit de haute qualité. Si l'écriture est un frein pour vous, la formation continue avec ses examens classiques peut sembler plus rassurante. Cependant, sachez qu'un <Link href="/articles/comment-rediger-livret-2-vae"><span className="text-primary hover:underline cursor-pointer">accompagnement à la rédaction</span></Link> peut lever ce blocage définitivement.
        </p>

        <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-foreground mb-2">Hésitation entre VAE et Formation ?</h3>
              <p className="text-sm text-secondary mb-4">
                Nos conseillers font le point avec vous sur votre situation professionnelle et vos objectifs pour vous orienter vers la solution la plus rentable en temps et en argent.
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                  Demander un conseil d'orientation gratuit
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-base text-secondary italic">
          Découvrez comment nous aidons les professionnels à franchir un cap sur notre <Link href="/"><span className="text-primary hover:underline cursor-pointer">page d'accueil</span></Link>.
        </p>
      </div>
    ),
  },
};
