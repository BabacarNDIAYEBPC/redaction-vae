import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Home, BookOpen, MapPin, HelpCircle } from "lucide-react";
import Layout from "@/components/Layout";

export default function NotFound() {
  return (
    <Layout title="Page non trouvée | RédactionVAE" description="La page que vous recherchez n'existe pas. Découvrez nos articles et services de rédaction VAE.">
      <div className="min-h-[60vh] w-full flex items-center justify-center bg-background">
        <Card className="w-full max-w-lg mx-4 border-border/40">
          <CardContent className="pt-8 pb-8">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <AlertCircle className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Page non trouvée</h1>
              <p className="text-secondary max-w-sm">
                La page que vous recherchez n'existe pas ou a été déplacée. Ne vous inquiétez pas, nous avons ce qu'il vous faut.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-foreground mb-3">Pages populaires :</p>
              <Link href="/" className="flex items-center gap-3 p-3 rounded-lg border border-border/40 hover:border-primary/30 hover:bg-primary/5 transition-all">
                <Home className="w-5 h-5 text-primary shrink-0" />
                <div className="text-left">
                  <span className="text-sm font-semibold text-foreground">Accueil</span>
                  <p className="text-xs text-secondary">Rédaction VAE — Expert en Livret 2</p>
                </div>
              </Link>
              <Link href="/articles" className="flex items-center gap-3 p-3 rounded-lg border border-border/40 hover:border-primary/30 hover:bg-primary/5 transition-all">
                <BookOpen className="w-5 h-5 text-primary shrink-0" />
                <div className="text-left">
                  <span className="text-sm font-semibold text-foreground">Articles & Guides</span>
                  <p className="text-xs text-secondary">37 articles sur la VAE et le Livret 2</p>
                </div>
              </Link>
              <Link href="/ville/paris" className="flex items-center gap-3 p-3 rounded-lg border border-border/40 hover:border-primary/30 hover:bg-primary/5 transition-all">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <div className="text-left">
                  <span className="text-sm font-semibold text-foreground">Accompagnement VAE Paris</span>
                  <p className="text-xs text-secondary">Expert en Livret 2 à Paris et Île-de-France</p>
                </div>
              </Link>
              <Link href="/faq" className="flex items-center gap-3 p-3 rounded-lg border border-border/40 hover:border-primary/30 hover:bg-primary/5 transition-all">
                <HelpCircle className="w-5 h-5 text-primary shrink-0" />
                <div className="text-left">
                  <span className="text-sm font-semibold text-foreground">FAQ</span>
                  <p className="text-xs text-secondary">Questions fréquentes sur la VAE</p>
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

