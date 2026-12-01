import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/data/site";
import "./globals.css";

// Archivo variable (peso 100–900, ancho 62–125%), auto-hospedada: sin peticiones a Google Fonts.
const archivo = localFont({
  src: "./fonts/archivo-latin-wdth-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: `${site.url}/opengraph-image.jpg`, width: 1200, height: 630, alt: "DAAN Agency, agencia de marketing digital en CDMX" }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [`${site.url}/opengraph-image.jpg`],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#121211",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Datos estructurados para Google. Sin dirección física: la agencia no tiene oficina abierta al público. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "DAAN Agency",
  alternateName: "Daan Agency",
  url: site.url,
  logo: `${site.url}/assets/logos/daan-logo-full.png`,
  image: `${site.url}/opengraph-image.jpg`,
  telephone: "+52 55 2519 5417",
  description:
    "Agencia de marketing digital en Ciudad de México. Meta Ads, contenido, grabación, edición y páginas web para salones, restaurantes, clínicas, hospedaje y tiendas en línea. Más de 40 marcas ya pautan con nosotros.",
  areaServed: { "@type": "City", name: "Ciudad de México" },
  sameAs: ["https://www.instagram.com/daanagencymx"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de marketing",
    itemListElement: [
      "Meta Ads (Facebook e Instagram)",
      "Creación de contenido y reels",
      "Grabación y edición de video",
      "Diseño de páginas web y landing pages",
      "Estrategia de marketing digital",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
  priceRange: "$$",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={archivo.variable}>
      <head>
        {/* JSON-LD como etiqueta nativa: Google la lee directo del HTML, sin esperar JavaScript. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#contenido" className="skip">
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
