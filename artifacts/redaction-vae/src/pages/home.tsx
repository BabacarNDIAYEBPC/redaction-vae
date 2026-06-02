import React, { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, 
  ChevronDown, 
  GraduationCap, 
  PenTool, 
  Clock, 
  Award, 
  Star,
  Quote,
  ArrowRight
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import ContactForm from "@/components/ContactForm";

// Import images
import heroImg from "../assets/images/hero.png";
import consultationImg from "../assets/images/consultation.png";
import writingImg from "../assets/images/writing.png";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <PenTool className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">RédactionVAE</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#le-concept" className="text-foreground/70 hover:text-primary transition-colors">Le concept</a>
            <a href="#pourquoi-nous" className="text-foreground/70 hover:text-primary transition-colors">Pourquoi nous ?</a>
            <a href="#comment-ca-marche" className="text-foreground/70 hover:text-primary transition-colors">Démarche</a>
            <a href="#temoignages" className="text-foreground/70 hover:text-primary transition-colors">Témoignages</a>
            <a href="#faq" className="text-foreground/70 hover:text-primary transition-colors">FAQ</a>
            <a href="#contact" className="text-foreground/70 hover:text-primary transition-colors">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+33661956495" className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              <span className="inline-block w-5 h-5 rounded-full overflow-hidden shrink-0 shadow-sm border border-border/30">
                <svg viewBox="0 0 640 480" className="w-full h-full">
                  <path fill="#fff" d="M0 0h640v480H0z"/>
                  <path fill="#002395" d="M0 0h213.3v480H0z"/>
                  <path fill="#ed2939" d="M426.7 0H640v480H426.7z"/>
                </svg>
              </span>
              <span>+33 6 61 95 64 95</span>
            </a>
            <a href="#contact">
              <Button className="font-semibold shadow-md shadow-primary/20 rounded-full px-6">
                Diagnostic gratuit
              </Button>
            </a>
          </div>
          
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <div className="space-y-1.5 flex flex-col items-end">
              <span className="block w-6 h-0.5 bg-foreground rounded-full"></span>
              <span className="block w-5 h-0.5 bg-foreground rounded-full"></span>
              <span className="block w-6 h-0.5 bg-foreground rounded-full"></span>
            </div>
          </Button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-md overflow-hidden"
            >
              <nav className="flex flex-col px-4 py-4 gap-3 text-sm font-medium">
                <a href="#le-concept" onClick={() => setIsMenuOpen(false)} className="text-foreground/70 hover:text-primary py-2 transition-colors">Le concept</a>
                <a href="#pourquoi-nous" onClick={() => setIsMenuOpen(false)} className="text-foreground/70 hover:text-primary py-2 transition-colors">Pourquoi nous ?</a>
                <a href="#comment-ca-marche" onClick={() => setIsMenuOpen(false)} className="text-foreground/70 hover:text-primary py-2 transition-colors">Démarche</a>
                <a href="#temoignages" onClick={() => setIsMenuOpen(false)} className="text-foreground/70 hover:text-primary py-2 transition-colors">Témoignages</a>
                <a href="#faq" onClick={() => setIsMenuOpen(false)} className="text-foreground/70 hover:text-primary py-2 transition-colors">FAQ</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-foreground/70 hover:text-primary py-2 transition-colors">Contact</a>
                <div className="border-t border-border/30 pt-3 flex items-center gap-2">
                  <span className="inline-block w-5 h-5 rounded-full overflow-hidden shrink-0 shadow-sm border border-border/30">
                    <svg viewBox="0 0 640 480" className="w-full h-full">
                      <path fill="#fff" d="M0 0h640v480H0z"/>
                      <path fill="#002395" d="M0 0h213.3v480H0z"/>
                      <path fill="#ed2939" d="M426.7 0H640v480H426.7z"/>
                    </svg>
                  </span>
                  <a href="tel:+33661956495" className="text-foreground/80 hover:text-primary">+33 6 61 95 64 95</a>
                </div>
                <a href="#contact" onClick={() => setIsMenuOpen(false)} className="mt-2">
                  <Button className="w-full rounded-full font-semibold">Diagnostic gratuit</Button>
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 md:pt-32 md:pb-48 overflow-hidden">
          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,var(--color-primary)_0%,transparent_40%)] opacity-[0.05]"></div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <motion.div 
                className="max-w-2xl"
                initial="initial"
                animate="animate"
                variants={staggerContainer}
              >
                <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
                  <Award className="w-4 h-4" />
                  <span>Expertise certifiée</span>
                </motion.div>
                <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
                  Transformez votre <span className="text-primary relative whitespace-nowrap">expérience<span className="absolute -bottom-2 left-0 w-full h-1 bg-primary/30 rounded-full"></span></span> en diplôme reconnu.
                </motion.h1>
                <motion.p variants={fadeIn} className="text-xl text-secondary mb-8 leading-relaxed max-w-xl">
                  Vous avez l'expertise, nous avons la plume. Confiez la rédaction de votre Livret 2 à des experts VAE et obtenez votre diplôme sans retourner sur les bancs de l'école.
                </motion.p>
                <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="rounded-full text-base font-semibold px-8 h-14 shadow-xl shadow-primary/25">
                    Prendre rendez-vous <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full text-base font-semibold px-8 h-14 border-2">
                    Découvrir la méthode
                  </Button>
                </motion.div>
                <motion.div variants={fadeIn} className="mt-10 flex items-center gap-4 text-sm text-secondary font-medium">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden">
                        <div className="w-full h-full bg-primary/20" />
                      </div>
                    ))}
                  </div>
                  <p>Rejoint par plus de <strong className="text-foreground">500 professionnels</strong> cette année.</p>
                </motion.div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative mx-auto w-full max-w-[500px] lg:max-w-none"
              >
                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden relative shadow-2xl">
                  <img 
                    src={heroImg} 
                    alt="Professionnelle confiante" 
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-black/10"></div>
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-6 -left-6 md:-left-12 bg-card rounded-2xl p-5 shadow-xl border border-border/50 backdrop-blur-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Taux de réussite</p>
                      <p className="text-2xl font-bold text-primary">98%</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What is VAE Section */}
        <section id="le-concept" className="py-24 bg-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">La VAE, c'est quoi exactement ?</h2>
              <p className="text-lg text-secondary">
                La Validation des Acquis de l'Expérience est un droit individuel qui permet à toute personne de faire valider les acquis de son expérience professionnelle pour obtenir un diplôme.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-background border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <Clock className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">1 an minimum</h3>
                  <p className="text-secondary leading-relaxed">
                    Il suffit d'une seule année d'expérience (salariée, non salariée ou bénévole) en lien direct avec le diplôme visé pour être éligible.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-background border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <GraduationCap className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Même valeur</h3>
                  <p className="text-secondary leading-relaxed">
                    Le diplôme obtenu par la VAE a exactement la même valeur juridique que s'il avait été obtenu par la formation initiale ou continue.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-background border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <Award className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Tous niveaux</h3>
                  <p className="text-secondary leading-relaxed">
                    Du CAP au Master (Bac+5), en passant par les BTS, BUT, Licences et Titres Professionnels (RNCP). Tous les secteurs sont concernés.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* The Problem Section */}
        <section id="pourquoi-nous" className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 relative">
                <div className="aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl relative">
                  <img 
                    src={writingImg} 
                    alt="Rédaction du Livret 2" 
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
              </div>
              
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Le Livret 2 : L'épreuve la plus redoutée.</h2>
                <p className="text-lg text-secondary mb-8 leading-relaxed">
                  Rédiger 50 à 100 pages sur son propre parcours n'est pas un exercice naturel. La plupart des candidats abandonnent à cette étape par manque de temps, de méthodologie ou par peur de la page blanche.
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
                  <p className="text-secondary">Nous prenons en charge la rédaction complète de votre dossier en traduisant votre expérience dans le langage attendu par le jury.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="comment-ca-marche" className="py-24 bg-white">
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
                    desc: "Un entretien approfondi pour analyser votre parcours, identifier les expériences clés et valider la faisabilité de la démarche."
                  },
                  {
                    title: "Entretiens d'Exploration",
                    desc: "Nous menons des interviews ciblées avec vous pour extraire les détails, les méthodes et les résultats de vos missions passées."
                  },
                  {
                    title: "Rédaction Stratégique",
                    desc: "Nos experts rédigent l'intégralité du Livret 2, en alignant parfaitement votre vocabulaire professionnel avec le référentiel du diplôme."
                  },
                  {
                    title: "Préparation au Jury",
                    desc: "Une fois le dossier validé, nous vous préparons à l'oral final avec des simulations et des conseils de posture."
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

        {/* Testimonials */}
        <section id="temoignages" className="py-24 bg-muted/30">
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
                <Card key={i} className="bg-white border-none shadow-lg">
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

        {/* Consultation Image break */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="rounded-[3rem] overflow-hidden relative shadow-2xl h-[400px] md:h-[600px]">
              <img 
                src={consultationImg} 
                alt="Consultation professionnelle" 
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                <div className="max-w-2xl text-white">
                  <h2 className="text-3xl md:text-5xl font-bold mb-6">Prêt à valoriser votre expertise ?</h2>
                  <p className="text-lg md:text-xl text-white/90 mb-8">
                    Ne laissez pas la complexité administrative freiner votre évolution professionnelle.
                  </p>
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-8 h-14 font-bold text-lg shadow-xl">
                    Demander une évaluation gratuite
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Questions fréquentes</h2>
            </div>
            
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="bg-white px-6 rounded-xl border-none shadow-sm">
                <AccordionTrigger className="font-bold hover:no-underline text-left">
                  Combien de temps prend la rédaction du Livret 2 ?
                </AccordionTrigger>
                <AccordionContent className="text-secondary leading-relaxed pb-6">
                  Grâce à notre méthodologie, la rédaction prend généralement entre 4 et 8 semaines, selon votre disponibilité pour les entretiens. C'est en moyenne 3 fois plus rapide qu'une démarche individuelle classique.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="bg-white px-6 rounded-xl border-none shadow-sm">
                <AccordionTrigger className="font-bold hover:no-underline text-left">
                  Est-ce légal de faire rédiger son dossier ?
                </AccordionTrigger>
                <AccordionContent className="text-secondary leading-relaxed pb-6">
                  Absolument. La VAE est un exercice de transcription de votre expérience. L'accompagnement à la rédaction est une pratique courante et autorisée. Le jury évaluera votre expérience réelle lors de l'oral, que nous préparons également ensemble.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="bg-white px-6 rounded-xl border-none shadow-sm">
                <AccordionTrigger className="font-bold hover:no-underline text-left">
                  Quels sont vos tarifs ?
                </AccordionTrigger>
                <AccordionContent className="text-secondary leading-relaxed pb-6">
                  Nos tarifs varient en fonction du diplôme visé (niveau) et du volume d'expériences à traiter. Nous proposons systématiquement un diagnostic gratuit pour évaluer la faisabilité et vous fournir un devis précis. De plus, plusieurs financements sont possibles (CPF, OPCO).
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="bg-white px-6 rounded-xl border-none shadow-sm">
                <AccordionTrigger className="font-bold hover:no-underline text-left">
                  Mon expérience est-elle suffisante ?
                </AccordionTrigger>
                <AccordionContent className="text-secondary leading-relaxed pb-6">
                  La loi exige 1 an (soit 1607 heures) d'expérience en lien avec le diplôme visé. L'expérience peut être salariée, non salariée, bénévole ou syndicale. Lors du diagnostic gratuit, nous vérifions avec certitude l'adéquation de votre parcours.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-white relative">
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
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                          <rect width="20" height="16" x="2" y="4" rx="2"/>
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                        </svg>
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
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                          <circle cx="12" cy="12" r="10"/>
                          <polyline points="12 6 12 12 16 14"/>
                        </svg>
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
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <PenTool className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl tracking-tight">RédactionVAE</span>
              </div>
              <p className="text-muted/70 max-w-sm mb-6 leading-relaxed">
                L'expert de la rédaction de Livret 2 pour les professionnels exigeants. Sécurisez l'obtention de votre diplôme.
              </p>
              <div className="text-muted font-medium space-y-2">
                <a href="mailto:redaction@redacteurmemoire.com" className="block hover:text-primary transition-colors">
                  redaction@redacteurmemoire.com
                </a>
                <div className="flex items-center gap-2">
                  <span className="inline-block w-4 h-4 rounded-full overflow-hidden shadow-sm border border-white/20">
                    <svg viewBox="0 0 640 480" className="w-full h-full">
                      <path fill="#fff" d="M0 0h640v480H0z"/>
                      <path fill="#002395" d="M0 0h213.3v480H0z"/>
                      <path fill="#ed2939" d="M426.7 0H640v480H426.7z"/>
                    </svg>
                  </span>
                  <a href="tel:+33661956495" className="hover:text-primary transition-colors">+33 6 61 95 64 95</a>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Services</h4>
              <ul className="space-y-4 text-muted/70">
                <li><a href="#" className="hover:text-primary transition-colors">Rédaction Livret 2</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Préparation Jury</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Aide Livret 1</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Diagnostic d'éligibilité</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Légal</h4>
              <ul className="space-y-4 text-muted/70">
                <li><a href="#" className="hover:text-primary transition-colors">Mentions légales</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">CGV</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Politique de confidentialité</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted/50 text-sm">© {new Date().getFullYear()} RédactionVAE. Tous droits réservés.</p>
            <div className="flex items-center gap-4 text-sm font-medium text-muted/50">
              <span>Paris</span>
              <span>•</span>
              <span>Lyon</span>
              <span>•</span>
              <span>Bordeaux</span>
              <span>•</span>
              <span>100% à distance</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
