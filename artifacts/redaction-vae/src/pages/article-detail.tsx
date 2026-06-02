import React from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Tag, BookOpen, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";

const articleData: Record<string, {
  title: string;
  category: string;
  readTime: string;
  content: React.ReactNode;
  keywords: string[];
}> = {
  "redaction-livret-2": {
    title: "Rédaction du Livret 2 VAE : Le guide complet pour obtenir votre diplôme",
    category: "Guide pratique",
    readTime: "12 min",
    keywords: ["rédaction livret 2", "livret 2 VAE", "structure livret 2", "compétences VAE", "jury VAE", "rédacteur VAE"],
    content: (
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
      </div>
    ),
  },
  "accompagnement-vae": {
    title: "Accompagnement VAE : Pourquoi faire appel à un rédacteur professionnel ?",
    category: "Expertise",
    readTime: "10 min",
    keywords: ["accompagnement VAE", "rédacteur VAE", "aide VAE", "cabinet VAE", "expert VAE", "coaching VAE"],
    content: (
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
      </div>
    ),
  },
  "validation-acquis-experience": {
    title: "Validation des Acquis de l'Expérience : Droit, processus et financements",
    category: "Législation",
    readTime: "15 min",
    keywords: ["validation acquis expérience", "droit VAE", "financement VAE", "CPF VAE", "OPCO VAE", "loi VAE 2002"],
    content: (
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
      </div>
    ),
  },
};

export default function ArticleDetail() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";
  const article = articleData[slug];

  if (!article) {
    return (
      <Layout>
        <div className="container mx-auto px-4 md:px-6 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Article introuvable</h1>
          <p className="text-secondary mb-6">Cet article n'existe pas ou a été déplacé.</p>
          <Link href="/articles">
            <span className="text-primary font-semibold hover:underline cursor-pointer">Retour aux articles</span>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      title={`${article.title} — Rédaction VAE`}
      description={`${article.title} Guide expert par un cabinet de rédaction VAE.`}
    >
      <article className="pt-12 pb-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
          >
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-primary transition-colors">Articles</Link>
            <span>/</span>
            <span className="text-foreground">{article.title}</span>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-semibold">
                <Tag className="w-3 h-3" />
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {article.readTime}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">
              {article.title}
            </h1>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-border/30">
                <img src="/expert-photo.jpg" alt="Expert" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Expert Rédaction VAE</p>
                <p className="text-xs text-muted-foreground">Cabinet RédactionVAE</p>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {article.content}
          </motion.div>

          {/* Keywords */}
          <div className="mt-12 pt-8 border-t border-border/40">
            <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Mots-clés</h3>
            <div className="flex flex-wrap gap-2">
              {article.keywords.map((kw) => (
                <span key={kw} className="text-xs text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-md">
                  {kw}
                </span>
              ))}
            </div>
          </div>

          {/* Internal links */}
          <div className="mt-12 pt-8 border-t border-border/40">
            <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">Articles connexes</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(articleData)
                .filter(([k]) => k !== slug)
                .slice(0, 2)
                .map(([k, a]) => (
                  <Link key={k} href={`/articles/${k}`}>
                    <div className="p-4 bg-white border border-border/40 rounded-xl hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer">
                      <p className="text-sm font-semibold text-foreground mb-1">{a.title}</p>
                      <p className="text-xs text-muted-foreground">{a.readTime} • {a.category}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>

          {/* External ecosystem links */}
          <div className="mt-8 bg-white border border-border/40 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">
              Notre écosystème de rédaction
            </h3>
            <div className="space-y-3">
              <a href="https://redacteurmemoire.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm hover:text-primary transition-colors">
                <BookOpen className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                <div>
                  <span className="font-semibold">Rédacteur Mémoire</span>
                  <span className="text-muted-foreground"> — Mémoires académiques et universitaires de haut niveau</span>
                </div>
              </a>
              <a href="https://redactiontfeinfirmier.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm hover:text-primary transition-colors">
                <BookOpen className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                <div>
                  <span className="font-semibold">Rédaction TFE Infirmier</span>
                  <span className="text-muted-foreground"> — TFE et mémoires paramédicaux</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}
