import React from "react";
import { motion } from "framer-motion";
import { Award, Clock, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <Layout
      title="Contact — Rédaction VAE | Demandez un devis gratuit"
      description="Contactez notre cabinet d'experts en rédaction VAE. Diagnostic gratuit, devis personnalisé, réponse sous 24h. Téléphone : +33 6 61 95 64 95."
    >
      {/* Hero Contact */}
      <section className="relative pt-12 pb-12 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
              <Award className="w-4 h-4" />
              <span>Diagnostic gratuit</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              Parlez-nous de votre projet
            </h1>
            <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Chaque parcours est unique. Partagez-nous votre expérience, et nous vous délivrerons un diagnostic précis et un devis personnalisé sous 24 heures.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="pb-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-8"
            >
              {/* Expert Photo Card */}
              <div className="bg-white border border-border/40 rounded-xl p-6 flex items-start gap-5">
                <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 border-2 border-primary/20">
                  <img
                    src="/expert-photo.jpg"
                    alt="Expert rédacteur VAE"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-1">Votre interlocuteur</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Rédacteur expert en VAE, accompagnement personnalisé depuis 2019.
                  </p>
                  <div className="flex items-center gap-2 text-sm text-primary font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Disponible pour un échange direct</span>
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-5">
                <div className="flex items-center gap-4 p-4 bg-white border border-border/40 rounded-xl">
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
                    <p className="text-sm text-muted-foreground font-medium">Téléphone</p>
                    <a href="tel:+33661956495" className="font-bold text-lg text-foreground hover:text-primary transition-colors">
                      +33 6 61 95 64 95
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-white border border-border/40 rounded-xl">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                      <rect width="20" height="16" x="2" y="4" rx="2"/>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">Email</p>
                    <a href="mailto:redaction@redacteurmemoire.com" className="font-bold text-lg text-foreground hover:text-primary transition-colors">
                      redaction@redacteurmemoire.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-white border border-border/40 rounded-xl">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">Délai de réponse</p>
                    <p className="font-bold text-lg text-foreground">Sous 24h ouvrées</p>
                  </div>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-border/40 rounded-xl p-4 text-center">
                  <p className="text-3xl font-bold text-primary mb-1">98%</p>
                  <p className="text-sm text-muted-foreground">Taux de validation</p>
                </div>
                <div className="bg-white border border-border/40 rounded-xl p-4 text-center">
                  <p className="text-3xl font-bold text-primary mb-1">500+</p>
                  <p className="text-sm text-muted-foreground">Dossiers rédigés</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white border border-border/40 rounded-2xl p-6 md:p-8"
            >
              <h2 className="text-xl font-bold mb-2">Demandez votre devis</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Remplissez ce formulaire pour obtenir un diagnostic gratuit et un devis personnalisé.
              </p>
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="bg-white border border-border/40 rounded-xl p-6">
            <h3 className="font-semibold text-sm text-muted-foreground mb-4 uppercase tracking-wider">
              Nos services connexes
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <a href="https://redacteurmemoire.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 rounded-lg hover:bg-muted/30 transition-colors">
                <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></span>
                <div>
                  <p className="font-semibold text-foreground text-sm">Rédacteur Mémoire</p>
                  <p className="text-sm text-muted-foreground">Rédaction de mémoires académiques et universitaires de haut niveau</p>
                </div>
              </a>
              <a href="https://redactiontfeinfirmier.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 rounded-lg hover:bg-muted/30 transition-colors">
                <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></span>
                <div>
                  <p className="font-semibold text-foreground text-sm">Rédaction TFE Infirmier</p>
                  <p className="text-sm text-muted-foreground">Accompagnement spécialisé pour les travaux de fin d'études infirmiers</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
