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
      <header className="w-full bg-background">
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <PenTool className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">RédactionVAE</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/60">
            <a href="#le-concept" className="hover:text-foreground transition-colors">Expertise</a>
            <a href="#pourquoi-nous" className="hover:text-foreground transition-colors">Honoraires</a>
            <a href="#comment-ca-marche" className="hover:text-foreground transition-colors">Garanties</a>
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
              <Button className="font-semibold rounded-full px-6 h-10 bg-primary hover:bg-primary/90 text-primary-foreground">
                Devis Confidentiel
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
              className="md:hidden border-t border-border/40 bg-background/95 overflow-hidden"
            >
              <nav className="flex flex-col px-4 py-4 gap-3 text-sm font-medium">
                <a href="#le-concept" onClick={() => setIsMenuOpen(false)} className="text-foreground/70 hover:text-primary py-2 transition-colors">Expertise</a>
                <a href="#pourquoi-nous" onClick={() => setIsMenuOpen(false)} className="text-foreground/70 hover:text-primary py-2 transition-colors">Honoraires</a>
                <a href="#comment-ca-marche" onClick={() => setIsMenuOpen(false)} className="text-foreground/70 hover:text-primary py-2 transition-colors">Garanties</a>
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
                  <Button className="w-full rounded-full font-semibold">Devis Confidentiel</Button>
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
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
                  Confiez la rédaction de votre VAE à un cabinet d'experts. Nous transformons votre expérience en un livrable prestigieux, digne des plus hauts standards de votre jury.
                </motion.p>
                <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                  <a href="#contact">
                    <Button 
                      size="lg" 
                      className="rounded-lg text-base font-semibold px-7 h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      Demander une consultation
                    </Button>
                  </a>
                  <a href="#comment-ca-marche">
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="rounded-lg text-base font-semibold px-7 h-12 border-foreground/20 hover:bg-foreground/5 hover:text-foreground"
                    >
                      Découvrir notre approche
                    </Button>
                  </a>
                </motion.div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative mx-auto w-full max-w-[540px] lg:max-w-none"
              >
                <div className="rounded-xl overflow-hidden relative shadow-lg bg-foreground/5">
                  <img 
                    src="/desk-hero.png" 
                    alt="Bureau d'expert académique" 
                    className="object-cover w-full h-full"
                  />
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

        {/* What is VAE Section */}
        <section id="le-concept" className="py-20 bg-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <h2 className="text-3xl md:text-4xl font-bold mb-5">La VAE, c'est quoi exactement ?</h2>
              <p className="text-base text-secondary leading-relaxed">
                La Validation des Acquis de l'Expérience est un droit individuel qui permet à toute personne de faire valider les acquis de son expérience professionnelle pour obtenir un diplôme.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-background border border-border/40 shadow-none hover:shadow-md transition-shadow duration-300 rounded-xl">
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
              <Card className="bg-background border border-border/40 shadow-none hover:shadow-md transition-shadow duration-300 rounded-xl">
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
              <Card className="bg-background border border-border/40 shadow-none hover:shadow-md transition-shadow duration-300 rounded-xl">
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
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="rounded-xl overflow-hidden relative shadow-xl h-[350px] md:h-[500px]">
              <img 
                src={consultationImg} 
                alt="Consultation professionnelle" 
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                <div className="max-w-2xl text-white">
                  <h2 className="text-3xl md:text-4xl font-bold mb-5">Prêt à valoriser votre expertise ?</h2>
                  <p className="text-base md:text-lg text-white/90 mb-8">
                    Ne laissez pas la complexité administrative freiner votre évolution professionnelle.
                  </p>
                  <a href="#contact">
                    <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-lg px-8 h-12 font-bold text-base shadow-xl">
                      Demander une évaluation gratuite
                    </Button>
                  </a>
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

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/33661956495"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
        aria-label="Contacter sur WhatsApp"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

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
