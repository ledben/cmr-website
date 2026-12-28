import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import StructuredData from "@/components/StructuredData";
import { BUSINESS, SITE_URL } from "@/data/business";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const pageTitle = `${BUSINESS.name} | ${BUSINESS.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: pageTitle,
  description: BUSINESS.description,
  applicationName: BUSINESS.name,
  authors: [{ name: BUSINESS.alternateName, url: SITE_URL }],
  creator: BUSINESS.alternateName,
  publisher: BUSINESS.alternateName,
  category: "shopping",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.svg",
  },
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "/llms-full.txt",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: BUSINESS.alternateName,
    title: pageTitle,
    description: BUSINESS.description,
    images: [
      {
        url: "/boutique.jpg",
        width: 4200,
        height: 2797,
        alt: `${BUSINESS.alternateName} — Boutique de mode seconde main et dépôt-vente à Cestas`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: BUSINESS.description,
    images: ["/boutique.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "FR-33",
    "geo.placename": BUSINESS.address.addressLocality,
    "geo.position": `${BUSINESS.geo.latitude};${BUSINESS.geo.longitude}`,
    ICBM: `${BUSINESS.geo.latitude}, ${BUSINESS.geo.longitude}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className={inter.className}>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
