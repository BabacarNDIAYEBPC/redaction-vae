import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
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
  Mail,
  Target,
  FileText,
  Zap,
  TrendingUp,
  ArrowUpRight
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
      {/* Hero Section — Bold & Impactful */}
      <section className="relative pt-8 pb-20 md:pt-16 md:pb-32 overflow-hidden bg-background">
        {/* Background subtle pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(145,50%,35%,0.08),transparent_50%)]" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div 
              className="max-w-xl"
              initial="initial"
              animate="animate"
              variants={staggerContainer}
            >
              <motion.div 
                variants={fadeIn} 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6 border border-primary/20"
              >
                <Award className="w-4 h-4" />
                <span>98% de validation — 500+ diplômes obtenus</span>
              </motion.div>
              
              <motion.h1 
                variants={fadeIn} 
                className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mb-6"
              >
                Votre expérience mérite un <span className="text-primary">diplôme.</span>
              </motion.h1>
              
              <motion.p 
                variants={fadeIn} 
                className="text-lg text-secondary mb-8 leading-relaxed max-w-lg"
              >
                Vous avez l'expérience. Nous avons les mots pour la certifier. 
                <strong className="text-foreground"> Rédaction professionnelle de Livret 2 VAE</strong> — 
                du diagnostic à la validation finale.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    className="rounded-full text-base font-bold px-8 h-14 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
                  >
                    Obtenir mon diagnostic gratuit
                    <ArrowUpRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/articles">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="rounded-full text-base font-semibold px-8 h-14 border-foreground/20 hover:bg-foreground/5"
                  >
                    Découvrir nos méthodes
                  </Button>
                </Link>
              </motion.div>
              
              <motion.div variants={fadeIn} className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>100% finançable CPF</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Confidentialité absolue</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Accompagnement sur-mesure</span>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto w-full max-w-[520px] lg:max-w-none"
            >
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border-4 border-white ring-1 ring-border/20">
                  <img 
                    src="/expert-portrait.jpg" 
                    alt="Fondateur RédactionVAE — expert en rédaction de Livret 2" 
                    className="object-cover w-full h-[480px] md:h-[560px] object-top"
                  />
                </div>
                
                {/* Floating stat card */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="absolute -bottom-4 -right-4 md:right-6 bg-white rounded-2xl p-4 shadow-xl border border-border/20"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">98%</p>
                      <p className="text-xs text-muted-foreground">Taux de validation</p>
                    </div>
                  </div>
                </motion.div>
                
                {/* Floating badge left */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute -left-4 top-1/4 bg-white rounded-xl p-3 shadow-lg border border-border/20 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">Validation garantie</p>
                    <p className="text-xs text-muted-foreground">Suivi jusqu'à l'obtention</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-8 bg-primary border-y border-primary/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            <div>
              <p className="text-3xl font-bold">500+</p>
              <p className="text-sm text-white/80">Dossiers validés</p>
            </div>
            <div>
              <p className="text-3xl font-bold">98%</p>
              <p className="text-sm text-white/80">Taux de réussite</p>
            </div>
            <div>
              <p className="text-3xl font-bold">6 ans</p>
              <p className="text-sm text-white/80">D'expérience VAE</p>
            </div>
            <div>
              <p className="text-3xl font-bold">100%</p>
              <p className="text-sm text-white/80">Finançable CPF</p>
            </div>
          </div>
        </div>
      </section>

      {/* Expert Section */}
      <section className="py-20 bg-white border-y border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-5 gap-10 items-center">
              <div className="md:col-span-2 flex justify-center">
                <div className="relative">
                  <div className="w-56 h-72 rounded-3xl overflow-hidden shadow-2xl border-4 border-white ring-1 ring-border/30">
                    <img 
                      src="/expert-portrait.jpg" 
                      alt="Expert fondateur de RédactionVAE — accompagnement VAE professionnel" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-3 -right-3 bg-primary text-white rounded-xl px-4 py-2 shadow-lg font-bold text-sm">
                    6 ans d'expertise
                  </div>
                </div>
              </div>
              <div className="md:col-span-3 text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
                  Votre expert derrière <span className="text-primary">RédactionVAE</span>
                </h2>
                <p className="text-lg text-secondary leading-relaxed mb-8">
                  Depuis 6 ans, j'accompagne des professionnels de tous horizons à obtenir leur diplôme par la VAE. 
                  Mon approche ? <strong>Transformer votre expérience brute en compétences certifiables</strong> — 
                  avec le vocabulaire, la structure et la rigueur que le jury attend. 
                  Chaque Livret 2 est une traduction stratégique de votre expertise, pas un catalogue de tâches.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  {[
                    { icon: Shield, text: "Confidentialité absolue" },
                    { icon: Users, text: "500+ dossiers accompagnés" },
                    { icon: Target, text: "98% taux de validation" },
                    { icon: Zap, text: "4-8 semaines de rédaction" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm font-semibold text-foreground bg-muted/50 px-4 py-2 rounded-full">
                      <item.icon className="w-4 h-4 text-primary" />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem — Pain Section */}
      <section id="pourquoi-nous" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
                  <img 
                    src="/desk-work.png"
                    alt="Rédaction professionnelle du Livret 2 VAE" 
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl border border-border/20 max-w-xs">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-red-500" />
                    </div>
                    <p className="font-bold text-sm">Le cauchemar du candidat seul</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Moyenne de 6 mois de rédaction. 40% abandonnent avant la soutenance.</p>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-destructive/10 text-destructive text-sm font-bold mb-6">
                <Target className="w-4 h-4" />
                <span>Le problème que nous résolvons</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                50 pages à rédiger sur vous-même. 
                <span className="text-destructive"> Facile à dire.</span>
              </h2>
              <p className="text-lg text-secondary mb-8 leading-relaxed">
                La rédaction du Livret 2 est l'étape où <strong>70% des candidats VAE abandonnent</strong>. 
                Pas par manque d'expérience — par manque de <strong>mots justes</strong> pour la traduire 
                en langage académique.
              </p>
              
              <div className="space-y-4 mb-10">
                {[
                  "Vous savez FAIRE le métier. Mais l'ÉCRIRE selon les codes du jury ?",
                  "Votre expérience est riche. Mais la mapper sur le référentiel RNCP ?",
                  "Vous avez des résultats. Mais les chiffrer et les théoriser ?",
                  "Vous manquez de temps. Et la page blanche vous paralyse."
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-border/30">
                    <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-destructive" />
                    </div>
                    <span className="text-foreground font-medium">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="p-6 bg-primary/5 rounded-2xl border border-primary/20">
                <h4 className="font-bold text-lg mb-2 text-primary">Notre différence</h4>
                <p className="text-secondary">
                  Nous ne rédigeons pas à votre place. Nous <strong>structurons votre pensée</strong>, 
                  <strong>traduisons votre expertise</strong> et <strong>préparons votre défense</strong>. 
                  Vous gardez le contrôle. Nous vous donnons les mots.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="comment-ca-marche" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6">
              <Zap className="w-4 h-4" />
              <span>Processus éprouvé</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">De votre expérience à votre diplôme en <span className="text-primary">4 étapes</span></h2>
            <p className="text-lg text-secondary">
              Une méthodologie rigoureuse qui transforme votre parcours professionnel en un dossier de validation irréprochable.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  num: "01",
                  title: "Diagnostic",
                  desc: "Analyse de votre parcours, vérification de l'éligibilité et cadrage du diplôme visé. Devis personnalisé sous 24h.",
                  icon: Target
                },
                {
                  num: "02",
                  title: "Exploration",
                  desc: "Entretiens ciblés pour extraire vos compétences clés, vos résultats chiffrés et vos méthodes de travail.",
                  icon: Users
                },
                {
                  num: "03",
                  title: "Rédaction",
                  desc: "Rédaction stratégique du Livret 2 : situations professionnelles, analyse réflexive, alignement référentiel.",
                  icon: PenTool
                },
                {
                  num: "04",
                  title: "Validation",
                  desc: "Préparation intensive à la soutenance orale : simulations, questions types, coaching de posture.",
                  icon: Award
                }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="bg-background border border-border/40 rounded-2xl p-6 hover:border-primary/30 hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <step.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-4xl font-bold text-primary/20">{step.num}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-sm text-secondary leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Preview */}
      <section className="py-20 bg-primary/5 border-y border-primary/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Guides d'expert gratuits</h2>
                <p className="text-secondary">Maîtrisez chaque étape de votre VAE avec nos articles approfondis</p>
              </div>
              <Link href="/articles">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline cursor-pointer">
                  Voir les 28 articles
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  title: "Rédaction du Livret 2",
                  desc: "Structure, méthodologie, erreurs fatales à éviter. Le guide complet.",
                  link: "/articles/redaction-livret-2",
                  readTime: "12 min"
                },
                {
                  title: "Financement VAE",
                  desc: "CPF, OPCO, Pôle Emploi : comment financer votre accompagnement à 100%.",
                  link: "/articles/validation-acquis-experience",
                  readTime: "15 min"
                },
                {
                  title: "Accompagnement VAE",
                  desc: "Pourquoi 90% des candidats accompagnés valident contre 40% en autonomie.",
                  link: "/articles/accompagnement-vae",
                  readTime: "10 min"
                }
              ].map((article, i) => (
                <Link key={i} href={article.link}>
                  <div className="bg-white border border-border/40 rounded-xl p-6 hover:border-primary/30 hover:shadow-md transition-all cursor-pointer h-full group">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-primary" />
                        <span className="text-xs font-bold text-primary uppercase tracking-wider">Guide</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{article.readTime}</span>
                    </div>
                    <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{article.title}</h3>
                    <p className="text-sm text-secondary">{article.desc}</p>
                    <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary">
                      <span>Lire le guide</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials — With Photos */}
      <section id="temoignages" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-100 text-yellow-700 text-sm font-bold mb-6">
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              <span>Note moyenne 4.9/5 — 127 avis vérifiés</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ils ont obtenu leur diplôme. <span className="text-primary">Vous aussi.</span></h2>
            <p className="text-lg text-secondary">
              Des professionnels de tous secteurs qui ont transformé leur expérience en diplôme reconnu.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Sophie L.",
                role: "DRH",
                diploma: "Master RH",
                text: "Je repoussais ma VAE depuis 3 ans. En 6 semaines, mon Livret 2 était prêt. Le jury m'a félicitée pour la qualité de l'analyse. Un vrai game-changer pour ma carrière.",
                photo: "/testimonial-sophie.png"
              },
              {
                name: "Marc D.",
                role: "Chef de Projet IT",
                diploma: "Master Informatique",
                text: "J'avais 15 ans d'expérience technique mais je ne savais pas la 'théoriser'. Mon rédacteur a su traduire chaque compétence en langage académique. Validation totale du premier coup.",
                photo: "/testimonial-marc.png"
              },
              {
                name: "Claire M.",
                role: "Responsable Marketing",
                diploma: "Licence Pro Marketing",
                text: "L'accompagnement était comme un coaching de carrière. Les questions m'ont fait prendre un recul incroyable sur mon parcours. Investissement rentabilisé dès la première promotion.",
                photo: "/testimonial-claire.png"
              }
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
              >
                <Card className="bg-white border border-border/40 shadow-sm hover:shadow-lg transition-shadow rounded-2xl overflow-hidden">
                  <CardContent className="p-0">
                    <div className="p-6">
                      <div className="flex items-center gap-1 mb-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <Quote className="w-8 h-8 text-primary/10 mb-3" />
                      <p className="text-foreground leading-relaxed mb-6 text-sm">
                        "{t.text}"
                      </p>
                    </div>
                    <div className="px-6 pb-6 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20">
                        <img src={t.photo} alt={t.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground text-sm">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.role}</p>
                        <p className="text-xs font-bold text-primary mt-0.5">{t.diploma}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner — Full Width */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="rounded-3xl overflow-hidden relative shadow-2xl bg-primary">
            <div className="absolute inset-0 bg-[url('/desk-work.png')] bg-cover bg-center opacity-20" />
            <div className="absolute inset-0 bg-primary/90" />
            <div className="relative p-12 md:p-20 text-center">
              <div className="max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                  Votre diplôme n'attend que vos mots.
                </h2>
                <p className="text-lg text-white/80 mb-10">
                  Diagnostic gratuit. Devis sous 24h. Accompagnement 100% finançable.
                  <br className="hidden md:block" />
                  Votre expérience mérite d'être reconnue.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact">
                    <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-10 h-14 font-bold text-base shadow-xl">
                      Obtenir mon diagnostic gratuit
                      <ArrowUpRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <a href="https://wa.me/33661956495" target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 rounded-full px-8 h-14 font-bold text-base">
                      <Phone className="w-4 h-4 mr-2" />
                      WhatsApp direct
                    </Button>
                  </a>
                </div>
                <p className="text-sm text-white/60 mt-6">
                  Réponse garantie sous 24h ouvrées — 100% confidentiel
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Questions fréquentes</h2>
            <p className="text-secondary">Tout ce que vous devez savoir avant de démarrer</p>
          </div>
          
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-white px-6 rounded-xl border border-border/40 shadow-sm">
              <AccordionTrigger className="font-bold hover:no-underline text-left text-base">
                Combien coûte la rédaction d'un Livret 2 ?
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed pb-6">
                Nos tarifs varient selon le niveau du diplôme (Bac+2 à Bac+5) et le volume de votre expérience. 
                La bonne nouvelle : <strong>l'accompagnement VAE est 100% finançable</strong> via le CPF, les OPCO ou Pôle Emploi. 
                Nous vous aidons à mobiliser vos financements. Demandez un <Link href="/contact"><span className="text-primary hover:underline cursor-pointer">diagnostic gratuit</span></Link> pour un devis précis.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="bg-white px-6 rounded-xl border border-border/40 shadow-sm">
              <AccordionTrigger className="font-bold hover:no-underline text-left text-base">
                Est-ce légal de faire rédiger son Livret 2 ?
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed pb-6">
                Absolument. La loi française autorise l'accompagnement à la rédaction du Livret 2. 
                Nous ne créons pas d'expérience fictive : nous <strong>structurons et traduisons votre expertise réelle</strong> dans le langage académique attendu par le jury. 
                Vous restez le seul propriétaire de votre expérience.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="bg-white px-6 rounded-xl border border-border/40 shadow-sm">
              <AccordionTrigger className="font-bold hover:no-underline text-left text-base">
                Combien de temps dure l'accompagnement ?
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed pb-6">
                Notre méthodologie permet une rédaction complète en <strong>4 à 8 semaines</strong>, 
                selon votre disponibilité pour les entretiens d'exploration. C'est en moyenne 
                <strong> 3 fois plus rapide</strong> qu'une démarche en autonomie. 
                Voir notre article sur la <Link href="/articles/duree-vae-complete"><span className="text-primary hover:underline cursor-pointer">durée d'une VAE complète</span></Link>.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="bg-white px-6 rounded-xl border border-border/40 shadow-sm">
              <AccordionTrigger className="font-bold hover:no-underline text-left text-base">
                Mon expérience est-elle suffisante pour la VAE ?
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed pb-6">
                La loi exige <strong>1 an (1607 heures)</strong> d'expérience en lien avec le diplôme visé. 
                L'expérience peut être salariée, indépendante, bénévole ou même syndicale. 
                Lors de notre <Link href="/contact"><span className="text-primary hover:underline cursor-pointer">diagnostic gratuit</span></Link>, 
                nous vérifions avec certitude l'adéquation de votre parcours.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5" className="bg-white px-6 rounded-xl border border-border/40 shadow-sm">
              <AccordionTrigger className="font-bold hover:no-underline text-left text-base">
                Que se passe-t-il si je ne valide pas du premier coup ?
              </AccordionTrigger>
              <AccordionContent className="text-secondary leading-relaxed pb-6">
                Notre taux de validation totale est de <strong>98%</strong>. En cas de validation partielle, 
                nous vous accompagnons dans le plan de perfectionnement pour obtenir les blocs de compétences restants. 
                Nous restons à vos côtés jusqu'à l'obtention complète du diplôme.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom_left,hsl(145,50%,35%,0.05),transparent_40%)]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="max-w-md">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6 border border-primary/20">
                  <Award className="w-4 h-4" />
                  <span>Diagnostic gratuit — Réponse sous 24h</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-5">Parlez-nous de votre projet</h2>
                <p className="text-lg text-secondary mb-10 leading-relaxed">
                  Remplissez ce formulaire pour un diagnostic gratuit. Notre équipe analyse votre parcours et vous présente un plan d'action personnalisé.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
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

      {/* Ecosystem Links */}
      <section className="py-16 bg-primary/5 border-t border-primary/10">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-2">Notre écosystème académique</h2>
            <p className="text-sm text-secondary">Des services complémentaires pour chaque étape de votre parcours</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-border/40 rounded-xl p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <PenTool className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">RédactionVAE</h3>
              <p className="text-sm text-secondary mb-4">Expert en Livret 2 et accompagnement VAE complet</p>
              <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">Vous êtes ici</span>
            </div>
            <a href="https://redacteurmemoire.com" target="_blank" rel="noopener noreferrer" className="bg-white border border-border/40 rounded-xl p-6 text-center hover:border-primary/30 hover:shadow-sm transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Rédacteur Mémoire</h3>
              <p className="text-sm text-secondary mb-4">Mémoires de Master, thèses et rapports de recherche</p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline">
                Visiter
                <ArrowRight className="w-3 h-3" />
              </span>
            </a>
            <a href="https://redactiontfeinfirmier.com" target="_blank" rel="noopener noreferrer" className="bg-white border border-border/40 rounded-xl p-6 text-center hover:border-primary/30 hover:shadow-sm transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Rédaction TFE Infirmier</h3>
              <p className="text-sm text-secondary mb-4">Accompagnement spécialisé pour les travaux de fin d'études</p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline">
                Visiter
                <ArrowRight className="w-3 h-3" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
