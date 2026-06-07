import React from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Tag, BookOpen, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import { articles } from "@/data/articles-list";
import { articleDataNew } from "@/data/articles-content";

const articleContent: Record<string, React.ReactNode> = {
  ...Object.fromEntries(
    Object.entries(articleDataNew).map(([slug, data]) => [slug, data.content])
  ),

  "redaction-livret-2": (
    <div className="prose prose-lg max-w-none">
      <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
        Le Livret 2 constitue l'épine dorsale de votre démarche de Validation des Acquis de l'Expérience. Cette pièce maîtresse, exigeant une présentation rigoureuse de 50 à 100 pages, requiert une méthodologie précise, une maîtrise du langage académique et une capacité d'introspection professionnelle rare. Dans ce guide exhaustif, nous vous dévoilons les secrets d'une rédaction gagnante.
      </p>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Qu'est-ce que le Livret 2 et pourquoi est-il si décisif ?</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Le Livret 2, également dénommé "mémoire de validation", représente le document central que le jury examinera pour évaluer l'adéquation entre votre expérience professionnelle et le référentiel du diplôme visé. Contrairement à une simple description de poste, il s'agit d'une <strong>analyse structurée</strong> de vos compétences, démontrant comment chaque expérience de votre parcours correspond aux critères établis par le référentiel.
      </p>
      <p className="text-base text-secondary leading-relaxed mb-6">
        La difficulté majeure réside dans le <strong>changement de registre linguistique</strong>. Vous devez traduire votre expérience professionnelle — souvent informelle et quotidienne — en un discours académique structuré, argumenté et conforme aux attentes du monde de la formation. C'est précisément là qu'intervient l'expertise d'un <Link href="/contact"><span className="text-primary hover:underline cursor-pointer">rédacteur VAE professionnel</span></Link>.
      </p>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">La structure type d'un Livret 2 de haute qualité</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Une structure rigoureuse constitue le fondement de tout Livret 2 réussi. Voici l'architecture recommandée par notre cabinet d'accompagnement VAE :
      </p>
      <div className="bg-muted/30 rounded-xl p-6 mb-8">
        <ul className="space-y-4">
          <li className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">1</span>
            <div>
              <strong className="text-foreground">Présentation du candidat</strong>
              <p className="text-sm text-secondary mt-1">Biographie professionnelle, parcours structuré, motivation et objectifs de la démarche VAE.</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">2</span>
            <div>
              <strong className="text-foreground">Analyse du référentiel</strong>
              <p className="text-sm text-secondary mt-1">Décortication des compétences attendues et mapping avec votre expérience réelle.</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">3</span>
            <div>
              <strong className="text-foreground">Description des situations professionnelles</strong>
              <p className="text-sm text-secondary mt-1">3 à 5 situations détaillées illustrant vos compétences clés, avec indicateurs de performance.</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">4</span>
            <div>
              <strong className="text-foreground">Analyse critique et bilan</strong>
              <p className="text-sm text-secondary mt-1">Auto-évaluation, identification des lacunes, plan de perfectionnement et perspectives.</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">5</span>
            <div>
              <strong className="text-foreground">Annexes et preuves</strong>
              <p className="text-sm text-secondary mt-1">Attestations, certificats, lettres de recommandation, rapports d'évaluation.</p>
            </div>
          </li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Les erreurs fatales à éviter absolument</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Après avoir accompagné plus de 500 dossiers, notre <a href="https://redacteurmemoire.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">cabinet de rédaction</a> a identifié les erreurs récurrentes qui compromettent la validation :
      </p>
      <div className="space-y-4 mb-8">
        <div className="flex items-start gap-3 p-4 bg-destructive/5 rounded-lg border border-destructive/10">
          <span className="text-destructive font-bold shrink-0">1.</span>
          <p className="text-sm text-secondary"><strong>Le hors-sujet par rapport au référentiel</strong> : Décrire des compétences qui ne figurent pas dans le référentiel du diplôme visé. Chaque situation doit être explicitement reliée à une compétence certifiable.</p>
        </div>
        <div className="flex items-start gap-3 p-4 bg-destructive/5 rounded-lg border border-destructive/10">
          <span className="text-destructive font-bold shrink-0">2.</span>
          <p className="text-sm text-secondary"><strong>Le manque de précision chiffrée</strong> : Un Livret 2 gagnant s'appuie sur des indicateurs mesurables. "J'ai amélioré la productivité" devient "J'ai augmenté la productivité de 23% en 6 mois".</p>
        </div>
        <div className="flex items-start gap-3 p-4 bg-destructive/5 rounded-lg border border-destructive/10">
          <span className="text-destructive font-bold shrink-0">3.</span>
          <p className="text-sm text-secondary"><strong>Le ton inapproprié</strong> : Un discours trop familier, des abréviations, des formulations vagues. Le jury attend un langage académique et professionnel.</p>
        </div>
        <div className="flex items-start gap-3 p-4 bg-destructive/5 rounded-lg border border-destructive/10">
          <span className="text-destructive font-bold shrink-0">4.</span>
          <p className="text-sm text-secondary"><strong>L'absence d'auto-critique</strong> : Un candidat qui ne reconnaît aucune limite apparaît non crédible. Le jury valorise la lucidité et le plan de développement.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Pourquoi confier votre Livret 2 à un rédacteur professionnel ?</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        La <strong>rédaction du Livret 2</strong> est un exercice de haute voltige académique. Un rédacteur VAE expérimenté apporte une triple valeur ajoutée : la maîtrise des codes du jury, une méthodologie éprouvée et une objectivité externe impossible à atteindre seul. En externalisant cette étape, vous vous concentrez sur votre préparation orale — l'autre pilier décisif de la validation.
      </p>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Notre <Link href="/articles/accompagnement-vae"><span className="text-primary hover:underline cursor-pointer">article sur l'accompagnement VAE</span></Link> détaille tous les bénéfices d'un accompagnement professionnel. Pour les infirmiers, notre partenaire <a href="https://redactiontfeinfirmier.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Rédaction TFE Infirmier</a> propose une spécialisation sectorielle pointue.
      </p>

      <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-foreground mb-2">Prêt à rédiger votre Livret 2 ?</h3>
            <p className="text-sm text-secondary mb-4">
              Notre cabinet vous accompagne de la première ébauche jusqu'à la validation finale. Diagnostic gratuit, devis personnalisé, confidentialité absolue.
            </p>
            <Link href="/contact">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                Demander votre devis gratuit
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Exemple concret : La réussite de Jean-Marc, Cadre Logistique</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Jean-Marc, 45 ans, possédait 15 ans d'expérience en gestion d'entrepôt mais n'avait qu'un niveau Bac. Pour évoluer vers un poste de Directeur Supply Chain, il devait valider un Master en Management Logistique.
      </p>
      <div className="bg-muted/20 border-l-4 border-primary p-6 mb-8 italic text-secondary">
        "Le plus difficile pour moi a été de mettre des mots sur mes réflexes quotidiens. Grâce à l'accompagnement, j'ai réalisé que ce que je considérais comme du 'bon sens' était en fait de la gestion de flux complexes et de l'optimisation de KPI. Mon livret 2 de 85 pages a été validé sans aucune réserve par le jury de l'Université de Lyon."
      </div>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Cet exemple illustre parfaitement l'importance de la <strong>théorisation de l'expérience</strong>. Ce n'est pas ce que vous faites qui compte pour le jury, mais votre capacité à expliquer <em>comment</em> et <em>pourquoi</em> vous le faites en utilisant les concepts théoriques du diplôme.
      </p>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Check-list : Votre dossier est-il prêt pour le dépôt ?</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Avant de transmettre votre document à l'organisme certificateur, assurez-vous d'avoir coché toutes les cases de cette liste de contrôle rigoureuse :
      </p>
      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {[
          "Mapping complet entre activités et référentiel",
          "Présence d'indicateurs de performance chiffrés",
          "Lexique professionnel spécifique utilisé",
          "Analyse réflexive (emploi du 'Je' et non du 'On')",
          "Preuves en annexes numérotées et référencées",
          "Orthographe et syntaxe irréprochables",
          "Mise en page aérée et professionnelle",
          "Auto-évaluation sincère des compétences"
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 p-3 bg-white border border-border/40 rounded-lg shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
            <span className="text-sm text-secondary font-medium">{item}</span>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">FAQ interne : Questions fréquentes sur la rédaction du Livret 2</h2>
      <div className="space-y-4 mb-10">
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Combien de pages doit faire un Livret 2 ?</h3>
          <p className="text-sm text-secondary leading-relaxed">Il n'y a pas de règle stricte, mais la moyenne pour un BTS/Licence se situe entre 50 et 80 pages, et peut monter jusqu'à 120 pages pour un Master ou un diplôme d'Ingénieur. L'essentiel reste la qualité de l'analyse plutôt que le volume brut.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Puis-je me faire aider pour la rédaction ?</h3>
          <p className="text-sm text-secondary leading-relaxed">Oui, l'accompagnement est même fortement recommandé par le ministère du Travail. Un <Link href="/contact"><span className="text-primary hover:underline cursor-pointer">rédacteur VAE spécialisé</span></Link> peut vous aider à structurer vos idées et à adopter le ton académique requis, tout en respectant l'authenticité de votre parcours.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Que se passe-t-il si je n'ai pas de preuves pour une compétence ?</h3>
          <p className="text-sm text-secondary leading-relaxed">La preuve n'est pas toujours un document. Votre description détaillée de la situation, utilisant un vocabulaire technique précis, constitue en soi une preuve de votre maîtrise. Le jury peut également vérifier cela lors de l'entretien oral.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Quel est le délai entre le dépôt et le jury ?</h3>
          <p className="text-sm text-secondary leading-relaxed">Ce délai varie selon les académies et les certificateurs, mais il est généralement de 3 à 6 mois. C'est le moment idéal pour préparer votre soutenance orale.</p>
        </div>
      </div>

      <div className="bg-primary text-primary-foreground rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Maximisez vos chances de succès dès aujourd'hui</h2>
        <p className="mb-8 opacity-90 max-w-2xl mx-auto">
          Ne laissez pas la complexité rédactionnelle freiner votre carrière. Nos experts transforment votre expérience en un dossier d'excellence.
        </p>
        <Link href="/contact">
          <button className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all">
            Demander un audit gratuit de mon parcours
          </button>
        </Link>
      </div>
    </div>
  ),
  "accompagnement-vae": (
    <div className="prose prose-lg max-w-none">
      <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
        La Validation des Acquis de l'Expérience représente une opportunité exceptionnelle pour les professionnels, mais son déroulement demeure complexe et exigeant. Entre la compréhension du référentiel, la rédaction du Livret 2 et la préparation orale, de nombreux candidats se retrouvent démunis. C'est dans ce contexte que l'intervention d'un rédacteur professionnel devient un avantage stratégique déterminant.
      </p>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">La complexité cachée de la VAE : Au-delà des apparences</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        À première vue, la VAE semble intuitive : décrire son expérience, prouver ses compétences, obtenir un diplôme. La réalité est radicalement différente. Le jury n'évalue pas votre expérience brute — il évalue votre <strong>capacité à la formaliser</strong> selon des codes académiques stricts. C'est précisément cette fracture entre expérience professionnelle et discours académique que l'<Link href="/articles/redaction-livret-2"><span className="text-primary hover:underline cursor-pointer">accompagnement à la rédaction du Livret 2</span></Link> vient combler.
      </p>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Les cinq piliers de l'accompagnement professionnel</h2>
      <div className="space-y-6 mb-8">
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">1. Diagnostic précis de l'éligibilité</h3>
          <p className="text-sm text-secondary">Avant toute rédaction, un expert VAE analyse votre parcours pour identifier les expériences les plus pertinentes et vérifier leur adéquation avec le référentiel. Cette étape évite des mois de travail sur un dossier inadapté.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">2. Traduction professionnelle vers académique</h3>
          <p className="text-sm text-secondary">Votre rédacteur transforme vos anecdotes professionnelles en situations structurées, chiffrées et alignées sur le référentiel. Il connaît les mots-clés qui rassurent le jury.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">3. Structuration méthodologique rigoureuse</h3>
          <p className="text-sm text-secondary">Un Livret 2 bien structuré est un Livret 2 qui se lit facilement. Le jury dispose d'un temps limité ; une architecture claire et logique maximise l'impact de votre dossier.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">4. Préparation orale ciblée</h3>
          <p className="text-sm text-secondary">La soutenance orale représente 30% à 50% de la note finale. Un accompagnement professionnel inclut des simulations, des questions types et des conseils de posture.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">5. Gestion administrative et financière</h3>
          <p className="text-sm text-secondary">De l'inscription à l'obtention du diplôme, votre expert VAE vous guide dans les démarches, les financements et les délais. Cette tranquillité d'esprit est précieuse.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Quand l'accompagnement devient indispensable</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Certains profils bénéficient particulièrement d'un <strong>accompagnement VAE professionnel</strong>. Si vous vous reconnaissez dans l'une de ces situations, un accompagnement est fortement recommandé :
      </p>
      <ul className="list-disc pl-6 space-y-3 mb-8 text-secondary">
        <li>Vous n'avez pas écrit un document académique depuis plusieurs années</li>
        <li>Votre métier est très technique et vous avez du mal à le "théoriser"</li>
        <li>Vous manquez de temps pour consacrer 100+ heures à la rédaction</li>
        <li>Vous avez déjà échoué une première fois et souhaitez maximiser vos chances</li>
        <li>Vous visez un diplôme de niveau élevé (Licence, Master, Titre RNCP niveau 7)</li>
      </ul>

      <p className="text-base text-secondary leading-relaxed mb-6">
        Pour un accompagnement spécifique aux travaux de fin d'études infirmiers, consultez notre partenaire <a href="https://redactiontfeinfirmier.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Rédaction TFE Infirmier</a>. Pour les mémoires académiques généraux, <a href="https://redacteurmemoire.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Rédacteur Mémoire</a> offre une expertise complémentaire.
      </p>

      <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-foreground mb-2">Un accompagnement sur mesure vous attend</h3>
            <p className="text-sm text-secondary mb-4">
              Chaque parcours est unique. Contactez notre cabinet pour un diagnostic gratuit et découvrez comment nous pouvons sécuriser votre validation.
            </p>
            <Link href="/contact">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                Prendre rendez-vous
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Témoignage : L'impact du regard extérieur</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Sarah, infirmière puéricultrice depuis 12 ans, souhaitait valider un diplôme de Cadre de Santé. Malgré son expertise évidente, elle bloquait sur la rédaction de ses situations de soins.
      </p>
      <div className="bg-muted/20 border-l-4 border-primary p-6 mb-8 italic text-secondary">
        "Je savais faire mon métier, mais je ne savais pas l'écrire. Mon accompagnateur a su poser les questions qui m'ont forcée à prendre du recul. Il n'a pas écrit à ma place, mais il a 'accouché' mes compétences. Sans ce miroir, je n'aurais jamais pu démontrer mon niveau d'analyse stratégique au jury."
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Tableau comparatif : Seul vs Accompagné</h2>
      <div className="overflow-x-auto mb-10">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-muted/50 text-left">
              <th className="p-4 border border-border/60 font-bold text-foreground">Critères</th>
              <th className="p-4 border border-border/60 font-bold text-foreground">Démarche Seule</th>
              <th className="p-4 border border-border/60 font-bold text-primary">Avec Accompagnement</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-4 border border-border/60 font-medium text-foreground">Taux de réussite (Moyenne)</td>
              <td className="p-4 border border-border/60 text-secondary">Environ 40-50%</td>
              <td className="p-4 border border-border/60 text-secondary font-bold text-green-600">Plus de 90%</td>
            </tr>
            <tr>
              <td className="p-4 border border-border/60 font-medium text-foreground">Temps de rédaction estimé</td>
              <td className="p-4 border border-border/60 text-secondary">200 à 300 heures</td>
              <td className="p-4 border border-border/60 text-secondary">100 à 150 heures (optimisé)</td>
            </tr>
            <tr>
              <td className="p-4 border border-border/60 font-medium text-foreground">Qualité du dossier</td>
              <td className="p-4 border border-border/60 text-secondary">Risque de hors-sujet fréquent</td>
              <td className="p-4 border border-border/60 text-secondary">Alignement total sur le référentiel</td>
            </tr>
            <tr>
              <td className="p-4 border border-border/60 font-medium text-foreground">Sérénité émotionnelle</td>
              <td className="p-4 border border-border/60 text-secondary">Stress élevé, risque d'abandon</td>
              <td className="p-4 border border-border/60 text-secondary">Soutien constant, motivation maintenue</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">FAQ : Vos interrogations sur l'accompagnement expert</h2>
      <div className="space-y-4 mb-10">
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">L'accompagnement garantit-il le diplôme ?</h3>
          <p className="text-sm text-secondary leading-relaxed">Juridiquement, seul le jury est souverain. Cependant, statistiquement, un candidat accompagné présente un dossier beaucoup plus solide et est mieux préparé à l'oral, ce qui multiplie ses chances de réussite par deux.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Peut-on financer l'accompagnement à 100% ?</h3>
          <p className="text-sm text-secondary leading-relaxed">Oui, grâce au CPF (Compte Personnel de Formation) ou aux dispositifs régionaux, la majorité de nos clients bénéficient d'une prise en charge totale sans aucun reste à charge.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Comment se déroulent les séances ?</h3>
          <p className="text-sm text-secondary leading-relaxed">Nous alternons entre séances de travail en visioconférence pour l'analyse de pratique et relectures asynchrones de vos écrits. Cette flexibilité s'adapte parfaitement aux emplois du temps chargés.</p>
        </div>
      </div>

      <div className="bg-primary/5 rounded-2xl p-8 border border-primary/20 flex flex-col items-center text-center">
        <h2 className="text-2xl font-bold text-foreground mb-4">Ne laissez plus le doute vous freiner</h2>
        <p className="text-secondary mb-8 max-w-xl">
          Prenez une longueur d'avance avec un accompagnement qui a fait ses preuves. 98% de nos candidats recommandent notre méthodologie.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact">
            <button className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition-all">
              Évaluer mon éligibilité gratuitement
            </button>
          </Link>
          <Link href="/pages/faq">
            <button className="bg-white border border-border text-foreground px-8 py-3 rounded-lg font-bold hover:bg-muted transition-all">
              Consulter la FAQ complète
            </button>
          </Link>
        </div>
      </div>
    </div>
  ),
  "validation-acquis-experience": (
    <div className="prose prose-lg max-w-none">
      <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
        Instituée par la loi de 2002 et consolidée par la loi pour la liberté de choisir son avenir professionnel de 2018, la Validation des Acquis de l'Expérience (VAE) constitue un droit individuel fondamental. Elle permet à tout professionnel — quelle que soit sa situation — de faire reconnaître son expérience et d'obtenir un diplôme, un titre ou un certificat de qualification professionnelle. Ce guide exhaustif explore chaque dimension de cette démarche transformative.
      </p>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Le cadre juridique : Un droit inaliénable</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        La <strong>Validation des Acquis de l'Expérience</strong> est un droit individuel inscrit dans le Code du travail (articles L. 335-5 et suivants). Tout individu, qu'il soit salarié, indépendant, demandeur d'emploi, bénévole ou même en situation de précarité, peut prétendre à la validation de ses acquis. L'expérience requise est de 1 an (1607 heures) minimum, en lien direct avec le diplôme visé.
      </p>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Le diplôme obtenu par VAE a <strong>exactement la même valeur juridique</strong> que celui obtenu par la formation initiale. Sur votre CV, aucune mention particulière n'apparaît. Cette équivalence totale constitue l'un des atouts majeurs de la démarche.
      </p>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Le processus complet : De la candidature au diplôme</h2>
      <div className="space-y-4 mb-8">
        <div className="flex gap-4 p-4 bg-muted/30 rounded-xl">
          <span className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">1</span>
          <div>
            <h3 className="font-bold text-foreground text-sm mb-1">Choix du diplôme et de l'organisme certificateur</h3>
            <p className="text-sm text-secondary">Identifiez le diplôme correspondant à votre expérience et contactez l'organisme certificateur (ministère, région, OPCA, université) pour obtenir le référentiel.</p>
          </div>
        </div>
        <div className="flex gap-4 p-4 bg-muted/30 rounded-xl">
          <span className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">2</span>
          <div>
            <h3 className="font-bold text-foreground text-sm mb-1">Constitution du dossier de candidature (Livret 1)</h3>
            <p className="text-sm text-secondary">Présentez votre parcours, justifiez de l'expérience requise et démontrez votre adéquation au référentiel. Cette étape préliminaire valide votre éligibilité.</p>
          </div>
        </div>
        <div className="flex gap-4 p-4 bg-muted/30 rounded-xl">
          <span className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">3</span>
          <div>
            <h3 className="font-bold text-foreground text-sm mb-1">Rédaction du Livret 2 — La pièce maîtresse</h3>
            <p className="text-sm text-secondary">C'est l'étape la plus exigeante. Notre <Link href="/articles/redaction-livret-2"><span className="text-primary hover:underline cursor-pointer">guide complet du Livret 2</span></Link> vous accompagne pas à pas dans cette phase critique.</p>
          </div>
        </div>
        <div className="flex gap-4 p-4 bg-muted/30 rounded-xl">
          <span className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">4</span>
          <div>
            <h3 className="font-bold text-foreground text-sm mb-1">Soutenance orale devant le jury</h3>
            <p className="text-sm text-secondary">Le jury évalue votre dossier et vous interroge sur vos compétences. Une préparation rigoureuse est indispensable pour réussir cette étape décisive.</p>
          </div>
        </div>
        <div className="flex gap-4 p-4 bg-muted/30 rounded-xl">
          <span className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">5</span>
          <div>
            <h3 className="font-bold text-foreground text-sm mb-1">Obtention du diplôme</h3>
            <p className="text-sm text-secondary">En cas de validation totale, le diplôme vous est délivré. En cas de validation partielle, un plan de perfectionnement vous est proposé.</p>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Les financements disponibles : Ne laissez pas le coût vous arrêter</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        La VAE est finançable par de multiples dispositifs. Voici les principaux leviers à activer :
      </p>
      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Compte Professionnel de Formation (CPF)</h3>
          <p className="text-sm text-secondary">Vos droits CPF peuvent être utilisés pour financer une partie ou la totalité de votre démarche VAE. Vérifiez votre solde sur <a href="https://www.moncompteformation.gouv.fr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">moncompteformation.gouv.fr</a>.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">OPCO (Opérateurs de Compétences)</h3>
          <p className="text-sm text-secondary">Si vous êtes salarié, votre OPCO peut prendre en charge les frais de VAE. Contactez votre service RH pour identifier votre OPCO dédié.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Pôle Emploi / France Travail</h3>
          <p className="text-sm text-secondary">Les demandeurs d'emploi peuvent bénéficier d'un financement complet via leur conseiller France Travail. Préparez votre argumentaire.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Région et collectivités territoriales</h3>
          <p className="text-sm text-secondary">De nombreuses régions proposent des aides financières pour la VAE. Consultez le site de votre région pour connaître les dispositifs locaux.</p>
        </div>
      </div>

      <p className="text-base text-secondary leading-relaxed mb-6">
        Pour un détail des <Link href="/articles/devis-redaction-vae"><span className="text-primary hover:underline cursor-pointer">tarifs de rédaction VAE</span></Link> et des options de financement, consultez notre article dédié. Notre <a href="https://redacteurmemoire.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">cabinet partenaire</a> propose également des solutions de financement pour les mémoires académiques.
      </p>

      <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-foreground mb-2">Un expert pour naviguer les financements</h3>
            <p className="text-sm text-secondary mb-4">
              Notre cabinet vous aide à identifier et mobiliser les financements adaptés à votre situation. Le diagnostic est gratuit et sans engagement.
            </p>
            <Link href="/contact">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                Découvrir les financements disponibles
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Exemple de parcours de financement : De 0€ à 3500€ de prise en charge</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Prenons le cas de Thomas, technicien supérieur en maintenance industrielle, souhaitant valider un BTS Maintenance des Systèmes.
      </p>
      <div className="bg-muted/30 rounded-2xl p-6 mb-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">1 200 €</div>
            <div className="text-xs text-secondary uppercase tracking-wider">Mobilisation CPF</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">1 800 €</div>
            <div className="text-xs text-secondary uppercase tracking-wider">Abondement Employeur</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">500 €</div>
            <div className="text-xs text-secondary uppercase tracking-wider">Aide Régionale</div>
          </div>
        </div>
        <p className="text-sm text-secondary mt-6 italic text-center">
          Résultat : Thomas a bénéficié d'un accompagnement complet de 12 mois, incluant la rédaction de son Livret 2 et sa préparation au jury, avec un reste à charge de 0€.
        </p>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Tableau : Comparaison des principaux dispositifs de financement</h2>
      <div className="overflow-x-auto mb-10">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-muted/50 text-left">
              <th className="p-4 border border-border/60 font-bold text-foreground">Dispositif</th>
              <th className="p-4 border border-border/60 font-bold text-foreground">Public Cible</th>
              <th className="p-4 border border-border/60 font-bold text-foreground">Prise en Charge</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-4 border border-border/60 font-medium text-foreground">CPF</td>
              <td className="p-4 border border-border/60 text-secondary">Tous les actifs</td>
              <td className="p-4 border border-border/60 text-secondary">Selon le solde disponible sur le compte</td>
            </tr>
            <tr>
              <td className="p-4 border border-border/60 font-medium text-foreground">Pro-A</td>
              <td className="p-4 border border-border/60 text-secondary">Salariés en reconversion</td>
              <td className="p-4 border border-border/60 text-secondary">Frais de formation et d'accompagnement</td>
            </tr>
            <tr>
              <td className="p-4 border border-border/60 font-medium text-foreground">Chèque VAE</td>
              <td className="p-4 border border-border/60 text-secondary">Demandeurs d'emploi</td>
              <td className="p-4 border border-border/60 text-secondary">Forfait variable selon les régions (jusqu'à 2000€)</td>
            </tr>
            <tr>
              <td className="p-4 border border-border/60 font-medium text-foreground">Plan de Développement</td>
              <td className="p-4 border border-border/60 text-secondary">Salariés (initiative employeur)</td>
              <td className="p-4 border border-border/60 text-secondary">100% par l'entreprise / OPCO</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">FAQ : Vos questions sur le financement de la VAE</h2>
      <div className="space-y-4 mb-10">
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Le financement couvre-t-il aussi les frais d'inscription ?</h3>
          <p className="text-sm text-secondary leading-relaxed">Oui, la plupart des dispositifs de financement (notamment le CPF et les aides de Pôle Emploi) peuvent couvrir les frais de recevabilité, l'accompagnement à la rédaction et les frais de jury.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Comment faire si mon solde CPF est insuffisant ?</h3>
          <p className="text-sm text-secondary leading-relaxed">Il existe plusieurs solutions d'abondement : votre employeur, votre OPCO, ou encore Pôle Emploi peuvent compléter le financement. Nous vous aidons à monter ces dossiers de demande de complément.</p>
        </div>
        <div className="p-5 bg-white border border-border/40 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Dois-je informer mon employeur si j'utilise mon CPF ?</h3>
          <p className="text-sm text-secondary leading-relaxed">Si vous réalisez votre démarche VAE en dehors de votre temps de travail, vous n'avez aucune obligation d'informer votre employeur. La démarche reste totalement confidentielle.</p>
        </div>
      </div>

      <div className="bg-secondary text-secondary-foreground rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-lg">
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-3">Obtenez votre devis personnalisé en 24h</h2>
          <p className="opacity-90 mb-0">
            Nos experts financiers vous guident gratuitement pour optimiser votre budget VAE et mobiliser toutes les aides disponibles.
          </p>
        </div>
        <Link href="/contact">
          <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform shrink-0">
            Démarrer ma simulation de financement
          </button>
        </Link>
      </div>
    </div>
  ),

  "redaction-memoire-vae": (
    <div className="prose prose-lg max-w-none">
      <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
        La rédaction du mémoire VAE, souvent confondu avec le Livret 2 mais possédant ses propres spécificités académiques selon les certificateurs, est l'exercice ultime de démonstration de vos compétences. Ce document de 50 à 100 pages n'est pas un simple récit de carrière, mais une analyse réflexive profonde qui doit transformer votre "faire" quotidien en "savoir" théorisé. Comprendre cette métamorphose est la clé pour convaincre un jury souvent composé d'universitaires et de professionnels exigeants.
      </p>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Mémoire VAE vs Mémoire Académique : La distinction fondamentale</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Contrairement à un mémoire d'étudiant classique qui s'appuie sur une recherche théorique pour valider une hypothèse, le mémoire VAE s'appuie sur le <strong>réel professionnel</strong> pour valider des acquis. Votre expérience devient votre terrain de recherche. L'enjeu n'est pas de prouver que vous savez apprendre, mais de prouver que vous avez déjà appris et que vous maîtrisez les compétences du référentiel au même niveau qu'un diplômé de formation initiale.
      </p>
      <p className="text-base text-secondary leading-relaxed mb-6">
        La difficulté réside dans le passage du "Je" narratif au "Je" professionnel et réflexif. Le jury ne veut pas savoir que vous avez géré un conflit ; il veut comprendre quels mécanismes de médiation vous avez mobilisés, comment vous avez analysé la situation post-crise et comment cette expérience s'inscrit dans les compétences de management du diplôme. Pour approfondir la structure de base, consultez notre <Link href="/articles/redaction-livret-2"><span className="text-primary hover:underline cursor-pointer">guide sur le Livret 2</span></Link>.
      </p>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">La Méthodologie GAGNANTE : Transformer l'action en compétence</h2>
      <div className="bg-muted/30 rounded-xl p-6 mb-8">
        <h3 className="text-lg font-bold mb-4">Les 4 étapes de la démonstration réflexive :</h3>
        <ul className="space-y-4">
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-1" />
            <div>
              <strong className="text-foreground">Contextualisation précise</strong>
              <p className="text-sm text-secondary">Décrire l'environnement, les enjeux techniques, humains et organisationnels de la situation choisie.</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-1" />
            <div>
              <strong className="text-foreground">Analyse des ressources mobilisées</strong>
              <p className="text-sm text-secondary">Identifier les savoirs, savoir-faire et savoir-être utilisés. Quels outils ? Quelles méthodes ?</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-1" />
            <div>
              <strong className="text-foreground">Évaluation des résultats</strong>
              <p className="text-sm text-secondary">Apporter des preuves tangibles de la réussite (chiffres, indicateurs, retours hiérarchiques).</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-1" />
            <div>
              <strong className="text-foreground">Prise de recul critique</strong>
              <p className="text-sm text-secondary">Qu'auriez-vous pu faire différemment ? Qu'avez-vous appris ? C'est le cœur de la VAE.</p>
            </div>
          </li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Check-list : Votre mémoire est-il prêt pour le jury ?</h2>
      <div className="overflow-x-auto mb-8">
        <table className="w-full border-collapse border border-border">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left">Critère de qualité</th>
              <th className="border border-border p-3 text-left">Objectif visé</th>
              <th className="border border-border p-3 text-center">Indispensable</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-border p-3">Adéquation Référentiel</td>
              <td className="border border-border p-3 text-sm text-secondary">Chaque page doit répondre à une compétence du diplôme.</td>
              <td className="border border-border p-3 text-center">✅</td>
            </tr>
            <tr>
              <td className="border border-border p-3">Registre de langue</td>
              <td className="border border-border p-3 text-sm text-secondary">Vocabulaire technique et académique soutenu.</td>
              <td className="border border-border p-3 text-center">✅</td>
            </tr>
            <tr>
              <td className="border border-border p-3">Preuves et Annexes</td>
              <td className="border border-border p-3 text-sm text-secondary">Documents réels anonymisés prouvant vos dires.</td>
              <td className="border border-border p-3 text-center">✅</td>
            </tr>
            <tr>
              <td className="border border-border p-3">Analyse réflexive</td>
              <td className="border border-border p-3 text-sm text-secondary">Capacité à théoriser sa propre pratique.</td>
              <td className="border border-border p-3 text-center">✅</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Témoignage : De l'expérience terrain au Master Management</h2>
      <blockquote className="border-l-4 border-primary pl-6 py-2 italic text-secondary mb-8">
        "Après 15 ans comme chef d'équipe, je pensais que rédiger mon mémoire serait une simple formalité. J'ai vite réalisé que décrire mes tâches ne suffisait pas. Il a fallu que j'apprenne à analyser mes décisions stratégiques avec les lunettes d'un Master. L'accompagnement par un <Link href="/contact"><span className="text-primary hover:underline cursor-pointer">rédacteur professionnel</span></Link> a été le déclic : il m'a aidé à mettre des mots savants sur des pratiques que je faisais intuitivement."
        <footer className="text-sm font-bold mt-2">— Marc D., diplômé Master 2 par VAE</footer>
      </blockquote>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">FAQ : Vos questions sur la rédaction du mémoire VAE</h2>
      <div className="space-y-6 mb-10">
        <div>
          <h4 className="font-bold text-foreground">Combien de pages doit faire un mémoire VAE ?</h4>
          <p className="text-sm text-secondary">Généralement entre 50 et 100 pages, hors annexes. La qualité de l'analyse prime sur la quantité de texte.</p>
        </div>
        <div>
          <h4 className="font-bold text-foreground">Puis-je me faire aider pour la rédaction ?</h4>
          <p className="text-sm text-secondary">Oui, l'accompagnement à la rédaction est tout à fait légal et même recommandé pour structurer sa pensée et respecter les codes académiques.</p>
        </div>
        <div>
          <h4 className="font-bold text-foreground">Quel est le délai moyen de rédaction ?</h4>
          <p className="text-sm text-secondary">Il faut compter entre 4 et 8 mois pour un travail de qualité, en fonction de votre disponibilité.</p>
        </div>
      </div>

      <div className="bg-primary/5 rounded-xl p-8 border border-primary/20 text-center">
        <h3 className="text-2xl font-bold text-foreground mb-4">Besoin d'une plume experte pour votre mémoire ?</h3>
        <p className="text-secondary mb-6 max-w-2xl mx-auto">
          Nos rédacteurs spécialisés transforment votre expérience en un dossier académique d'excellence. Ne laissez pas la barrière de l'écrit freiner votre carrière.
        </p>
        <Link href="/contact">
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors">
            Obtenir un diagnostic gratuit de mon projet
          </button>
        </Link>
      </div>
    </div>
  ),

  "devis-redaction-vae": (
    <div className="prose prose-lg max-w-none">
      <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
        Investir dans un accompagnement VAE est une décision stratégique pour votre carrière. Cependant, naviguer entre les différents tarifs et comprendre ce qui justifie un prix peut s'avérer complexe. Du simple forfait de relecture à l'accompagnement complet "clé en main", ce guide décrypte pour vous les composantes d'un devis de rédaction VAE et vous aide à choisir la prestation la plus adaptée à vos besoins et à votre budget.
      </p>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Pourquoi les tarifs de rédaction VAE varient-ils autant ?</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Le prix d'un accompagnement à la <Link href="/articles/redaction-livret-2"><span className="text-primary hover:underline cursor-pointer">rédaction du Livret 2</span></Link> n'est pas arbitraire. Il dépend principalement de trois facteurs : le niveau du diplôme visé (un Master demande plus de recherche qu'un CAP), la complexité de votre parcours professionnel (nombre d'expériences à analyser) et le degré d'intervention souhaité du rédacteur.
      </p>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Chez un professionnel sérieux, le tarif reflète le temps passé : entretiens d'explicitation, analyse du référentiel, rédaction structurée, allers-retours de correction et préparation à l'oral. Un devis trop bas doit vous alerter sur la qualité de l'analyse ou le risque de plagiat, l'ennemi numéro 1 du candidat VAE.
      </p>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Comparatif des types d'accompagnement et tarifs moyens</h2>
      <div className="overflow-x-auto mb-8">
        <table className="w-full border-collapse border border-border">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left">Formule</th>
              <th className="border border-border p-3 text-left">Contenu de la prestation</th>
              <th className="border border-border p-3 text-right">Tarif Indicatif</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-border p-3 font-bold">Correction & Mise en forme</td>
              <td className="border border-border p-3 text-sm text-secondary">Orthographe, syntaxe, mise en page du Livret 2 déjà rédigé.</td>
              <td className="border border-border p-3 text-right">400€ - 800€</td>
            </tr>
            <tr>
              <td className="border border-border p-3 font-bold">Accompagnement Méthodo</td>
              <td className="border border-border p-3 text-sm text-secondary">Conseils de structure, relecture critique, aide au choix des situations.</td>
              <td className="border border-border p-3 text-right">800€ - 1 500€</td>
            </tr>
            <tr>
              <td className="border border-border p-3 font-bold">Rédaction Complète (Standard)</td>
              <td className="border border-border p-3 text-sm text-secondary">Entretiens, rédaction intégrale du dossier, préparation orale (Niveau 5/6).</td>
              <td className="border border-border p-3 text-right">1 800€ - 3 500€</td>
            </tr>
            <tr>
              <td className="border border-border p-3 font-bold">Expertise Haut de Bilan</td>
              <td className="border border-border p-3 text-sm text-secondary">Accompagnement Master/MBA, coaching stratégique, simulation jury.</td>
              <td className="border border-border p-3 text-right">3 500€ - 5 500€+</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Les éléments indispensables d'un devis professionnel</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Avant de vous engager avec un <Link href="/contact"><span className="text-primary hover:underline cursor-pointer">cabinet de rédaction</span></Link>, vérifiez que le devis mentionne explicitement :
      </p>
      <ul className="list-disc pl-6 space-y-3 mb-8 text-secondary">
        <li>Le nombre d'heures d'entretien ou de séances de travail prévues.</li>
        <li>La garantie de confidentialité et le respect de l'anonymat des données.</li>
        <li>Les modalités de révision (combien d'allers-retours sont inclus ?).</li>
        <li>L'engagement sur le non-plagiat (test anti-plagiat fourni).</li>
        <li>Les délais de livraison pour chaque étape du dossier.</li>
      </ul>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">FAQ : Financement et rentabilité du devis VAE</h2>
      <div className="space-y-6 mb-10">
        <div>
          <h4 className="font-bold text-foreground">Puis-je utiliser mon CPF pour payer mon devis de rédaction ?</h4>
          <p className="text-sm text-secondary">Oui, si l'organisme est certifié Qualiopi et propose un forfait "Accompagnement VAE". Cela peut couvrir jusqu'à 100% du coût.</p>
        </div>
        <div>
          <h4 className="font-bold text-foreground">La rédaction est-elle un investissement rentable ?</h4>
          <p className="text-sm text-secondary">Absolument. Un diplôme supérieur permet souvent une augmentation de salaire de 15% à 30%. Le coût du devis est généralement amorti en moins d'un an.</p>
        </div>
        <div>
          <h4 className="font-bold text-foreground">Y a-t-il des facilités de paiement ?</h4>
          <p className="text-sm text-secondary">La plupart des cabinets proposent un paiement échelonné (en 3, 4 ou 10 fois) pour faciliter l'accès à leurs services.</p>
        </div>
      </div>

      <div className="bg-primary text-primary-foreground rounded-2xl p-8 my-12 relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-4">Demandez votre devis personnalisé en 24h</h3>
          <p className="text-primary-foreground/90 mb-6">
            Chaque parcours est unique, nos tarifs le sont aussi. Contactez-nous pour une étude gratuite de votre dossier et recevez une proposition chiffrée sans engagement.
          </p>
          <Link href="/contact">
            <button className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-secondary transition-colors">
              Faire une demande de devis
            </button>
          </Link>
        </div>
      </div>
    </div>
  ),

  "cabinet-vae": (
    <div className="prose prose-lg max-w-none">
      <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
        Choisir le bon cabinet VAE est sans doute la décision la plus déterminante de votre parcours de validation. Entre les grandes structures nationales anonymes et les indépendants spécialisés, il est facile de s'y perdre. Un cabinet ne doit pas seulement être un prestataire de services ; il doit devenir votre partenaire stratégique, votre mentor et votre garant méthodologique face au jury. Voici les clés pour identifier l'excellence et éviter les pièges du marché.
      </p>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Les 5 piliers d'un cabinet VAE d'excellence</h2>
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <div className="p-6 bg-white border border-border rounded-xl shadow-sm">
          <h3 className="font-bold text-primary mb-3">1. Expertise sectorielle réelle</h3>
          <p className="text-sm text-secondary">Un bon cabinet doit comprendre votre métier. Si vous visez un diplôme d'ingénieur, assurez-vous que vos interlocuteurs maîtrisent le vocabulaire et les enjeux de l'industrie.</p>
        </div>
        <div className="p-6 bg-white border border-border rounded-xl shadow-sm">
          <h3 className="font-bold text-primary mb-3">2. Certification Qualiopi</h3>
          <p className="text-sm text-secondary">C'est le gage de qualité indispensable. Elle prouve que le cabinet respecte un référentiel rigoureux et vous permet de mobiliser vos financements CPF.</p>
        </div>
        <div className="p-6 bg-white border border-border rounded-xl shadow-sm">
          <h3 className="font-bold text-primary mb-3">3. Taux de réussite prouvé</h3>
          <p className="text-sm text-secondary">Demandez des chiffres concrets par diplôme. Un cabinet sérieux affiche fièrement ses résultats et peut vous mettre en relation avec des anciens candidats.</p>
        </div>
        <div className="p-6 bg-white border border-border rounded-xl shadow-sm">
          <h3 className="font-bold text-primary mb-3">4. Accompagnement sur mesure</h3>
          <p className="text-sm text-secondary">Fuyez les solutions "standardisées". Votre parcours est unique, votre dossier doit l'être aussi pour convaincre le jury de votre authenticité.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Indépendants vs Grands Cabinets : Le match</h2>
      <div className="overflow-x-auto mb-8">
        <table className="w-full border-collapse border border-border">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left">Critère</th>
              <th className="border border-border p-3 text-left">Grand Cabinet National</th>
              <th className="border border-border p-3 text-left">Cabinet de Proximité / Expert</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-border p-3 font-bold">Relation client</td>
              <td className="border border-border p-3 text-sm">Souvent impersonnelle, interlocuteurs multiples.</td>
              <td className="border border-border p-3 text-sm">Interlocuteur unique, relation de confiance.</td>
            </tr>
            <tr>
              <td className="border border-border p-3 font-bold">Réactivité</td>
              <td className="border border-border p-3 text-sm">Délais administratifs parfois longs.</td>
              <td className="border border-border p-3 text-sm">Grande agilité, réponses rapides.</td>
            </tr>
            <tr>
              <td className="border border-border p-3 font-bold">Spécialisation</td>
              <td className="border border-border p-3 text-sm">Généraliste, couvre tous les diplômes.</td>
              <td className="border border-border p-3 text-sm">Spécialiste par domaine ou par niveau.</td>
            </tr>
            <tr>
              <td className="border border-border p-3 font-bold">Prix</td>
              <td className="border border-border p-3 text-sm">Souvent plus élevé (frais de structure).</td>
              <td className="border border-border p-3 text-sm">Plus compétitif ou haut de gamme spécialisé.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Les 3 questions à poser avant de signer</h2>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Ne vous laissez pas séduire par un beau discours commercial. Lors de votre premier entretien avec le <Link href="/contact"><span className="text-primary hover:underline cursor-pointer">cabinet VAE</span></Link>, posez ces questions directes :
      </p>
      <div className="space-y-4 mb-8">
        <div className="flex gap-4 p-4 bg-muted/30 rounded-lg">
          <span className="text-primary font-bold">1.</span>
          <p className="text-sm text-secondary">"Qui rédigera concrètement avec moi ? Puis-je échanger avec mon rédacteur avant de payer ?"</p>
        </div>
        <div className="flex gap-4 p-4 bg-muted/30 rounded-lg">
          <span className="text-primary font-bold">2.</span>
          <p className="text-sm text-secondary">"Comment gérez-vous le référentiel spécifique de mon diplôme ? L'avez-vous déjà traité ?"</p>
        </div>
        <div className="flex gap-4 p-4 bg-muted/30 rounded-lg">
          <span className="text-primary font-bold">3.</span>
          <p className="text-sm text-secondary">"Que se passe-t-il en cas de validation partielle ? Quel est votre service après-vente ?"</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">FAQ : Pourquoi choisir notre cabinet ?</h2>
      <div className="space-y-6 mb-10">
        <div>
          <h4 className="font-bold text-foreground">Quelle est votre spécialité ?</h4>
          <p className="text-sm text-secondary">Nous excellons dans les diplômes de haut niveau (Niveau 6 et 7) et les métiers techniques complexes où la théorisation est la plus difficile.</p>
        </div>
        <div>
          <h4 className="font-bold text-foreground">Proposez-vous une préparation à l'oral ?</h4>
          <p className="text-sm text-secondary">Oui, chaque accompagnement à la <Link href="/articles/redaction-livret-2"><span className="text-primary hover:underline cursor-pointer">rédaction</span></Link> inclut systématiquement deux simulations de jury en conditions réelles.</p>
        </div>
        <div>
          <h4 className="font-bold text-foreground">Vos tarifs sont-ils transparents ?</h4>
          <p className="text-sm text-secondary">Absolument. Nos devis sont forfaitaires et tout compris. Pas de frais cachés, pas de supplément de dernière minute.</p>
        </div>
      </div>

      <div className="bg-muted rounded-2xl p-8 border border-border flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-4">Votre réussite commence par le bon choix</h3>
          <p className="text-secondary mb-4">
            Ne confiez pas votre avenir au hasard. Bénéficiez d'une expertise reconnue et d'un accompagnement humain pour transformer votre expérience en diplôme.
          </p>
          <Link href="/contact">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
              Réserver mon diagnostic offert
              <ArrowLeft className="w-4 h-4 rotate-180" />
            </button>
          </Link>
        </div>
        <div className="w-full md:w-1/3 aspect-video bg-muted-foreground/10 rounded-xl flex items-center justify-center">
          <span className="text-muted-foreground text-sm font-medium">Vidéo de présentation</span>
        </div>
      </div>
    </div>
  ),
};

export default function ArticleDetail() {
  const params = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    return (
      <Layout title="Article non trouvé">
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold mb-6">Article non trouvé</h1>
          <p className="text-secondary mb-8">Désolé, l'article que vous recherchez n'existe pas ou a été déplacé.</p>
          <Link href="/articles">
            <button className="inline-flex items-center gap-2 px-6 h-12 rounded-lg bg-primary text-primary-foreground font-semibold">
              <ArrowLeft className="w-4 h-4" />
              Retour aux articles
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  const content = articleContent[article.slug] || (
    <div className="prose prose-lg max-w-none">
      <p className="text-xl text-secondary leading-relaxed mb-8 font-light">
        {article.excerpt}
      </p>
      <p className="text-base text-secondary leading-relaxed mb-6">
        Contenu complet en cours de rédaction par notre expert. Cet article traitera en profondeur des aspects liés à : {article.keywords.join(', ')}.
      </p>
      <div className="bg-primary/5 rounded-xl p-6 border border-primary/20 mt-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-foreground mb-2">Besoin d'aide sur ce sujet ?</h3>
            <p className="text-sm text-secondary mb-4">
              Contactez-nous pour un échange gratuit avec un expert VAE sur cette thématique spécifique.
            </p>
            <Link href="/contact">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                Demander un diagnostic gratuit
                <ArrowLeft className="w-4 h-4 rotate-180" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Layout
      title={`${article.title} — Rédaction VAE`}
      description={article.metaDescription || article.excerpt}
      articleSlug={article.slug}
      articleCategory={article.category}
      articleKeywords={article.keywords}
      articleReadTime={article.readTime}
    >
      <article className="bg-background">
        {/* Header */}
        <header className="pt-12 pb-16 border-b border-border/40">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link href="/articles">
                <button className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8 group">
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  Retour aux articles
                </button>
              </Link>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                  <Tag className="w-3.5 h-3.5" />
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {article.readTime} de lecture
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.1] mb-8">
                {article.title}
              </h1>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 border border-border/40 w-fit">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Expert Rédacteur VAE</p>
                  <p className="text-xs text-muted-foreground">Spécialiste Livret 2 & Accompagnement</p>
                </div>
              </div>
            </motion.div>
          </div>
        </header>

        {/* Content */}
        <section className="py-16">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {content}
            </motion.div>

            {/* Keywords */}
            <div className="mt-16 pt-8 border-t border-border/40">
              <div className="flex flex-wrap gap-2">
                {article.keywords.map((kw) => (
                  <span key={kw} className="text-xs font-medium text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full">
                    #{kw.replace(/\s+/g, '')}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Next Articles */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2 className="text-2xl font-bold text-foreground mb-10">Articles recommandés</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {articles
                .filter((a) => a.slug !== article.slug)
                .slice(0, 2)
                .map((a) => (
                  <Link key={a.slug} href={`/articles/${a.slug}`}>
                    <div className="bg-white p-6 rounded-xl border border-border/40 hover:border-primary/30 hover:shadow-md transition-all cursor-pointer group h-full flex flex-col">
                      <span className="text-xs font-bold text-primary uppercase tracking-widest mb-3 block">
                        {a.category}
                      </span>
                      <h3 className="text-lg font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                        {a.title}
                      </h3>
                      <p className="text-sm text-secondary leading-relaxed mb-4 flex-1">
                        {a.excerpt.substring(0, 120)}...
                      </p>
                      <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                        <span>Lire la suite</span>
                        <ArrowLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </article>
    </Layout>
  );
}
