import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { PenTool } from "lucide-react";
import { Button } from "@/components/ui/button";
import SchemaMarkup from "@/components/SchemaMarkup";

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  articleSlug?: string;
  articleCategory?: string;
  articleKeywords?: string[];
  articleReadTime?: string;
}

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/articles", label: "Articles" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function InternalLinks() {
  return (
    <div className="bg-background border border-border/40 rounded-xl p-6 mt-8">
      <h3 className="font-semibold text-sm text-muted-foreground mb-4 uppercase tracking-wider">
        Nos services connexes
      </h3>
      <div className="space-y-3">
        <a href="https://redacteurmemoire.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-foreground hover:text-primary transition-colors">
          <span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>
          <span><strong>Rédacteur Mémoire</strong> — Rédaction de mémoires académiques et universitaires</span>
        </a>
        <a href="https://redactiontfeinfirmier.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-foreground hover:text-primary transition-colors">
          <span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>
          <span><strong>Rédaction TFE Infirmier</strong> — Accompagnement spécialisé pour les travaux de fin d'études infirmiers</span>
        </a>
      </div>
    </div>
  );
}

export default function Layout({ children, title, description, articleSlug, articleCategory, articleKeywords, articleReadTime }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary/20">
      <SchemaMarkup
        title={title}
        description={description}
        articleSlug={articleSlug}
        articleCategory={articleCategory}
        articleKeywords={articleKeywords}
        articleReadTime={articleReadTime}
      />
      {/* Header */}
      <header className="w-full bg-background border-b border-border/40">
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <PenTool className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">RédactionVAE</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/60">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`hover:text-foreground transition-colors ${location === link.href ? "text-foreground font-semibold" : ""}`}
              >
                {link.label}
              </Link>
            ))}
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
            <Link href="/contact">
              <Button className="font-semibold rounded-full px-6 h-10 bg-primary hover:bg-primary/90 text-primary-foreground">
                Devis Confidentiel
              </Button>
            </Link>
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
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-foreground/70 hover:text-primary py-2 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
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
                <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="mt-2">
                  <Button className="w-full rounded-full font-semibold">Devis Confidentiel</Button>
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {children}
      </main>

      {/* WhatsApp Float */}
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
              <p className="text-muted/70 max-w-sm mb-6 leading-relaxed text-sm">
                Cabinet expert en rédaction de Livret 2 VAE. Nous accompagnons les professionnels vers l'obtention de leur diplôme avec rigueur, confidentialité et excellence.
              </p>
              <div className="text-muted font-medium space-y-2 text-sm">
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
              <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">Services</h4>
              <ul className="space-y-4 text-muted/70 text-sm">
                <li><Link href="/articles/redaction-livret-2" className="hover:text-primary transition-colors">Rédaction Livret 2</Link></li>
                <li><Link href="/articles/accompagnement-vae" className="hover:text-primary transition-colors">Accompagnement VAE</Link></li>
                <li><Link href="/contact" className="hover:text-primary transition-colors">Diagnostic d'éligibilité</Link></li>
                <li><Link href="/articles/entretien-jury-vae" className="hover:text-primary transition-colors">Préparation au jury</Link></li>
                <li><Link href="/articles/comment-rediger-livret-2-vae-2024" className="hover:text-primary transition-colors">Guide Livret 2 2024</Link></li>
                <li><Link href="/articles/blocs-competences-referentiel-vae" className="hover:text-primary transition-colors">Blocs de compétences</Link></li>
                <li><Link href="/articles/vae-independants-freelances" className="hover:text-primary transition-colors">VAE Freelance</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">Ressources</h4>
              <ul className="space-y-4 text-muted/70 text-sm">
                <li><Link href="/articles" className="hover:text-primary transition-colors">Articles & Guides</Link></li>
                <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
                <li><Link href="/contact" className="hover:text-primary transition-colors">Demander un devis</Link></li>
                <li><Link href="/ville/paris" className="hover:text-primary transition-colors">VAE Paris</Link></li>
                <li><Link href="/ville/lyon" className="hover:text-primary transition-colors">VAE Lyon</Link></li>
                <li><Link href="/ville/marseille" className="hover:text-primary transition-colors">VAE Marseille</Link></li>
                <li><Link href="/ville/toulouse" className="hover:text-primary transition-colors">VAE Toulouse</Link></li>
                <li><a href="https://redacteurmemoire.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Rédacteur Mémoire</a></li>
                <li><a href="https://redactiontfeinfirmier.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Rédaction TFE Infirmier</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted/50 text-sm">© {new Date().getFullYear()} RédactionVAE. Cabinet expert en rédaction VAE. Tous droits réservés.</p>
            <div className="flex items-center gap-4 text-sm font-medium text-muted/50">
              <span>France</span>
              <span>•</span>
              <span>100% à distance</span>
              <span>•</span>
              <span>Confidentialité absolue</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
