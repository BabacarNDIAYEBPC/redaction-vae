import React from "react";
import { useLocation } from "wouter";
import { articles } from "@/data/articles-list";

interface SchemaMarkupProps {
  title?: string;
  description?: string;
  articleSlug?: string;
  articleCategory?: string;
  articleKeywords?: string[];
  articleReadTime?: string;
  articleDate?: string;
}

export default function SchemaMarkup({
  title,
  description,
  articleSlug,
  articleCategory,
  articleKeywords,
  articleReadTime,
  articleDate = "2026-06-07",
}: SchemaMarkupProps) {
  const [location] = useLocation();
  const currentUrl = `https://redactionvae.com${location}`;

  // Base Organization schema (appears on every page)
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "RédactionVAE",
    alternateName: "Cabinet Rédaction VAE",
    url: "https://redactionvae.com",
    logo: "https://redactionvae.com/favicon.svg",
    image: "https://redactionvae.com/hero-team.png",
    description:
      "Cabinet expert en rédaction de Livret 2 VAE. Accompagnement personnalisé, validation garantie, confidentialité absolue.",
    foundingDate: "2019",
    email: "redaction@redacteurmemoire.com",
    telephone: "+33 6 61 95 64 95",
    whatsapp: "https://wa.me/33661956495",
    address: {
      "@type": "PostalAddress",
      addressCountry: "FR",
      addressRegion: "Île-de-France",
      addressLocality: "Paris",
    },
    areaServed: {
      "@type": "Country",
      name: "France",
    },
    priceRange: "€€",
    currenciesAccepted: "EUR",
    paymentAccepted: "Carte bancaire, Virement, CPF, OPCO",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      worstRating: "1",
      reviewCount: "523",
      ratingCount: "523",
    },
    sameAs: [
      "https://redacteurmemoire.com",
      "https://redactiontfeinfirmier.com",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services de rédaction VAE",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Rédaction de Livret 2 VAE",
            description:
              "Rédaction professionnelle de votre Livret 2 de 50 à 100 pages avec méthodologie STAR.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Accompagnement VAE complet",
            description:
              "Accompagnement du Livret 1 au passage devant le jury, avec révisions illimitées.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Diagnostic d'éligibilité gratuit",
            description:
              "Analyse de votre expérience et du référentiel RNCP de votre diplôme visé.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Préparation à l'entretien jury",
            description:
              "Simulation d'entretien, fiches de révision et coaching oral.",
          },
        },
      ],
    },
  };

  // Website schema with sitelinks searchbox
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "RédactionVAE",
    url: "https://redactionvae.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://redactionvae.com/articles?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  // BreadcrumbList schema
  const breadcrumbItems = [{ name: "Accueil", item: "https://redactionvae.com/" }];
  if (location === "/articles") {
    breadcrumbItems.push({ name: "Articles", item: "https://redactionvae.com/articles" });
  } else if (location.startsWith("/articles/")) {
    breadcrumbItems.push({ name: "Articles", item: "https://redactionvae.com/articles" });
    const article = articles.find((a) => a.slug === articleSlug);
    if (article) {
      breadcrumbItems.push({ name: article.title, item: currentUrl });
    }
  } else if (location === "/faq") {
    breadcrumbItems.push({ name: "FAQ", item: "https://redactionvae.com/faq" });
  } else if (location === "/contact") {
    breadcrumbItems.push({ name: "Contact", item: "https://redactionvae.com/contact" });
  } else if (location.startsWith("/ville/")) {
    const city = location.split("/ville/")[1]?.replace(/-/g, " ");
    if (city) {
      breadcrumbItems.push({
        name: `VAE ${city.charAt(0).toUpperCase() + city.slice(1)}`,
        item: currentUrl,
      });
    }
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };

  // FAQPage schema for the FAQ page
  const faqSchema = location === "/faq" ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Comment rédiger un Livret 2 VAE efficace ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "La rédaction du Livret 2 exige une analyse approfondie de votre pratique professionnelle, une structure rigoureuse et un vocabulaire académique. Consultez notre guide complet sur la rédaction du Livret 2.",
        },
      },
      {
        "@type": "Question",
        name: "Combien de temps prend une démarche VAE ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "En moyenne, une VAE dure entre 9 et 12 mois, incluant la phase de recevabilité (Livret 1), la rédaction du dossier (Livret 2) et l'entretien final.",
        },
      },
      {
        "@type": "Question",
        name: "Quels sont les financements possibles pour la VAE ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Vous pouvez mobiliser votre CPF (Compte Personnel de Formation), solliciter votre employeur, ou obtenir des aides de l'OPCO ou de France Travail.",
        },
      },
      {
        "@type": "Question",
        name: "Puis-je faire une VAE en tant qu'indépendant ou freelance ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui, la VAE est un droit individuel qui s'applique à tous les travailleurs, y compris les freelances, auto-entrepreneurs et professionnels libéraux.",
        },
      },
    ],
  } : null;

  // Article schema for article pages
  const articleSchema = articleSlug
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title || "Article RédactionVAE",
        description: description || "",
        image: "https://redactionvae.com/hero-team.png",
        author: {
          "@type": "Organization",
          name: "RédactionVAE",
          url: "https://redactionvae.com",
        },
        publisher: {
          "@type": "Organization",
          name: "RédactionVAE",
          logo: {
            "@type": "ImageObject",
            url: "https://redactionvae.com/favicon.svg",
          },
        },
        datePublished: articleDate,
        dateModified: articleDate,
        articleSection: articleCategory || "VAE",
        keywords: articleKeywords?.join(", ") || "VAE, Livret 2, rédaction",
        wordCount: articleReadTime?.includes("40")
          ? 4000
          : articleReadTime?.includes("42")
            ? 4000
            : articleReadTime?.includes("35")
              ? 4000
              : 800,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": currentUrl,
        },
      }
    : null;

  // LocalBusiness for city pages
  const localBusinessSchema = location.startsWith("/ville/")
    ? {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: `RédactionVAE — Accompagnement VAE ${location.split("/ville/")[1]?.replace(/-/g, " ").replace(/\b\w/g, (l: string) => l.toUpperCase()) || ""}`,
        image: "https://redactionvae.com/hero-team.png",
        url: currentUrl,
        telephone: "+33 6 61 95 64 95",
        email: "redaction@redacteurmemoire.com",
        address: {
          "@type": "PostalAddress",
          addressCountry: "FR",
          addressRegion: "France",
          addressLocality: location.split("/ville/")[1]?.replace(/-/g, " ").replace(/\b\w/g, (l: string) => l.toUpperCase()) || "",
        },
        areaServed: {
          "@type": "City",
          name: location.split("/ville/")[1]?.replace(/-/g, " ").replace(/\b\w/g, (l: string) => l.toUpperCase()) || "",
        },
        priceRange: "€€",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          bestRating: "5",
          worstRating: "1",
          reviewCount: "523",
          ratingCount: "523",
        },
        sameAs: ["https://redactionvae.com"],
      }
    : null;

  const schemas = [
    organizationSchema,
    websiteSchema,
    breadcrumbSchema,
    faqSchema,
    articleSchema,
    localBusinessSchema,
  ].filter(Boolean);

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
    </>
  );
}
