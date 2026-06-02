import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { BookOpen, ArrowRight, Tag, Clock, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";

const articles = [
  {
    slug: "redaction-livret-2",
    title: "Rédaction du Livret 2 VAE : Le guide complet pour obtenir votre diplôme",
    excerpt: "Le Livret 2 constitue le pilier central de votre démarche VAE. Cette pièce maîtresse, exigeant une présentation rigoureuse de 50 à 100 pages, requiert une méthodologie précise et une maîtrise du langage académique. Découvrez comment structurer vos compétences, valider vos acquis auprès du jury et maximiser vos chances de validation avec notre approche éprouvée.",
    readTime: "12 min",
    category: "Guide pratique",
    keywords: ["rédaction livret 2", "livret 2 VAE", "structure livret 2", "compétences VAE", "jury VAE"],
  },
  {
    slug: "accompagnement-vae",
    title: "Accompagnement VAE : Pourquoi faire appel à un rédacteur professionnel ?",
    excerpt: "La Validation des Acquis de l'Expérience représente une opportunité exceptionnelle, mais son déroulement demeure complexe. Un rédacteur spécialisé vous apporte une expertise pointue, une structure rigoureuse et une tranquillité d'esprit indispensable. Plongez dans les bénéfices concrets d'un accompagnement professionnel pour sécuriser votre obtention.",
    readTime: "10 min",
    category: "Expertise",
    keywords: ["accompagnement VAE", "rédacteur VAE", "aide VAE", "cabinet VAE", "expert VAE"],
  },
  {
    slug: "validation-acquis-experience",
    title: "Validation des Acquis de l'Expérience : Droit, processus et financements",
    excerpt: "Instituée par la loi de 2002, la VAE constitue un droit individuel fondamental permettant à tout professionnel de faire reconnaître son expérience. De l'éligibilité aux financements disponibles (CPF, OPCO, Pôle Emploi), explorez chaque facetette de cette démarche transformative qui a déjà permis à des millions de Français d'accéder à un diplôme.",
    readTime: "15 min",
    category: "Législation",
    keywords: ["validation acquis expérience", "droit VAE", "financement VAE", "CPF VAE", "OPCO VAE"],
  },
  {
    slug: "redaction-memoire-vae",
    title: "Rédaction de mémoire VAE : Méthodologie et secrets d'une présentation gagnante",
    excerpt: "Le mémoire VAE diffère fondamentalement d'un mémoire académique classique. Il s'agit d'une introspection professionnelle structurée, où chaque expérience doit être traduite en compétences certifiables. Maîtrisez les codes du jury, les attendus du référentiel et les techniques de rédaction qui font la différence entre un dossier moyen et un dossier exceptionnel.",
    readTime: "14 min",
    category: "Méthodologie",
    keywords: ["rédaction mémoire VAE", "mémoire VAE", "référentiel VAE", "compétences certifiables", "présentation jury"],
  },
  {
    slug: "devis-redaction-vae",
    title: "Devis rédaction VAE : Comprendre les tarifs et choisir votre prestataire",
    excerpt: "Les tarifs de rédaction VAE varient considérablement selon le niveau du diplôme, la complexité du dossier et l'expérience du rédacteur. De 800 à 5 000 euros, décryptons les critères de tarification, les options de financement et les pièges à éviter pour sélectionner un prestataire compétent et transparent.",
    readTime: "8 min",
    category: "Conseils",
    keywords: ["devis rédaction VAE", "prix rédaction VAE", "tarif rédacteur VAE", "coût VAE", "financement VAE"],
  },
  {
    slug: "cabinet-vae",
    title: "Choisir un cabinet VAE : Critères essentiels et questions à poser",
    excerpt: "Le choix de votre cabinet d'accompagnement VAE conditionne directement la qualité de votre dossier et vos chances de validation. Découvrez les indicateurs de confiance, les certifications à vérifier, les garanties à exiger et les questions déterminantes à poser avant de signer un contrat avec un prestataire.",
    readTime: "9 min",
    category: "Conseils",
    keywords: ["cabinet VAE", "choisir cabinet VAE", "prestataire VAE", "garantie VAE", "expert VAE"],
  },
];

export default function Articles() {
  return (
    <Layout
      title="Articles VAE — Guides et ressources par un expert rédacteur"
      description="Articles d'expert sur la rédaction VAE, le Livret 2, l'accompagnement et les financements. Guides pratiques et conseils pour réussir votre Validation des Acquis de l'Expérience."
    >
      {/* Hero */}
      <section className="pt-12 pb-10 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
              <BookOpen className="w-4 h-4" />
              <span>Ressources d'expert</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              Articles et guides VAE
            </h1>
            <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Des articles approfondis, rédigés par un expert, pour vous guider dans chaque étape de votre Validation des Acquis de l'Expérience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="pb-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {articles.map((article, i) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Link href={`/articles/${article.slug}`}>
                  <Card className="bg-white border border-border/40 hover:border-primary/30 hover:shadow-md transition-all duration-300 h-full cursor-pointer rounded-xl">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-semibold">
                          <Tag className="w-3 h-3" />
                          {article.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {article.readTime}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-3 leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-sm text-secondary leading-relaxed mb-4 flex-1">
                        {article.excerpt}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {article.keywords.slice(0, 3).map((kw) => (
                          <span key={kw} className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-md">
                            {kw}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-primary mt-auto">
                        <span>Lire l'article</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO CTA Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
            <Search className="w-4 h-4" />
            <span>Besoin d'aide personnalisée ?</span>
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Chaque article est une porte ouverte vers votre diplôme
          </h2>
          <p className="text-base text-secondary mb-8 leading-relaxed">
            Ces ressources sont conçues pour vous éclairer, mais rien ne remplace un accompagnement sur mesure. Contactez-nous pour un diagnostic gratuit et personnalisé.
          </p>
          <Link href="/contact">
            <button className="inline-flex items-center gap-2 px-8 h-12 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
              Demander un diagnostic gratuit
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-white border border-border/40 rounded-xl p-6">
            <h3 className="font-semibold text-sm text-muted-foreground mb-4 uppercase tracking-wider">
              Nos écosystèmes de rédaction académique
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <a href="https://redacteurmemoire.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 rounded-lg hover:bg-muted/30 transition-colors">
                <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></span>
                <div>
                  <p className="font-semibold text-foreground text-sm">Rédacteur Mémoire</p>
                  <p className="text-sm text-muted-foreground">Mémoires de Master, thèses de doctorat, rapports de recherche de haut niveau</p>
                </div>
              </a>
              <a href="https://redactiontfeinfirmier.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 rounded-lg hover:bg-muted/30 transition-colors">
                <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></span>
                <div>
                  <p className="font-semibold text-foreground text-sm">Rédaction TFE Infirmier</p>
                  <p className="text-sm text-muted-foreground">Travaux de fin d'études infirmiers, mémoires de fin de formation paramédicale</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
