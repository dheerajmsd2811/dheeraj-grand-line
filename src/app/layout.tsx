import type { Metadata } from "next";
import "./globals.css";
import { VoyageProvider } from "@/context/VoyageContext";
import { OceanBackground } from "@/components/OceanBackground";
import { ThousandSunnyHub } from "@/components/ThousandSunnyHub";
import { GrandLineMap } from "@/components/GrandLineMap";
import { CinematicTransition } from "@/components/CinematicTransition";
import { LoadingSequence } from "@/components/LoadingSequence";
import { CustomCursor } from "@/components/CustomCursor";
import { ToastNotification } from "@/components/ToastNotification";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dheeraj-the-developer.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Web Developer in Bangalore | Shopify & UI/UX | Dheeraj Kumar",
    template: "%s | Dheeraj Kumar",
  },
  description:
    "Freelance web developer in Bangalore for custom websites, Shopify stores, WordPress and UI/UX design. 5+ years of experience and 100+ live websites.",
  authors: [{ name: "Dheeraj Kumar" }],
  keywords: [
    "Dheeraj Kumar",
    "Web Developer Bengaluru",
    "Web Developer Bangalore",
    "Shopify Developer",
    "WordPress Developer",
    "Frontend Developer",
    "UI/UX Designer",
    "Website Development",
  ],
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Dheeraj Kumar",
    locale: "en_IN",
    title: "Web Developer in Bangalore | Shopify & UI/UX | Dheeraj Kumar",
    description:
      "Freelance web developer in Bangalore for custom websites, Shopify stores, WordPress and UI/UX design. 5+ years of experience and 100+ live websites.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dheeraj Kumar — Web Developer, Shopify Developer and UI/UX Designer in Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Developer in Bangalore | Shopify & UI/UX | Dheeraj Kumar",
    description:
      "Freelance web developer in Bangalore for custom websites, Shopify stores, WordPress and UI/UX design. 5+ years of experience and 100+ live websites.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Dheeraj Kumar — Web Developer & UI/UX Designer",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Dheeraj Kumar",
        jobTitle: "Web Developer & UI/UX Designer",
        email: "dheerajmsd2404@gmail.com",
        telephone: "+91 8074 887 687",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        knowsAbout: [
          "Web Development",
          "Shopify Development",
          "UI/UX Design",
          "Responsive Web Design",
          "WordPress",
          "HTML5",
          "CSS3",
          "JavaScript",
        ],
        sameAs: [
          "https://www.linkedin.com/in/dheerajmsd/",
          "https://instagram.com/dheeraj_klaus/",
          "https://facebook.com/dheeraj2811/",
        ],
      },
      {
        "@type": "ProfessionalService",
        name: "Dheeraj Kumar Web & Shopify Development",
        areaServed: ["Bengaluru", "Karnataka", "India", "Australia", "United Arab Emirates"],
        geo: {
          "@type": "GeoCoordinates",
          latitude: 12.9126202,
          longitude: 77.6278046,
        },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="antialiased selection:bg-amber-400 selection:text-slate-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <VoyageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-amber-400 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-slate-950"
          >
            Skip to main content
          </a>
          <LoadingSequence />
          <OceanBackground />
          <ThousandSunnyHub />
          <GrandLineMap />
          <CinematicTransition />
          <CustomCursor />
          <ToastNotification />
          <main id="main-content" className="relative z-10 min-h-screen">
            {children}
          </main>
        </VoyageProvider>
      </body>
    </html>
  );
}
