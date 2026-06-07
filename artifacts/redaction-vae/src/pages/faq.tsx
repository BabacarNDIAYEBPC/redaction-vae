import React from "react";
import { motion } from "framer-motion";
import { HelpCircle, ChevronRight, MessageSquare, Search, FileText, Clock, CreditCard, Users, Target } from "lucide-react";
import Layout from "@/components/Layout";
import { Link } from "wouter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "Comment rédiger un Livret 2 VAE efficace ?",
    answer: "La rédaction du Livret 2 exige une analyse approfondie de votre pratique professionnelle. Il ne s'agit pas de décrire vos tâches, mais de démontrer vos compétences en lien avec le référentiel du diplôme. Une structure rigoureuse et un vocabulaire académique sont essentiels. Pour en savoir plus, consultez notre <a href='/articles/redaction-livret-2' class='text-primary hover:underline font-medium'>guide complet sur la rédaction du Livret 2</a>.",
    icon: <FileText className="w-5 h-5" />
  },
  {
    question: "Combien de temps prend une démarche VAE ?",
    answer: "En moyenne, une VAE dure entre 9 et 12 mois. Cela inclut la phase de recevabilité (Livret 1), la rédaction du dossier (Livret 2) qui prend souvent 6 mois, et l'entretien final. La nouvelle <a href='/articles/reform-vae-2023' class='text-primary hover:underline font-medium'>réforme VAE</a> vise à réduire ces délais via le portail France VAE.",
    icon: <Clock className="w-5 h-5" />
  },
  {
    question: "Quels sont les financements possibles pour la VAE ?",
    answer: "Vous pouvez mobiliser votre CPF (Compte Personnel de Formation), solliciter votre employeur via le plan de développement des compétences, ou obtenir des aides de l'OPCO ou de Pôle Emploi. Pour comprendre quel budget prévoir, lisez notre article sur le <a href='/articles/financement-cpf-vae' class='text-primary hover:underline font-medium'>financement CPF VAE</a>.",
    icon: <CreditCard className="w-5 h-5" />
  },
  {
    question: "Pourquoi faire appel à un rédacteur professionnel ?",
    answer: "Un rédacteur spécialisé vous aide à structurer votre pensée, à respecter les attentes du jury et à surmonter le syndrome de la page blanche. C'est une garantie de qualité et de sérénité. Découvrez les bénéfices de l' <a href='/articles/accompagnement-vae' class='text-primary hover:underline font-medium'>accompagnement professionnel</a>.",
    icon: <MessageSquare className="w-5 h-5" />
  },
  {
    question: "Qu'est-ce que la recevabilité (Livret 1) ?",
    answer: "La recevabilité est la validation officielle de votre droit à la VAE pour le diplôme visé. Vous devez prouver au moins un an d'expérience en rapport avec le diplôme. C'est une étape administrative cruciale. Plus d'infos dans notre article sur le <a href='/articles/livret-1-recevabilite' class='text-primary hover:underline font-medium'>Livret 1 et la recevabilité</a>.",
    icon: <Search className="w-5 h-5" />
  },
  {
    question: "Comment se déroule l'entretien avec le jury ?",
    answer: "Le jury vous interroge sur votre dossier pour vérifier que vous êtes bien l'auteur des écrits et que vous maîtrisez les compétences. C'est un échange professionnel, pas un examen scolaire. Préparez-vous avec nos conseils pour l' <a href='/articles/entretien-jury-vae' class='text-primary hover:underline font-medium'>entretien jury VAE</a>.",
    icon: <HelpCircle className="w-5 h-5" />
  },
  {
    question: "Peut-on obtenir n'importe quel diplôme par la VAE ?",
    answer: "Presque tous les diplômes inscrits au RNCP sont accessibles : CAP, BTS, Licence, Master, et même certains titres d'ingénieur ou MBA. L'important est l'adéquation entre votre expérience et le référentiel. Voir notre focus sur la <a href='/articles/vae-management-strategie' class='text-primary hover:underline font-medium'>VAE Master et Management</a>.",
    icon: <ChevronRight className="w-5 h-5" />
  },
  {
    question: "Que se passe-t-il en cas de validation partielle ?",
    answer: "Si le jury ne valide qu'une partie des blocs de compétences, vous avez plusieurs années pour valider le reste par la formation ou une nouvelle expérience. Ce n'est pas un échec, mais un parcours progressif. Apprenez à gérer la <a href='/articles/vae-partielle-reussite' class='text-primary hover:underline font-medium'>validation partielle</a>.",
    icon: <FileText className="w-5 h-5" />
  },
  {
    question: "L'accompagnement peut-il se faire entièrement à distance ?",
    answer: "Oui, la majorité de nos accompagnements se font par visioconférence et outils collaboratifs, offrant une flexibilité totale aux professionnels occupés. C'est tout aussi efficace qu'un présentiel. Explorez notre méthode de <a href='/articles/redaction-vae-distance' class='text-primary hover:underline font-medium'>rédaction VAE à distance</a>.",
    icon: <Clock className="w-5 h-5" />
  },
  {
    question: "Comment choisir son cabinet d'accompagnement ?",
    answer: "Vérifiez les certifications (Qualiopi), l'expérience spécifique du rédacteur dans votre domaine et la transparence des tarifs. Un bon cabinet doit vous proposer un diagnostic gratuit. Lisez nos critères pour <a href='/articles/cabinet-vae' class='text-primary hover:underline font-medium'>choisir votre cabinet VAE</a>.",
    icon: <Search className="w-5 h-5" />
  },
  {
    question: "Puis-je faire une VAE en tant qu'indépendant ou freelance ?",
    answer: "Oui, absolument. La VAE est un droit individuel qui s'applique à tous les travailleurs, y compris les freelances, auto-entrepreneurs et professionnels libéraux. Vous devez utiliser des preuves alternatives (contrats, factures, livrables) au lieu de l'attestation d'employeur. Découvrez notre <a href='/articles/vae-independants-freelances' class='text-primary hover:underline font-medium'>guide complet pour les indépendants</a>.",
    icon: <Users className="w-5 h-5" />
  },
  {
    question: "Comment mapper mes compétences sur le référentiel RNCP ?",
    answer: "Le mapping est l'étape fondamentale qui garantit que votre Livret 2 couvre toutes les compétences attendues. Vous devez télécharger le référentiel de votre diplôme sur France Compétences, extraire les blocs de compétences, et construire un tableau de correspondance entre vos situations professionnelles et les capacités du référentiel. Notre <a href='/articles/blocs-competences-referentiel-vae' class='text-primary hover:underline font-medium'>guide de mapping des compétences</a> vous explique chaque étape en détail.",
    icon: <Target className="w-5 h-5" />
  },
  {
    question: "Comment rédiger un Livret 2 de 50 à 100 pages en 2024 ?",
    answer: "La rédaction du Livret 2 exige une méthodologie précise : structure rigoureuse, vocabulaire académique, situations professionnelles détaillées avec la méthode STAR, et preuves justificatives. La nouvelle réforme VAE et le portail France VAE ont modifié certains processus. Notre <a href='/articles/comment-rediger-livret-2-vae-2024' class='text-primary hover:underline font-medium'>guide ultime de 4000 mots</a> couvre chaque étape de la rédaction avec exemples concrets et pièges à éviter.",
    icon: <FileText className="w-5 h-5" />
  }
];

export default function FAQ() {
  return (
    <Layout
      title="FAQ VAE — Questions fréquentes sur la Validation des Acquis"
      description="Trouvez les réponses à toutes vos questions sur la VAE : rédaction du Livret 2, financement CPF, recevabilité, préparation au jury et accompagnement."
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
              <HelpCircle className="w-4 h-4" />
              <span>Réponses d'experts</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              Questions Fréquentes sur la VAE
            </h1>
            <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Tout ce que vous devez savoir pour réussir votre démarche de Validation des Acquis de l'Expérience et obtenir votre diplôme.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="pb-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <AccordionItem value={`item-${index}`} className="border border-border/40 rounded-xl bg-white px-2">
                  <AccordionTrigger className="hover:no-underline py-5 px-4 text-left font-bold text-foreground hover:text-primary transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-primary/5 text-primary shrink-0">
                        {faq.icon}
                      </div>
                      <span>{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-5 pt-0 text-secondary leading-relaxed text-[15px]">
                    <div dangerouslySetInnerHTML={{ __html: faq.answer }} />
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Vous avez d'autres questions ?
          </h2>
          <p className="text-base text-secondary mb-8 leading-relaxed">
            Chaque parcours est unique. Nos experts sont à votre disposition pour un diagnostic gratuit et personnalisé de votre projet VAE.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 px-8 h-12 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors w-full sm:w-auto">
                Diagnostic gratuit
              </button>
            </Link>
            <a href="tel:+33661956495" className="inline-flex items-center gap-2 px-8 h-12 rounded-lg border border-border bg-white text-foreground font-semibold hover:bg-muted transition-colors w-full sm:w-auto">
              Nous appeler
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
