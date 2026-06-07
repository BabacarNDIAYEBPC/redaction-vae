import React from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, CheckCircle2, Building2, GraduationCap, Users } from "lucide-react";
import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";

interface CityContent {
  name: string;
  title: string;
  description: string;
  localOrganisms: string[];
  intro: string;
  specificities: string;
}

const citiesData: Record<string, CityContent> = {
  paris: {
    name: "Paris",
    title: "Accompagnement VAE à Paris : Obtenez votre diplôme avec un expert francilien",
    description: "Besoin d'aide pour votre Livret 2 à Paris ou en Île-de-France ? Notre cabinet vous accompagne pour transformer votre expérience parisienne en diplôme d'État.",
    intro: "Au cœur du dynamisme économique de l'Île-de-France, la VAE représente un levier majeur de mobilité professionnelle. À Paris, les opportunités sont vastes mais la compétition est exigeante. Faire valider vos acquis dans la capitale nécessite une rigueur académique exemplaire.",
    localOrganisms: ["Le dispositif VAE de la Région Île-de-France", "Les Points Relais Conseil (PRC) de Paris", "L'Académie de Paris (GIP-FCIP)", "Les universités parisiennes (Sorbonne, Panthéon-Assas)"],
    specificities: "Le marché de l'emploi francilien valorise particulièrement les titres RNCP de haut niveau. Que vous travailliez dans le tertiaire à La Défense ou dans le secteur public au cœur de Paris, nous adaptons votre Livret 2 aux attentes des jurys franciliens, réputés pour leur exigence.",
  },
  lyon: {
    name: "Lyon",
    title: "Rédaction VAE à Lyon : Votre réussite avec un accompagnement local en Rhône-Alpes",
    description: "Professionnels lyonnais, sécurisez votre Validation des Acquis de l'Expérience. Un expert dédié vous aide à rédiger votre Livret 2 pour les diplômes de la région Auvergne-Rhône-Alpes.",
    intro: "Deuxième pôle économique de France, Lyon et sa métropole offrent un terrain fertile pour la VAE. Dans une région marquée par une forte culture industrielle et technologique, la reconnaissance de vos compétences est un atout stratégique pour votre carrière en région lyonnaise.",
    localOrganisms: ["Le portail VAE Auvergne-Rhône-Alpes", "Le PRC de la Métropole de Lyon", "L'Académie de Lyon", "Les pôles de compétitivité lyonnais (Biopôle, Axelera)"],
    specificities: "Avec des pôles d'excellence en santé, industrie et numérique, Lyon demande une spécialisation fine dans la description de vos missions. Nous maîtrisons les référentiels spécifiques aux secteurs porteurs de la région Auvergne-Rhône-Alpes.",
  },
  marseille: {
    name: "Marseille",
    title: "VAE à Marseille : Accompagnement expert pour les professionnels de la région PACA",
    description: "Réussissez votre VAE à Marseille. Notre service de rédaction de Livret 2 vous aide à valoriser votre expérience professionnelle auprès des organismes certificateurs de Provence-Alpes-Côte d'Azur.",
    intro: "Marseille, porte de la Méditerranée, possède un tissu économique riche et diversifié. De la logistique portuaire aux services numériques, la VAE est l'outil idéal pour les Marseillais souhaitant donner un nouvel élan à leur parcours professionnel sans passer par la case formation.",
    localOrganisms: ["La Cité des Métiers de Marseille", "L'Académie d'Aix-Marseille", "Le réseau PRC Provence-Alpes-Côte d'Azur", "Aix-Marseille Université (AMU)"],
    specificities: "Le dynamisme de la région marseillaise se reflète dans ses exigences de certification. Que vous visiez un diplôme dans le domaine maritime, médical ou social, nous traduisons votre savoir-faire local en compétences académiques universelles.",
  },
  toulouse: {
    name: "Toulouse",
    title: "Accompagnement VAE à Toulouse : Valorisez votre expérience en Occitanie",
    description: "Expert en rédaction VAE à Toulouse. Obtenez votre diplôme par la validation de vos acquis avec un accompagnement sur mesure adapté au marché de l'emploi toulousain.",
    intro: "Capitale européenne de l'aéronautique et du spatial, Toulouse est une ville d'innovation. Dans la ville rose, la VAE permet de transformer vos années de pratique — souvent hautement techniques — en une reconnaissance officielle indispensable pour progresser dans les grandes entreprises d'Occitanie.",
    localOrganisms: ["La Région Occitanie / Pyrénées-Méditerranée", "L'Académie de Toulouse", "Le PRC de la Haute-Garonne", "Université de Toulouse (Jean Jaurès, Capitole)"],
    specificities: "L'écosystème toulousain valorise énormément l'expertise technique et l'ingénierie. Nous aidons les techniciens et cadres de la région à théoriser leur pratique professionnelle pour répondre aux critères précis des référentiels de haut niveau.",
  },
};

const internalArticles = [
  {
    slug: "redaction-livret-2",
    title: "Rédaction du Livret 2",
    description: "Découvrez notre guide complet pour structurer et rédiger votre dossier de validation.",
  },
  {
    slug: "accompagnement-vae",
    title: "Accompagnement Professionnel",
    description: "Pourquoi faire appel à un expert pour sécuriser votre parcours VAE ?",
  },
  {
    slug: "validation-acquis-experience",
    title: "Droit et Processus",
    description: "Tout savoir sur la législation, les étapes et les financements possibles.",
  },
  {
    slug: "blocs-competences-referentiel-vae",
    title: "Blocs de Compétences et RNCP",
    description: "Maîtrisez le référentiel et mappez vos compétences pour une validation totale.",
  },
  {
    slug: "vae-independants-freelances",
    title: "VAE pour Freelances",
    description: "Indépendant ou auto-entrepreneur ? Validez votre expérience sans employeur.",
  },
  {
    slug: "comment-rediger-livret-2-vae-2024",
    title: "Guide Livret 2 2024",
    description: "Le guide ultime de 4000 mots pour rédiger un Livret 2 de 50 à 100 pages.",
  },
];

export default function VillePage() {
  const { ville } = useParams<{ ville: string }>();
  const content = citiesData[ville?.toLowerCase() || ""];

  if (!content) {
    return (
      <Layout title="Ville non trouvée">
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Désolé, cette ville n'est pas encore couverte par nos pages dédiées.</h1>
          <Link href="/">
            <span className="text-primary hover:underline cursor-pointer">Retour à l'accueil</span>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title={content.title} description={content.description}>
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden bg-primary/5">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
              <MapPin className="w-4 h-4" />
              <span>Accompagnement VAE à {content.name}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 leading-tight">
              {content.title}
            </h1>
            <p className="text-lg text-secondary mb-8 leading-relaxed">
              {content.intro}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <button className="px-8 h-12 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl">
                  Obtenir mon devis à {content.name}
                </button>
              </Link>
              <a href="tel:+33661956495" className="px-8 h-12 rounded-full border border-border bg-white text-foreground font-semibold hover:bg-muted/50 transition-all flex items-center justify-center">
                Appeler un conseiller
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Local specificity & Organisms */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                  <Building2 className="w-8 h-8 text-primary" />
                  Spécificités de la VAE à {content.name}
                </h2>
                <p className="text-secondary leading-relaxed text-lg">
                  {content.specificities}
                </p>
              </div>

              <div className="bg-muted/30 rounded-2xl p-8 border border-border/40">
                <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
                  <GraduationCap className="w-6 h-6 text-primary" />
                  Organismes certificateurs locaux
                </h3>
                <ul className="grid gap-4">
                  {content.localOrganisms.map((org, index) => (
                    <li key={index} className="flex items-center gap-3 text-secondary font-medium">
                      <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                      {org}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent z-10" />
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" 
                alt={`Bureau professionnel à ${content.name}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur-sm rounded-2xl z-20 border border-white/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">Accompagnement 100% à distance</p>
                    <p className="text-xs text-secondary">Partout à {content.name} et sa région</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Links to Articles */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Nos ressources pour votre réussite</h2>
            <p className="text-secondary">Découvrez nos guides experts pour vous aider à mieux comprendre et préparer votre dossier VAE.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {internalArticles.map((article, i) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/articles/${article.slug}`}>
                  <Card className="h-full bg-white border border-border/40 hover:border-primary/30 hover:shadow-lg transition-all cursor-pointer group rounded-2xl overflow-hidden">
                    <CardContent className="p-8">
                      <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-secondary text-sm mb-6 leading-relaxed">
                        {article.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm font-bold text-primary">
                        <span>Consulter le guide</span>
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

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto bg-foreground text-background rounded-[2rem] p-8 md:p-16 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full -ml-32 -mb-32 blur-3xl" />
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                  Prêt à valider votre diplôme à {content.name} ?
                </h2>
                <p className="text-muted/80 text-lg mb-8">
                  Ne laissez pas passer l'opportunité de faire reconnaître vos années d'expérience. Profitez d'un diagnostic gratuit et sans engagement avec un expert en rédaction VAE.
                </p>
                <div className="space-y-4">
                  {[
                    "Accompagnement personnalisé",
                    "Expertise sur tous les diplômes RNCP",
                    "Taux de réussite de 98% en validation totale",
                    "Confidentialité et déontologie assurées"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl">
                <h3 className="text-xl font-bold mb-6">Demandez votre devis gratuit</h3>
                <Link href="/contact">
                  <button className="w-full bg-primary text-primary-foreground h-14 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg mb-4">
                    Contacter un expert à {content.name}
                  </button>
                </Link>
                <p className="text-center text-xs text-muted/60">
                  Réponse garantie sous 24h ouvrées
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
