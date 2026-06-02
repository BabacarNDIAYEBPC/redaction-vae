import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  ChevronDown, 
  GraduationCap, 
  Clock, 
  Award, 
  Star,
  Quote,
  ArrowRight,
  BookOpen,
  Shield,
  Users,
  PenTool,
  Phone,
  Mail
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-8 pb-16 md:pt-12 md:pb-24 overflow-hidden bg-background">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div 
              className="max-w-xl"
              initial="initial"
              animate="animate"
              variants={staggerContainer}
            >
              <motion.div 
                variants={fadeIn} 
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8 border border-primary/20"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <span>Confidentialité Absolue Garantie</span>
              </motion.div>
              <motion.h1 
                variants={fadeIn} 
                className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.15] mb-6"
              >
                L'excellence académique,<br />
                <span className="text-primary italic font-serif">sur mesure.</span>
              </motion.h1>
              <motion.p 
                variants={fadeIn} 
                className="text-base text-foreground/60 mb-10 leading-relaxed max-w-lg"
              >
                Confiez la rédaction de votre <strong>VAE</strong> et de votre <strong>Livret 2</strong> à un cabinet d'experts. Nous transformons votre expérience professionnelle en un livrable prestigieux, structuré selon les plus hauts standards attendus par le <Link href="/articles/redaction-livret-2"><span className="text-primary hover:underline cursor-pointer">jury de validation</span></Link>.
              </motion.p>
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    className="rounded-lg text-base font-semibold px-7 h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Demander une consultation
                  </Button>
                </Link>
                <Link href="/articles">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="rounded-lg text-base font-semibold px-7 h-12 border-foreground/20 hover:bg-foreground/5 hover:text-foreground"
                  >
                    Nos guides d'expert
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto w-full max-w-[540px] lg:max-w-none"
            >
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl bg-foreground/5 border-4 border-white ring-1 ring-border/20 max-h-[420px] md:max-h-[480px]">
                  <img 
                    src="/expert-photo.jpg" 
                    alt="Expert rédacteur VAE — Cabinet RédactionVAE" 
                    className="object-cover w-full h-full object-top"
                  />
                </div>
                {/* Decorative badge */}
                <div className="absolute -bottom-3 -right-3 bg-primary text-white rounded-xl px-4 py-2 shadow-lg font-bold text-sm">
                  500+ dossiers validés
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 left-4 md:left-8 bg-white rounded-lg p-3 shadow-lg border border-border/30 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Validation garantie</p>
                  <p className="text-xs text-muted-foreground">Suivi jusqu'au bout</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expert Section */}
      <section className="py-16 bg-white border-y border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-1 flex justify-center">
                <div className="w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-white ring-1 ring-border/30">
                  <img 
                    src="/expert-photo.jpg" 
                    alt="Expert rédacteur VAE — Cabinet RédactionVAE" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-2 text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Votre expert en <span className="text-primary">rédaction VAE</span>
                </h2>
                <p className="text-base text-secondary leading-relaxed mb-6">
                  Depuis 2019, notre cabinet accompagne des centaines de professionnels dans leur <strong>Validation des Acquis de l'Expérience</strong>. Chaque <Link href="/articles/redaction-livret-2"><span className="text-primary hover:underline cursor-pointer">Livret 2</span></Link> est rédigé avec une rigueur académique, une confidentialité absolue et un engagement total sur vos résultats.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Shield className="w-4 h-4 text-primary" />
                    <span>Confidentialité absolue</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Users className="w-4 h-4 text-primary" />
                    <span>500+ dossiers accompagnés</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <span>98% de taux de validation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is VAE Section */}
      <section id="le-concept" className="py-20 bg-background relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-5">La VAE, c'est quoi exactement ?</h2>
            <p className="text-base text-secondary leading-relaxed">
              La <strong>Validation des Acquis de l'Expérience</strong> est un droit individuel qui permet à toute personne de faire valider les acquis de son expérience professionnelle pour obtenir un diplôme reconnu. Pour en savoir plus, consultez notre <Link href="/articles/validation-acquis-experience"><span className="text-primary hover:underline cursor-pointer">guide complet sur le droit VAE et les financements</span></Link>.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-white border border-border/40 shadow-none hover:shadow-md transition-shadow duration-300 rounded-xl">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-3">1 an minimum</h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Il suffit d'une seule année d'expérience (salariée, non salariée ou bénévole) en lien direct avec le diplôme visé pour être éligible.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border border-border/40 shadow-none hover:shadow-md transition-shadow duration-300 rounded-xl">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-3">Même valeur</h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Le diplôme obtenu par la VAE a exactement la même valeur juridique que s'il avait été obtenu par la formation initiale ou continue.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border border-border/40 shadow-none hover:shadow-md transition-shadow duration-300 rounded-xl">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-3">Tous niveaux</h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Du CAP au Master (Bac+5), en passant par les BTS, BUT, Licences et Titres Professionnels (RNCP). Tous les secteurs sont concernés.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section id="pourquoi-nous" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl relative">
                <img 
                  src="/desk-hero.png"
                  alt="Rédaction du Livret 2" 
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Le Livret 2 : L'épreuve la plus redoutée.</h2>
              <p className="text-lg text-secondary mb-8 leading-relaxed">
                Rédiger 50 à 100 pages sur son propre parcours n'est pas un exercice naturel. La plupart des candidats abandonnent à cette étape par manque de temps, de méthodologie ou par peur de la page blanche. Notre <Link href="/articles/redaction-livret-2"><span className="text-primary hover:underline cursor-pointer">guide de rédaction du Livret 2</span></Link> vous détaille chaque piège à éviter.
              </p>
              
              <ul className="space-y-6">
                {[
                  "Un langage académique complexe à maîtriser",
                  "La difficulté de prendre du recul sur ses propres compétences",
                  "Le manque de temps face aux obligations professionnelles",
                  "Le risque de hors-sujet par rapport au référentiel du diplôme"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-destructive"></div>
                    </div>
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-10 p-6 bg-primary/5 rounded-2xl border border-primary/20">
                <h4 className="font-bold text-lg mb-2">Notre solution</h4>
                <p className="text-secondary">Nous prenons en charge la <strong>rédaction complète de votre Livret 2</strong> en traduisant votre expérience dans le langage attendu par le jury. Découvrez pourquoi un <Link href="/articles/accompagnement-vae"><span className="text-primary hover:underline cursor-pointer">accompagnement professionnel</span></Link> est souvent indispensable.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="comment-ca-marche" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Un accompagnement sur-mesure en 4 étapes</h2>
            <p className="text-lg text-secondary">
              Une méthode éprouvée pour construire un dossier irréprochable sans perturber votre équilibre pro/perso.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative border-l-2 border-primary/20 ml-4 md:ml-8 space-y-12">
              {[
                {
                  title: "Diagnostic et Cadrage",
                  desc: "Un entretien approfondi pour analyser votre parcours, identifier les expériences clés et valider la faisabilité de la démarche. Nous vérifions votre éligibilité et vous présentons un devis personnalisé."
                },
                {
                  title: "Entretiens d'Exploration",
                  desc: "Nous menons des interviews ciblées avec vous pour extraire les détails, les méthodes et les résultats chiffrés de vos missions passées. Chaque compétence est cartographiée sur le référentiel."
                },
                {
                  title: "Rédaction Stratégique",
                  desc: "Nos experts rédigent l'intégralité du Livret 2, en alignant parfaitement votre vocabulaire professionnel avec le référentiel du diplôme. Chaque situation est illustrée, chiffrée et argumentée."
                },
                {
                  title: "Préparation au Jury",
                  desc: "Une fois le dossier validé, nous vous préparons à l'oral final avec des simulations, des questions types et des conseils de posture. Vous serez prêt à défendre votre expérience avec assurance."
                }
              ].map((step, i) => (
                <div key={i} className="relative pl-8 md:pl-12">
                  <div className="absolute w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg -left-[1.3rem] top-0 shadow-lg ring-4 ring-white">
                    {i + 1}
                  </div>
                  <div className="bg-background border rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-secondary leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Preview */}
      <section className="py-16 bg-primary/5 border-y border-primary/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Nos guides d'expert</h2>
                <p className="text-secondary text-sm">Articles approfondis pour maîtriser chaque étape de votre VAE</p>
              </div>
              <Link href="/articles">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer">
                  Voir tous les articles
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  title: "Rédaction du Livret 2",
                  desc: "Guide complet : structure, erreurs à éviter, langage académique.",
                  link: "/articles/redaction-livret-2"
                },
                {
                  title: "Accompagnement VAE",
                  desc: "Pourquoi un rédacteur professionnel fait la différence.",
                  link: "/articles/accompagnement-vae"
                },
                {
                  title: "Droit et Financements",
                  desc: "CPF, OPCO, Pôle Emploi : comment financer votre VAE.",
                  link: "/articles/validation-acquis-experience"
                }
              ].map((article, i) => (
                <Link key={i} href={article.link}>
                  <div className="bg-white border border-border/40 rounded-xl p-5 hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer h-full">
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-4 h-4 text-primary" />
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">Article</span>
                    </div>
                    <h3 className="font-bold text-sm text-foreground mb-2">{article.title}</h3>
                    <p className="text-xs text-secondary">{article.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="temoignages" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ils ont transformé leur carrière</h2>
            <p className="text-lg text-secondary">
              Découvrez les retours de professionnels qui nous ont fait confiance pour l'obtention de leur diplôme.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sophie L.",
                role: "Directrice des Ressources Humaines",
                diploma: "Master RH",
                text: "Je repoussais ma VAE depuis 3 ans par manque de temps. L'équipe a su capter l'essence de mon métier en quelques entretiens et rédiger un livret 2 bluffant de précision. Jury validé haut la main."
              },
              {
                name: "Marc D.",
                role: "Chef de Projet IT",
                diploma: "Master Informatique",
                text: "Leur capacité à traduire mon expérience technique en compétences académiques est impressionnante. Le rendu final était professionnel, structuré et m'a donné une confiance absolue pour l'oral."
              },
              {
                name: "Claire M.",
                role: "Responsable Marketing",
                diploma: "Licence Pro Marketing",
                text: "Un accompagnement très humain. Mon rédacteur était comme un coach de carrière, il m'a posé les bonnes questions pour faire ressortir la valeur de mon travail. Un investissement rentabilisé immédiatement."
              }
            ].map((testimonial, i) => (
              <Card key={i} className="bg-white border border-border/40 shadow-sm hover:shadow-md transition-shadow rounded-xl">
                <CardContent className="p-8">
                  <div className="flex items-center gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <Quote className="w-10 h-10 text-primary/20 mb-4" />
                  <p className="text-foreground font-medium leading-relaxed mb-8">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-secondary">{testimonial.role}</p>
                    <p className="text-xs font-semibold text-primary mt-1">{testimonial.diploma}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="rounded-xl overflow-hidden relative shadow-xl h-[350px] md:h-[500px]">
            <img 
              src="/desk-hero.png"
              alt="Consultation professionnelle" 
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
            <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
              <div className="max-w-2xl text-white">
                <h2 className="text-3xl md:text-4xl font-bold mb-5">Prêt à valoriser votre expertise ?</h2>
                <p className="text-base md:text-lg text-white/90 mb-8">
                  Ne laissez pas la complexité administrative freiner votre évolution professionnelle. Notre <Link href="/articles/accompagnement-vae"><span className="underline cursor-pointer">accompagnement VAE</span></Link> vous guide de A à Z.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-lg px-8 h-12 font-bold text-base shadow-xl">
                    Demander une évaluation gratuite
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Questions fréquentes</h2>
          </div>
          
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-white px-6 rounded-xl border border-border/40 shadow-sm">
              <AccordionTrigger className="font-bold hover:no-underline text-left">
                Combien de temps prend la rédaction du Livret 2 ?
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed pb-6">
                Grâce à notre méthodologie, la <Link href="/articles/redaction-livret-2"><span className="text-primary hover:underline cursor-pointer">rédaction du Livret 2</span></Link> prend généralement entre 4 et 8 semaines, selon votre disponibilité pour les entretiens. C'est en moyenne 3 fois plus rapide qu'une démarche individuelle classique.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="bg-white px-6 rounded-xl border border-border/40 shadow-sm">
              <AccordionTrigger className="font-bold hover:no-underline text-left">
                Est-ce légal de faire rédiger son dossier ?
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed pb-6">
                Absolument. La VAE est un exercice de transcription de votre expérience. L'<Link href="/articles/accompagnement-vae"><span className="text-primary hover:underline cursor-pointer">accompagnement à la rédaction</span></Link> est une pratique courante et autorisée. Le jury évaluera votre expérience réelle lors de l'oral, que nous préparons également ensemble.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="bg-white px-6 rounded-xl border border-border/40 shadow-sm">
              <AccordionTrigger className="font-bold hover:no-underline text-left">
                Quels sont vos tarifs ?
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed pb-6">
                Nos tarifs varient en fonction du diplôme visé (niveau) et du volume d'expériences à traiter. Nous proposons systématiquement un diagnostic gratuit pour évaluer la faisabilité et vous fournir un devis précis. De plus, plusieurs <Link href="/articles/validation-acquis-experience"><span className="text-primary hover:underline cursor-pointer">financements sont possibles (CPF, OPCO)</span></Link>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="bg-white px-6 rounded-xl border border-border/40 shadow-sm">
              <AccordionTrigger className="font-bold hover:no-underline text-left">
                Mon expérience est-elle suffisante ?
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed pb-6">
                La loi exige 1 an (soit 1607 heures) d'expérience en lien avec le diplôme visé. L'expérience peut être salariée, non salariée, bénévole ou syndicale. Lors du <Link href="/contact"><span className="text-primary hover:underline cursor-pointer">diagnostic gratuit</span></Link>, nous vérifions avec certitude l'adéquation de votre parcours.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white relative">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom_left,var(--color-primary)_0%,transparent_40%)] opacity-[0.05]"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="max-w-md">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
                  <Award className="w-4 h-4" />
                  <span>Diagnostic gratuit</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Parlez-nous de votre projet</h2>
                <p className="text-lg text-secondary mb-10 leading-relaxed">
                  Remplissez ce formulaire pour obtenir un diagnostic gratuit et un devis personnalisé. Notre équipe vous rappelle sous 24h.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="inline-block w-6 h-6 rounded-full overflow-hidden shadow-sm border border-border/30">
                        <svg viewBox="0 0 640 480" className="w-full h-full">
                          <path fill="#fff" d="M0 0h640v480H0z"/>
                          <path fill="#002395" d="M0 0h213.3v480H0z"/>
                          <path fill="#ed2939" d="M426.7 0H640v480H426.7z"/>
                        </svg>
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-muted-foreground">Téléphone</p>
                      <a href="tel:+33661956495" className="font-bold text-lg text-foreground hover:text-primary transition-colors">
                        +33 6 61 95 64 95
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-muted-foreground">Email</p>
                      <a href="mailto:redaction@redacteurmemoire.com" className="font-bold text-lg text-foreground hover:text-primary transition-colors">
                        redaction@redacteurmemoire.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-muted-foreground">Délai de réponse</p>
                      <p className="font-bold text-lg text-foreground">Sous 24h ouvrées</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-muted/30 rounded-3xl p-6 md:p-10 border border-border/50"
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Internal Ecosystem Links */}
      <section className="py-16 bg-primary/5 border-t border-primary/10">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-2">Notre écosystème de rédaction académique</h2>
            <p className="text-sm text-secondary">Des services complémentaires pour chaque étape de votre parcours académique</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-border/40 rounded-xl p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <PenTool className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">RédactionVAE</h3>
              <p className="text-sm text-secondary mb-4">Votre site actuel — expert en Livret 2 et accompagnement VAE complet</p>
              <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">Vous êtes ici</span>
            </div>
            <a href="https://redacteurmemoire.com" target="_blank" rel="noopener noreferrer" className="bg-white border border-border/40 rounded-xl p-6 text-center hover:border-primary/30 hover:shadow-sm transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Rédacteur Mémoire</h3>
              <p className="text-sm text-secondary mb-4">Mémoires de Master, thèses de doctorat et rapports de recherche</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                Visiter le site
                <ArrowRight className="w-3 h-3" />
              </span>
            </a>
            <a href="https://redactiontfeinfirmier.com" target="_blank" rel="noopener noreferrer" className="bg-white border border-border/40 rounded-xl p-6 text-center hover:border-primary/30 hover:shadow-sm transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Rédaction TFE Infirmier</h3>
              <p className="text-sm text-secondary mb-4">Accompagnement spécialisé pour les travaux de fin d'études infirmiers</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                Visiter le site
                <ArrowRight className="w-3 h-3" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
