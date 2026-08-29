import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

/* ===== FONTS ===== */
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "500", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

/* ===== SEO METADATA ===== */
export const metadata: Metadata = {
  metadataBase: new URL("https://braxen.org"),
  title: {
    default: "BRAXEN | Desarrollo Web de Alta Conversión para PyMEs",
    template: "%s | BRAXEN",
  },
  description:
    "Impulsamos el crecimiento de marcas premium mediante ingeniería digital de élite. Diseño web de alta conversión, e-commerce escalable y experiencias de marca futuristas.",
  keywords: [
    "agencia digital",
    "diseño web premium",
    "desarrollo web argentina",
    "ux ui de lujo",
    "alta conversión",
    "arquitectura digital",
    "e-commerce escalable",
    "landing pages",
  ],
  authors: [{ name: "BRAXEN" }],
  creator: "BRAXEN",
  publisher: "BRAXEN",
  alternates: {
    canonical: "https://braxen.org/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://braxen.org/",
    siteName: "BRAXEN",
    title: "BRAXEN | Arquitectura Digital de Alta Conversión",
    description:
      "Ingeniería digital de élite para marcas que no aceptan menos que la perfección. Diseño de alta conversión y tecnología de precisión.",
    images: [
      {
        url: "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773164450/Logo_Braxen_ojzojg.webp",
        width: 1200,
        height: 630,
        alt: "BRAXEN - Elite Digital Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BRAXEN | Agencia de Desarrollo Web Premium",
    description:
      "Diseño web de alta conversión y arquitectura digital escalable para marcas élite.",
    images: [
      "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773164450/Logo_Braxen_ojzojg.webp",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto,w_32/v1773164450/Logo_Braxen_ojzojg.webp",
  },
};

/* ===== STRUCTURED DATA (JSON-LD) ===== */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "BRAXEN",
  description:
    "Agencia de desarrollo web y soluciones digitales para PyMEs. Diseño web de alta conversión, e-commerce, automatizaciones y WhatsApp bots.",
  image:
    "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773164450/Logo_Braxen_ojzojg.webp",
  "@id": "https://braxen.org",
  url: "https://braxen.org",
  telephone: "+591132740347",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Buenos Aires",
    addressRegion: "Buenos Aires",
    addressCountry: "AR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -34.6037,
    longitude: -58.3816,
  },
  areaServed: {
    "@type": "Country",
    name: "Argentina",
  },
  priceRange: "$$$",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
    ],
    opens: "09:00",
    closes: "18:00",
  },
  sameAs: ["https://www.instagram.com/braxen.studio/"],
};

/* ===== LAYOUT ===== */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-N8Q354NT');`,
          }}
        />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Preconnect Critical Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Preconnect Cloudinary (images) */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
      </head>
      <body className="min-h-full bg-black text-white font-sans">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N8Q354NT"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {children}
      </body>
    </html>
  );
}
